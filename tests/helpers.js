// Testler DERLENMİŞ dosyaları çalıştırır (web/assets), kaynak kopyalarını değil.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const ASSETS = path.join(ROOT, 'web/assets');
const find = re => {
  const f = fs.readdirSync(ASSETS).filter(n => re.test(n));
  if (f.length !== 1) throw new Error(`${re}: ${f.length} dosya bulundu (1 bekleniyordu): ${f}`);
  return path.join(ASSETS, f[0]);
};
const workerPath = () => process.env.WORKER || find(/^aiWorker-.*\.js$/);
const bundlePath = () => process.env.BUNDLE || find(/^index-.*\.js$/);

/** Worker'ı Node içinde çalıştırır; mesajlaşma gerçek worker ile aynıdır. */
function loadWorker(file = workerPath()) {
  let src = fs.readFileSync(file, 'utf8');
  const cls = src.match(/new ([A-Za-z_$][\w$]*)\((?:e|fen|n)\)/)[1];
  const tail = 'self.onmessage=';
  if (src.split(tail).length !== 2) throw new Error('worker biçimi beklenenden farklı');
  src = src.replace(tail, () => `self.__Chess=${cls};${tail}`);
  const out = [];
  const self = { postMessage: m => out.push(JSON.parse(JSON.stringify(m))) };
  vm.runInNewContext(src, { self, console, Date, Math, performance });
  let id = 0;
  const ask = data => { out.length = 0; self.onmessage({ data: { id: ++id, ...data } }); return out[0]; };
  return {
    Chess: self.__Chess, ask,
    move: (fen, level, history) => ask({ kind: 'move', fen, level, history }).result,
    evaluate: fen => ask({ kind: 'eval', fen }).evalResult,
    analyze: (fens, sans) => ask({ kind: 'analyze', fens, sans }).analysis,
  };
}
/** Uygulama paketindeki bulmaca listesi. */
function loadPuzzles() {
  const s = fs.readFileSync(bundlePath(), 'utf8'), a = s.indexOf('Bl=[{id:`p1`'), b = s.indexOf('],Vl=`', a);
  return JSON.parse(JSON.stringify(vm.runInNewContext('(' + s.slice(a + 3, b + 1) + ')')));
}
const LEVELS = Array.from({ length: 20 }, (_, i) => i + 1);
module.exports = { ROOT, ASSETS, loadWorker, loadPuzzles, workerPath, bundlePath, LEVELS };
