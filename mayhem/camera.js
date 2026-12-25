/* Stadium camera. All table coordinates are in the same units as Match.
   The game camera and HUD use the same projection, including roll and pan.
   No raycasting, render targets, or extra scene passes. */
(function(){
'use strict';
const clamp=(x,min=0,max=1)=>Math.max(min,Math.min(max,x));
const ease=x=>x*x*(3-2*x);
const degree=Math.PI/180;
const lid=13.6;
class ArenaCamera {
 constructor(){this.reset()}
 reset(){
  this.pull=0;this.punch=0;this.release=0;this.jolt=0;this.bounce=0;this.bounceAge=1;this.zap=0;
  this.danger=0;this.chase=0;this.panX=0;this.panY=0;this.followX=0;this.followY=0;this.roll=0;this.clock=0;this.heat=0;
  this.turn=0;this.shockAge=1;this.iceAge=1;this.ghostAge=1;this.bigAge=1;
 }
 event(name,q,m){
  if(name==='phase'){
   if(q==='moving'){this.turn=m.turn?-1:1;this.bigAge=1}
   if(q==='aim'||q==='roll'||q==='reveal'||q==='replay'){
    this.reset()
   }
  }else if(name==='shot')this.release=clamp(q);
  else if(name==='kick'&&q.drive){
   this.punch=clamp((q.v-400)/1000);
   this.shockAge=0;this.jolt=this.punch;
   if(q.type===1)this.heat=1
  }else if(name==='iron')this.jolt=Math.max(this.jolt,clamp(q.v/2300)*.85);
  else if(name==='bigHit'){this.bigAge=0;this.jolt=1.25}
  else if(name==='bolt'&&q.chain){this.zap=Math.min(1,.51+.16*q.chain);this.shockAge=0}
  else if(name==='wall'&&q.ball&&q.type===7){
   this.bounce=Math.max(this.bounce,clamp(q.v/820));this.bounceAge=0
  }
  else if(name==='wall'&&q.ball&&q.type===4)this.heat=clamp(q.v/760);
  else if(name==='ice')this.iceAge=0;
  else if(name==='ghost')this.ghostAge=0
 }
 // Time here is wall time, including during slow-motion impacts.
 frame(f,m,dt,pull,mild,classic){
  const moving=m.phase==='moving',goal=m.phase==='goal',t=m.t;
  const active=moving||goal;
  const action=!classic&&!mild&&!!f.gl;
  const b=goal?m.goalPiece:m.subject,v=Math.hypot(b.vx,b.vy);
  // Follow the ball after release, not the aiming finger. The second
  // low-pass stage rounds off changes of direction on rapid bank shots.
  const movingBall=moving&&v>8;
  const follow=movingBall?ease(clamp((v-17)/220)):0;
  const launch=moving?clamp((.53-t)*3.3)*.30:0;
  const chase=Math.max(follow,launch);
  this.chase+=(chase-this.chase)*(1-Math.exp(-dt*(chase>this.chase?10:8.5)));
  const live=action&&active&&(!m.double||goal);
  this.clock+=dt;this.bounceAge+=dt;this.shockAge+=dt;this.bigAge+=dt;this.iceAge+=dt;this.ghostAge+=dt;
  this.release*=Math.exp(-dt*7);this.punch*=Math.exp(-dt*7);
  this.jolt*=Math.exp(-dt*11);this.bounce*=Math.exp(-dt*8);this.zap*=Math.exp(-dt*11);this.heat*=Math.exp(-dt*4);
  this.pull+=((mild?0:pull)-this.pull)*Math.min(1,dt*15);
  if(Math.abs(this.pull-(mild?0:pull))<.002)this.pull=mild?0:pull;
  const press=action?this.pull:0;
  const approach=follow*ease(clamp((Math.abs(b.x)-210)/215))*clamp((220-Math.abs(b.y))/90)*clamp(Math.sign(b.x)*b.vx/280);
  const flash=goal&&!mild?Math.exp(-t*7):0;
  const rush=goal?Math.min(1,t*7)*Math.exp(-Math.max(0,t-.22)*2.8):0;
  const k=1-Math.exp(-dt*11);
  const focus=goal?rush:follow;
  this.danger+=((goal?rush:approach)-this.danger)*k;
  // A short look-ahead offsets the lag of the two-stage spring. Bound it
  // so a fast bank never yanks the camera back across the field.
  const damp=1-Math.exp(-dt*(goal?13:10.8));
  const leadX=moving?clamp(b.vx*.054,-72,72):0;
  const leadY=moving?clamp(b.vy*.046,-38,38):0;
  this.panX+=(focus*clamp((b.x+leadX)/415,-1,1)-this.panX)*damp;
  this.panY+=(focus*clamp((b.y+leadY)/245,-1,1)-this.panY)*damp;
  this.followX+=(this.panX-this.followX)*damp;
  this.followY+=(this.panY-this.followY)*damp;
  const gravity=moving&&m.shot.gravity||0;
  this.roll+=(gravity*Math.sin(8*t)*.012-this.roll)*k;
  const w=f.w,h=f.h,u=Math.min(h,w*.68);
  this.dynamic=!!f.gl&&!classic;
  const push=live?Math.min(.142,this.chase*.118+this.punch*.018+this.release*.019+this.heat*.008+this.danger*.018)+rush*.1:0;
  const kick=live?(Math.sin(61*this.shockAge)*this.jolt*.006+Math.sin(this.clock*92)*.009*this.zap):0;
  const angle=live?this.roll+this.zap*.009*this.turn:0;
  const tilt=30-4*press+(live?this.danger*3+this.release+this.punch*1.5+rush*5:0);
  f.sin=this.dynamic?Math.sin(tilt*degree):.239;
  f.cos=Math.sqrt(1-f.sin*f.sin);
  f.zoom=1-.058*this.pull+push;
  this.inv=this.dynamic?1/1450:0;
  this.rc=Math.cos(angle);this.rs=Math.sin(angle);
  f.baseScale=this.dynamic?Math.min(w*.000729,h*.001331):Math.min(w*.000781,h*.001255);
  f.scale=f.baseScale*f.zoom;
  const track=live?this.followX*(.124+.012*this.danger+.069*rush):0;
  const lift=live?this.followY*.106+this.bounce*.013*Math.sin(this.bounceAge*32):0;
  f.cx=w*(.5-track)+u*(kick+flash*.017*Math.sin(t*72));
  f.cy=h*(this.dynamic?.491-.011*press-lift:.501)+u*(kick*.71+flash*.012*Math.cos(t*90));
  // The far goal can leave frame during the chase. Protect the ball on
  // sudden reversals, plus the near posts as the ball enters the box.
  if(live&&moving){
   const s=f.scale/(1-(b.y*f.sin+20*f.cos)*this.inv);
   const v=b.y*f.cos-20*f.sin;
   const x=(b.x*this.rc-v*this.rs)*s,y=(b.x*this.rs+v*this.rc)*s;
   const gutter=Math.max(34*s,.066*u);
   f.cx=clamp(f.cx,gutter-x,w-gutter-x);
   f.cy=clamp(f.cy,gutter-y,h-gutter-y);
   const box=ease(clamp((Math.abs(b.x)-205)/200));
   const span=(568+155*Math.abs(this.rs))*f.scale/(1-(125*f.sin+59*f.cos)*this.inv);
   const edge=box*(span+.017*w);
   if(b.x>0)f.cx=Math.min(f.cx,w-edge);else f.cx=Math.max(f.cx,edge)
  }
  this.s=f.scale;this.cx=f.cx;this.cy=f.cy;this.cos=f.cos;this.sin=f.sin
 }
 place(cam,w,h){
  const dist=1/this.inv;
  cam.aspect=w/h;cam.fov=2*Math.atan(h/(2*this.s*dist))/degree;
  cam.position.set(0,dist*this.cos,dist*this.sin);cam.lookAt(0,0,0);
  cam.rotateZ(Math.atan2(this.rs,this.rc));cam.updateProjectionMatrix();
  // Shift the lens centre; the two goals remain the same size when panning.
  const e=cam.projectionMatrix.elements;
  e[8]=1-2*this.cx/w;e[9]=2*this.cy/h-1;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  cam.updateMatrixWorld()
 }
 screen(x,y,z=0){
  const scale=this.s/(1-(y*this.sin+z*this.cos)*this.inv);
  const v=y*this.cos-z*this.sin;
  return {x:this.cx+(x*this.rc-v*this.rs)*scale,y:this.cy+(x*this.rs+v*this.rc)*scale,scale}
 }
 table(x,y){
  const u=(x-this.cx)/this.s,v=(y-this.cy)/this.s;
  const down=v*this.rc-u*this.rs;
  const py=(down*(1-lid*this.cos*this.inv)+lid*this.sin)/(this.cos+down*this.sin*this.inv);
  return {x:(u*this.rc+v*this.rs)*(1-(py*this.sin+lid*this.cos)*this.inv),y:py}
 }
 // Freeze the local tangent at touch-down. A straight drag stays straight
 // through the camera pullback, with symmetric power at either end.
 grip(p){
  const a=this.screen(p.x,p.y,lid);
  const shear=p.x*this.sin*this.inv*a.scale/this.s;
  const slope=this.cos+(p.y*this.cos-lid*this.sin)*this.sin*this.inv*a.scale/this.s;
  return {scale:a.scale,shear,slope}
 }
}
window.ArenaCamera=ArenaCamera;
})();
