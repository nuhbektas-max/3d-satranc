// 3D sahne yamaları: animasyon güvenliği, kalite ayarı, kamera, dokunma, malzemeler.
module.exports = function scenePatches(rep) {
  // ---- Çizim döngüsü: bir karede hata olursa döngü durmaz, animasyon iptal edilir, kilit açılır
  rep('ya=()=>{if(ga)return;', 'ya=()=>{if(ga)return;try{xYb(),xErr=0}catch(e){xErr++<3&&console.error(`Sahne hatası, kurtarılıyor:`,e);try{xErr<30&&window.__rebuildPieces?.()}catch{}window.__animBusyUntil=0}s?va(ya):ha=requestAnimationFrame(ya)},xErr=0,xYb=()=>{', 'döngü');
  rep('F.update(),v.render(c,p),s?va(ya):ha=requestAnimationFrame(ya)};', 'F.update(),v.render(c,p)};', 'döngü sonu');
  // Yarıda kalan düelloyu sonuç konumuna getirir (geri alma, yeni oyun, hata, ayar değişikliği)
  rep('xi=(e,t)=>{if(e===bi)return;let n=bi;bi=e;', 'xFin=()=>{for(let e=ni.length-1;e>=0;e--){let t=ni[e];if(!t.isCapture)continue;t.defenderRig&&ei.remove(t.defenderRig.root);t.rig.root.position.copy(t.to);t.rig.root.position.y=uC;t.rig.root.rotation.y=t.rig.baseYaw;t.rig.root.scale.setScalar(1);sC(t.rig);ni.splice(e,1)}window.__animBusyUntil=0},' +
    'xi=(e,t)=>{if(e===bi)return;let n=bi;bi=e;xFin();if(t){let e=ti.get(t.from);for(let t=ni.length-1;t>=0;t--)e&&ni[t].rig===e&&ni.splice(t,1)}' +
    'window.__rebuildPieces=()=>{xFin();ni.length=0;for(let[,w]of Array.from(ti.entries()))ei.remove(w.root);ti.clear();let f=bi;bi=null;xi(f)};', 'iptal');
  // Test ve tanı: tahtadaki 3B taşların gerçek yerleri
  rep('A.current={syncBoard:xi,', 'window.__scene=()=>({pieces:Array.from(ti.entries()).map(([e,t])=>({sq:e,type:t.type,color:t.color,x:t.root.position.x,y:t.root.position.y,z:t.root.position.z,off:Math.hypot(t.root.position.x-dC(e).x,t.root.position.z-dC(e).z)})),roots:ei.children.length,anims:ni.length,moving:!!(di&&fi)||!!li,captures:ni.filter(e=>e.isCapture).length,calls:v.info.render.calls,tris:v.info.render.triangles,pixelRatio:v.getPixelRatio(),shadow:te.shadow.mapSize.x,shadows:v.shadowMap.enabled,blocked:e=>{let t=dC(e);t.y=.1;let n=new r6(p.position.clone(),t.clone().sub(p.position).normalize(),.1,p.position.distanceTo(t));return n.intersectObject(ie,!0).length>0},screen:(e,h=0)=>{let t=dC(e);t.y+=h;t.project(p);let n=v.domElement.getBoundingClientRect();return[n.left+(t.x+1)/2*n.width,n.top+(1-t.y)/2*n.height]}}),' +
    'window.__applyGfx=()=>{s||v.setPixelRatio(Math.min(window.devicePixelRatio,stCfg.pr));let e=stCfg.shadow;te.shadow.mapSize.x!==e&&(te.shadow.mapSize.set(e,e),te.shadow.map?.dispose(),te.shadow.map=null);window.__rebuildPieces?.()},A.current={syncBoard:(e,t)=>{try{xi(e,t)}catch(t){console.error(`Tahta eşitleme hatası, yeniden kuruluyor:`,t);bi=e;window.__rebuildPieces?.()}},', 'kalite');
  rep('v.setPixelRatio(s?1:Math.min(window.devicePixelRatio,2))', 'v.setPixelRatio(s?1:Math.min(window.devicePixelRatio,stCfg.pr))', 'piksel oranı');
  rep('te.shadow.mapSize.set(s?1024:2048,s?1024:2048)', 'te.shadow.mapSize.set(stCfg.shadow,stCfg.shadow)', 'gölge boyutu');

  // ---- Taş alma animasyonu: tam / hızlı / kapalı
  rep('let i=!!n;n&&(ti.delete(r),s=n)', 'let i=!!n&&stCfg.anim!==`off`;n&&(ti.delete(r),i?s=n:(ei.remove(n.root),fS.playCapture()))', 'animasyon kapalı');
  rep('y=i?(window.__animBusyUntil=Date.now()+15000,3.6):', 'y=i?(window.__animBusyUntil=Date.now()+4e3,stCfg.anim===`fast`?1.5:3.6):', 'animasyon süresi');
  // Kilit her karede tazelenir: animasyon sürdükçe geçerli, durursa kendiliğinden düşer
  rep('if(a.add(n.rig),n.hitStopRemaining>0)', 'if(a.add(n.rig),n.isCapture&&(window.__animBusyUntil=Date.now()+2500),n.hitStopRemaining>0)', 'kilit tazeleme');
  rep('pi=(e,t,n,r,i,a)=>{let o=', 'pi=(e,t,n,r,i,a)=>{t=Math.max(4,Math.round(t*stCfg.fx));let o=', 'kıvılcım sayısı');
  rep('_i=(e,t,n=14)=>{let r=', '_i=(e,t,n=14)=>{n=Math.max(5,Math.round(n*stCfg.fx));let r=', 'parça sayısı');

  // ---- Kamera: dar ekranda tahtanın tamamı görünür; ekran dönünce yeniden ortalanır
  // Uzaklaşınca kamera salondaki sütun ve duvarların (yarıçap ~15) dışına çıkmasın diye daha dik bakar.
  rep('function fC(e){switch(e){', 'function stFov(e){return e<1?Math.min(60,42+(1-e)*34):42}' +
    'function stView(e,t,n){e.fov=stFov(t/n);e.setViewOffset(t,n,0,Math.round(n*(t<n?.07:.085)),t,n)}' +
    'function fC(e){let t=fC0(e),n=window.innerWidth/Math.max(1,window.innerHeight),r=Math.max(n<1?0:11.6,4.5/(Math.tan(stFov(n)*Math.PI/360)*n)+2.6),i=t.pos.clone().sub(t.target),a=i.length();if(r>a){i.y+=a*Math.max(0,r/a-1.2)*1.1;t.pos.copy(t.target).add(i.setLength(Math.min(r,21)))}return t}function fC0(e){switch(e){', 'kamera');
  rep('_=fC(`white`);p.position.copy(_.pos);', '_=fC(`white`);stView(p,l,u);p.position.copy(_.pos);', 'görüş açısı'); // tahta alt panelin üstünde kalır
  rep('Ci=e=>{li=null;let t=fC(e);', 'xPre=`white`,Ci=e=>{xPre=e;li=null;let t=fC(e);', 'son açı');
  rep('p.aspect=e/t,p.updateProjectionMatrix(),v.setSize(e,t)', 'let n=p.aspect<1!=e/t<1;p.aspect=e/t,stView(p,e,t),p.updateProjectionMatrix(),v.setSize(e,t),n&&Ci(xPre)', 'ekran döndürme');

  // ---- Dokunma: iki parmakla yakınlaştırırken kare seçilmez; parmak kaymasına tolerans
  rep('ua=e=>{if(ra={x:e.clientX,y:e.clientY},', 'xPt=new Set,xMul=!1,xCan=e=>{xPt.delete(e.pointerId),xPt.size||(xMul=!1)},ua=e=>{xPt.add(e.pointerId),xPt.size>1&&(xMul=!0);if(ra={x:e.clientX,y:e.clientY},', 'dokunma başı');
  rep('da=e=>{if(sa){', 'da=e=>{let xM=xMul;xCan(e),e.pointerType===`touch`&&(ia=null);if(xM&&!sa)return;if(sa){', 'dokunma sonu');
  rep('Math.hypot(e.clientX-ra.x,e.clientY-ra.y)>6', 'Math.hypot(e.clientX-ra.x,e.clientY-ra.y)>(e.pointerType===`touch`?14:6)', 'dokunma payı');
  rep('v.domElement.addEventListener(`pointerup`,da)', 'v.domElement.addEventListener(`pointercancel`,xCan),v.domElement.addEventListener(`pointerup`,da)', 'dokunma iptali');

  // Taşın gövdesine dokunmak o taşı seçer (eskiden arkasındaki kare seçiliyordu). Zemindeki kare geçerli hedefse öncelik onundur.
  rep('let r=ta.intersectObjects(dn,!1);return r.length>0&&r[0].object.userData?.square?r[0].object.userData.square:null',
    'let r=ta.intersectObjects(dn,!1),i=r.length>0&&r[0].object.userData?.square?r[0].object.userData.square:null,a=null,o=1/0;for(let[e,t]of ti){let n=ta.intersectObject(t.body,!0);n.length&&n[0].distance<o&&(o=n[0].distance,a=e)}return a&&(xLg.has(a)||!xLg.has(i))?a:i', 'taş seçimi');
  rep('Si=(e,t,n,r,i,a)=>{', 'xLg=new Set,Si=(e,t,n,r,i,a)=>{xLg=new Set(t.map(e=>e.to));', 'geçerli hedefler');

  // ---- Malzemeler
  const mat = (a, b, l) => rep(a, b, 'malzeme ' + l);
  mat('whiteRoughness:.34,whiteMetalness:.08,whiteClearcoat:.28,whiteClearcoatRoughness:.34', 'whiteRoughness:.3,whiteMetalness:.02,whiteClearcoat:.6,whiteClearcoatRoughness:.18', 'mermer');
  mat('blackRoughness:.3,blackMetalness:.36,blackClearcoat:.38,blackClearcoatRoughness:.28', 'blackRoughness:.24,blackMetalness:.22,blackClearcoat:.85,blackClearcoatRoughness:.1', 'obsidyen');
  mat('whiteRoughness:.62,whiteMetalness:.02,whiteClearcoat:.08,whiteClearcoatRoughness:.55', 'whiteRoughness:.5,whiteMetalness:0,whiteClearcoat:.4,whiteClearcoatRoughness:.3', 'açık ahşap');
  mat('blackRoughness:.64,blackMetalness:.03,blackClearcoat:.08,blackClearcoatRoughness:.58', 'blackRoughness:.5,blackMetalness:0,blackClearcoat:.4,blackClearcoatRoughness:.3', 'koyu ahşap');
  mat('whiteRoughness:.32,whiteMetalness:.78,whiteClearcoat:.14,whiteClearcoatRoughness:.38', 'whiteRoughness:.28,whiteMetalness:.92,whiteClearcoat:.1,whiteClearcoatRoughness:.3', 'bronz');
  mat('blackRoughness:.38,blackMetalness:.82,blackClearcoat:.12,blackClearcoatRoughness:.42', 'blackRoughness:.34,blackMetalness:.9,blackClearcoat:.1,blackClearcoatRoughness:.35', 'demir');
  mat('blackSkin:`#4E535C`,blackFelt:`#4A2024`,useMarbleMap:!0', 'blackSkin:`#4E535C`,blackFelt:`#4A2024`,useMarbleMap:!1', 'bronz dokusu'); // metalde mermer damarı olmaz
  mat('whiteRoughness:.4,whiteMetalness:.04,whiteClearcoat:.22,whiteClearcoatRoughness:.38', 'whiteRoughness:.34,whiteMetalness:0,whiteClearcoat:.5,whiteClearcoatRoughness:.22', 'fildişi');
  // Tahta: vernikli ahşap
  rep('fn=new E2({map:I.lightSquareMap', 'fn=new e4({clearcoat:.4,clearcoatRoughness:.22,map:I.lightSquareMap', 'açık kare');
  rep('pn=new E2({map:I.darkSquareMap', 'pn=new e4({clearcoat:.45,clearcoatRoughness:.2,map:I.darkSquareMap', 'koyu kare');
};
