// Uçtan uca testler: derlenmiş web sürümünü gerçek tarayıcıda açar. Playwright gerekir.
// Çalıştırma: node tests/ui.e2e.js [filtre]
const http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert/strict');
const { chromium } = require('playwright'); const { ROOT } = require('./helpers');
const web = process.env.WEB || path.join(ROOT, 'web'), SHOTS = process.env.SHOTS;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => { const p = path.join(web, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(p, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(p)] || 'text/plain' }); r.end(e ? '' : d); }); });
const tests = []; const test = (n, f, o = {}) => tests.push([n, f, o]);
const DESK = { width: 1280, height: 800 }, PHONE = { width: 390, height: 844 };

class Game {
  constructor(p) { this.p = p; }
  state() { return this.p.evaluate(() => window.__app.state()); }
  scene() { return this.p.evaluate(() => { const s = window.__scene(); delete s.screen; return s; }); }
  busy() { return this.p.evaluate(() => Date.now() < (window.__animBusyUntil || 0)); }
  async tap(sq) { await this.until(() => !window.__scene().moving || Date.now() < (window.__animBusyUntil || 0)); const [x, y] = await this.p.evaluate(s => { const c = window.__scene(); return c.screen(s, c.pieces.some(p => p.sq === s) ? .5 : 0); }, sq); await this.p.mouse.click(x, y); await this.p.waitForTimeout(120); }
  async move(a, b) { await this.tap(a); await this.tap(b); }
  until(f, ms = 40000, arg) { return this.p.waitForFunction(f, arg, { timeout: ms, polling: 100 }); }
  async idle(ms) { await this.p.waitForTimeout(400); return this.until(() => window.__scene().anims === 0 && Date.now() >= (window.__animBusyUntil || 0), ms); }
  /** 3B sahne ile kural durumunun birebir aynı olduğunu doğrular. */
  async synced() {
    await this.idle(); const { fen } = await this.state(), sc = await this.scene(), want = {};
    fen.split(' ')[0].split('/').forEach((r, y) => { let x = 0; for (const c of r) if (+c) x += +c; else want['abcdefgh'[x++] + (8 - y)] = c; });
    const got = Object.fromEntries(sc.pieces.map(p => [p.sq, p.color === 'w' ? p.type.toUpperCase() : p.type]));
    assert.deepEqual(got, want); for (const p of sc.pieces) assert.ok(p.off < .01, `${p.sq} karesinden ${p.off} uzakta`);
    assert.equal(sc.roots, sc.pieces.length, 'sahnede fazladan taş kaldı');
  }
  shot(n) { return SHOTS ? this.p.screenshot({ path: path.join(SHOTS, n + '.png') }) : null; }
}
const save = (moves, o = {}) => ({ chess_save: JSON.stringify({ v: 1, mode: 'local', level: 7, color: 'w', time: 'rapid', w: 300000, b: 300000, moves: moves.split(' '), ...o }) });
const E4D5 = 'e2e4 d7d5';

