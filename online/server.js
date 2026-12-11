import http from 'node:http';
import { WebSocketServer } from 'ws';

// Labirent online aktarıcısı (relay).
// İki oyunculu odalar: "host" oyunu yönetir, "guest" hamlelerini yollar.
// Sunucu oyun mantığı çalıştırmaz; yalnız oda üyeliği ve durum (presence) yamalarını iletir.
// v3: WebRTC sinyali ("rtc") iletilir; iki oyuncu doğrudan bağlanınca sunucu yalnız yedek ve
// kayıt olur ("presence" + quiet:1 → saklanır ama karşı tarafa yollanmaz, veri zaten doğrudan gitti).

const VERSION = 3;
const rooms = new Map();
const port = Number(process.env.PORT || 10000);
const envInt = (name, fallback, min) => Math.max(min, Number.parseInt(process.env[name] || String(fallback), 10) || fallback);
const maxRooms = envInt('MAX_ROOMS', 500, 1);
const maxClients = envInt('MAX_CLIENTS', maxRooms * 2, 2);
const maxPerIp = envInt('MAX_PER_IP', 16, 2);           // aynı IP'den eşzamanlı bağlantı
const joinsPerMinute = envInt('JOINS_PER_MINUTE', 40, 5); // aynı IP'den dakikada katılma denemesi
const msgRate = envInt('MSG_RATE', 40, 5);               // saniyede ileti (sürekli)
const msgBurst = envInt('MSG_BURST', 80, 10);            // ani yığılma payı
// Bir oyuncunun saklanan durumunun (birleşik presence) üst sınırı. Oyunun gerçek durumu ~5 KB'tır;
// sınır, sürekli yeni anahtar yollayarak sunucu belleğini şişirmeyi önler.
const maxPresenceBytes = envInt('MAX_PRESENCE_BYTES', 64 * 1024, 4096);
// İsteğe bağlı: virgülle ayrılmış izinli kökenler (ör. "https://aligok-developer.github.io,null").
// Boşsa kontrol yapılmaz (Windows paketi ve claude.ai gibi farklı kökenler bozulmasın).
const allowedOrigins = String(process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
const OPEN = 1;
// Yalnız test için: her iletiyi bu kadar geciktir (gerçek ağ gecikmesini taklit eder)
const delayMs = Math.max(0, Number.parseInt(process.env.DELAY_MS || '0', 10) || 0);

const ipConns = new Map();
const ipJoins = new Map();

function send(ws, message) {
  const text = JSON.stringify(message);
  if (delayMs) { setTimeout(() => { if (ws.readyState === OPEN) ws.send(text); }, delayMs); return; }
  if (ws.readyState === OPEN) ws.send(text);
}

// Aynı ağdaki (aynı genel IP) bekleyen odalar. Aynı IP'den 3'ten fazla oda varsa
// (okul, yurt, mobil operatör NAT'ı gibi paylaşılan ağ) yabancılar görünmesin diye hiç listelenmez.
function nearbyRooms(ip) {
  const list = [];
  for (const room of rooms.values()) {
    if (room.peers.size !== 1) continue;
    const [host] = room.peers;
    if (host.role !== 'host' || host.ip !== ip) continue;
    const pr = room.presence.get(host) || {};
    if (pr.kl !== 1 || typeof pr.code !== 'string' || !/^[A-Z0-9]{4}$/.test(pr.code)) continue;
    list.push({ code: pr.code, ch: pr.ch === 'gunes' ? 'gunes' : 'bulut' });
  }
  return list.length > 3 ? [] : list;
}

function mergePresence(previous, patch) {
  const next = { ...previous };
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) delete next[key];
    else next[key] = value;
  }
  return next;
}

