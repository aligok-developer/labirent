window.__klPreferClaudeRoom = true; // testler sahte claude odasını kullansın, gerçek relay yoklanmasın
(function(){
  const myId = Math.random().toString(36).slice(2);
  function makeRoom(name){
    const ch = new BroadcastChannel('mock-'+name);
    const peers = {}; let pres = {}; const subs = [];
    const emit = () => { const list = Object.values(peers).map(p=>({presence:p, kind:'viewer', sameTab:false})); subs.forEach(cb=>{ try{cb({peers:list});}catch(e){console.error(e);} }); };
    ch.onmessage = (e) => { const m=e.data; if(m.id===myId) return; if(m.t==='hello'){ ch.postMessage({t:'p',id:myId,p:pres}); } if(m.t==='p'){ peers[m.id]=m.p; try{ const s=m.p&&m.p.st?JSON.stringify(m.p.st).length:0; window.__maxSt=Math.max(window.__maxSt||0,s);}catch(e){} emit(); } if(m.t==='bye'){ delete peers[m.id]; emit(); } };
    const room = {
      onPeers(cb){ subs.push(cb); setTimeout(emit,0); return ()=>{}; },
      presence(patch){ pres = Object.assign({}, pres, JSON.parse(JSON.stringify(patch))); ch.postMessage({t:'p',id:myId,p:pres}); return Promise.resolve(); },
      join(n){ return Promise.resolve(makeRoom(n)); },
      leave(){ ch.postMessage({t:'bye',id:myId}); return Promise.resolve(); }
    };
    ch.postMessage({t:'hello',id:myId});
    return room;
  }
  window.claude = { use: (n)=> Promise.resolve(makeRoom('lobby')) };
})();
