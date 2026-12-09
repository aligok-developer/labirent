import http from 'node:http';
import { WebSocketServer } from 'ws';

const rooms = new Map();
const port = Number(process.env.PORT || 10000);
const OPEN = 1;

function send(ws, message) {
  if (ws.readyState === OPEN) ws.send(JSON.stringify(message));
}

function mergePresence(previous, patch) {
  const next = { ...previous };
  for (const [key, value] of Object.entries(patch)) {
    if (value === null) delete next[key];
    else next[key] = value;
  }
  return next;
}

const server = http.createServer((req, res) => {
  res.setHeader('access-control-allow-origin', '*');
  if (req.url === '/healthz') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end('{"ok":true}');
  }
  res.writeHead(404);
  res.end('not found');
});

const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 });

// Mark dead peers so a dropped browser cannot permanently consume a room slot.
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

wss.on('connection', (ws) => {
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('error', () => {});

  ws.on('message', (raw) => {
    let message;
    try { message = JSON.parse(raw); } catch { return; }

    if (message.type === 'join') {
      if (ws.roomName) return send(ws, { type: 'error', code: 'already-joined' });
      if (typeof message.room !== 'string' || !/^[a-z0-9-]{1,32}$/i.test(message.room)) {
        return send(ws, { type: 'error', code: 'invalid-room' });
      }
      if (message.role != null && message.role !== 'host' && message.role !== 'guest') {
        return send(ws, { type: 'error', code: 'invalid-role' });
      }

      const roomName = message.room.toLowerCase();
      let room = rooms.get(roomName);
      if (!room) {
        room = { peers: new Set(), presence: new Map() };
        rooms.set(roomName, room);
      }
      if (room.peers.size >= 2) return send(ws, { type: 'error', code: 'room-full' });
      if (message.role && [...room.peers].some((peer) => peer.role === message.role)) {
        return send(ws, { type: 'error', code: 'role-taken' });
      }

      ws.roomName = roomName;
      ws.role = message.role || null;
      room.peers.add(ws);
      room.presence.set(ws, {});
      send(ws, { type: 'joined', count: room.peers.size });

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

    if (message.type !== 'presence' || !ws.roomName) return;
    if (!message.presence || typeof message.presence !== 'object' || Array.isArray(message.presence)) return;

    const room = rooms.get(ws.roomName);
    if (!room || !room.peers.has(ws)) return;
    if (!ws.role && (message.presence.r === 'host' || message.presence.r === 'guest')) {
      const advertisedRole = message.presence.r;
      if ([...room.peers].some((peer) => peer !== ws && peer.role === advertisedRole)) {
        send(ws, { type: 'error', code: 'role-taken' });
        ws.close(4001, 'role-taken');
        return;
      }
      ws.role = advertisedRole;
    }
    const presence = mergePresence(room.presence.get(ws) || {}, message.presence);
    room.presence.set(ws, presence);
    for (const peer of room.peers) {
      if (peer !== ws) send(peer, { type: 'presence', role: ws.role, presence });
    }
  });

  ws.on('close', () => {
    const room = rooms.get(ws.roomName);
    if (!room) return;
    room.peers.delete(ws);
    room.presence.delete(ws);
    for (const peer of room.peers) send(peer, { type: 'peer-left', role: ws.role });
    if (!room.peers.size) rooms.delete(ws.roomName);
  });
});

server.listen(port, '0.0.0.0');