test('açılış: hata yok, taşlar yerinde, sunucuya istek yok', async g => { await g.synced(); assert.equal((await g.scene()).pieces.length, 32); assert.deepEqual(g.external, []); });
test('telefonda dikey: tahtanın dört köşesi ekranda', async g => {
  await g.p.waitForTimeout(2500); await g.shot('telefon');
  for (const s of ['a1', 'h1', 'a8', 'h8']) { const [x, y] = await g.p.evaluate(q => window.__scene().screen(q), s); assert.ok(x > 0 && x < 390 && y > 0 && y < 844, `${s}: ${x | 0},${y | 0}`); }
}, { viewport: PHONE });
for (const [ad, viewport] of [['dikey', PHONE], ['yatay', { width: 844, height: 390 }]]) test(`telefon ${ad}: tahta ile kamera arasında engel yok, panel tahtayı kapatmıyor`, async g => {
  await g.p.waitForTimeout(2500); await g.shot('telefon-' + ad);
  for (const s of ['a1', 'e1', 'h1', 'e4', 'a8', 'h8']) {
    const r = await g.p.evaluate(q => { const [x, y] = window.__scene().screen(q), el = document.elementFromPoint(x, y); return [window.__scene().blocked(q), el && el.tagName]; }, s);
    assert.equal(r[0], false, `${s} önünde duvar var`); assert.equal(r[1], 'CANVAS', `${s} arayüzün altında`);
  }
  await g.move('e2', 'e4'); assert.ok((await g.state()).moves >= 1);
}, { viewport });
test('masaüstünde alt panel kendi taşlarını kapatmaz', async g => {
  await g.p.waitForTimeout(2000); await g.shot('masaustu');
  for (const s of ['a1', 'c1', 'd1', 'e1', 'f1', 'h1']) assert.equal(await g.p.evaluate(q => document.elementFromPoint(...window.__scene().screen(q)).tagName, s), 'CANVAS', s);
}, { gpu: true });
test('taşın gövdesine dokunmak o taşı seçer', async g => {
  const [x, y] = await g.p.evaluate(() => window.__scene().screen('d8', 1)); await g.p.mouse.click(x, y); await g.p.waitForTimeout(300); assert.equal((await g.state()).selected, 'd8');
}, { ls: save('e2e4') });
test('taş alma: saat durur, tıklama kilitlenir, animasyon bir kez oynar, taş doğru kalkar', async g => {
  await g.move('e4', 'd5'); const a = await g.state(); assert.equal(a.moves, 3);
  let max = 0; const t = Date.now(); while (Date.now() - t < 1500) { max = Math.max(max, (await g.scene()).captures); await g.tap('g8'); await g.tap('f6'); }
  const b = await g.state(); if (await g.busy()) { assert.deepEqual(b.clocks, a.clocks, 'saat işledi'); assert.equal(b.moves, 3, 'kilitliyken hamle yapıldı'); }
  assert.equal(max, 1); await g.synced(); await g.p.waitForTimeout(1500); assert.notDeepEqual((await g.state()).clocks, a.clocks, 'saat yeniden başlamadı');
  await g.move('d8', 'd5'); assert.equal((await g.state()).moves, 4, 'animasyondan sonra oyun sürmüyor'); await g.synced();
}, { ls: save(E4D5) });
test('animasyon ortasında geri alma: iptal edilir, kilit açılır', async g => {
  await g.move('e4', 'd5'); await g.p.waitForTimeout(500); assert.equal((await g.scene()).captures, 1);
  await g.p.getByTitle('Geri Al').click(); await g.until(() => window.__scene().captures === 0, 3000); assert.equal(await g.busy(), false); assert.equal((await g.state()).moves, 2); await g.synced();
}, { ls: save(E4D5) });
test('animasyon ortasında taş stili değişimi oyunu kilitlemez', async g => {
  await g.move('e4', 'd5'); await g.p.waitForTimeout(400); await g.p.evaluate(() => { localStorage.setItem('chess_style', 'character'); window.__rebuildPieces(); });
  assert.equal(await g.busy(), false); await g.synced();
}, { ls: save(E4D5) });
test('animasyon sırasında hata: sahne kurtarılır, oyun devam eder', async g => {
  await g.move('e4', 'd5'); await g.p.waitForTimeout(400);
  await g.p.evaluate(() => { let n = 0; const v = window.__gfx.anim; Object.defineProperty(window.__gfx, 'anim', { configurable: true, get() { if (n++ < 2) throw Error('deneme hatası'); return v; } }); });
  await g.p.waitForTimeout(800); g.errors.length = 0; await g.synced(); await g.move('d8', 'd5'); assert.equal((await g.state()).moves, 4); await g.synced();
}, { ls: save(E4D5) });
test('karakter taşlarıyla düello tamamlanır', async g => { await g.move('e4', 'd5'); await g.synced(); await g.shot('karakter'); }, { ls: { ...save(E4D5), chess_style: 'character' } });
test('hızlı ve kapalı animasyon', async g => {
  const t = Date.now(); await g.move('e4', 'd5'); await g.synced(); g.note = `hızlı ${Date.now() - t} ms`;
  await g.p.evaluate(() => { window.__gfx.anim = 'off'; }); await g.move('d8', 'd5'); assert.equal((await g.scene()).captures, 0); assert.equal((await g.scene()).roots, 30); await g.synced();
}, { ls: { ...save(E4D5), chess_anim: 'fast' } });
test('rok: kale de taşınır', async g => { await g.move('e1', 'g1'); await g.synced(); assert.match((await g.state()).fen, /RNBQ1RK1/); }, { ls: save('e2e4 e7e5 g1f3 b8c6 f1c4 f8c5') });
test('geçerken alma: arkadaki piyon kalkar', async g => { await g.move('e5', 'd6'); await g.synced(); const s = await g.scene(); assert.equal(s.pieces.length, 31); }, { ls: save('e2e4 a7a6 e4e5 d7d5') });
test('terfi: seçim penceresi ve seçilen taş', async g => {
  await g.move('b7', 'a8'); await g.p.getByRole('button', { name: '♘ At' }).click(); await g.synced(); assert.match((await g.state()).fen, /^N/);
}, { ls: save('a2a4 b7b5 a4b5 a7a6 b5a6 c8b7 a6b7 h7h6') });
test('mat: oyun biter, sonuç gösterilir, hamle kabul edilmez', async g => {
  await g.move('h5', 'f7'); const s = await g.state(); assert.deepEqual(s.result, { result: 'white', reason: 'checkmate' }); await g.p.waitForTimeout(700); assert.ok(await g.p.getByText(/Beyaz Kazandı/i).count());
}, { ls: save('e2e4 e7e5 f1c4 b8c6 d1h5 g8f6') });
test('üç tekrar beraberliği', async g => { await g.move('f6', 'g8'); assert.deepEqual((await g.state()).result, { result: 'draw', reason: 'repetition' }); }, { ls: save('g1f3 g8f6 f3g1 f6g8 g1f3 g8f6 f3g1') });
test('yapay zekâ taş alınca düello oynar ve sıra oyuncuya geçer', async g => {
  await g.until(() => window.__app.state().moves === 4); assert.match((await g.state()).fen, /b\d*.*w KQkq|w KQkq/); assert.equal((await g.scene()).captures, 1); await g.synced(); const s = await g.state(); assert.equal(s.thinking, false); assert.equal((await g.scene()).pieces.length, 31);
}, { ls: save('e2e4 d7d5 d1g4', { mode: 'ai', level: 20 }), early: true });
test('motor çökerse yapay zekâ yine yasal hamle yapar, oyun kilitlenmez', async g => {
  await g.until(() => window.__app.state().moves === 2); assert.equal((await g.state()).thinking, false); await g.synced();
}, { ls: save('e2e4', { mode: 'ai' }), init: () => { window.Worker = class { constructor() { setTimeout(() => this.onerror && this.onerror({ message: 'deneme çökmesi' }), 50); } postMessage() {} terminate() {} }; } });
test('siyahla oynama: yapay zekâ beyazla başlar', async g => {
  await g.p.getByRole('button', { name: /Ayarlar/ }).click(); await g.shot('ayarlar'); await g.p.getByRole('button', { name: 'Siyah oyna' }).click();
  await g.until(() => window.__app.state().moves === 1); const s = await g.state(); assert.equal(s.color, 'b'); await g.idle(); await g.p.waitForTimeout(1500); await g.move('e7', 'e5'); assert.ok((await g.state()).moves >= 2);
});
test('kaydet ve devam et: sayfa yenilenince konum, seviye ve saat korunur', async g => {
  await g.move('e4', 'd5'); const a = await g.state(); await g.p.reload(); await g.ready(); const b = await g.state();
  assert.equal(b.fen, a.fen); assert.equal(b.moves, 3); assert.equal(b.level, 12); assert.ok(Math.abs(b.clocks[0] - a.clocks[0]) < 6000); await g.synced();
}, { ls: save(E4D5, { level: 12 }) });
test('bozuk kayıt yok sayılır', async g => { assert.equal((await g.state()).moves, 0); await g.synced(); }, { ls: save('e2e4 e7e9') });
test('geri al ve yinele: birden çok hamle', async g => {
  for (let i = 0; i < 3; i++) await g.p.getByTitle('Geri Al').click(); assert.equal((await g.state()).moves, 1);
  for (let i = 0; i < 3; i++) await g.p.getByTitle('İleri Al').click(); assert.equal((await g.state()).moves, 4); await g.synced();
}, { ls: save('e2e4 e7e5 g1f3 b8c6') });
test('sunucu isteyen düğmeler dürüst mesaj verir, geri tuşu panelleri kapatır', async g => {
  await g.p.getByRole('button', { name: 'Çevrimiçi' }).first().click(); await g.p.getByText(/sunucu gerektirir/).first().waitFor({ timeout: 3000 });
  assert.equal(await g.p.evaluate(() => window.__back()), false);
  await g.p.evaluate(() => window.__app.puzzles()); await g.p.waitForTimeout(400); assert.equal(await g.p.evaluate(() => window.__back()), true); await g.p.waitForTimeout(100); assert.equal(await g.p.evaluate(() => window.__back()), false);
});
test('bulmaca çözülür (çarpışmalı cevap beklenir)', async g => {
  await g.p.evaluate(() => window.__app.puzzles()); await g.p.waitForTimeout(600); await g.p.getByText('Çifte Kale Baskısı').click(); await g.p.waitForTimeout(300); await g.p.evaluate(() => window.__back()); await g.p.waitForTimeout(1500);
  await g.move('e2', 'e8'); await g.until(() => window.__app.state().fen.split(' ')[1] === 'w'); await g.idle(); await g.move('e1', 'e8'); await g.until(() => JSON.parse(localStorage.getItem('chess_solved_puzzles') || '[]').includes('p8'), 5000);
});
test('grafik kalitesi: düşük ayar gölgeyi, çözünürlüğü ve üçgen sayısını azaltır', async g => {
  const read = async q => { await g.p.evaluate(v => { document.querySelector('#stylePick.open') || document.querySelector('#stylePick .t').click(); document.querySelector(`[data-k="quality:${v}"]`).click(); }, q); await g.p.waitForTimeout(3000); if (SHOTS) await g.shot('kalite-' + q); return g.scene(); };
  const hi = await read('high'), lo = await read('low'); g.note = `yüksek ${hi.calls} çağrı/${hi.tris} üçgen, düşük ${lo.calls}/${lo.tris}`;
  assert.equal(hi.shadow, 2048); assert.equal(lo.shadow, 512); assert.ok(lo.tris < hi.tris * .5); await g.synced();
}, { gpu: true });
for (const set of ['marble', 'wood', 'bronze', 'ivory']) test(`görüntü: ${set}`, async g => { await g.p.waitForTimeout(3500); await g.shot('set-' + set); }, { gpu: true, ls: { chess_piece_set: set }, shotOnly: true });

