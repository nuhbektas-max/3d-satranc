// Motorun iç tutarlılığı: hamle üretimi kural sınıfıyla aynı sayıları vermeli.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const E = vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../tools/engine.js'), 'utf8') + ';SatEngine', { Date, Math });
const { loadWorker } = require('./helpers'); const { Chess } = loadWorker();
for (const [fen, d, n] of [
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 5, 4865609],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 4, 4085603],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 5, 674624],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 4, 422333],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 4, 2103487],
]) test(`perft(${d}) = ${n}`, () => assert.equal(E.perft(fen, d), n));
test('değerlendirme renk simetrik', () => {
  const flip = f => { const [b, s, c, , h, n] = f.split(' '); return [b.split('/').reverse().join('/').replace(/[a-z]/gi, x => x === x.toLowerCase() ? x.toUpperCase() : x.toLowerCase()), s === 'w' ? 'b' : 'w', c === '-' ? c : [...c].map(x => x === x.toLowerCase() ? x.toUpperCase() : x.toLowerCase()).sort().join(''), '-', h, n].join(' '); };
  const c = new Chess(); let seed = 7; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let g = 0; g < 20; g++) { c.reset(); for (let i = 0; i < 60 && !c.isGameOver(); i++) { const m = c.moves(); c.move(m[Math.floor(r() * m.length)]); assert.equal(E.staticEval(c.fen()), E.staticEval(flip(c.fen())), c.fen()); } }
});
test('aynı konuma farklı hamle sırasıyla ulaşınca aynı kimlik', () => {
  const p = (...ms) => { const c = new Chess(); ms.forEach(m => c.move(m)); return E.hashOf(c.fen()); };
  assert.equal(p('Nf3', 'Nf6', 'Nc3'), p('Nc3', 'Nf6', 'Nf3')); assert.notEqual(p('Nf3'), p('Nc3'));
});
test('konum kimlikleri çakışmaz: 300 bin farklı konum', () => {
  const seen = new Map(); let seed = 11, clash = 0; const r = n => Math.floor((seed = seed * 16807 % 2147483647) / 2147483647 * n);
  while (seen.size < 300000) {
    const rows = Array.from({ length: 8 }, () => Array(8).fill(''));
    rows[r(8)][r(8)] = 'K'; rows[r(8)][r(8)] = 'k'; for (let i = 0; i < 6; i++) rows[r(8)][r(8)] = 'PNBRQpnbrq'[r(10)];
    const fen = rows.map(x => { let o = '', e = 0; for (const c of x) if (c) { if (e) o += e; e = 0; o += c; } else e++; return o + (e || ''); }).join('/') + ' w - - 0 1';
    const h = E.hashOf(fen); if (seen.has(h) && seen.get(h) !== fen) clash++; seen.set(h, fen);
  }
  assert.equal(clash, 0);
});
for (const [fen, bad] of [['rnb1kb1r/ppp1pppp/8/4q3/3Nn3/2N5/PPPPBPPP/R1BQK2R w KQkq - 8 7', 'filini bedava verme'], ['rn2kb1r/pppbppp1/1q5p/1N6/4n3/5N1P/PPPPBPP1/R1BQKR2 w Qkq - 4 9', 'atını bedava verme']])
  test(`seviye 15-20 yalnızca puanı kesin hesaplanan hamleyi oynar: ${bad}`, () => {
    for (const L of [15, 17, 20]) for (const r of [.3, .6, .999]) {
      const m = E.chooseMove(fen, L, [], () => r), c = new Chess(fen); c.move(m);
      const v = -E.analyse(c.fen(), { depth: 5, ms: 1500 }).lines[0].score;
      assert.ok(m.score - v < 150, `seviye ${L}: ${m.from}${m.to} iddia ${m.score}, gerçek ${v}`);
    }
  });
