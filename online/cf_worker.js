import { DurableObject } from 'cloudflare:workers';

// Labirent sıfır-uyku online aktarıcısı — Cloudflare Workers + Durable Objects (v3 uyumlu, WebSocket Hibernation) + TURN (/ice).
// Render ücretsiz planı 15 dk boşta uyuduğu için kesintisiz edge alternatif: 0 ms soğuk başlatma, Türkiye PoP (~40 ms).
// Her oda kodu (?room=...) tek bir MazeRoom Durable Object örneğine deterministik yönlenir.

const VERSION = 3;
const MSG_RATE = 40;
const MSG_BURST = 80;
const MAX_RTC_BYTES = 16 * 1024;
const MAX_ATTACH_BYTES = 14 * 1024;
const DEFAULT_STUN = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];

let iceCache = null;
let iceCacheAt = 0;

function normalizeRoom(raw) {
  return String(raw || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 32);
}

export class MazeRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.rates = new WeakMap();
    this.closedNotified = new WeakSet();
  }

  async fetch(request) {
    if (request.headers.get('upgrade') !== 'websocket') {
      return new Response('upgrade required', { status: 426 });
    }
    if (this.ctx.getWebSockets().length >= 8) {
      return new Response('room busy', { status: 429 });
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({
      joined: false,
      role: null,
      pid: null,
      replaced: false,
      presence: {}
    });

    return new Response(null, { status: 101, webSocket: client });
  }

  takeToken(ws) {
    const now = Date.now();
    let r = this.rates.get(ws);
    if (!r) {
      r = { tokens: MSG_BURST, at: now, dropped: 0 };
      this.rates.set(ws, r);
    }
    r.tokens = Math.min(MSG_BURST, r.tokens + ((now - r.at) / 1000) * MSG_RATE);
    r.at = now;
    if (r.tokens < 1) {
      r.dropped += 1;
      return r.dropped <= 400 ? false : 'kick';
    }
    r.tokens -= 1;
    return true;
  }

  saveMeta(ws, meta) {
    try {
      const json = JSON.stringify(meta);
      if (json.length <= MAX_ATTACH_BYTES) {
        ws.serializeAttachment(meta);
        return;
      }
      // Ek sınırı aşılırsa yalnız en kritik alanları sakla; soket düşmesin.
      const trimmed = { ...meta, presence: {} };
      if (meta.presence) {
        for (const k of ['kl', 'r', 'code', 'ch', 'lv', 'st', 'seed', 'gm']) {
          if (meta.presence[k] !== undefined) trimmed.presence[k] = meta.presence[k];
        }
      }
      ws.serializeAttachment(trimmed);
    } catch {}
  }

  activePeers(exceptWs) {
    const out = [];
    for (const pw of this.ctx.getWebSockets()) {
      if (pw === exceptWs) continue;
      let pm = null;
      try { pm = pw.deserializeAttachment(); } catch {}
      if (pm && pm.joined && !pm.replaced) out.push([pw, pm]);
    }
    return out;
  }

  async webSocketMessage(ws, raw) {
    const tok = this.takeToken(ws);
    if (tok === 'kick') {
      try { ws.close(1008, 'rate-limit'); } catch {}
      return;
    }
    if (!tok) return;

    let text = raw;
    if (typeof text !== 'string') {
      try { text = new TextDecoder().decode(raw); } catch { return; }
    }
    if (text.length > 32 * 1024) return;

    let m;
    try { m = JSON.parse(text); } catch { return; }
    if (!m || typeof m !== 'object') return;

    if (m.type === 'ping') {
      this.send(ws, { type: 'pong', t: typeof m.t === 'number' ? m.t : 0, v: VERSION });
      return;
    }

    let meta = null;
    try { meta = ws.deserializeAttachment(); } catch {}
    if (!meta || typeof meta !== 'object') {
      meta = { joined: false, role: null, pid: null, replaced: false, presence: {} };
    }

    if (m.type === 'join') {
      if (meta.joined) return this.send(ws, { type: 'error', code: 'already-joined' });
      if (m.room !== undefined && (typeof m.room !== 'string' || !/^[a-z0-9-]{1,32}$/i.test(m.room))) {
        return this.send(ws, { type: 'error', code: 'invalid-room' });
      }
      if (m.role != null && m.role !== 'host' && m.role !== 'guest') {
        return this.send(ws, { type: 'error', code: 'invalid-role' });
      }
      const pid = typeof m.pid === 'string' && /^[a-z0-9]{8,40}$/i.test(m.pid) ? m.pid : null;

      // Aynı oyuncu (pid + rol) yeniden bağlanıyorsa eski soketi sessizce değiştir.
      if (pid && m.role) {
        for (const [pw, pm] of this.activePeers(ws)) {
          if (pm.role === m.role && pm.pid === pid) {
            pm.replaced = true;
            this.saveMeta(pw, pm);
            this.closedNotified.add(pw);
            try { pw.close(4000, 'replaced'); } catch {}
          }
        }
      }

      const active = this.activePeers(ws);
      if (!active.length && m.role === 'guest' && m.strict) {
        return this.send(ws, { type: 'error', code: 'no-room' });
      }
      if (active.length >= 2) {
        return this.send(ws, { type: 'error', code: 'room-full' });
      }
      if (m.role && active.some(([, pm]) => pm.role === m.role)) {
        return this.send(ws, { type: 'error', code: 'role-taken' });
      }

      meta.joined = true;
      meta.role = m.role || null;
      meta.pid = pid;
      meta.replaced = false;
      meta.presence = {};
      this.saveMeta(ws, meta);

      this.send(ws, { type: 'joined', count: active.length + 1, v: VERSION });
      for (const [pw, pm] of active) {
        this.send(ws, { type: 'peer-joined', role: pm.role });
        this.send(pw, { type: 'peer-joined', role: meta.role });
        if (pm.presence && Object.keys(pm.presence).length) {
          this.send(ws, { type: 'presence', role: pm.role, presence: pm.presence });
        }
      }
      return;
    }

    if (!meta.joined || meta.replaced) return;

    if (m.type === 'rtc') {
      const data = m.data;
      if (!data || typeof data !== 'object' || Array.isArray(data)) return;
      if (JSON.stringify(data).length > MAX_RTC_BYTES) return;
      for (const [pw] of this.activePeers(ws)) {
        this.send(pw, { type: 'rtc', data });
      }
      return;
    }

    if (m.type !== 'presence') return;
    if (!m.presence || typeof m.presence !== 'object' || Array.isArray(m.presence)) return;
    // "__proto__" anahtarı nesnenin prototipini değiştirir: ne saklanır ne iletilir
    if (Object.prototype.hasOwnProperty.call(m.presence, '__proto__')) delete m.presence.__proto__;

    if (!meta.role && (m.presence.r === 'host' || m.presence.r === 'guest')) {
      const advertisedRole = m.presence.r;
      if (this.activePeers(ws).some(([, pm]) => pm.role === advertisedRole)) {
        this.send(ws, { type: 'error', code: 'role-taken' });
        try { ws.close(4001, 'role-taken'); } catch {}
        return;
      }
      meta.role = advertisedRole;
    }

    const nextPresence = { ...(meta.presence || {}) };
    for (const [k, v] of Object.entries(m.presence)) {
      if (v === null) delete nextPresence[k];
      else nextPresence[k] = v;
    }
    meta.presence = nextPresence;
    this.saveMeta(ws, meta);

    if (m.quiet === 1) return;
    for (const [pw] of this.activePeers(ws)) {
      this.send(pw, { type: 'presence', role: meta.role, presence: m.presence });
    }
  }

  handleDisconnect(ws) {
    if (this.closedNotified.has(ws)) return;
    this.closedNotified.add(ws);
    let was = null;
    try { was = ws.deserializeAttachment(); } catch {}
    if (!was || was.replaced || !was.joined) return;
    for (const [pw] of this.activePeers(ws)) {
      this.send(pw, { type: 'peer-left', role: was.role });
    }
  }

  async webSocketClose(ws, code, reason) {
    try {
      if (code >= 1000 && code < 5000 && ![1004, 1005, 1006, 1015].includes(code)) {
        ws.close(code, reason);
      } else {
        ws.close();
      }
    } catch {}
    this.handleDisconnect(ws);
  }

  async webSocketError(ws) {
    this.handleDisconnect(ws);
  }

  send(ws, obj) {
    try { ws.send(JSON.stringify(obj)); } catch {}
  }
}

