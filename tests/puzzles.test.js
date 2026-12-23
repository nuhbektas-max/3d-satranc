// Bulmacalar: konum yasal, çözüm yasal, "N hamlede mat" iddiası her savunmaya karşı doğru.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadWorker, loadPuzzles } = require('./helpers');
const { Chess } = loadWorker();
const mateIn = (c, n) => c.moves({ verbose: true }).some(m => {
  c.move(m); let ok = c.isCheckmate();
  if (!ok && n > 1 && !c.isGameOver()) ok = c.moves().every(r => { c.move(r); const x = mateIn(c, n - 1); c.undo(); return x; });
  c.undo(); return ok;
});
for (const p of loadPuzzles()) test(`${p.id} ${p.titleTr}`, () => {
  const c = new Chess(p.fen), them = p.fen.split(' ')[1] === 'w' ? 'b' : 'w';
  const king = c.board().flat().find(x => x && x.type === 'k' && x.color === them);
  assert.ok(!c.isAttacked(king.square, c.turn()), 'konum yasa dışı: sırası olmayan taraf şah altında');
  const n = p.themeTr.match(/^(\d) hamlede mat/);
  p.solution.forEach((m, i) => {
    if (n && i % 2 === 0) { // çözüm hamlesi matı zorlamalı
      const left = +n[1] - i / 2, d = new Chess(c.fen()); d.move(m);
      assert.ok(left === 1 ? d.isCheckmate() : d.moves().every(r => { d.move(r); const x = mateIn(d, left - 1); d.undo(); return x; }), `${m.from}${m.to} ${left} hamlede matı zorlamıyor`);
    }
    c.move(m);
  });
  if (n) assert.ok(c.isCheckmate(), 'çözüm sonunda mat yok');
});
for (const p of loadPuzzles().filter(p => /Materyal/.test(p.themeTr))) test(`${p.id}: çözümden sonra her cevaba karşı kale veya vezir kazanılır`, () => {
  const c = new Chess(p.fen); p.solution.forEach(m => c.move(m));
  for (const r of c.moves()) { c.move(r); assert.ok(c.moves({ verbose: true }).some(m => 'rq'.includes(m.captured || '-')), r); c.undo(); }
});
for (const p of loadPuzzles()) test(`${p.id}: matı zorlayan tek ilk hamle çözümdür`, () => {
  const n = +(p.themeTr.match(/^(\d) hamlede mat/) || [])[1]; if (!n) return;
  const c = new Chess(p.fen), ok = new Set();
  for (const m of c.moves({ verbose: true })) { c.move(m); if (c.isCheckmate() || (n > 1 && !c.isGameOver() && c.moves().every(r => { c.move(r); const x = mateIn(c, n - 1); c.undo(); return x; }))) ok.add(m.from + m.to); c.undo(); }
  assert.deepEqual([...ok], [p.solution[0].from + p.solution[0].to]);
});
