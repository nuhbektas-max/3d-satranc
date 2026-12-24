}else{
/* === DÜELLO: yaklaşma -> 4 karşılıklı vuruş -> son darbe -> düşüş === */
let xN=stCfg.anim===`fast`?2:4,xD=n.defenderRig,xY=n.moveYaw,xB=n.defenderDefeatStartYaw,xH=Math.sin(xY),xZ=Math.cos(xY);
if(r<.16){
  let xT=mC(r/.16);
  n.rig.root.position.lerpVectors(n.from,n.clashPos,xT),n.rig.root.position.y=n.isKnight?Math.sin(r/.16*Math.PI)*1.1:uC,n.rig.root.rotation.y=pC(n.rig.root.rotation.y,xY,Math.min(1,e*14));
  rC(n.rig,xT*Math.PI*(n.isKnight?14:11)*.32,!0,xT*.65),n.trailCooldown-=e,n.trailCooldown<=0&&(vi(n.rig.root.position),n.trailCooldown=.06),(n.rig.type===`r`||n.rig.type===`b`||n.rig.type===`n`)&&n.rig.root.position.y<.08&&(n.stepDustCooldown-=e,n.stepDustCooldown<=0&&(hi(n.rig.root.position),n.stepDustCooldown=.22));
  xD&&(xD.root.rotation.y=pC(xD.root.rotation.y,xB,Math.min(1,e*10)),sC(xD),iC(xD,Math.min(1,r/.16*1.3)));
}else if(r<.8){
  let xK=(r-.16)/.64*xN,xE=Math.min(xN-1,Math.floor(xK)),xF=Math.min(1,xK-xE),xA=xN<4||xE!==1;
  sC(n.rig),xD&&sC(xD);
  n.rig.root.rotation.y=xY,xD&&(xD.root.rotation.y=xB);
  let xS=xA?n.rig:xD,xG=xA?xD:n.rig;
  xS&&oC(xS,xF);
  xG&&iC(xG,xE===xN-1?Math.max(0,1-Math.max(0,xF-.35)*2.5):1);
  let xL=Math.sin(xF*Math.PI)*.14,xP=xF>.45?Math.sin(Math.min(1,(xF-.45)/.55)*Math.PI)*(xE===xN-1?.2:.09):0;
  n.rig.root.position.copy(n.clashPos),n.rig.root.position.y=uC;
  xD&&(xD.root.position.copy(n.to),xD.root.position.y=uC);
  xA?(n.rig.root.position.x+=xH*xL,n.rig.root.position.z+=xZ*xL,xD&&(xD.root.position.x+=xH*xP,xD.root.position.z+=xZ*xP)):(xD&&(xD.root.position.x-=xH*xL,xD.root.position.z-=xZ*xL),n.rig.root.position.x-=xH*xP,n.rig.root.position.z-=xZ*xP);
  n.hitsDone||(n.hitsDone=[]);
  if(!n.hitsDone[xE]&&xF>=.45){
    n.hitsDone[xE]=1;
    let xC=new q().lerpVectors(n.clashPos,n.to,.5);
    if(xE===xN-1){yi(xC,xY,xD?.color??null,n.rig.type),n.hitStopRemaining=.13;if(xD&&xD.stau){xD.root.visible=!1;_i(new q(n.to.x,0,n.to.z),xD.color,36);hi(n.to);hi(n.to)}}
    else{try{n.rig.stau?fS.playCapture():fS.playSwordClash()}catch{}let xW=new q(xC.x,n.rig.type===`n`||n.rig.type===`b`?.5:.82,xC.z);pi(xW,30,`#FFD98A`,.05,1.2,!0),pi(xW,10,`#FFFFFF`,.035,1.5,!0),ci=Math.max(ci,.09),n.hitStopRemaining=.06}
  }
}else{
  let xT=(r-.8)/.2;
  if(xD){
    let xk=mC(Math.min(1,xT*2.5))*.22;
    xD.root.position.copy(n.to),xD.root.position.x+=xH*xk,xD.root.position.z+=xZ*xk;
    xD.root.rotation.y=xB;
    aC(xD,Math.min(.55,xT*1.1));
    let xs=xT<.55?1:Math.max(.01,1-(xT-.55)/.45);
    xD.root.scale.setScalar(xs),xD.root.position.y=uC-Math.max(0,xT-.55)/.45*.3;
    !n.fellDust&&xT>.45&&(n.fellDust=1,hi(xD.root.position),hi(xD.root.position),ci=Math.max(ci,.06));
  }
  let xm=mC(Math.max(0,(xT-.35)/.65));
  n.rig.root.position.lerpVectors(n.clashPos,n.to,xm),n.rig.root.position.y=uC;
  n.rig.root.rotation.y=pC(n.rig.root.rotation.y,xm<.6?xY:n.rig.baseYaw,Math.min(1,e*9));
  xm>0?rC(n.rig,xm*Math.PI*2.2,!1,xm):sC(n.rig);
}
}
