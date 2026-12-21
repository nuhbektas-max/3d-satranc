// Kullanım: node apply.js <girdi index.js> <çıktı index.js>
const fs = require('fs');
let s = fs.readFileSync(process.argv[2], 'utf8');
const rep = (a, b, label) => {
  const n = s.split(a).length - 1;
  if (n !== 1) throw new Error(`${label}: ${n} eşleşme (1 bekleniyordu)`);
  s = s.replace(a, () => b);
};
const min2 = f => fs.readFileSync(__dirname + '/' + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n');
const min = f => fs.readFileSync(__dirname + '/' + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '');

// 1) Taş alma animasyonu -> düello
const capStart = '}else if(r<.56){let t=mC(r/.56);';
const capEnd = 'r>=1&&(n.defenderRig&&=';
const a = s.indexOf(capStart), b = s.indexOf(capEnd);
if (a < 0 || b < a || s.indexOf(capStart, a + 1) >= 0) throw new Error('düello bloğu bulunamadı');
s = s.slice(0, a) + min('duel.js') + s.slice(b);

// 2) Düello süresi 3.6 sn + diğer sistemlere "animasyon sürüyor" bilgisi
rep('y=i?Math.min(1.55,Math.max(1.08,.85+f*.14)):', 'y=i?(window.__animBusyUntil=Date.now()+15000,3.6):', 'süre');
rep('_=i?Math.min(.62,f*.48):0', '_=i?Math.min(.7,f*.5):0', 'mesafe');

// 2b) Düello animasyonu gerçekten bittiğinde kilidi aç
rep('r>=1&&(n.defenderRig&&=', 'r>=1&&(n.isCapture&&(window.__animBusyUntil=Date.now()+150),n.defenderRig&&=', 'kilit açma');

// 3) Düello sırasında: yapay zeka bekler, tıklama yok, saat durur
rep('let n=await Ll.computeMove(t,te);e||(',
    'let n=await Ll.computeMove(t,te);for(;!e&&Date.now()<(window.__animBusyUntil||0);)await new Promise(r=>setTimeout(r,100));e||(', 'yapay zeka bekleme');
rep('let vn=U.useCallback(e=>{if(he||!tn||j)return;',
    'let vn=U.useCallback(e=>{if(he||!tn||j||Date.now()<(window.__animBusyUntil||0))return;', 'tıklama kilidi');
rep('let e=window.setInterval(()=>{_.current.turn()===`w`?',
    'let e=window.setInterval(()=>{if(Date.now()<(window.__animBusyUntil||0))return;_.current.turn()===`w`?', 'saat');

// 4) Daha gerçekçi görünüm: yuvarlatılmış kutular, daha pürüzsüz geometri
const roundedBox = '(()=>{let g=new x0(1,1,1,6,6,6),P=g.attributes.position,N=g.attributes.normal,v=new q,c=new q,R=.22;for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k),c.set(Math.max(-.5+R,Math.min(.5-R,v.x)),Math.max(-.5+R,Math.min(.5-R,v.y)),Math.max(-.5+R,Math.min(.5-R,v.z)));let d=v.clone().sub(c);d.lengthSq()>1e-12&&(d.normalize(),P.setXYZ(k,c.x+d.x*R,c.y+d.y*R,c.z+d.z*R),N.setXYZ(k,d.x,d.y,d.z))}return g})()';
rep('let e=new x0(1,1,1),t=new C0(1,1,1,14),n=new p2(1,14,12),r=new w0(1,1,12),i=new m2(1,.14,8,20),a=new S0(.5,1,6,12)',
    `let e=${roundedBox},t=new C0(1,1,1,30),n=new p2(1,30,22),r=new w0(1,1,28),i=new m2(1,.14,12,40),a=new S0(.5,1,8,24)`, 'geometri');

// 5) Kumaş (pelerin) malzemesi, ışık, gölge, yansıma
rep('o=new E2({color:new J(`#2B4C7E`),roughness:.78,metalness:.04,side:2})',
    'o=new e4({color:new J(`#2B4C7E`),roughness:.72,metalness:0,sheen:.3,sheenRoughness:.6,sheenColor:new J(`#8C93A3`),side:2})', 'beyaz pelerin');
rep('u=new E2({color:new J(`#7C1F26`),roughness:.78,metalness:.04,side:2})',
    'u=new e4({color:new J(`#7C1F26`),roughness:.72,metalness:0,sheen:.3,sheenRoughness:.6,sheenColor:new J(`#8A5A5A`),side:2})', 'siyah pelerin');
rep('te.shadow.mapSize.set(1024,1024)', 'te.shadow.mapSize.set(s?1024:2048,s?1024:2048),te.shadow.radius=3', 'gölge');
rep('c.environmentIntensity=.48', 'c.environmentIntensity=.85', 'yansıma');


// 6) Klasik Staunton takımı (varsayılan). Karakter takımına dönmek için: localStorage.chess_style='character'
rep('function eC(e,t,n,r){let i;return i=e===`n`?wS(t,n,r)', min2('staunton.js')+'function eC(e,t,n,r){let i;return i=(window.localStorage?.getItem(`chess_style`)!==`character`)?stK(e,t,n,r):e===`n`?wS(t,n,r)', 'staunton kancası');
// Staunton için hareket/poz fonksiyonları
rep('function tC(e,t){let n=t+e.phase;', 'function tC(e,t){if(e.stau){e.body.position.y=0;return}let n=t+e.phase;', 'tC');
rep('function nC(e,t){let n=t+e.phase,r=Math.sin(n*3.8)*.025;', 'function nC(e,t){if(e.stau){e.body.position.y=.07+Math.sin((t+e.phase)*4)*.018;e.body.rotation.x=0;return}let n=t+e.phase,r=Math.sin(n*3.8)*.025;', 'nC');
rep('function rC(e,t,n,r){let i=Math.sin(t),', 'function rC(e,t,n,r){if(e.stau){e.body.position.y=0;e.body.rotation.x=.05+(n&&r>.65?Math.sin((r-.65)/.35*Math.PI)*.22:0);return}let i=Math.sin(t),', 'rC');
rep('function iC(e,t){let n=Math.min(1,Math.max(0,t));', 'function iC(e,t){let n=Math.min(1,Math.max(0,t));if(e.stau){e.body.position.y=0;e.body.rotation.x=-n*.16;return}', 'iC');
rep('function aC(e,t){let n=Math.min(1,Math.max(0,t)),r=1-(1-n)**2;', 'function aC(e,t){let n=Math.min(1,Math.max(0,t)),r=1-(1-n)**2;if(e.stau){e.body.rotation.x=-r*1.45;e.body.position.y=0;return}', 'aC');
rep('function oC(e,t){let n=Math.min(1,Math.max(0,t)),r=Math.sin(n*Math.PI),i=n<.45?n/.45:Math.max(0,1-(n-.45)/.55);', 'function oC(e,t){let n=Math.min(1,Math.max(0,t)),r=Math.sin(n*Math.PI),i=n<.45?n/.45:Math.max(0,1-(n-.45)/.55);if(e.stau){let k=n<.45?n/.45:1-(n-.45)/.55*.9;e.body.rotation.x=.42*Math.max(0,k);e.body.position.y=.1*r;return}', 'oC');

// 7) Taş stili seçici için anlık yeniden kurma kancası
rep('xi=(e,t)=>{if(e===bi)return;let n=bi;bi=e;', 'xi=(e,t)=>{if(e===bi)return;let n=bi;bi=e;window.__rebuildPieces=()=>{ni.length=0;for(let[,w]of Array.from(ti.entries()))ei.remove(w.root);ti.clear();let f=bi;bi=null;xi(f)};', 'yeniden kurma');
fs.writeFileSync(process.argv[3], s);
console.log('Tüm yamalar uygulandı');
