// Yapay zekâ: derlenmiş worker, uygulamanın gönderdiği mesajlarla sınanır.
const test = require('node:test'), assert = require('node:assert/strict');
const { loadWorker, LEVELS } = require('./helpers');
const w = loadWorker(), { Chess } = w;
const play = (fen, m) => { const c = new Chess(fen); c.move({ from: m.from, to: m.to, promotion: m.promotion }); return c; };
const REPEAT = 4; // düşük seviyelerde rastgelelik var

for (const [ad, fen] of [
  ['arka sıra', '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1'],
  ['çoban matı', 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4'],
  ['siyahla', '3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1'],
  ['terfi ile', '7k/P6p/6pP/8/8/8/8/K7 w - - 0 1'],
]) test(`her seviye tek hamlede matı oynar: ${ad}`, () => {
  for (const L of LEVELS) for (let i = 0; i < REPEAT; i++) assert.ok(play(fen, w.move(fen, L)).isCheckmate(), `seviye ${L}`);
});
test('her seviye savunmasız veziri alır', () => {
  const fen = 'rnb1kbnr/ppp1pppp/8/3q4/8/2N5/PPPP1PPP/R1BQKBNR w KQkq - 0 3';
  for (const L of LEVELS) for (let i = 0; i < REPEAT; i++) assert.equal(w.move(fen, L).to, 'd5', `seviye ${L}`);
});
test('seviye 3 ve üstü rakibin bir hamlelik mat tehdidini önler', () => {
  for (const fen of ['r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', '6k1/5ppp/8/8/8/8/r4PPP/1r1R2K1 w - - 0 1'])
    for (const L of LEVELS.slice(2)) for (let i = 0; i < REPEAT; i++) {
      const c = play(fen, w.move(fen, L));
      for (const m of c.moves()) { c.move(m); const mat = c.isCheckmate(); c.undo(); assert.ok(!mat, `seviye ${L}: ${m} mat ediyor`); }
    }
});
test('seviye 8 ve üstü iki hamlede matı bulur', () => {
  // 1.Rb7 (veya eşdeğeri) sonrası her cevaba mat
  const fen = '7k/8/8/8/8/8/R7/1R4K1 w - - 0 1';
  const mateIn1 = c => c.moves().some(m => { c.move(m); const x = c.isCheckmate(); c.undo(); return x; });
  for (const L of LEVELS.slice(7)) {
    const c = play(fen, w.move(fen, L));
    for (const r of c.moves()) { c.move(r); assert.ok(mateIn1(c), `seviye ${L}, ${r}`); c.undo(); }
  }
});
test('seviye 6 ve üstü korunan taşa vezir feda etmez', () => {
  const fen = 'rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/3Q4/PPP1PPPP/RNB1KBNR w KQkq - 0 4';
  for (const L of LEVELS.slice(5)) assert.notEqual(w.move(fen, L).to, 'h7', `seviye ${L}`);
});
test('kazanan taraf üçüncü tekrara girmez (önceki konumlar hesaba katılır)', () => {
  const fen = '6k1/5ppp/8/8/8/8/R4PPP/6K1 w - - 10 20';
  for (const L of [10, 14, 17, 20]) {
    // Motorun seçeceği konumu geçmişte iki kez olmuş gibi göster: başka hamle bulmalı.
    const seen = new Set();
    for (let i = 0; i < 6; i++) seen.add(play(fen, w.move(fen, L)).fen());
    const hist = [...seen].flatMap(f => [f, f]);
    const after = play(fen, w.move(fen, L, hist)).fen();
    assert.ok(!seen.has(after), `seviye ${L} üçüncü tekrara girdi`);
  }
});
test('oyun bitmişse hamle dönmez (mat ve pat)', () => {
  assert.equal(w.move('3R2k1/5ppp/8/8/8/8/8/6K1 b - - 0 1', 10), null);
  assert.equal(w.move('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', 10), null);
});
test('özel hamle konumlarında her seviye yasal hamle yapar', () => {
  for (const fen of ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 'rnbqkbnr/1pp1pppp/p7/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3',
    '8/P7/8/8/8/8/k6K/8 w - - 0 1', '8/8/8/8/k2Pp2Q/8/8/3K4 b - d3 0 1', '4r2k/8/8/8/8/8/4B3/4K3 w - - 98 90', '8/2k5/8/8/8/8/5K2/8 w - - 0 1'])
    for (const L of LEVELS) assert.doesNotThrow(() => play(fen, w.move(fen, L)), `seviye ${L} ${fen}`);
});
test('terfi zorunluysa hamlede terfi taşı belirtilir', () => {
  for (const L of LEVELS) { const m = w.move('k7/7P/8/8/8/8/8/K7 w - - 0 1', L); if (m.from === 'h7') assert.ok(m.promotion, `seviye ${L}`); }
});
test('düşünme süresi sınırlıdır (en çok 3,5 sn)', () => {
  const fen = 'r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2Q1RK1 w - - 0 9';
  for (const L of LEVELS) { const t = Date.now(); w.move(fen, L); assert.ok(Date.now() - t < 3500, `seviye ${L}: ${Date.now() - t} ms`); }
});
test('değerlendirme mata kalan hamle sayısını verir', () => {
  assert.deepEqual(w.evaluate('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1').mate, 1);
  assert.deepEqual(w.evaluate('7k/8/8/8/8/8/R7/1R4K1 w - - 0 1').mate, 2);
  assert.ok(w.evaluate('3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1').mate < 0);
});
test('oyun analizi ağır hatayı işaretler, iyi hamleyi işaretlemez', () => {
  const c = new Chess(), fens = [c.fen()], sans = ['e4', 'e5', 'Qh5', 'Ke7'];
  for (const s of sans) { c.move(s); fens.push(c.fen()); }
  const a = w.analyze(fens, sans); // uygulama başlangıç konumunu da gönderir
  assert.equal(a.length, 4); assert.equal(a[0].label, 'good'); assert.equal(a[3].label, 'blunder');
});
