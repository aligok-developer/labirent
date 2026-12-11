'use strict';
// Online relay protokol testi: yanlış kod, yeniden bağlanan oyuncunun eski soketin yerine geçmesi,
// ping/pong, yama iletimi, eski istemci uyumu, saklanan durum boyutu sınırı, ileti hız sınırı ve IP başına bağlantı sınırı.
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');

const onlineDir = path.join(path.resolve(__dirname, '..'), 'online');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => resolve(p)); });
  });
}
function client(url) {
  const ws = new WebSocket(url);
  ws.inbox = [];
  ws.addEventListener('message', (e) => ws.inbox.push(JSON.parse(e.data)));
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('open-timeout')), 5000);
    ws.addEventListener('open', () => { clearTimeout(t); resolve(ws); }, { once: true });
    ws.addEventListener('error', () => { clearTimeout(t); reject(new Error('open-error')); }, { once: true });
  });
}
async function waitFor(ws, pred, ms = 4000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const i = ws.inbox.findIndex(pred);
    if (i >= 0) return ws.inbox.splice(i, 1)[0];
    await sleep(20);
  }
  throw new Error('wait-timeout');
}
async function join(url, room, role, extra = {}) {
  const ws = await client(url);
  ws.send(JSON.stringify({ type: 'join', room, role, ...extra }));
  const m = await waitFor(ws, (x) => x.type === 'joined' || x.type === 'error');
  if (m.type === 'error') { ws.close(); throw new Error(m.code); }
  return ws;
}

