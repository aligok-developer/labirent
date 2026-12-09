import http from 'node:http'; import { WebSocketServer } from 'ws';
const rooms=new Map(), port=Number(process.env.PORT||10000);
const server=http.createServer((req,res)=>{res.setHeader('access-control-allow-origin','*');if(req.url==='/healthz'){res.writeHead(200,{'content-type':'application/json'});return res.end('{"ok":true}');}res.writeHead(404);res.end('not found');});
const wss=new WebSocketServer({server});
setInterval(()=>{for(const ws of wss.clients)if(ws.readyState===1)ws.ping()},15000);
wss.on('connection',ws=>{let room=null;ws.on('message',raw=>{let m;try{m=JSON.parse(raw)}catch{return}if(m.type==='join'&&typeof m.room==='string'){room=m.room.slice(0,32);if(!rooms.has(room))rooms.set(room,new Set);const peers=rooms.get(room);if(peers.size>=2)return ws.send(JSON.stringify({type:'full'}));peers.add(ws);ws.send(JSON.stringify({type:'joined',count:peers.size}));for(const p of peers)if(p!==ws&&p.readyState===1)p.send(JSON.stringify({type:'peer-joined'}));return}if(!room)return;for(const p of rooms.get(room)||[])if(p!==ws&&p.readyState===1)p.send(JSON.stringify(m))});ws.on('close',()=>{if(room&&rooms.has(room)){const p=rooms.get(room);p.delete(ws);for(const x of p)if(x.readyState===1)x.send(JSON.stringify({type:'peer-left'}));if(!p.size)rooms.delete(room)}})});
server.listen(port,'0.0.0.0');
