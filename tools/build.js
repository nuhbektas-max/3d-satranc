#!/usr/bin/env node
/*
 * Tek komutla derleme: node tools/build.js           -> web/ ve android assets güncellenir
 *                      node tools/build.js --check   -> depodaki çıktı güncel mi (değiştirmez)
 * Her zaman tools/*.original.js dosyalarından başlar; kaç kez çalıştırılırsa çalıştırılsın sonuç aynıdır.
 */
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), web = path.join(root, 'web'), droid = path.join(root, 'android/app/src/main/assets/www');
const check = process.argv.includes('--check'), hash = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);

const worker = require('./ai-patch.js').patchWorker(fs.readFileSync(path.join(__dirname, 'aiWorker.original.js'), 'utf8'));
const workerName = `aiWorker-${hash(worker)}.js`;
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'satranc-')), 'index.js');
execFileSync(process.execPath, [path.join(__dirname, 'apply.js'), path.join(__dirname, 'index.original.js'), tmp], { stdio: 'ignore' });
let app = fs.readFileSync(tmp, 'utf8'); fs.rmSync(path.dirname(tmp), { recursive: true });
const url = 'new URL(`/assets/aiWorker-CAqF0zgU.js`';
if (app.split(url).length !== 2) throw new Error('worker adresi bulunamadı');
app = app.replace(url, () => 'new URL(`./' + workerName + '`');
const appName = `index-${hash(app)}.js`;

let html = fs.readFileSync(path.join(web, 'index.html'), 'utf8');
html = html.replace(/\.\/assets\/index-[\w-]+\.js/, `./assets/${appName}`)
  .replace(/\s*<link rel="preconnect"[^>]*>/g, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="./assets/fonts/fonts.css" />')
  .replace(/content="width=device-width, initial-scale=1\.0[^"]*"/, 'content="width=device-width, initial-scale=1.0, viewport-fit=cover"');
const s = html.lastIndexOf('<script>'), e = html.lastIndexOf('</script>') + 9;
html = html.slice(0, s) + fs.readFileSync(path.join(__dirname, 'settings-panel.html'), 'utf8').trim() + html.slice(e);

const out = new Map([['index.html', html], [`assets/${appName}`, app], [`assets/${workerName}`, worker]]);
for (const f of ['assets/index-BhlNFSRn.css', ...fs.readdirSync(path.join(web, 'assets/fonts')).map(f => 'assets/fonts/' + f)]) out.set(f, fs.readFileSync(path.join(web, f)));
const list = (d, p = '') => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(x => x.isDirectory() ? list(path.join(d, x.name), p + x.name + '/') : [p + x.name]) : [];
let stale = 0;
for (const dir of [web, droid]) {
  for (const f of list(dir)) if (!out.has(f)) { stale++; check ? console.log('fazla:', path.join(dir, f)) : fs.rmSync(path.join(dir, f)); }
  for (const [f, data] of out) {
    const p = path.join(dir, f);
    if (fs.existsSync(p) && fs.readFileSync(p).equals(Buffer.from(data))) continue;
    stale++; if (check) { console.log('eski:', p); continue; }
    fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data);
  }
}
if (check && stale) process.exit(1);
console.log(check ? 'Çıktı güncel' : `Tamam: ${appName}, ${workerName} (${stale} dosya değişti)`);
