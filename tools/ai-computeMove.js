function ce(fen,level){
  const board=new P(fen); let moves=board.moves({verbose:!0});
  if(moves.length===0)return null;
  const lv=Math.max(1,Math.min(20,Math.round(level)));
  // Seviye -> en fazla derinlik, süre (ms), "hata payı" (cp)
  const maxDepth=lv<=3?1:lv<=8?2:lv<=14?3:4;
  const budget=lv<=5?350:lv<=12?900:1600;
  const margin=lv>=14?0:Math.round(Math.pow((14-lv)/13,2)*150);
  const white=board.turn()===`w`;
  z=Date.now()+budget;B=0;ABORT=!1;
  moves.sort((a,b)=>R(b)-R(a));
  let done=null; // son TAMAMLANAN derinliğin sonuçları
  for(let depth=1;depth<=maxDepth;depth++){
    const res=[]; let best=white?-1/0:1/0;
    for(const m of moves){
      board.move(m);
      // En iyiye "margin" kadar yakın hamlelerin gerçek puanını almak için pencere
      const alpha=white?best-margin-1:-1/0, beta=white?1/0:best+margin+1;
      const sc=H(board,depth-1,alpha,beta,!white);
      board.undo();
      if(ABORT)break;
      res.push({move:m,score:sc});
      if(white?sc>best:sc<best)best=sc;
    }
    if(ABORT&&done)break;            // yarıda kalan derinliği at
    if(ABORT&&!done&&res.length===0)break;
    res.sort((a,b)=>white?b.score-a.score:a.score-b.score);
    done=res; moves=res.map(r=>r.move).concat(moves.filter(m=>!res.some(r=>r.move===m)));
    if(ABORT)break;
    if(Math.abs(res[0].score)>9e4)break; // mat bulundu
  }
  if(!done||done.length===0)done=[{move:moves[0],score:0}];
  const top=done[0].score;
  const pool=margin>0?done.filter(r=>Math.abs(r.score-top)<=margin):[done[0]];
  const pick=pool[Math.floor(Math.random()*pool.length)];
  return{from:pick.move.from,to:pick.move.to,promotion:pick.move.promotion||void 0,san:pick.move.san,score:Math.round(pick.score)}
}
