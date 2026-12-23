/* Motoru uygulamanın worker mesajlarına bağlar. P = pakette gömülü chess.js sınıfı. */
function ce(fen, level, history) {
  const c = new P(fen), legal = c.moves({ verbose: !0 });
  if (!legal.length) return null;
  let m = null;
  try { m = SatEngine.chooseMove(fen, level, history || []); } catch (e) { console.warn('motor hatası', e); }
  /* Son güvence: hamle kural sınıfının yasal listesinde olmalı. */
  const pick = m && legal.find(l => l.from === m.from && l.to === m.to && (l.promotion || void 0) === m.promotion) || legal[0];
  const sc = m ? m.score : 0;
  return { from: pick.from, to: pick.to, promotion: pick.promotion || void 0, san: pick.san, score: c.turn() === 'w' ? sc : -sc };
}
/* Beyaz lehine + puan; mate: mata kalan hamle sayısı (beyaz mat ediyorsa +). */
function evalWhite(fen, opt) {
  const c = new P(fen), sg = c.turn() === 'w' ? 1 : -1;
  if (c.isCheckmate()) return { score: -9999 * sg, mate: -sg };
  if (c.isDraw()) return { score: 0, mate: null };
  const l = SatEngine.analyse(fen, opt).lines[0], mate = SatEngine.mateIn(l.score);
  return { score: mate === null ? l.score * sg : Math.sign(mate) * sg * 9999, mate: mate === null ? null : mate * sg };
}
function le(fen) { return evalWhite(fen, { depth: 8, ms: 160 }); }
function ue(fens, sans) {
  /* Uygulama başlangıç konumunu da gönderir: fens[0] hamle değil, başlangıç puanıdır. */
  const base = fens.length > sans.length ? 1 : 0, out = [], cap = x => Math.max(-1500, Math.min(1500, x)), opt = { depth: 7, ms: 80 };
  let prev = base ? evalWhite(fens[0], opt).score : 20;
  for (let i = base; i < fens.length; i++) {
    const color = fens[i].split(' ')[1] === 'b' ? 'w' : 'b', s = evalWhite(fens[i], opt).score;
    const loss = Math.max(0, Math.round(color === 'w' ? cap(prev) - cap(s) : cap(s) - cap(prev)));
    out.push({ moveIndex: i - base, san: sans[i - base] || '', color, evalAfter: s, cpLoss: loss, label: loss >= 260 ? 'blunder' : loss >= 120 ? 'mistake' : loss >= 60 ? 'inaccuracy' : 'good' });
    prev = s;
  }
  return out;
}
