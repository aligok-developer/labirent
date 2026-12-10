'use strict';
// Relay yük ölçümü (Faz L1): N oda × 2 oyuncu, gerçekçi ileti hızlarıyla sunucunun CPU payını ölçer.
// Kullanım: node tools/relay_yuk_olc.cjs <oda> <mod: relay|p2p> [saniye]
// relay: ev sahibi 8/sn (~400 B), misafir 4/sn (~100 B) — her ileti karşıya iletilir.
// p2p  : doğrudan bağlı oyuncular sunucuya yalnız kayıt yamaları (quiet) yollar: 1,7/sn, iletilmez.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
const ROOT = path.resolve(__dirname, '..');
const rooms = Number(process.argv[2] || 100), mode = process.argv[3] || 'relay', secs = Number(process.argv[4] || 10);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const cpu = (pid) => { const f = fs.readFileSync(`/proc/${pid}/stat`, 'utf8').split(') ')[1].split(' '); return (Number(f[11]) + Number(f[12])) / 100; };
async function main() {
  const port = await freePort();
  const srv = spawn(process.execPath, ['server.js'], { cwd: path.join(ROOT, 'online'), stdio: 'ignore', env: { ...process.env, PORT: String(port), MAX_PER_IP: '100000', JOINS_PER_MINUTE: '100000', MAX_ROOMS: '100000', MAX_CLIENTS: '200000' } });
  for (let i = 0; i < 50; i++) { try { if ((await (await fetch(`http://127.0.0.1:${port}/healthz`)).json()).ok) break; } catch {} await sleep(100); }
  const socks = []; let rx = 0;
  const open = (room, role) => new Promise((res, rej) => {
    const ws = new WebSocket(`ws://127.0.0.1:${port}`);
    ws.onopen = () => ws.send(JSON.stringify({ type: 'join', room, role }));
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.type === 'joined') res(ws); else if (m.type === 'presence') rx++; };
    ws.onerror = rej; socks.push(ws);
  });
  for (let r = 0; r < rooms; r++) { await open('kl-l' + r, 'host'); await open('kl-l' + r, 'guest'); }
  const big = { st: 'x'.repeat(380) }, small = { in: 'y'.repeat(80) };
  const timers = [];
  socks.forEach((ws, i) => {
    const host = i % 2 === 0;
    const hz = mode === 'p2p' ? 1.7 : (host ? 8 : 4);
    const body = host ? big : small;
    const msg = JSON.stringify(mode === 'p2p' ? { type: 'presence', presence: body, quiet: 1 } : { type: 'presence', presence: body });
    setTimeout(() => timers.push(setInterval(() => { if (ws.readyState === 1) ws.send(msg); }, 1000 / hz)), Math.random() * 1000);
  });
  await sleep(1500);
  const c0 = cpu(srv.pid), t0 = Date.now(); rx = 0;
  await sleep(secs * 1000);
  const used = cpu(srv.pid) - c0, wall = (Date.now() - t0) / 1000;
  const share = used / wall;
  timers.forEach(clearInterval); socks.forEach((w) => { try { w.close(); } catch {} }); srv.kill();
  const perRoom = share / rooms;
  console.log(JSON.stringify({ mode, rooms, cpu_share: +share.toFixed(3), cpu_per_room: +perRoom.toFixed(5), delivered_per_s: Math.round(rx / wall),
    est_rooms_at_0_1_cpu_70pct: Math.floor(0.07 / perRoom), est_rooms_at_1_cpu_70pct: Math.floor(0.7 / perRoom) }));
}
main().catch((e) => { console.error(e); process.exit(1); });