(async () => {
  await new Promise(r => server.listen(0, r)); const base = `http://localhost:${server.address().port}/`;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let fail = 0; const filter = process.argv[2], [part, of] = (process.env.PART || "1/1").split("/").map(Number); let idx = 0;
  for (const [name, fn, o] of tests) {
    if (filter && !name.includes(filter) || o.shotOnly && !SHOTS || idx++ % of !== part - 1) continue;
    const ctx = await b.newContext({ viewport: o.viewport || DESK, hasTouch: !!o.viewport, isMobile: !!o.viewport, locale: 'tr-TR' }), p = await ctx.newPage(), g = new Game(p);
    g.errors = []; g.external = []; p.on('pageerror', e => g.errors.push(e.message)); p.on('request', r => { if (!/^(blob|data):/.test(r.url()) && !r.url().startsWith(base)) g.external.push(r.url()); });
    // Yalnızca ilk açılışta yazılır; yenilemede oyunun kendi kaydı geçerlidir.
    await ctx.addInitScript(ls => { if (!sessionStorage.__t) { sessionStorage.__t = 1; localStorage.setItem('i18nextLng', 'tr'); for (const k in ls) localStorage.setItem(k, ls[k]); } }, o.ls || {});
    // Yazılımsal çizicide oyun gölgeleri kapatır; gpu:true gerçek ekran kartı yolunu açar.
    if (o.gpu) await ctx.addInitScript(() => { const f = WebGL2RenderingContext.prototype.getParameter; WebGL2RenderingContext.prototype.getParameter = function (x) { return x === 37446 || x === 7937 ? 'Test GPU' : f.call(this, x); }; });
    if (o.init) await ctx.addInitScript(o.init);
    g.ready = () => p.waitForFunction(() => window.__app && window.__scene && window.__scene().pieces.length > 0, null, { timeout: 60000 }).then(() => p.waitForTimeout(1200)).then(() => o.early || p.waitForFunction(() => window.__scene().anims === 0, null, { timeout: 40000 }));
    const t = Date.now();
    try { await p.goto(base); await g.ready(); await fn(g); assert.deepEqual(g.errors, [], 'sayfa hatası'); console.log(`✔ ${name} (${((Date.now() - t) / 1000).toFixed(1)} sn)${g.note ? ' — ' + g.note : ''}`); }
    catch (e) { fail++; console.log(`✖ ${name}\n    ${String(e.message).split('\n').slice(0, 12).join('\n    ')}`); }
    await ctx.close();
  }
  await b.close(); server.close(); console.log(fail ? `\n${fail} test başarısız` : '\nTüm arayüz testleri geçti'); process.exit(fail ? 1 : 0);
})();