// Yamadan sonra birleşik durumun yaklaşık boyutu (anahtar başına JSON uzunluğu; yalnız yama kadar iş yapılır)
function presenceSizeAfter(sizes, patch) {
  let total = sizes.total;
  const changes = [];
  for (const [key, value] of Object.entries(patch)) {
    const after = value === null ? 0 : key.length + JSON.stringify(value).length;
    total += after - (sizes.keys.get(key) || 0);
    changes.push([key, after]);
  }
  return { total, changes };
}

function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return fwd || req.socket.remoteAddress || '?';
}

function joinAllowed(ip) {
  const now = Date.now();
  const list = (ipJoins.get(ip) || []).filter((t) => now - t < 60_000);
  if (list.length >= joinsPerMinute) { ipJoins.set(ip, list); return false; }
  list.push(now);
  ipJoins.set(ip, list);
  return true;
}

// Token kovası: ani yığılmaya izin verir, sürekli taşmayı keser.
function takeToken(ws) {
  const now = Date.now();
  ws.tokens = Math.min(msgBurst, ws.tokens + ((now - ws.tokenAt) / 1000) * msgRate);
  ws.tokenAt = now;
  if (ws.tokens < 1) return false;
  ws.tokens -= 1;
  return true;
}

function leaveRoom(ws, notify) {
  const room = rooms.get(ws.roomName);
  if (!room || !room.peers.has(ws)) return;
  room.peers.delete(ws);
  room.presence.delete(ws);
  if (notify) for (const peer of room.peers) send(peer, { type: 'peer-left', role: ws.role });
  if (!room.peers.size) rooms.delete(ws.roomName);
}

const server = http.createServer((req, res) => {
  res.setHeader('access-control-allow-origin', '*');
  if (req.url === '/healthz') {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    return res.end(JSON.stringify({ ok: true, v: VERSION, rooms: rooms.size, connections: wss.clients.size, maxRooms, up: Math.round(process.uptime()) }));
  }
  if (req.url === '/nearby') {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    return res.end(JSON.stringify({ ok: true, rooms: nearbyRooms(clientIp(req)) }));
  }
  res.writeHead(404);
  res.end('not found');
});

const wss = new WebSocketServer({
  server,
  maxPayload: 32 * 1024,
  verifyClient: (info, done) => {
    if (allowedOrigins.length) {
      const origin = info.origin || info.req.headers.origin || 'null';
      if (!allowedOrigins.includes(origin)) return done(false, 403, 'origin');
    }
    const ip = clientIp(info.req);
    if ((ipConns.get(ip) || 0) >= maxPerIp) return done(false, 429, 'too-many');
    done(true);
  }
});

// Ölü eşleri işaretle: kopmuş bir tarayıcı oda yerini sonsuza dek tutmasın.
const heartbeat = setInterval(() => {
  for (const ws of wss.clients) {
    if (ws.isAlive === false) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    if (ws.readyState === OPEN) ws.ping();
  }
}, 10_000);
wss.on('close', () => clearInterval(heartbeat));