async function getIceServers(env) {
  const now = Date.now();
  if (iceCache && now - iceCacheAt < 5 * 60 * 1000) return iceCache;
  if (!env.TURN_KEY_ID || !env.TURN_KEY_TOKEN) {
    return { iceServers: DEFAULT_STUN, turn: false };
  }
  try {
    const r = await fetch(
      `https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(env.TURN_KEY_ID)}/credentials/generate-ice-servers`,
      {
        method: 'POST',
        headers: {
          authorization: `Bearer ${env.TURN_KEY_TOKEN}`,
          'content-type': 'application/json'
        },
        body: JSON.stringify({ ttl: 14400 })
      }
    );
    if (r.ok) {
      const data = await r.json();
      if (data && Array.isArray(data.iceServers) && data.iceServers.length) {
        // Firefox 5+ adreste aday aramayı yavaşlatır: tek STUN + Cloudflare TURN'ün UDP/TCP 3478 ve TLS 443 adresleri
        const turnSrv = data.iceServers.find((s) => s.username) || data.iceServers[0];
        const urls = [].concat(turnSrv.urls || []).filter((u) => /^turn:[^?]+:3478\?transport=(udp|tcp)$|^turns:[^?]+:443\?transport=tcp$/.test(u));
        const merged = urls.length
          ? [{ urls: ['stun:stun.cloudflare.com:3478'] }, { urls, username: turnSrv.username, credential: turnSrv.credential }]
          : [...DEFAULT_STUN, ...data.iceServers];
        iceCache = { iceServers: merged, turn: true };
        iceCacheAt = now;
        return iceCache;
      }
    }
  } catch {}
  return { iceServers: DEFAULT_STUN, turn: false };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = { 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
    if (url.pathname === '/healthz') {
      const colo = request.cf && request.cf.colo ? String(request.cf.colo) : '';
      const hasTurn = Boolean(env.TURN_KEY_ID && env.TURN_KEY_TOKEN);
      return new Response(JSON.stringify({ ok: true, v: VERSION, edge: 'cf', colo, turn: hasTurn }), {
        headers: { ...cors, 'content-type': 'application/json' }
      });
    }
    if (url.pathname === '/ice') {
      const ice = await getIceServers(env);
      return new Response(JSON.stringify({ ok: true, turn: ice.turn, iceServers: ice.iceServers }), {
        headers: { 'access-control-allow-origin': '*', 'cache-control': 'public, max-age=300', 'content-type': 'application/json' }
      });
    }
    if (url.pathname === '/nearby') {
      return new Response(JSON.stringify({ ok: true, rooms: [] }), {
        headers: { ...cors, 'content-type': 'application/json' }
      });
    }
    if (request.headers.get('upgrade') === 'websocket') {
      const code = normalizeRoom(url.searchParams.get('room')) || 'lobby';
      const stub = env.MAZE_ROOM.getByName(code);
      return stub.fetch(request);
    }
    return new Response('Labirent relay (v3)', { headers: cors });
  }
};