async function main() {
  const port = await freePort();
  const url = `ws://127.0.0.1:${port}`;
  const server = spawn(process.execPath, ['server.js'], {
    cwd: onlineDir, stdio: 'ignore',
    env: { ...process.env, PORT: String(port), MAX_PER_IP: '12', JOINS_PER_MINUTE: '1000', MSG_RATE: '20', MSG_BURST: '30' }
  });
  const all = [];
  try {
    for (let i = 0; i < 80; i += 1) { try { if ((await (await fetch(`http://127.0.0.1:${port}/healthz`)).json()).ok) break; } catch {} await sleep(100); }

    // 1) Yanlış kod: yeni misafir "no-room" alır; eski istemci (strict yok) eskisi gibi bekler
    await assert.rejects(join(url, 'kl-zzzz', 'guest', { strict: 1, pid: 'guestpid0001' }), /no-room/);
    const legacy = await join(url, 'kl-yyyy', 'guest'); all.push(legacy);
    legacy.close();

    // 2) Ping/pong
    const host = await join(url, 'kl-abcd', 'host', { pid: 'hostpid00001' }); all.push(host);
    host.send(JSON.stringify({ type: 'ping', t: 123 }));
    const pong = await waitFor(host, (x) => x.type === 'pong');
    assert.equal(pong.t, 123);

    // 3) Yama iletimi: misafir yalnız değişen alanı alır, geç katılan tam durumu alır
    host.send(JSON.stringify({ type: 'presence', presence: { kl: 1, r: 'host', code: 'ABCD', lv: { n: 3 } } }));
    await sleep(100);
    const guest = await join(url, 'kl-abcd', 'guest', { strict: 1, pid: 'guestpid0002' }); all.push(guest);
    const fullP = await waitFor(guest, (x) => x.type === 'presence');
    assert.deepEqual(fullP.presence, { kl: 1, r: 'host', code: 'ABCD', lv: { n: 3 } });
    host.send(JSON.stringify({ type: 'presence', presence: { st: { n: 1 } } }));
    const patch = await waitFor(guest, (x) => x.type === 'presence');
    assert.deepEqual(patch.presence, { st: { n: 1 } }, 'yalnız yama iletilmeli');

    // 3b) v3: WebRTC sinyali yalnız odadaki diğer oyuncuya iletilir; quiet yama saklanır ama iletilmez
    assert.equal(pong.v, 3, 'sunucu sürümü 3 olmalı');
    host.send(JSON.stringify({ type: 'rtc', data: { sdp: { type: 'offer', sdp: 'v=0' } } }));
    const sig = await waitFor(guest, (x) => x.type === 'rtc');
    assert.deepEqual(sig.data, { sdp: { type: 'offer', sdp: 'v=0' } });
    host.send(JSON.stringify({ type: 'rtc', data: { c: 'x'.repeat(20000) } }));
    host.send(JSON.stringify({ type: 'presence', presence: { q: 7, _s: 99 }, quiet: 1 }));
    await sleep(250);
    assert.ok(!guest.inbox.some((x) => x.type === 'rtc' || (x.type === 'presence' && x.presence.q === 7)), 'büyük sinyal ve quiet yama iletilmemeli');
    const qh = await join(url, 'kl-qqqq', 'host', { pid: 'qhostpid0001' }); all.push(qh);
    qh.send(JSON.stringify({ type: 'presence', presence: { kl: 1, q: 7 }, quiet: 1 }));
    await sleep(100);
    const late = await join(url, 'kl-qqqq', 'guest', { strict: 1, pid: 'qguestpid001' }); all.push(late);
    const stored = await waitFor(late, (x) => x.type === 'presence');
    assert.equal(stored.presence.q, 7, 'quiet yama sonradan katılana tam durumda gelmeli');
    late.close(); qh.close(); await sleep(100);

    // 3c) Saklanan durum sınırlı (64 KB): sınırı aşan yama ne saklanır ne iletilir, gönderene hata döner;
    //     anahtar silinince yer açılır. "__proto__" anahtarı saklanmaz ve iletilmez. (Ayrı oda.)
    const big = 'x'.repeat(25000);
    const sh = await join(url, 'kl-size', 'host', { pid: 'sizehost0001' }); all.push(sh);
    const sg = await join(url, 'kl-size', 'guest', { strict: 1, pid: 'sizeguest001' }); all.push(sg);
    for (const key of ['b1', 'b2', 'b3']) sh.send(JSON.stringify({ type: 'presence', presence: { [key]: big } }));
    await waitFor(sh, (x) => x.type === 'error' && x.code === 'presence-too-large');
    await sleep(200);
    const bigKeys = sg.inbox.filter((x) => x.type === 'presence').map((x) => Object.keys(x.presence).join(','));
    assert.deepEqual(bigKeys, ['b1', 'b2'], 'sınırı aşan yama iletilmemeli');
    sh.send(JSON.stringify({ type: 'presence', presence: { b1: null, b2: null } }));
    sh.send(JSON.stringify({ type: 'presence', presence: { b3: big } }));
    await waitFor(sg, (x) => x.type === 'presence' && typeof x.presence.b3 === 'string');
    sh.send('{"type":"presence","presence":{"__proto__":{"polluted":1},"pp":1,"b3":null}}');
    const pp = await waitFor(sg, (x) => x.type === 'presence' && x.presence.pp === 1);
    assert.ok(!Object.prototype.hasOwnProperty.call(pp.presence, '__proto__'), '__proto__ iletilmemeli');
    const sg2 = await join(url, 'kl-size', 'guest', { pid: 'sizeguest001' }); all.push(sg2);
    const full2 = await waitFor(sg2, (x) => x.type === 'presence');
    assert.ok(full2.presence.pp === 1 && !('b1' in full2.presence) && !('b3' in full2.presence) && !Object.prototype.hasOwnProperty.call(full2.presence, '__proto__'), 'saklanan durum temiz olmalı');
    sg2.close(); sh.close(); await sleep(150);

    // 4) Aynı oyuncu yeniden bağlanır (eski soket henüz kapanmadı): eskisinin yerine geçer, partnere "ayrıldı" gitmez
    guest.inbox.length = 0;
    const host2 = await join(url, 'kl-abcd', 'host', { pid: 'hostpid00001' }); all.push(host2);
    await sleep(300);
    assert.ok(!guest.inbox.some((x) => x.type === 'peer-left'), 'yer değiştirmede peer-left gitmemeli');
    assert.ok(guest.inbox.some((x) => x.type === 'peer-joined'), 'partner yeni soketi görmeli');
    host2.send(JSON.stringify({ type: 'presence', presence: { st: { n: 2 } } }));
    const p2 = await waitFor(guest, (x) => x.type === 'presence' && x.presence.st && x.presence.st.n === 2);
    assert.ok(p2);
    // Başka pid ile aynı rol: reddedilir
    await assert.rejects(join(url, 'kl-abcd', 'host', { pid: 'intruder0001' }), /role-taken|room-full/);

    // 5) Hız sınırı: kısa sürede 200 ileti → çoğu düşer
    guest.inbox.length = 0;
    for (let i = 0; i < 200; i += 1) host2.send(JSON.stringify({ type: 'presence', presence: { x: i } }));
    await sleep(600);
    const got = guest.inbox.filter((x) => x.type === 'presence').length;
    assert.ok(got < 60 && got > 10, `hız sınırı uygulanmalı (gelen ${got})`);

    // 5b) Aynı ağdaki odalar: bekleyen oda listelenir; aynı IP'den 3'ten fazla oda varsa (paylaşılan ağ) hiç listelenmez
    const near = async () => (await (await fetch(`http://127.0.0.1:${port}/nearby`)).json()).rooms;
    const lone = await join(url, 'kl-near', 'host', { pid: 'nearhost0001' }); all.push(lone);
    lone.send(JSON.stringify({ type: 'presence', presence: { kl: 1, r: 'host', code: 'NEAR', ch: 'gunes' } }));
    await sleep(150);
    assert.deepEqual(await near(), [{ code: 'NEAR', ch: 'gunes' }]);
    const many = [];
    for (const c of ['NRA1', 'NRA2', 'NRA3']) {
      const w = await join(url, 'kl-' + c.toLowerCase(), 'host', { pid: 'nearhost' + c }); many.push(w); all.push(w);
      w.send(JSON.stringify({ type: 'presence', presence: { kl: 1, r: 'host', code: c, ch: 'bulut' } }));
    }
    await sleep(150);
    assert.deepEqual(await near(), [], 'paylaşılan ağda oda listesi gizlenmeli');
    for (const w of many) w.close();
    lone.close();
    await sleep(200);

    // 6) IP başına bağlantı sınırı (12): fazlası reddedilir
    const extra = [];
    let refused = 0;
    for (let i = 0; i < 14; i += 1) {
      try { extra.push(await client(url)); } catch { refused += 1; }
    }
    all.push(...extra);
    assert.ok(refused >= 1, 'IP sınırı aşılınca bağlantı reddedilmeli');

    console.log('RELAYPROTOCOL OK no-room=1 pong=1 patch=1 rtc=1 quiet=1 size-cap=1 proto=1 replace=1 nearby=1 rate=' + got + ' ip-refused=' + refused);
  } finally {
    for (const c of all) { try { c.close(); } catch {} }
    server.kill();
  }
}
main().catch((e) => { console.error('RELAYPROTOCOL FAIL', e && e.stack || e); process.exitCode = 1; });
