// Orijinal worker'daki arama kodunu engine.js + engine-glue.js ile değiştirir.
// Kullanım: node ai-patch.js <orijinal worker> <çıktı>   (build.js de bunu çağırır)
const fs = require('fs');
function patchWorker(s) {
  const a = s.indexOf('let F={p:100'), b = s.indexOf('self.onmessage=');
  if (a < 0 || b < a) throw new Error('worker işaretleri bulunamadı');
  const src = f => fs.readFileSync(`${__dirname}/${f}`, 'utf8');
  s = s.slice(0, a) + '\n' + src('engine.js') + src('engine-glue.js') + s.slice(b);
  const rep = (x, y) => { if (s.split(x).length !== 2) throw new Error('tekil değil: ' + x); s = s.replace(x, () => y); };
  rep('kind:o}=e.data', 'kind:o,history:hs}=e.data');
  rep('ce(n,r)', 'ce(n,r,hs)');
  return s;
}
module.exports = { patchWorker };
if (require.main === module) fs.writeFileSync(process.argv[3], patchWorker(fs.readFileSync(process.argv[2], 'utf8')));
