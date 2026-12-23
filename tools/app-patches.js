// Oyun mantığı yamaları: React bileşeni ve motor istemcisi.
module.exports = function appPatches(rep) {
  // ---- Bulmacalar: 6 bulmacanın iddiası yanlıştı (mat yok / yasa dışı konum), 1'i kazanç sağlamıyordu
  const pz = (oldFen, oldSol, fen, sol, l) => rep('fen:`' + oldFen + '`,solution:' + oldSol, 'fen:`' + fen + '`,solution:' + sol, 'bulmaca ' + l);
  pz('6rk/5Npp/8/8/8/8/5PPP/6K1 w - - 0 1', '[{from:`f7`,to:`h6`}]', '6rk/6pp/8/6N1/8/8/5PPP/6K1 w - - 0 1', '[{from:`g5`,to:`f7`}]', 'p3');
  pz('r3k2r/ppp2ppp/2n5/3q4/3P4/3B4/PPP2PPP/R2Q1RK1 b kq - 0 1', '[{from:`d5`,to:`g2`}]', '6k1/5ppp/8/3q4/8/7b/5P1P/R5K1 b - - 0 1', '[{from:`d5`,to:`g2`}]', 'p4');
  pz('r1b2rk1/pp3ppp/2p5/8/2B5/4Q3/PPP2PPP/R4RK1 w - - 0 1', '[{from:`c4`,to:`f7`},{from:`f8`,to:`f7`},{from:`e3`,to:`e8`}]', 'r4r1k/6pp/7N/3Q4/8/8/5PPP/6K1 w - - 0 1', '[{from:`d5`,to:`g8`},{from:`f8`,to:`g8`},{from:`h6`,to:`f7`}]', 'p6');
  pz('r3k3/ppp2ppp/8/8/3N4/8/PPP2PPP/4K3 w - - 0 1', '[{from:`d4`,to:`b5`}]', 'r3k3/pp3ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1', '[{from:`d5`,to:`c7`}]', 'p7');
  pz('5rk1/5ppp/8/8/8/8/1R3PPP/3R2K1 w - - 0 1', '[{from:`b2`,to:`b8`},{from:`f8`,to:`b8`},{from:`d1`,to:`d8`}]', 'r5k1/5ppp/8/8/8/8/4RPPP/4R1K1 w - - 0 1', '[{from:`e2`,to:`e8`},{from:`a8`,to:`e8`},{from:`e1`,to:`e8`}]', 'p8');
  pz('6k1/4P3/5K2/8/8/8/8/8 w - - 0 1', '[{from:`e7`,to:`e8`,promotion:`q`}]', '6k1/4Pppp/8/8/8/8/8/6K1 w - - 0 1', '[{from:`e7`,to:`e8`,promotion:`q`}]', 'p9');
  pz('5rk1/5ppp/8/3B4/8/5Q2/5PPP/6K1 w - - 0 1', '[{from:`f3`,to:`f7`}]', 'r4rk1/5pp1/8/8/7Q/3B4/5PPP/6K1 w - - 0 1', '[{from:`h4`,to:`h7`}]', 'p10');
  // Bulmaca cevabı: çarpışma animasyonunu bekler; bu sırada başka bulmacaya geçildiyse oynanmaz
  rep('window.setTimeout(()=>{let r=n.move({from:t.from,to:t.to,promotion:t.promotion});',
    'window.setTimeout(async()=>{for(;Date.now()<(window.__animBusyUntil||0);)await new Promise(e=>setTimeout(e,80));if(_.current!==n)return;let r=n.move({from:t.from,to:t.to,promotion:t.promotion});', 'bulmaca cevabı');

  // ---- Motor istemcisi: hata/zaman aşımında bekleyen istekler {failed:true} ile çözülür, worker yenilenir
  rep('getWorker(){return this.worker||(', 'fail(e){console.warn(`Motor yeniden başlatılıyor:`,e);try{this.worker?.terminate()}catch{}this.worker=null;let t=[...this.pending.values()];this.pending.clear();for(let e of t)e.resolve({failed:!0})}getWorker(){return this.worker||(', 'motor kurtarma');
  rep('{type:`module`}),this.worker.onmessage=', '{type:`module`}),this.worker.onerror=e=>this.fail(e.message),this.worker.onmessageerror=()=>this.fail(`mesaj`),this.worker.onmessage=', 'motor onerror');
  rep('computeMove(e,t){let n=++this.reqId;return new Promise(r=>{this.pending.set(n,{resolve:r}),this.getWorker().postMessage({id:n,fen:e,level:t,kind:`move`})})}',
    'computeMove(e,t,i){let n=++this.reqId;return new Promise(r=>{let a=setTimeout(()=>this.pending.has(n)&&this.fail(`zaman aşımı`),12e3);this.pending.set(n,{resolve:e=>{clearTimeout(a),r(e)}});try{this.getWorker().postMessage({id:n,fen:e,level:t,kind:`move`,history:i})}catch(e){this.fail(e)}})}', 'hamle isteği');
  // Yapay zekâ: konum geçmişi gönderilir (tekrar algısı), duello biter bitmez oynar, motor cevap veremezse yasal hamle
  rep('let n=await Ll.computeMove(t,te);', 'let n=await Ll.computeMove(t,te,[Vl,...x.map(e=>e.fen)].slice(0,-1).slice(-100));', 'geçmiş');
  rep('n&&_.current.fen()===t&&_n(n.from,n.to,n.promotion)',
    'n&&_.current.fen()===t&&((n.failed?0:_n(n.from,n.to,n.promotion))||(n=_.current.moves({verbose:!0}).sort((e,t)=>(t.captured?1:0)-(e.captured?1:0))[0])&&_n(n.from,n.to,n.promotion))', 'yedek hamle');
  rep('ee(!1),t&&(A(t),', 'ee(!1),t&&!t.failed&&(A(t),', 'ipucu hatası');
  rep('!e&&t&&ht(t)', '!e&&t&&!t.failed&&ht(t)', 'puan hatası');
  rep('r=await new Promise(r=>{this.pending.set(n,{resolve:r}),this.getWorker().postMessage({id:n,fens:e,sans:t,kind:`analyze`})});return', 'r=await new Promise(r=>{this.pending.set(n,{resolve:r}),this.getWorker().postMessage({id:n,fens:e,sans:t,kind:`analyze`})});if(!Array.isArray(r))throw Error(`analiz kesildi`);return', 'analiz hatası');

  // ---- Yinele (redo): _n listeyi sildiği için yalnızca bir kez çalışıyordu
  rep('let e=v.current.pop();e&&_n(e.from,e.to,e.promotion)}',
    'Ll.cancelAll(),ee(!1);let e=v.current.slice(),t=M===`ai`&&_.current.turn()===P&&e.length>1?2:1;for(;t-- >0&&e.length;){let t=e.pop();if(!_n(t.from,t.to,t.promotion))break}v.current=e}', 'yinele');

  // ---- Süre bitti ama rakipte yalnızca şah varsa berabere (FIDE 6.9)
  const bare = c => '_.current.board().flat().filter(e=>e&&e.color===`' + c + '`).length<2';
  rep('t===0&&gn(`black`,`timeout`)', 't===0&&(' + bare('b') + '?gn(`draw`,`insufficient`):gn(`black`,`timeout`))', 'süre beyaz');
  rep('t===0&&gn(`white`,`timeout`)', 't===0&&(' + bare('w') + '?gn(`draw`,`insufficient`):gn(`white`,`timeout`))', 'süre siyah');
  // Uygulama arka plandayken saat durur
  rep('if(Date.now()<(window.__animBusyUntil||0))return;_.current.turn()', 'if(document.hidden||Date.now()<(window.__animBusyUntil||0))return;_.current.turn()', 'arka plan saati');

  // ---- Sunucusuz sürüm: sunucu isteyen paneller açılmaz, durum dürüstçe söylenir
  rep('login:a,refreshProfile:o}=Ml()', 'login:stA0,refreshProfile:o}=Ml()', 'giriş adı');
  rep('toggleDrawer:f,', 'toggleDrawer:stF0,', 'panel adı');
  rep('_=U.useRef(new mi),v=U.useRef([]),',
    'stA1=()=>h(t.language.startsWith(`tr`)?`Giriş, çevrimiçi oyun, geçmiş ve sıralama sunucu gerektirir; bu sürümde yok.`:`Sign-in, online play, history and rankings need a server; not available in this version.`,`info`),' +
    'a=()=>window.__STATIC_BUILD?stA1():stA0(),f=e=>window.__STATIC_BUILD&&/^(lobby|history|leaderboard|profile)$/.test(e)?stA1():stF0(e),_=U.useRef(new mi),v=U.useRef([]),', 'sunucusuz sürüm');
  rep('activeDrawer:`none`,dockCollapsed:!1', 'activeDrawer:`none`,dockCollapsed:window.innerHeight<560', 'yatay telefonda panel');
  rep('path:`/socket.io`,', 'path:`/socket.io`,autoConnect:!window.__STATIC_BUILD,', 'soket');

  // ---- Kaydet / devam et, seviye hatırlama, ayar paneli ve geri tuşu köprüsü
  rep('[te,ne]=U.useState(7)', '[te,ne]=U.useState(()=>{try{let e=+window.localStorage.getItem(`chess_ai_level`);return e>=1&&e<=20?e:7}catch{return 7}})', 'seviye');
  rep('let _r=Nl[I].initialTime<=0', fsnip('session.js') + 'let _r=Nl[I].initialTime<=0', 'oturum');
};
const fsnip = f => require('fs').readFileSync(`${__dirname}/${f}`, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n');
