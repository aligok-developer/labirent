// Labirent sıfır-uyku online aktarıcısı — Cloudflare Workers + Durable Objects (v3 uyumlu).
// Render ücretsiz planı 15 dk boşta uyuduğu için kesintisiz alternatif: 0 ms soğuk başlatma, ücretsiz kota (100 bin istek/gün).
// Kurulum: cd online && npx wrangler login && npx wrangler deploy
// Çıkan wss://<ad>.workers.dev adresini src/sa_online.js SIGNAL_URL içine yazıp yeniden derle.

export class MazeRoom {
  constructor(state) {
    this.state = state;
    this.peers = new Map(); // ws -> { role, pid, presence }
  }

  async fetch(request) {
    if (request.headers.get('upgrade') !== 'websocket') {
      return new Response('upgrade required', { status: 426 });
    }
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    const meta = { role: null, pid: null, presence: {} };
    this.peers.set(server, meta);

    server.addEventListener('message', (ev) => {
      let m;
      try { m = JSON.parse(ev.data); } catch { return; }
      if (!m || typeof m !== 'object') return;
      if (m.type === 'ping') {
        this.send(server, { type: 'pong', t: typeof m.t === 'number' ? m.t : 0, v: 3 });
        return;
      }
      if (m.type === 'join') {
        if (meta.joined) return this.send(server, { type: 'error', code: 'already-joined' });
        if (m.role != null && m.role !== 'host' && m.role !== 'guest') {
          return this.send(server, { type: 'error', code: 'invalid-role' });
        }
        const pid = typeof m.pid === 'string' && /^[a-z0-9]{8,40}$/i.test(m.pid) ? m.pid : null;
        if (pid && m.role) {
          for (const [pw, pm] of [...this.peers]) {
            if (pw !== server && pm.role === m.role && pm.pid === pid) {
              pm.replaced = true;
              this.peers.delete(pw);
              try { pw.close(4000, 'replaced'); } catch {}
            }
          }
        }
        const active = [...this.peers.entries()].filter(([w, p]) => w !== server && p.joined);
        if (!active.length && m.role === 'guest' && m.strict) {
          return this.send(server, { type: 'error', code: 'no-room' });
        }
        if (active.length >= 2) return this.send(server, { type: 'error', code: 'room-full' });
        if (m.role && active.some(([, p]) => p.role === m.role)) {
          return this.send(server, { type: 'error', code: 'role-taken' });
        }
        meta.joined = true;
        meta.role = m.role || null;
        meta.pid = pid;
        this.send(server, { type: 'joined', count: active.length + 1, v: 3 });
        for (const [pw, pm] of active) {
          this.send(server, { type: 'peer-joined', role: pm.role });
          this.send(pw, { type: 'peer-joined', role: meta.role });
          if (pm.presence && Object.keys(pm.presence).length) {
            this.send(server, { type: 'presence', role: pm.role, presence: pm.presence });
          }
        }
        return;
      }
      if (!meta.joined) return;
      if (m.type === 'rtc' && m.data && typeof m.data === 'object') {
        for (const [pw, pm] of this.peers) {
          if (pw !== server && pm.joined) this.send(pw, { type: 'rtc', data: m.data });
        }
        return;
      }
      if (m.type === 'presence' && m.presence && typeof m.presence === 'object' && !Array.isArray(m.presence)) {
        for (const [k, v] of Object.entries(m.presence)) {
          if (v === null) delete meta.presence[k];
          else meta.presence[k] = v;
        }
        if (m.quiet === 1) return;
        for (const [pw, pm] of this.peers) {
          if (pw !== server && pm.joined) this.send(pw, { type: 'presence', role: meta.role, presence: m.presence });
        }
      }
    });

    const onClose = () => {
      const was = this.peers.get(server);
      this.peers.delete(server);
      if (!was || was.replaced || !was.joined) return;
      for (const [pw, pm] of this.peers) {
        if (pm.joined) this.send(pw, { type: 'peer-left', role: was.role });
      }
    };
    server.addEventListener('close', onClose);
    server.addEventListener('error', onClose);

    return new Response(null, { status: 101, webSocket: client });
  }

  send(ws, obj) {
    try { ws.send(JSON.stringify(obj)); } catch {}
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = { 'access-control-allow-origin': '*', 'cache-control': 'no-store' };
    if (url.pathname === '/healthz') {
      return new Response(JSON.stringify({ ok: true, v: 3, edge: 'cf' }), {
        headers: { ...cors, 'content-type': 'application/json' }
      });
    }
    if (url.pathname === '/nearby') {
      return new Response(JSON.stringify({ ok: true, rooms: [] }), {
        headers: { ...cors, 'content-type': 'application/json' }
      });
    }
    if (request.headers.get('upgrade') === 'websocket') {
      // İlk join mesajını oda adına göre yönlendirmek için: istemci ?room= veya varsayılan eşleyici;
      // şimdilik oda kodu URL sorgusunda yoksa tek yönlendirici üzerinden değil doğrudan oda adına yönlendirilir.
      const code = (url.searchParams.get('room') || 'lobby').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 32) || 'lobby';
      const id = env.MAZE_ROOM.idFromName(code);
      return env.MAZE_ROOM.get(id).fetch(request);
    }
    return new Response('Labirent relay (v3)', { headers: cors });
  }
};
