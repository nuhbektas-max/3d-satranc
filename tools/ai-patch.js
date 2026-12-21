const fs=require('fs');
let s=fs.readFileSync(process.argv[2],'utf8');
const start=s.indexOf('function ce(e,t){'), end=s.indexOf('function le(e){');
if(start<0||end<0) throw 'markers not found';
s=s.slice(0,start)+fs.readFileSync(__dirname+'/ai-computeMove.js','utf8').trim()+s.slice(end);
const rep=(a,b)=>{ if(s.split(a).length!==2) throw 'not unique: '+a; s=s.replace(a,b); };
rep('let z=0,B=0;','let z=0,B=0,ABORT=!1;');
rep('if(++B%1024==0&&Date.now()>z)return L(e)','if(ABORT||++B%1024==0&&Date.now()>z)return ABORT=!0,L(e)');
rep('if(i<=0||Date.now()>z)return a','if(i<=0)return a;if(Date.now()>z)return ABORT=!0,a');
fs.writeFileSync(process.argv[3],s);
let t=fs.readFileSync(process.argv[3],'utf8');
for (const a of ['z=Date.now()+260,B=0','z=Date.now()+90,B=0']) { if(t.split(a).length!==2) throw a; t=t.replace(a,a+',ABORT=!1'); }
fs.writeFileSync(process.argv[3],t);
