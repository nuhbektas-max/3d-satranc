// Satranç kuralları: oyunun kullandığı kural sınıfı (derlenmiş dosyadan alınır).
const test = require('node:test'), assert = require('node:assert/strict');
const { loadWorker } = require('./helpers');
const { Chess } = loadWorker();
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const canMove = (c, m) => { try { return !!c.move(m); } catch { return false; } };

test('perft: başlangıç konumunda derinlik 3 = 8902', () => assert.equal(new Chess(START).perft(3), 8902));
test('perft: Kiwipete konumunda derinlik 2 = 2039', () =>
  assert.equal(new Chess('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1').perft(2), 2039));
test('tek hamlede mat', () => { const c = new Chess('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1'); c.move('Rd8'); assert.ok(c.isCheckmate()); });
test('pat', () => { const c = new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'); assert.ok(c.isStalemate()); assert.ok(!c.isCheckmate()); });
test('kısa ve uzun rok kaleyi de taşır', () => {
  const f = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
  let c = new Chess(f); c.move({ from: 'e1', to: 'g1' }); assert.equal(c.get('f1').type, 'r');
  c = new Chess(f); c.move({ from: 'e1', to: 'c1' }); assert.equal(c.get('d1').type, 'r');
});
test('şah tehdit altından geçerek veya şahtayken rok yapamaz', () => {
  assert.ok(!canMove(new Chess('4k3/8/8/8/8/5r2/8/4K2R w K - 0 1'), { from: 'e1', to: 'g1' }));
  assert.ok(!canMove(new Chess('4k3/8/8/8/8/4r3/8/4K2R w K - 0 1'), { from: 'e1', to: 'g1' }));
});
test('geçerken alma yalnızca hemen sonraki hamlede yapılabilir', () => {
  const c = new Chess(); for (const m of ['e4', 'a6', 'e5', 'd5']) c.move(m);
  const m = c.move({ from: 'e5', to: 'd6' }); assert.equal(m.captured, 'p'); assert.ok(!c.get('d5'));
  const d = new Chess(); for (const x of ['e4', 'a6', 'e5', 'd5', 'h3', 'h6']) d.move(x);
  assert.ok(!canMove(d, { from: 'e5', to: 'd6' }));
});
test('piyon vezir, kale, fil ve ata terfi edebilir', () => {
  for (const p of 'qrbn') { const c = new Chess('8/P7/8/8/8/8/k6K/8 w - - 0 1'); c.move({ from: 'a7', to: 'a8', promotion: p }); assert.equal(c.get('a8').type, p); }
});
test('üç konum tekrarı', () => {
  const c = new Chess(); for (const m of ['Nf3', 'Nf6', 'Ng1', 'Ng8', 'Nf3', 'Nf6', 'Ng1']) { c.move(m); assert.ok(!c.isThreefoldRepetition()); }
  c.move('Ng8'); assert.ok(c.isThreefoldRepetition());
});
test('elli hamle kuralı', () => {
  const c = new Chess('8/8/4k3/8/8/4K3/8/R7 w - - 99 80'); assert.ok(!c.isDraw()); c.move('Ra2'); assert.ok(c.isDraw());
});
test('yetersiz materyal', () => {
  assert.ok(new Chess('8/8/4k3/8/8/4K3/8/8 w - - 0 1').isInsufficientMaterial());
  assert.ok(new Chess('8/8/4k3/8/8/4K3/8/6N1 w - - 0 1').isInsufficientMaterial());
  assert.ok(!new Chess('8/8/4k3/8/8/4K3/8/R7 w - - 0 1').isInsufficientMaterial());
});
test('yasa dışı hamleler reddedilir', () => {
  assert.ok(!canMove(new Chess(), { from: 'e2', to: 'e5' }));
  assert.ok(!canMove(new Chess(), { from: 'e7', to: 'e5' }));
  assert.ok(!canMove(new Chess('4r2k/8/8/8/8/8/4B3/4K3 w - - 0 1'), { from: 'e2', to: 'd3' }), 'açmazdaki taş oynayamaz');
});
