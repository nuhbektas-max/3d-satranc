/* Oyun bileşeninin içine eklenir. x hamleler, M kip, te seviye, P oyuncu rengi, I süre, re/ae saatler, he sonuç, Et bulmaca */
let svR=U.useRef(!1),svF=U.useRef(null);
svF.current=()=>{
  if(!svR.current||M===`online`||Et)return;
  try{
    if(!x.length||he)window.localStorage.removeItem(`chess_save`);
    else window.localStorage.setItem(`chess_save`,JSON.stringify({v:1,mode:M,level:te,color:P,time:I,w:re,b:ae,moves:x.map(e=>e.from+e.to+(e.promotion||``))}))
  }catch{}
};
U.useEffect(()=>{
  let e=null;try{e=JSON.parse(window.localStorage.getItem(`chess_save`)||`null`)}catch{}
  if(e&&e.v===1&&Array.isArray(e.moves)&&e.moves.length&&Nl[e.time]&&(e.mode===`ai`||e.mode===`local`)){
    try{
      let t=new mi,n=e.moves.map((e,n)=>{let r=t.move({from:e.slice(0,2),to:e.slice(2,4),promotion:e[4]});return{from:r.from,to:r.to,promotion:r.promotion||null,san:r.san,fen:t.fen(),color:r.color,piece:r.piece,captured:r.captured,moveNumber:n+1}}),r=n[n.length-1];
      if(!Wl(t)){
        _.current=t;N(e.mode);F(e.color===`b`?`b`:`w`);L(e.time);if(e.level>=1&&e.level<=20)ne(e.level);
        S(n);w(n.length-1);b(t.fen());E({from:r.from,to:r.to});
        let i=Nl[e.time].initialTime*1e3;ie(e.w>0?e.w:i);oe(e.b>0?e.b:i);
        ce(e.mode===`ai`&&e.color===`b`?`black`:`white`);ue(e=>e+1);
        h(Sr0()?`Oyun kaldığı yerden devam ediyor`:`Game resumed`,`success`)
      }
    }catch{try{window.localStorage.removeItem(`chess_save`)}catch{}}
  }
  setTimeout(()=>{svR.current=!0},0);
  let n=()=>{document.hidden&&svF.current()},r=()=>svF.current();
  document.addEventListener(`visibilitychange`,n);window.addEventListener(`pagehide`,r);
  return()=>{document.removeEventListener(`visibilitychange`,n);window.removeEventListener(`pagehide`,r)}
},[]);
U.useEffect(()=>{svF.current()},[x,he,M,te,P,I,Et]);
U.useEffect(()=>{try{window.localStorage.setItem(`chess_ai_level`,String(te))}catch{}},[te]);
function Sr0(){return t.language.startsWith(`tr`)}
window.__app={
  state:()=>({fen:_.current.fen(),mode:M,level:te,color:P,time:I,moves:x.length,view:C,result:he,thinking:j,clocks:[re,ae],puzzle:yt,selected:D,lang:t.language}),
  times:Object.values(Nl).map(e=>[e.key,e.labelTr,e.labelEn]),
  play:(e,t)=>bn(`ai`,e,t||I),
  setTime:e=>Nl[e]&&bn(M===`online`?`ai`:M,P,e),
  puzzles:()=>{yt||xn(Bl[0].id),f(`puzzles`)},
  language:()=>gr(),
  /* Android geri tuşu: açık bir pencere varsa kapatır ve true döner */
  back:()=>pe?(me(null),!0):_e?(ve(!1),!0):s!==`none`?(d(`none`),!0):D?(O(null),!0):!1
};