wss.on('connection', (ws, req) => {
  ws.isAlive = true;
  ws.tokens = msgBurst;
  ws.tokenAt = Date.now();
  ws.dropped = 0;
  ws.ip = clientIp(req);
  ipConns.set(ws.ip, (ipConns.get(ws.ip) || 0) + 1);
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('error', () => {});

  if (wss.clients.size > maxClients) {
    send(ws, { type: 'error', code: 'server-full' });
    ws.close(1013, 'server-full');
    return;
  }

  ws.on('message', (raw) => {
    ws.isAlive = true;
    if (!takeToken(ws)) {
      ws.dropped += 1;
      if (ws.dropped > 400) ws.close(1008, 'rate-limit');
      return;
    }
    let message;
    try { message = JSON.parse(raw); } catch { return; }
    if (!message || typeof message !== 'object') return;

    // Uygulama düzeyinde canlılık: istemci yarım açık bağlantıyı çabuk fark etsin.
    if (message.type === 'ping') return send(ws, { type: 'pong', t: typeof message.t === 'number' ? message.t : 0, v: VERSION });

    if (message.type === 'join') {
      if (ws.roomName) return send(ws, { type: 'error', code: 'already-joined' });
      if (!joinAllowed(ws.ip)) return send(ws, { type: 'error', code: 'rate-limit' });
      if (typeof message.room !== 'string' || !/^[a-z0-9-]{1,32}$/i.test(message.room)) {
        return send(ws, { type: 'error', code: 'invalid-room' });
      }
      if (message.role != null && message.role !== 'host' && message.role !== 'guest') {
        return send(ws, { type: 'error', code: 'invalid-role' });
      }
      const pid = typeof message.pid === 'string' && /^[a-z0-9]{8,40}$/i.test(message.pid) ? message.pid : null;

      const roomName = message.room.toLowerCase();
      let room = rooms.get(roomName);
      // Yeni istemciler misafir olarak yalnız var olan odaya girer (yanlış kodu hemen bildirir).
      if (!room && message.role === 'guest' && message.strict) return send(ws, { type: 'error', code: 'no-room' });
      if (!room) {
        if (rooms.size >= maxRooms) return send(ws, { type: 'error', code: 'server-full' });
        room = { peers: new Set(), presence: new Map() };
        rooms.set(roomName, room);
      }
      // Aynı oyuncu (aynı pid + rol) yeniden bağlanıyorsa eski, kopmuş soketin yerine geçer.
      if (pid && message.role) {
        for (const peer of [...room.peers]) {
          if (peer.role === message.role && peer.pid === pid) {
            peer.replaced = true;
            leaveRoom(peer, false);
            if (!rooms.has(roomName)) rooms.set(roomName, room);
            try { peer.terminate(); } catch {}
          }
        }
      }
      if (room.peers.size >= 2) return send(ws, { type: 'error', code: 'room-full' });
      if (message.role && [...room.peers].some((peer) => peer.role === message.role)) {
        return send(ws, { type: 'error', code: 'role-taken' });
      }

      ws.roomName = roomName;
      ws.role = message.role || null;
      ws.pid = pid;
      room.peers.add(ws);
      room.presence.set(ws, {});
      send(ws, { type: 'joined', count: room.peers.size, v: VERSION });

      for (const peer of room.peers) {
        if (peer === ws) continue;
        send(ws, { type: 'peer-joined', role: peer.role });
        send(peer, { type: 'peer-joined', role: ws.role });
        const presence = room.presence.get(peer);
        if (presence && Object.keys(presence).length) {
          send(ws, { type: 'presence', role: peer.role, presence });
        }
      }
      return;
    }

    // WebRTC sinyali (offer/answer/ICE adayı): yalnız aynı odadaki diğer oyuncuya, boyut sınırlı.
    if (message.type === 'rtc') {
      if (!ws.roomName) return;
      const rtcRoom = rooms.get(ws.roomName);
      if (!rtcRoom || !rtcRoom.peers.has(ws)) return;
      const data = message.data;
      if (!data || typeof data !== 'object' || Array.isArray(data)) return;
      if (JSON.stringify(data).length > 16 * 1024) return;
      for (const peer of rtcRoom.peers) if (peer !== ws) send(peer, { type: 'rtc', data });
      return;
    }

    if (message.type !== 'presence' || !ws.roomName) return;
    if (!message.presence || typeof message.presence !== 'object' || Array.isArray(message.presence)) return;

    const room = rooms.get(ws.roomName);
    if (!room || !room.peers.has(ws)) return;
    // "__proto__" anahtarı nesnenin prototipini değiştirir: ne saklanır ne iletilir
    if (Object.prototype.hasOwnProperty.call(message.presence, '__proto__')) delete message.presence.__proto__;
    if (!ws.role && (message.presence.r === 'host' || message.presence.r === 'guest')) {
      const advertisedRole = message.presence.r;
      if ([...room.peers].some((peer) => peer !== ws && peer.role === advertisedRole)) {
        send(ws, { type: 'error', code: 'role-taken' });
        ws.close(4001, 'role-taken');
        return;
      }
      ws.role = advertisedRole;
    }
    const sizes = ws.presenceSizes || (ws.presenceSizes = { total: 0, keys: new Map() });
    const est = presenceSizeAfter(sizes, message.presence);
    if (est.total > maxPresenceBytes) {
      // Sınırı aşan yama ne saklanır ne iletilir; istemci (katıldıktan sonra) bu hatayı yok sayar
      send(ws, { type: 'error', code: 'presence-too-large' });
      return;
    }
    sizes.total = est.total;
    for (const [key, n] of est.changes) { if (n) sizes.keys.set(key, n); else sizes.keys.delete(key); }
    room.presence.set(ws, mergePresence(room.presence.get(ws) || {}, message.presence));
    // quiet: istemci bu yamayı doğrudan bağlantıdan zaten yolladı; sunucu yalnız kaydeder (yeniden katılan için).
    if (message.quiet === 1) return;
    // Yalnız yamayı ilet: istemciler zaten birleştiriyor; geç katılan tam durumu katılırken alır.
    for (const peer of room.peers) {
      if (peer !== ws) send(peer, { type: 'presence', role: ws.role, presence: message.presence });
    }
  });

  ws.on('close', () => {
    const n = (ipConns.get(ws.ip) || 1) - 1;
    if (n > 0) ipConns.set(ws.ip, n); else ipConns.delete(ws.ip);
    if (ws.replaced) return;
    leaveRoom(ws, true);
  });
});

