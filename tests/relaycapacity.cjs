'use strict';

const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const onlineDir = path.join(root, 'online');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function freePort() {
  return new Promise((resolve, reject) => {
    const socket = net.createServer();
    socket.once('error', reject);
    socket.listen(0, '127.0.0.1', () => {
      const port = socket.address().port;
      socket.close((error) => error ? reject(error) : resolve(port));
    });
  });
}

function waitForOpen(ws, timeout = 8000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('websocket-open-timeout')), timeout);
    ws.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
    ws.addEventListener('error', () => { clearTimeout(timer); reject(new Error('websocket-open-error')); }, { once: true });
  });
}

async function join(url, room, role) {
  const ws = new WebSocket(url);
  await waitForOpen(ws);
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { ws.close(); reject(new Error('join-timeout')); }, 8000);
    ws.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.type === 'joined') { clearTimeout(timer); resolve(ws); }
      if (message.type === 'error') { clearTimeout(timer); ws.close(); reject(new Error(message.code)); }
    });
    ws.send(JSON.stringify({ type: 'join', room, role }));
  });
}

async function rawOpen(url) {
  const ws = new WebSocket(url);
  await waitForOpen(ws);
  return ws;
}

async function health(url) {
  const response = await fetch(url);
  assert.equal(response.status, 200);
  return response.json();
}

async function main() {
  assert.equal(typeof WebSocket, 'function', 'Node.js WebSocket client is required');
  assert.ok(require.resolve('ws', { paths: [onlineDir] }), 'online/ws dependency must be installed');

  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const wsUrl = `ws://127.0.0.1:${port}`;
  const server = spawn(process.execPath, ['server.js'], {
    cwd: onlineDir,
    // Tek IP'den 1.000 bağlantı: IP başına sınırlar bu testte gevşetilir (ayrı testte sınanır)
    env: { ...process.env, PORT: String(port), MAX_ROOMS: '500', MAX_CLIENTS: '1002', MAX_PER_IP: '5000', JOINS_PER_MINUTE: '5000' },
    stdio: 'ignore'
  });
  const clients = [];
  try {
    let ready = false;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      try { ready = (await health(`${base}/healthz`)).ok === true; } catch {}
      if (ready) break;
      if (server.exitCode != null) throw new Error(`relay-exited-${server.exitCode}`);
      await sleep(100);
    }
    assert.ok(ready, 'relay health endpoint did not become ready');

    for (let start = 0; start < 500; start += 10) {
      const batch = [];
      for (let index = start; index < Math.min(start + 10, 500); index += 1) {
        const room = `load-${String(index).padStart(3, '0')}`;
        batch.push(join(wsUrl, room, 'host').then((ws) => { clients.push(ws); return ws; }));
      }
      const hosts = await Promise.all(batch);
      const guests = await Promise.all(hosts.map((_, offset) => {
        const room = `load-${String(start + offset).padStart(3, '0')}`;
        return join(wsUrl, room, 'guest').then((ws) => { clients.push(ws); return ws; });
      }));
      assert.equal(guests.length, hosts.length);
    }

    const state = await health(`${base}/healthz`);
    assert.deepEqual({ rooms: state.rooms, connections: state.connections, maxRooms: state.maxRooms }, {
      rooms: 500, connections: 1000, maxRooms: 500
    });

    await assert.rejects(join(wsUrl, 'load-500', 'host'), /server-full/);

    const idle = await Promise.all([rawOpen(wsUrl), rawOpen(wsUrl)]);
    clients.push(...idle);
    let connectionLimit = false;
    const overflow = new WebSocket(wsUrl);
    const overflowResult = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('connection-limit-timeout')), 8000);
      overflow.addEventListener('message', (event) => {
        const message = JSON.parse(event.data);
        if (message.type === 'error') { clearTimeout(timer); resolve(message.code); }
      });
      overflow.addEventListener('close', (event) => {
        if (!connectionLimit) { clearTimeout(timer); resolve(`closed-${event.code}`); }
      }, { once: true });
      overflow.addEventListener('error', () => {
        if (!connectionLimit) { clearTimeout(timer); reject(new Error('connection-limit-error')); }
      }, { once: true });
    });
    connectionLimit = overflowResult === 'server-full';
    overflow.close();
    assert.equal(overflowResult, 'server-full');

    for (const client of clients) client.close();
    const cleanupDeadline = Date.now() + 8000;
    let cleared = false;
    while (Date.now() < cleanupDeadline) {
      const current = await health(`${base}/healthz`);
      if (current.rooms === 0 && current.connections === 0) { cleared = true; break; }
      await sleep(100);
    }
    assert.ok(cleared, 'rooms/connections did not clear after disconnect');
    console.log('RELAYCAPACITY OK rooms=500 clients=1000 room-limit=server-full connection-limit=server-full cleanup=0');
  } finally {
    for (const client of clients) { try { client.close(); } catch {} }
    server.kill();
  }
}

main().catch((error) => {
  console.error('RELAYCAPACITY FAIL', error && error.stack || error);
  console.error('RELAYCAPACITY FAIL ' + (error && error.message || error)); // test_all son satırı okur
  process.exitCode = 1;
});
