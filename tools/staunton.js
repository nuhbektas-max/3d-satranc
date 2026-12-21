/* === Klasik Staunton takımı: dönel işlenmiş mermer/ahşap gövde, keçe taban, oyma at başı === */
var stGeo=window.__stGeo||(window.__stGeo={});
function stCR(p,sub){let o=[];for(let i=0;i<p.length-1;i++){let a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<sub;k++){let t=k/sub,t2=t*t,t3=t2*t,f=(u,v,w,x)=>.5*(2*v+(-u+w)*t+(2*u-5*v+4*w-x)*t2+(-u+3*v-3*w+x)*t3);o.push([Math.max(0,f(a[0],b[0],c[0],d[0])),f(a[1],b[1],c[1],d[1])])}}o.push(p[p.length-1]);return o}
function stL(pts,seg){
  let P=stCR(pts,5),N=P.length,pos=[],nor=[],uv=[],idx=[];
  for(let i=0;i<N;i++){
    let a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)],dr=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dr,dy)||1,nr=dy/l,ny=-dr/l;
    for(let j=0;j<=seg;j++){let an=j/seg*Math.PI*2,s=Math.sin(an),c=Math.cos(an);pos.push(P[i][0]*s,P[i][1],P[i][0]*c);nor.push(nr*s,ny,nr*c);uv.push(j/seg*2,i/(N-1))}
  }
  for(let i=0;i<N-1;i++)for(let j=0;j<seg;j++){let a=i*(seg+1)+j,b=a+1,c=a+seg+1,d=c+1;idx.push(a,b,c,b,d,c)}
  let g=new x_;g.setAttribute(`position`,new o_(new Float32Array(pos),3));g.setAttribute(`normal`,new o_(new Float32Array(nor),3));g.setAttribute(`uv`,new o_(new Float32Array(uv),2));g.setIndex(idx);return g
}
function stFoot(rb){return[[0,0],[rb,0],[rb*1.03,.03],[rb*.98,.065],[rb*.84,.1],[rb*.74,.125]]}
function stProf(t){
  switch(t){
    case`p`:return[...stFoot(.29),[.2,.15],[.15,.23],[.12,.33],[.13,.38],[.175,.4],[.18,.425],[.14,.45],[.1,.47],[0,.47]];
    case`r`:return[...stFoot(.34),[.27,.16],[.2,.24],[.18,.34],[.175,.5],[.2,.56],[.27,.6],[.28,.7],[.27,.72],[0,.72]];
    case`n`:return[...stFoot(.34),[.27,.16],[.22,.22],[.25,.27],[.25,.3],[0,.3]];
    case`b`:return[...stFoot(.33),[.24,.16],[.17,.27],[.13,.4],[.12,.5],[.2,.54],[.21,.57],[.15,.6],[.12,.66],[.14,.7],[0,.7]];
    case`q`:return[...stFoot(.36),[.26,.16],[.18,.3],[.14,.48],[.13,.64],[.2,.7],[.21,.73],[.15,.76],[.17,.84],[.24,.97],[.26,1],[.21,1],[0,.98]];
    default:return[...stFoot(.37),[.27,.17],[.19,.32],[.15,.52],[.14,.7],[.21,.76],[.22,.79],[.16,.82],[.18,.9],[.25,1.04],[.26,1.07],[.2,1.07],[0,1.05]];
  }
}
function stK(e,t,n,r){
  let w=t===`w`,A=w?r.whiteArmor:r.blackArmor,T=w?r.whiteTrim:r.blackTrim,F=w?r.whiteFelt:r.blackFelt,
      h=new vh,g=new vh;h.add(g);
  let sh=new Y(n.shadowDisc,r.contactShadow);sh.position.y=.005;let sv=e===`p`?.8:1.05;sh.scale.set(sv,1,sv);h.add(sh);
  let rb={p:.29,r:.34,n:.34,b:.33,q:.36,k:.37}[e];
  let fe=Z(h,n.plinthDisk,F,0,.004,0,rb*2.5,.5,rb*2.5);fe.castShadow=!1;
  let G=stGeo[e]||(stGeo[e]=stL(stProf(e),56));
  let Q=Z(g,G,A,0,.03,0,1,1,1);
  let ring=(y,rad,th)=>Z(g,n.torus,T,0,y,0,rad*.97,rad*.97,th*.55,Math.PI/2);
  let ball=(x,y,z,s,m)=>Z(g,n.sphere,m||A,x,y,z,s,s,s);
  if(e===`p`){ball(0,.03+.56,0,.135);ring(.03+.41,.17,.5)}
  else if(e===`r`){
    ring(.03+.44,.19,.5);
    for(let i=0;i<6;i++){let a=i*Math.PI/3;Z(g,n.box,A,Math.sin(a)*.2,.03+.72+.07,Math.cos(a)*.2,.11,.14,.1,0,a,0)}
  }
  else if(e===`n`){
    let k=`n`,H=stGeo.nh;
    if(!H){
      let s=new Cv;s.moveTo(-.2,0);s.quadraticCurveTo(-.3,.18,-.24,.38);s.quadraticCurveTo(-.2,.54,-.08,.62);s.lineTo(-.045,.71);s.lineTo(.02,.63);s.quadraticCurveTo(.14,.61,.22,.47);s.quadraticCurveTo(.32,.33,.33,.22);s.quadraticCurveTo(.34,.14,.27,.13);s.quadraticCurveTo(.16,.16,.08,.26);s.quadraticCurveTo(.12,.12,.16,0);s.closePath();
      H=new s2(s,{depth:.2,bevelEnabled:!0,bevelSize:.04,bevelThickness:.06,bevelSegments:4,curveSegments:14});H.rotateY(-Math.PI/2);H.translate(.1,0,0);H.computeVertexNormals();stGeo.nh=H
    }
    Z(g,H,A,0,.3,-.01,1,1,1);
    ring(.03+.25,.24,.5);
    for(let sd of[-1,1]){ball(sd*.135,.3+.43,.1,.026,r.hoofDark);Z(g,n.cone,A,sd*.05,.3+.7,-.05,.04,.1,.04,0,0,sd*.18)}
    for(let i=0;i<5;i++)Z(g,n.box,T,0,.3+.56-i*.1,-.2-(i>1?.02:0)+(i==0?.05:0),.03,.07,.05,0,0,0)
  }
  else if(e===`b`){
    ring(.03+.52,.2,.5);
    let m=Z(g,n.sphere,A,0,.03+.82,0,.15,.23,.15);
    let cut=Z(g,n.box,r.hoofDark,0,.03+.86,.1,.04,.2,.16,0,0,.55);cut.castShadow=!1;
    ball(0,.03+1.04,0,.055,T)
  }
  else{
    let k=e===`k`;
    ring(.03+.7,.2,.5);ring(.03+(k?.82:.8),.185,.4);
    if(!k){for(let i=0;i<8;i++){let a=i*Math.PI/4;Z(g,n.cone,A,Math.sin(a)*.2,.03+1.04,Math.cos(a)*.2,.045,.1,.045);ball(Math.sin(a)*.2,.03+1.11,Math.cos(a)*.2,.03,T)}ball(0,.03+1.04,0,.08,T)}
    else{ball(0,.03+1.1,0,.07,T);Z(g,n.box,T,0,.03+1.22,0,.06,.26,.06);Z(g,n.box,T,0,.03+1.26,0,.2,.06,.06)}
  }
  return{root:h,body:g,type:e,color:t,baseYaw:(w?Math.PI:0)+(e===`n`?(w?-1:-1)*Math.PI/2:0),phase:Math.random()*Math.PI*2,stau:!0}
}