// Uyku önleme: Render ücretsiz hizmeti 15 dk gelen istek olmazsa uyur, ilk bağlantı ~1 dk sürer.
// Kendi genel adresine 10 dk'da bir istek atar (istek Render'ın önünden geçtiği için "gelen trafik" sayılır).
// Ücretsiz kota çalışma alanı başına ayda 750 saat ve aşılırsa bütün ücretsiz servisler ay sonuna kadar durur.
// Bu yüzden gece 03:00–07:00 (Türkiye saati, UTC+3) uyanık tutmaz: ayda ~620 saat, eski Oregon servisine pay kalır.
// O saatlerde oynayan olursa ilk bağlantı ~1 dk sürer (istemci "Sunucu uyanıyor…" gösterir). KEEPALIVE=0 ile kapanır.
const selfUrl = process.env.RENDER_EXTERNAL_URL || process.env.SELF_URL || '';
const quiet = String(process.env.KEEPALIVE_QUIET_TR || '5-6').split('-').map(Number); // [başlangıç, bitiş) saat
function quietNow(date = new Date()) {
  const h = (date.getUTCHours() + 3) % 24;
  const [a, b] = quiet;
  if (!Number.isFinite(a) || !Number.isFinite(b) || a === b) return false;
  return a < b ? h >= a && h < b : h >= a || h < b;
}
if (selfUrl && process.env.KEEPALIVE !== '0') {
  const ping = () => { if (!quietNow()) fetch(selfUrl.replace(/\/$/, '') + '/healthz', { cache: 'no-store' }).catch(() => {}); };
  setInterval(ping, 10 * 60 * 1000 + Math.floor(Math.random() * 30000)).unref();
  setTimeout(ping, 60 * 1000).unref();
}

// Eski IP kayıtlarını temizle
setInterval(() => {
  const now = Date.now();
  for (const [ip, list] of ipJoins) {
    const fresh = list.filter((t) => now - t < 60_000);
    if (fresh.length) ipJoins.set(ip, fresh); else ipJoins.delete(ip);
  }
}, 60_000).unref();

// Render yeni sürümü kurarken: istemcilere "yeniden bağlan" de (1012 = hizmet yeniden başlıyor).
function shutdown() {
  for (const ws of wss.clients) { try { ws.close(1012, 'restart'); } catch {} }
  setTimeout(() => process.exit(0), 500).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

server.listen(port, '0.0.0.0');
