/* Transparent touch layer: illustrated captains, aiming, hit effects and celebrations. */
(function(){
'use strict';
const {W,H,G,R,S,MAX,heroes,balls,CELEBRATE}=Mayhem;
const TAU=Math.PI*2,red='#ff2843',blue='#1497ff',sun='#ffe929',ink='#051438',white='#fff';
const team=[red,blue],bright=['#ff9572','#77faff'];
const rand=Math.random,abs=Math.abs,clamp=(x,l=0,h=1)=>Math.min(h,Math.max(x,l));
const pics={},cache={};
function load(src){
 const a=new Image();a.src='art/'+src+'.png';pics[src]=a;
 return new Promise(resolve=>{a.onload=a.onerror=resolve})
}
const artReady=Promise.all(['balls','bursts',...heroes.map((_,i)=>'c'+i),...balls.slice(0,8).map((_,i)=>'map-'+i)].map(load));
// Mouth regions and the red gems in the crown stay fixed when changing
// teams. Coordinates are measured in 180-unit portrait proofs.
const faces=[
 [[92,53,15,8],[107,85,14,9],[85,68,14,12],[101,54,14,10],[97,56,13,9],[105,82,11,10]],
 [],
 [[100,50,33,18],[115,74,27,14],[88,63,22,19],[104,51,23,19],[96,54,18,20],[113,62,27,21]],
 [[102,45,19,10],[116,72,17,11],[90,52,16,14],[99,41,17,13],[104,45,14,13],[113,63,11,11]],
 [[98,55,16,12],[112,80,10,7],[103,67,16,12],[103,54,20,11],[99,64,13,17],[109,73,17,11]],
 [[101,52,15,9],[105,79,10,9],[101,64,14,12],[90,53,16,11],[99,53,12,13],[108,77,9,10]],
 [[96,56,16,9],[102,85,17,12],[92,72,14,13],[97,55,16,16],[97,62,12,14],[105,81,13,10]],
 [[100,55,23,14],[115,84,22,10],[95,65,20,16],[101,50,26,14],[98,54,16,16],[116,74,20,13]]
];
function sprite(n,side,pose){
 const key=n+'_'+side+'_'+pose;
 if(cache[key])return cache[key];
 const canvas=document.createElement('canvas');canvas.width=canvas.height=352;
 const ctx=canvas.getContext('2d'),image=pics['c'+n];
 if(!image.naturalWidth)return canvas;
 ctx.drawImage(image,352*(pose%3),352*Math.floor(pose/3),352,352,0,0,352,352);
 // Recolor the kit only, preserving faces, eyes, hair and outlines.
 if(side!==Number(n===1))try{
  const pixels=ctx.getImageData(0,0,352,352),buf=pixels.data;
  const mask=faces[n][pose];
  for(let i=0;i<buf.length;i+=4){
   if(!buf[i+3])continue;
   const x=((i/4)%352)*180/352,y=Math.floor(i/1408)*180/352;
   if(side&&(n===4&&y<58||Math.abs(x-mask[0])<mask[2]&&Math.abs(y-mask[1])<mask[3]))continue;
   const r=buf[i],g=buf[i+1],b=buf[i+2];
   if(side&&r>70&&r>1.6*g&&r>1.3*b&&g-b<19){
    buf[i]=b*.6;buf[i+1]=g+(r-g)*.34;buf[i+2]=r
   }else if(!side&&b>80&&b>1.38*r&&b>g*1.12){
    buf[i]=b;buf[i+1]=Math.max(r*.6,g-(b-r)*.28);buf[i+2]=r*.56+b*.12
   }
  }
  ctx.putImageData(pixels,0,0)
 }catch(e){}
 return cache[key]=canvas
}
function paint(ctx,n,side,pose,x,y,size,angle=0,stretch=1){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);
 ctx.scale(side&&n>1?-1:1,stretch);ctx.drawImage(sprite(n,side,pose),-size*.5,-size,size,size);ctx.restore()
}
function thumb(n,side,pose=0,crop=false){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=crop?236:352;
 const c=canvas.getContext('2d');
 if(crop)c.drawImage(sprite(n,side,pose),49,0,254,254,0,0,236,236);
 else paint(c,n,side,pose,176,352,352);
 canvas.setAttribute('aria-hidden','true');return canvas
}
// The picker uses the original icons. A complete UV bake is used on the sphere.
function wrap(n,c,w,h){
 const map=pics['map-'+n];
 if(!map||!map.naturalWidth)return false;
 c.drawImage(map,0,0,w,h);return true
}
// Vector badge art for the new balls. One small cached tile per
// design serves the picker, guide, roulette and canvas fallback.
function badgeBall(n){
 if(cache['ball'+n])return cache['ball'+n];
 const sheet=document.createElement('canvas');sheet.width=sheet.height=192;
 const c=sheet.getContext('2d');c.translate(96,96);c.lineCap='round';
 const sphere=(x,y,r,light,mid,dark,border=ink)=>{
  const a=c.createRadialGradient(x-r*.4,y-r*.46,r*.08,x,y,r);
  a.addColorStop(0,light);a.addColorStop(.75,mid);a.addColorStop(1,dark);
  ring(c,x,y,r,a);ring(c,x,y,r,border,Math.max(2,r*.065))
 };
 const arc=(x,y,r,from,to,col,width)=>{
  c.beginPath();c.arc(x,y,r,from,to);c.strokeStyle=col;c.lineWidth=width;c.stroke()
 };
 if(n===8){
  c.rotate(.38);line(c,0,-60,1,-76,ink,18);line(c,0,-60,1,-76,'#ffb11d',8);
  for(let i=0;i<8;i++){const a=i*TAU/8;line(c,Math.cos(a)*9,-76+Math.sin(a)*9,Math.cos(a)*18,-76+Math.sin(a)*18,'#ff6826',6)}
  star(c,0,-76,19,sun);ring(c,0,-76,7,white);
  c.translate(0,9);c.fillStyle='#ff662d';c.fillRect(-18,-78,36,18);
  sphere(0,0,69,'#697aa4','#1b2145','#090d29');
  arc(0,0,62,0,TAU,'#fe954c',4);arc(0,0,52,3.6,4.35,'#e8f7ff',8);
  c.rotate(-.38);
  for(let j=0;j<16;j++){
   c.rotate(TAU/16);c.beginPath();c.moveTo(0,j%2?18:48);c.lineTo(-11,11);c.lineTo(11,11);c.fillStyle='#ff5722';c.fill()
  }
  star(c,0,2,36,sun);star(c,0,2,21,white)
 }else if(n===9){
  sphere(-6,4,72,'#fff0ff','#ff43af','#98045f');
  arc(-6,4,64,0,TAU,'#ffb1de',5);arc(-6,4,53,3.55,4.22,white,11);
  for(const [x,y,r] of [[45,-41,30],[54,27,21],[-30,46,14],[1,-8,19]]){
   sphere(x,y,r,'#fff','#ff86cf','#ed2e9b','#fff1f8');ring(c,x-r*.3,y-r*.3,r*.22,white)
  }
 }else if(n===10){
  sphere(0,8,72,'#fff','#fff1bf','#ff9820');
  for(const [x,y,r] of [[-20,-57,16],[0,-69,19],[18,-58,14]])sphere(x,y,r,'#ff9e76','#f53527','#bf142c');
  for(const j of [-1,1]){
   ring(c,j*31,-3,12,ink);ring(c,j*31-3,-7,4,white);
   ring(c,j*46,19,9,'#ff8893')
  }
  sphere(0,40,14,'#ff9867','#ff3434','#991723');
  c.beginPath();c.moveTo(-28,18);c.lineTo(0,3);c.lineTo(28,18);c.lineTo(0,36);c.closePath();
  c.fillStyle='#ffb20e';c.fill();c.strokeStyle='#ab430b';c.lineWidth=5;c.stroke()
 }else{
  sphere(0,0,79,'#ebfaff','#515e88','#161836');
  arc(0,0,71,0,TAU,'#a4e1ff',6);c.rotate(-.39);
  for(const j of [-1,1]){
   c.beginPath();c.ellipse(0,0,34,74,0,0,TAU);c.strokeStyle=j<0?ink:'#b0cbea';c.lineWidth=j<0?13:6;c.stroke()
  }
  c.fillStyle=ink;c.fillRect(-76,-20,152,40);c.fillStyle='#7083a5';c.fillRect(-76,-14,152,28);
  for(const x of [-60,-32,0,32,60])sphere(x,0,9,white,'#a0c0de','#445470')
 }
 return cache['ball'+n]=sheet
}
const badgeURLs={};
function ballURL(i){return badgeURLs[i]||(badgeURLs[i]=badgeBall(i).toDataURL())}
function flatBall(c,n,r){
 if(n>=8){c.drawImage(badgeBall(n),-1.22*r,-1.22*r,2.44*r,2.44*r);return true}
 if(!pics.balls.naturalWidth)return false;
 c.drawImage(pics.balls,n%4*192,(n>>2)*192,192,192,-r*1.22,-r*1.22,r*2.44,r*2.44);
 return true
}
window.Art={sprite,paint,thumb,wrap,flatBall,ballURL,ready:artReady};
function sticker(c,key,n,x,y,w,angle=0){
 if(key==='balls'&&n>=8){
  c.save();c.translate(x,y);c.rotate(angle);c.drawImage(badgeBall(n),-w/2,-w/2,w,w);c.restore();return
 }
 const size=key==='balls'?192:320,im=pics[key];
 if(!im.naturalWidth)return;
 c.save();c.translate(x,y);c.rotate(angle);
 c.drawImage(im,n%4*size,(n>>2)*size,size,size,-w/2,-w/2,w,w);c.restore()
}
function ring(c,x,y,r,color,weight=0){
 if(r<=0)return;
 c.beginPath();c.arc(x,y,r,0,TAU);
 if(weight){c.strokeStyle=color;c.lineWidth=weight;c.stroke()}else{c.fillStyle=color;c.fill()}
}
function line(c,x,y,tx,ty,color,width){
 c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
function star(c,x,y,size,color){
 c.beginPath();
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5-1.57;c.lineTo(x+Math.cos(a)*size*(i%2?.51:1),y+Math.sin(a)*size*(i%2?.51:1))
 }
 c.closePath();c.fillStyle=color;c.fill()
}
function text(c,value,x,y,h,color=white,bg=ink){
 c.save();c.translate(x,y);
 c.font='italic 900 '+h+'px ImpactGame, Impact, sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.lineJoin='round';c.lineWidth=Math.max(2,h*.17);c.strokeStyle=bg;
 c.strokeText(value,0,h*.045);c.strokeText(value,0,-h*.02);c.fillStyle=color;c.fillText(value,0,-h*.02);c.restore()
}
function ribbon(c,x,y,w,h,color,stroke=white){
 c.save();c.translate(x,y);c.transform(1,0,-.18,1,0,0);
 c.fillStyle=ink;c.fillRect(-w/2-2,-h/2+2,w+4,h+4);c.fillStyle=color;c.fillRect(-w/2,-h/2,w,h);
 c.lineWidth=h*.055;c.strokeStyle=stroke;c.strokeRect(-w/2,-h/2,w,h);c.restore()
}
function pop(t){
 const f=clamp(t)-1;return 1+2.7*f*f*f+1.7*f*f
}
// One deterministic particle seed per goal; both cameras use the same
// signature, timing and colours. Screen-facing particles follow the net.
// A little painted cloud made of overlapping spheres, cached by palette.
// Each particle has its own trajectory, growth, rotation and lifespan.
const smoke=[
 ['#fffecd','#ffb31e','#fb4e10','#7d1647'],
 ['#f3ffff','#7fe5ff','#325fe1','#30268a'],
 ['#f6ffbe','#aff54e','#429b38','#134936'],
 null,null,null,
 ['#fff9ff','#ffcdf7','#ff7bcc','#8943cb'],
 ['#ffffff','#c6fffd','#31cef8','#145cdc']
];
const puffs={};
function cloud(n){
 if(puffs[n])return puffs[n];
 const canvas=document.createElement('canvas');canvas.width=canvas.height=144;
 const c=canvas.getContext('2d'),colors=smoke[n];
 for(let i=0;i<=7;i++){
  const a=i*TAU/7,r=i===7?42:22+Math.cos(i*9)*5;
  const x=72+(i===7?0:38*Math.cos(a)),y=72+(i===7?0:35*Math.sin(a));
  const fill=c.createRadialGradient(x-r*.22,y-r*.42,r*.1,x,y,r);
  fill.addColorStop(0,colors[0]);fill.addColorStop(.57,colors[1]);
  fill.addColorStop(.85,colors[2]);fill.addColorStop(1,colors[3]+'80');
  ring(c,x,y,r,fill)
 }
 return puffs[n]=canvas
}
const palettes=[
 ['#ff411a','#ff9614','#ffe143','#fff5ad'], // rocket fuel
 ['#3971ff','#1be3ff','#aafaff','#ffea42'], // forked bolts
 ['#36c76c','#b2ff14','#ffd638','#ff7c1e'], // meteor debris
 ['#9a47ff','#ff46e5','#ffeaff','#60f5ff'], // comet spiral
 ['#fa8126','#ffd025','#fff598','#ff5c42'], // crown jewels
 ['#035dff','#27edfc','#fe992a','#fff3bc'], // three-point arcs
 ['#c444ff','#ff78aa','#ffdc41','#fffbea'], // feather storm
 ['#0081ff','#19e3ff','#77ffde','#fffbfb']  // tidal spray
];
function makeBurst(id,low,mild){
 let seed=1409+id*1681;
 const roll=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const all=[],colors=palettes[id];
 // Primary ring, centre-facing spray, delayed star shells, paper shower.
 const counts=mild?[10,12,3,8]:low?[36,44,28,44]:[88,114,74,93];
 for(let group=0;group<4;group++){
  for(let j=0;j<counts[group];j++){
   const phase=j/counts[group];
   const a=group===1?(roll()-.5)*2.44:phase*TAU+.11*roll();
   const speed=group===1?.45+.94*roll():.17+.6*roll();
   const arc=group===3;
   const wait=group===2?.23+roll()*.32:arc?.08+roll()*.68:.085*roll();
   const size=arc?4+roll()*7:group===2?4+roll()*8:1.7+roll()*3.7;
   const life=arc?1+roll()*.81:group===2?.63+roll()*.86:.26+roll()*.74;
   all.push({group,wait,life,a,size,spin:roll()*14-7,blink:roll()*6.28,
    dx:Math.cos(a)*speed+(arc?.34:.06),dy:Math.sin(a)*speed-(arc?.34:0),
    dz:roll()*(arc?.51:.25),color:j%7?colors[j%4]:white})
  }
 }
 const clouds=[];
 if(!mild&&smoke[id]){
  const count=low?12:29;
  for(let i=0;i<count;i++){
   const a=i/count*TAU+.18*roll();
   clouds.push({a,wait:roll()*.33,reach:.16+.32*roll(),size:.17+.16*roll(),
    life:.75+roll()*.95,spin:2.2*roll()-1.1,rise:roll()*.23})
  }
 }
 return {id,all,colors,clouds}
}
function glint(c,x,y,r,color){
 c.beginPath();c.moveTo(x,y-r*1.55);c.lineTo(x+.25*r,y-.22*r);
 c.lineTo(x+r,y);c.lineTo(x+.2*r,y+.2*r);c.lineTo(x,y+r*1.55);
 c.lineTo(x-.23*r,y+.2*r);c.lineTo(x-r,y);c.lineTo(x-.23*r,y-.23*r);
 c.closePath();c.fillStyle=color;c.fill()
}
// Distinct moving silhouettes at the heads of the streamers.
function mascotSpark(c,n,x,y,p,angle,pal,j){
 c.save();c.translate(x,y);
 c.lineJoin='round';c.lineCap='round';
 const poly=(pts,color,border=ink,w=.005)=>{
  c.beginPath();c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  c.closePath();c.fillStyle=color;c.fill();
  if(border){c.strokeStyle=border;c.lineWidth=w;c.stroke()}
 };
 if(n===0){ // six little rockets
  c.rotate(angle);
  poly([-.018,-.018,-.059,-.036,-.051,0,-.059,.036,-.018,.018],red);
  poly([-.036,-.018,.011,-.021,.055,0,.011,.021,-.036,.018],white);
  poly([.017,-.018,.055,0,.017,.018],red,null);
  ring(c,-.007,0,.009,blue);ring(c,-.007,0,.009,ink,.003)
 }else if(n===2){ // fractured lava stones
  c.rotate(p*8+j);
  poly([-.038,-.021,-.009,-.045,.028,-.034,.046,.006,.012,.044,-.032,.03],'#324036','#baff03',.007);
  poly([-.03,-.014,-.001,-.03,.022,-.017,.007,-.008],'#7fb445',null);
  poly([.036,.011,-.003,0,.003,.012,-.024,.008,.015,.03,.008,.014],sun,null)
 }else if(n===4){
  c.rotate(.4*Math.sin(7*p+j));
  poly([-.057,-.024,-.024,-.005,0,-.044,.023,-.005,.057,-.024,.042,.032,-.042,.032],sun,'#a34411');
  ring(c,0,.004,.011,red);line(c,-.031,.021,.031,.021,white,.005)
 }else if(n===5){
  ring(c,0,0,.053,ink);ring(c,0,0,.047,'#ff9020');
  c.rotate(p*10);
  line(c,0,-.047,0,.047,ink,.005);line(c,-.047,0,.047,0,ink,.005);
  for(const side of [-1,1]){
   c.beginPath();c.moveTo(.034*side,-.033);
   c.quadraticCurveTo(.002*side,0,.034*side,.033);
   c.lineWidth=.005;c.strokeStyle=ink;c.stroke()
  }
 }else if(n===7){
  ring(c,0,0,.036,'#1cefff85');ring(c,0,0,.036,'#e6ffff',.005);
  ring(c,-.014,-.014,.008,white)
 }else{
  c.rotate(p*10);
  star(c,0,0,.064,pal[j%2?3:1]);glint(c,0,0,.031,white)
 }
 c.restore()
}
// Tiny cached sprites keep shading, glows and foam out of the frame loop.
function tile(size,paint){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const c=canvas.getContext('2d');c.translate(size/2,size/2);paint(c);
 return canvas
}
function wash(c,r,stops){
 const grad=c.createRadialGradient(0,0,0,0,0,r);
 for(const [at,color] of stops)grad.addColorStop(at,color);
 ring(c,0,0,r,grad)
}
let sprayArt;
function waterArt(){
 if(sprayArt)return sprayArt;
 const bead=tile(32,c=>{
  wash(c,16,[[0,'#88efff'],[.52,'#1acbf1'],[.72,'#c1ffff'],[.83,'#ffffffb0'],[1,'#02c5ff00']]);
  ring(c,-4,-5,5,white);ring(c,5,4,2,white)
 });
 const mist=tile(48,c=>wash(c,24,[[0,'#ffffffec'],[.28,'#dcffffc0'],[.65,'#a5ffff5e'],[1,'#82e9ff00']]));
 const foam=tile(72,c=>{
  wash(c,36,[[0,'#98ffff'],[.5,'#36eaffb5'],[1,'#44caff00']]);
  for(let j=0;j<36;j++){
   const d=28*Math.sqrt(j/36),x=Math.cos(2.4*j)*d,y=Math.sin(2.4*j)*d;
   const r=3+5*(1-j/36);
   ring(c,x,y,r,j%3?'#eeffffce':'#74eeffda');
   ring(c,x-r*.18,y-r*.3,r*.57,'#ffffffdf')
  }
 });
 const glimmer=tile(80,c=>{
  c.scale(1,.43);
  wash(c,38,[[0,'#efffffbc'],[.52,'#38faff56'],[1,'#25deff00']]);
  for(let j=0;j<20;j++){
   const x=Math.sin(j*47)*j*1.8,y=Math.cos(j*19)*16;
   ring(c,x,y,2+2*Math.sin(j*31),j%2?'#f3ffffda':'#6ffaffce')
  }
  c.scale(1,1.8);glint(c,0,0,10,white)
 });
 return sprayArt=[foam,bead,mist,glimmer]
}
// Emit by distance rather than frame count. The ring buffer recycles the
// oldest particle first, including during a multi-puck lightning chain.
class Spray {
 constructor(){
  this.pool=Array.from({length:192},()=>({life:0}));
  this.track=Array.from({length:12},()=>({}));
  this.clear()
 }
 clear(){
  this.cursor=0;this.time=0;
  for(const d of this.pool)d.life=0;
  for(const p of this.track){p.wet=false;p.x=NaN;p.remainder=0}
 }
 drop(type,x,y,vx,vy,size,life,rise){
  const d=this.pool[this.cursor++%(this.low?76:192)];
  d.type=type;d.x=x;d.y=y;d.vx=vx;d.vy=vy;d.life=life;d.age=0;d.size=size;d.rise=rise
 }
 impact(x,y,strength){
  const count=this.low?10:24;
  for(let i=0;i<count;i++){
   const a=(i+rand())*TAU/count,v=(55+rand()*245)*strength;
   const type=i%4===0?0:i%5===0?2:1;
   this.drop(type,x,y,v*Math.cos(a),v*Math.sin(a),
    type===1?5+rand()*9:18+rand()*22,.28+.28*rand(),type===0?2:strength*(24+rand()*84))
  }
 }
 emit(p,i,x,y,z,dt){
  const last=this.track[i],dx=x-last.x,dy=y-last.y,d=Math.hypot(dx,dy);
  if(d>0&&dt>0&&d<190&&z<9&&d/dt>85){
   const energy=clamp(d/dt/1300,.22,1),nx=dx/d,ny=dy/d;
   const spacing=this.low?22:14;
   let along=spacing-last.remainder;
   for(;along<=d;along+=spacing){
    for(const side of [-1,1]){
     const lateral=(p.r*.76+rand()*10)*side;
     const sx=last.x+nx*along-ny*lateral,sy=last.y+ny*along+nx*lateral;
     const spread=side*(35+energy*(92+rand()*166)),back=energy*(50+rand()*138);
     const vx=-ny*spread-nx*back,vy=nx*spread-ny*back;
     // Short, uneven fans of foam skim the surface; the droplets fly higher.
     this.drop(0,sx,sy,vx*.62,vy*.62,9+energy*(8+rand()*16),.19+.18*rand(),1);
     this.drop(1,sx,sy,vx,vy,6+rand()*7,.22+.22*rand(),(13+36*rand())*energy);
     if(!this.low){
      this.drop(1,sx,sy,vx*1.4,vy*1.4,4+rand()*4,.28+rand()*.2,energy*(24+55*rand()));
      this.drop(2,sx,sy,vx*.46,vy*.46,20+rand()*27,.18+rand()*.16,energy*12)
     }
    }
   }
   last.remainder=(last.remainder+d)%spacing;
   last.wet=true
  }else if(last.wet&&d/dt<48){
   last.wet=false;
   for(let j=0;j<12;j++){
    const a=j*TAU/12;
    this.drop(0,x+p.r*Math.cos(a),y+p.r*Math.sin(a),80*Math.cos(a),80*Math.sin(a),14,.44,0)
   }
  }
  last.x=x;last.y=y
 }
 draw(show,m,time){
  const c=show.c,field=show.field,f=field.frames,dt=time-this.time;
  this.low=show.low;
  if(dt<0)this.clear();
  if(dt>0){
   for(const p of m.pieces){
    if(f.mask&(1<<p.id))continue;
    const i=p.id*4;
    this.emit(p,p.id,f[i],f[i+1],f[i+2],dt)
   }
  }
  this.time=time;
  const sprites=waterArt();
  c.save();
  for(const d of this.pool){
   if(!d.life)continue;
   const u=d.age/d.life;
   if(u>=1){d.life=0;continue}
   const travel=d.age*(1-.32*u),x=d.x+travel*d.vx,y=d.y+travel*d.vy;
   d.age+=Math.max(0,dt);
   if(abs(x)>W+18||abs(y)>H+18)continue;
   const z=3+d.rise*4*u*(1-u),at=show.screen(x,y,z);
   if(field.replay&&field.gl&&field.v.z>=1)continue;
   const s=at.scale||clamp(Math.hypot(show.screen(x+8,y,z).x-at.x,show.screen(x,y+8,z).x-at.x)/8,.1,4);
   const size=d.size*s*(d.type===1?1-.54*u:.83+u*.56);
   c.globalAlpha=d.type===1?clamp(3-3*u):(.84-.84*u);
   c.drawImage(sprites[d.type],at.x-size/2,at.y-size/2,size,size)
  }
  c.restore()
 }
}
// The two vortices share a silhouette but have opposite spin and hot/cool rims.
// Bake the spiral ribbons and luminous rim once, never blur the whole field.
const gates=[];
function gateArt(i){
 if(gates[i])return gates[i];
 const dark=i?'#7309e8':'#1845ff',bright=i?'#ff38f5':'#00eaff',ice=i?'#ffbdeb':'#b0ffff';
 const disc=tile(288,c=>{
  c.scale(2,2);
  wash(c,72,[[0,'#020321'],[.36,'#100747'],[.55,dark],[.64,bright],[.67,dark+'cd'],[.78,bright+'47'],[1,bright+'00']]);
  c.lineCap='round';
  for(let j=0;j<18;j++){
   c.rotate(TAU/18);
   const wide=j%3===0;
   c.beginPath();
   for(let k=0;k<=28;k++){
    const u=k/28,a=u*3.9+.16*Math.sin(j*2),r=7+(36+j%3)*u;
    c.lineTo(r*Math.cos(a),r*Math.sin(a))
   }
   c.strokeStyle=wide?bright+'af':ice+'4a';c.lineWidth=wide?4:.85;c.stroke();
   if(wide){c.strokeStyle=ice;c.lineWidth=1.15;c.stroke()}
  }
  wash(c,39,[[0,'#02021e'],[.32,'#080222'],[.69,'#08064499'],[1,dark+'00']]);
  for(let j=0;j<54;j++){
   const r=8+31*Math.abs(Math.sin(31*j));
   ring(c,r*Math.cos(j*2.4),r*Math.sin(j*2.4),.32+j%4*.19,j%4===1?white:ice)
  }
  ring(c,0,0,46,ice,4);ring(c,0,0,45.6,white,1.9);
  for(let j=0;j<6;j++){
   c.rotate(TAU/6);c.beginPath();c.arc(0,0,51,0,.71);
   c.strokeStyle=j%2?ice:bright;c.lineWidth=2;c.stroke();
   glint(c,51,0,3.1,white)
  }
 });
 const halo=tile(288,c=>{
  c.scale(2,2);
  wash(c,72,[[0,bright+'00'],[.48,bright+'00'],[.66,ice+'78'],[.8,bright+'18'],[1,bright+'00']]);
  for(let j=0;j<52;j++){
   c.rotate(2.4);
   const r=48+16*Math.sin(11*j);
   if(j%10===0)glint(c,r,0,3.5,white);
   else ring(c,r,0,.55+.43*(j%4),j%3?ice:white)
  }
 });
 return gates[i]={disc,halo,ice,bright}
}
function paintGate(c,i,t,pulse,low){
 const art=gateArt(i);
 c.save();
 c.rotate((i?-1:1)*t*1.58);
 c.drawImage(art.disc,-72,-72,144,144);
 if(!low){
  c.rotate((i?1:-1)*t*2.7);
  const r=74+2*Math.sin(3*t+i);
  c.drawImage(art.halo,-r,-r,2*r,2*r)
 }
 if(pulse>0){
  c.globalAlpha=pulse;
  ring(c,0,0,46,art.ice,9*pulse);
  ring(c,0,0,46+29*(1-pulse),art.bright,4);
  glint(c,0,0,pulse*26,white)
 }
 c.restore()
}
function koLabel(kos){return ['','','DOUBLE KO!','TRIPLE KO!','QUAD KO!','TEAM KO!'][kos&&kos.length]||'KNOCKOUT!'}
class Show {
 constructor(canvas,field){
  this.c=canvas.getContext('2d');this.field=field;this.now=0;this.clear()
 }
 resize(w,h,mild){
  const c=this.c,d=this.field.dpr;c.canvas.width=w*d;c.canvas.height=h*d;
  c.setTransform(d,0,0,d,0,0);this.w=w;this.h=h;this.u=Math.min(h,w*.635);this.mild=mild;this.low=this.field.low
 }
 clear(){this.spray=null;this.fx=[];this.trails=[];this.note='';this.until=0;this.cheer=0;this.now=0;this.burst=null}
 message(note,time=.87){this.note=note;this.until=this.now+time;this.noteStart=this.now}
 screen(x,y,z){return this.field.screen(x,y,z)}
 emit(kind,x,y,color,count=12,life=.36,force=200){
  if(this.mild)count=Math.ceil(count*.25);
  if(this.low)count=Math.ceil(count*.5);
  for(let i=0;i<count;i++){
   const a=rand()*TAU,speed=force*(.44+rand()*.7);
   this.fx.push({kind,x,y,color:Array.isArray(color)?color[i%color.length]:color,life:life*(.58+rand()*.6),age:0,
    vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-(kind==='party'?force*.38:0),size:(3+rand()*5)*(kind==='party'?1.45:1)})
  }
 }
 event(name,q,m){
  const tint=heroes[m.hero].tint;
  if(name==='iron'){
   this.emit('hit',q.x,q.y,['#ffd347',white,'#ff802b'],this.low?8:17,.36,clamp(q.v*.32,160,480))
  }else if(name==='widen')this.message('WIDE GOALS!',1.25);
  else if(name==='firstGoal'||name==='ko'||name==='stick'||name==='pop'||name==='bomb'){
   const color=name==='stick'||name==='pop'?'#ff65b5':name==='bomb'?'#ff7621':name==='ko'?team[q.team]:team[m.turn];
   this.emit('party',q.x,q.y,[color,white,sun],25,.52,310);
   if(name==='ko'&&m.shot.chomp===q.id&&m.shot.kos.length===1)return;
   this.message(({firstGoal:'+1 GOAL!',ko:koLabel(m.shot.kos),stick:'STUCK!',pop:'POP!',bomb:'BOOM!'})[name],.59)
  }else if(name==='kick'||name==='hit'||name==='wall'){
   if(q.v>106){
    if(m.venue===7){
     if(this.spray&&!this.mild)this.spray.impact(q.x,q.y,clamp(q.v/1200,.32,1.18))
    }else{
     const col=name==='kick'?[sun,white,balls[q.type].color]:[white,bright[m.turn]];
     this.emit('hit',q.x,q.y,col,Math.min(q.v*.016,16),.24,clamp(q.v*.21,90,320))
     if(q.v>450)this.fx.push({kind:'wave',x:q.x,y:q.y,life:.27,age:0,color:col[0],size:60})
    }
   }
  }else if(name==='bigHit'){
   if(this.mild)return;
   this.fx.push({kind:'impact',x:q.x,y:q.y,life:.38,age:0,color:q.type?balls[q.type].color:sun})
  }else if(name==='bolt'){
   this.fx.push({...q,kind:'bolt',color:'#69f9ff',life:.38,age:0});
   if(q.chain){
    this.emit('hit',q.tx,q.ty,['#2afcff',sun,white],11,.34,290);
    if(q.chain>1)this.message('ZAP ×'+q.chain+'!',.7)
   }
  }else if(name==='warp'||name==='fence'||name==='spring'||name==='land'||name==='stomp'||name==='crown'){
   const col={warp:'#ea79ff',fence:'#6ffaff',spring:'#ffd24d',land:'#83ffdc',stomp:'#bcff37',crown:sun}[name];
   const burst=(x,y,r,color=col)=>{
    this.emit('hit',x,y,[color,white,name==='stomp'?'#bc7832':color],this.low?7:16,.38,270);
    this.fx.push({kind:'wave',x,y,color,age:0,life:.38,size:r})
   };
   if(name==='warp'){
    burst(q.x,q.y,62,gateArt(q.from).ice);
    burst(q.tx,q.ty,78,gateArt(1-q.from).bright)
   }else burst(q.x,q.y,name==='stomp'||name==='land'?132:74);
   if(name==='crown')this.crownBonus={x:q.x,y:q.y,until:this.now+.96}
  }else if(name==='turbo'||name==='flock'||name==='feathers'||name==='rise'||name==='denied'){
   const colors=name==='turbo'?['#ff5a11',sun,white]:[white,'#ffab17',sun];
   this.emit('party',q.x,q.y,colors,name==='feathers'?9:22,.43,255);
   if(name!=='feathers')this.message(({turbo:'TURBO!',flock:'CHICKEN RUN!',rise:'UP HE GOES!',denied:'DENIED!'})[name],.65)
  }else if(name==='burn'||name==='thaw'||name==='pierce'||name==='block'){
   const color={burn:'#ff7321',thaw:'#8effff',pierce:'#ff9d12',block:'#d47bff'}[name];
   this.emit('hit',q.x,q.y,[color,white,sun],18,.39,290);
   this.fx.push({kind:'wave',x:q.x,y:q.y,color,life:.29,age:0,size:90});
   if(name==='thaw')this.message('ICE BREAK!',.55);
   if(name==='pierce')this.message('BLAST THROUGH!',.59)
  }else if(name==='shield'){
   if(m.last){for(const p of m.pieces)if(p.team===q.side&&!p.out)this.emit('party',p.x,p.y,['#ea65ff',white],9,.48,175);return}
   this.emit('party',(q.side?1:-1)*W,0,['#ea65ff',white,sun],24,.64,300)
  }else if(name==='wave'){
   if(q.kind==='tide'&&!m.last&&!this.mild)return;
   if(q.kind==='tide'&&m.last)this.message('CHOMP!',.78);
   const col=({bomb:'#ff921c',tide:'#51efff',meteor:'#b4ff24',curve:'#ef89ff',bolt:sun,fire:'#ff8937'})[q.kind];
   for(let i=0;i<2;i++)this.fx.push({...q,kind:'wave',color:col,life:.36+i*.16,age:0,size:q.kind==='fire'?140:300});
   this.emit('hit',q.x,q.y,[col,white],24,.54,460)
  }else if(name==='ice'||name==='ghost'||name==='jump'){
   this.emit('party',q.x,q.y,[white,balls[m.ballType].color],18,.52,230);
   this.message(({ice:'FROZEN!',ghost:'PUCK STOLEN!',jump:m.last?'SLAM DUNK!':'FROM DEEP!'})[name],.66)
  }else if(name==='super'){
   this.message(m.captain().power.toUpperCase(),.93);const p=m.pieces[m.shot.id];
   this.emit('hit',p.x,p.y,[tint,white,sun],38,.5,350)
  }else if(name==='save'){this.message('WHAT A SAVE!');this.cheer=this.now+.9;this.saver=1-m.turn}
  else if(name==='near')this.message('SO CLOSE!')
  else if(name==='phase'){
   if(m.venue===7&&(q==='moving'||q==='replay')){
    if(!this.spray)this.spray=new Spray();
    this.spray.low=this.low;this.spray.clear();
    if(q==='moving')for(const p of m.pieces){
     this.spray.track[p.id].x=p.x;this.spray.track[p.id].y=p.y
    }
   }
   this.crownBonus=null;this.trails=[];this.iceTrail=[];this.note='';this.until=0;this.seenTurn=false;
   if(q!=='moving')this.fx=[];
   if(q==='goal'){
    this.burst=makeBurst(m.opt.picks[m.scorer],this.low,this.mild)
   }else if(q!=='replay')this.burst=null;
  }
 }

 drawParticles(dt){
  const c=this.c,s=this.field.scale;
  for(let i=this.fx.length-1;i>=0;i--){
   const f=this.fx[i];f.age+=dt;
   if(f.age>f.life){this.fx.splice(i,1);continue}
   const q=f.age/f.life,a=this.screen(f.x,f.y,15);
   c.globalAlpha=clamp(2*(1-q));
   if(f.kind==='wave')ring(c,a.x,a.y,f.size*(.1+.9*q)*s,f.color,9*(1-q)*s);
   else if(f.kind==='impact'){
    const p=1-(1-q)*(1-q),r=(21+p*116)*s;
    c.save();c.translate(a.x,a.y);c.scale(1,this.field.cos);
    c.globalAlpha=(1-q)*.82;
    ring(c,0,0,r,f.color,s*(15-12*q));ring(c,0,0,r*.94,white,s*4);
    for(let j=0;j<14;j++){
     const u=j*TAU/14+.21,d=r*(1.13+(j%3)*.16);
     line(c,Math.cos(u)*d,Math.sin(u)*d,Math.cos(u)*(d+23*s),Math.sin(u)*(d+23*s),j%2?white:f.color,s*5*(1-q))
    }
    c.restore()
   }else if(f.kind==='bolt'){
    const target=f.id==null?null:this.field.frames;
    const b=target?this.screen(target[f.id*4],target[f.id*4+1],15):this.screen(f.tx,f.ty,15);
    c.beginPath();c.moveTo(a.x,a.y);
    for(let j=1;j<9;j++)c.lineTo(a.x+(b.x-a.x)*j/9+(rand()-.5)*30*s,a.y+(b.y-a.y)*j/9+(rand()-.5)*24*s);
    c.lineTo(b.x,b.y);c.strokeStyle=f.color;c.lineWidth=10*s;c.stroke();c.lineWidth=3*s;c.strokeStyle=white;c.stroke()
   }else{
    const age=f.age*(1-q*.38),x=a.x+f.vx*age*s,y=a.y+(f.vy*age+f.age*f.age*(f.kind==='party'?265:82))*s;
    const size=s*f.size;
    if(f.kind==='party'){
     if(i%5===0)star(c,x,y,size*1.2,f.color);
     else{c.save();c.translate(x,y);c.rotate(f.age*f.size*1.1);c.fillStyle=f.color;c.fillRect(-size/2,-size*.36,size*1.5,size*.77);c.restore()}
    }else line(c,x,y,x-f.vx*.053*s,y-f.vy*.053*s,f.color,size*.8*(1-q))
   }
  }
  c.globalAlpha=1
 }
 // Screen edge effects keep the ball and aiming lanes unobstructed.
 speedLines(a,amount,palette){
  if(this.mild||amount<.05)return;
  const c=this.c,w=this.w,h=this.h,u=this.u,n=this.low?18:40;
  c.save();c.translate(a.x,a.y);
  for(let j=0;j<n;j++){
   const angle=j*TAU/n+.1*Math.sin(j*198);
   const x=Math.cos(angle),y=Math.sin(angle);
   const d=Math.min((x>0?w-a.x:a.x)/Math.max(.001,abs(x)),(y>0?h-a.y:a.y)/Math.max(.001,abs(y)));
   const phase=(this.now*3.7+j*.618)%1;
   const end=d*(.89+phase*.19),len=Math.min(u*.32,end*.35)*(.4+.6*amount)*(.4+(j%4)*.19);
   const size=(.0015+(j%4)*.0011)*u;
   c.globalAlpha=amount*(.43+.38*phase);
   c.fillStyle=palette[j%palette.length];
   c.beginPath();c.moveTo(x*(end-len),y*(end-len));
   c.lineTo(x*end+y*size,y*end-x*size);c.lineTo(x*end-y*size,y*end+x*size);c.fill()
  }
  c.restore()
 }
 frost(age){
  if(this.mild||age>.84)return;
  const c=this.c;
  const grow=clamp(age*8)*clamp((.84-age)*2.6);
  c.save();c.globalAlpha=grow*.75;
  for(const edge of [0,1,2,3]){
   const len=edge%2?this.h:this.w,width=this.u*.108*grow;
   c.save();c.translate(edge===1||edge===2?this.w:0,edge>=2?this.h:0);c.rotate(edge*Math.PI/2);
   const glow=c.createLinearGradient(0,0,0,width+1);
   glow.addColorStop(0,'#cfffff');glow.addColorStop(.28,'#53c9f0a3');glow.addColorStop(1,'#5badff00');
   c.fillStyle=glow;c.fillRect(0,0,len,width);
   const n=this.low?12:27;
   for(let i=0;i<n;i++){
    const x=len*(i+.5)/n,y=(.17+.65*Math.pow(Math.cos(i*4.6+edge),2))*width;
    c.beginPath();c.moveTo(x-y*.31,0);c.lineTo(x+3,y);c.lineTo(x+y*.21,0);
    c.fillStyle='#d4fdffa8';c.fill();
    line(c,x+1,0,x+3,y,'#ffffffcf',1.4)
   }
   c.restore()
  }
  c.restore()
 }
 vortex(m,a,b){
  const power=m.shot.vortex&&m.shot.vortex[b.id]||0;
  if(power<.025)return;
  const c=this.c,theta=Math.atan2(-b.vy,-b.vx),s=a.scale;
  c.save();c.translate(a.x,a.y);c.scale(s,s*this.field.cos);c.rotate(theta);
  c.globalAlpha=power*(this.mild?.37:.93);
  const halo=c.createRadialGradient(0,0,19,0,0,128);
  halo.addColorStop(0,'#dd70ff99');halo.addColorStop(.35,'#6521cb6b');halo.addColorStop(1,'#9f35f000');
  c.fillStyle=halo;c.fillRect(-128,-128,256,256);
  const phase=this.mild?0:this.now*6.5;
  for(let j=0;j<(this.low?2:4);j++){
   const t=phase+TAU*j/4;
   c.beginPath();
   for(let i=0;i<=24;i++){
    const f=i/24,angle=t+f*4.4;
    const r=25+f*60;
    c.lineTo(f*f*167+Math.cos(angle)*r,Math.sin(angle)*r)
   }
   c.strokeStyle=j%2?'#743affbc':'#ee9cffc2';c.lineWidth=j%2?8:3;c.stroke()
  }
  c.restore();
  // Short curved filaments connect the rolling core to pucks in the wake.
  if(this.low||this.mild)return;
  c.save();const speed=Math.hypot(b.vx,b.vy);
  for(const p of m.pieces){
   if(p.out||p.team===2)continue;
   const dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy);
   if(d>260||d<=R+S)continue;
   const wake=clamp(1.8*(dx*b.vx+dy*b.vy)/(speed*d||1)+.2);
   if(wake===0)continue;
   const to=this.screen(p.x,p.y,13.6),x=to.x-a.x,y=to.y-a.y;
   c.globalAlpha=wake*power*clamp(2-d/130)*.82;
   c.beginPath();c.moveTo(a.x+x*S/d,a.y+y*S/d);
   c.quadraticCurveTo(a.x+x*.46-y*.22,a.y+y*.46+x*.22,to.x-x*R/d,to.y-y*R/d);
   c.lineWidth=7*s;c.strokeStyle='#9525e5';c.stroke();
   c.lineWidth=2*s;c.strokeStyle='#f7ceff';c.stroke()
  }
  c.restore()
 }
 trailsFor(m,dt){
  if(m.last)return;
  this.orbTrail(m,dt,10,this.trails);
  if(m.double)this.orbTrail(m,dt,11,this.iceTrail)
 }
 orbTrail(m,dt,id,trail){
  const c=this.c,s=this.field.scale,f=this.field.frames,piece=m.pieces[id],n=piece.type,b=balls[n],j=id*4;
  if(f.mask&(1<<id))return;
  if(m.phase==='moving'||m.phase==='replay'){
   for(const a of trail)a.age+=dt;
   while(trail.length&&trail[0].age>.21)trail.shift();
   const last=trail[trail.length-1];
   if(!last||Math.hypot(f[j]-last.x,f[j+1]-last.y)>3)trail.push({x:f[j],y:f[j+1],h:f[j+2],age:0});
   const pal=['#ff4848','#ffad28','#fffc63','#75ff68','#14cfff','#db62ff'];
   const accent=m.shot.power>=0&&m.shot.hit?heroes[m.shot.power].tint:null;
   for(let i=1;i<trail.length;i++){
    if(m.venue===3&&Math.hypot(trail[i].x-trail[i-1].x,trail[i].y-trail[i-1].y)>220)continue;
    const a=trail[i-1],q=trail[i],p=this.screen(a.x,a.y,piece.r+a.h),v=this.screen(q.x,q.y,piece.r+q.h);
    const fade=1-a.age/.21,col=n===4?pal[i%6]:accent&&i%2?accent:b.color;
    c.globalAlpha=fade*(this.mild?.3:.69);
    line(c,p.x,p.y,v.x,v.y,col,(4+21*fade)*s);line(c,p.x,p.y,v.x,v.y,white,4*fade*s);
    if((n||accent)&&i%3===0&&!this.low)star(c,p.x+Math.cos(i*2)*s*19,p.y+Math.sin(i*2)*s*19,7*s*fade,col)
   }
   c.globalAlpha=1;
   if(id===10&&m.shot.power>=0&&!this.field.replay){
    const p=m.pieces[m.shot.id],v=this.screen(p.x,p.y,12+p.h),color=heroes[m.hero].tint;
    ring(c,v.x,v.y,(R+5)*s,color,s*4);if(Math.hypot(p.vx,p.vy)>150)this.emit('hit',p.x,p.y,color,1,.26,80)
   }
   if(this.field.replay)return
  }
  const a=this.screen(f[j],f[j+1],piece.r+f[j+2]),unit=a.scale;
  const rig=this.field.rig;
  if(m.phase==='moving'){
   if(n===1||n===4){
    const velocity=clamp((Math.hypot(piece.vx,piece.vy)-700)/1200);
    this.speedLines(a,Math.max(rig.heat,velocity*.87),n===1?[sun,'#ff7930',white,'#ff3d23']:['#ff3d83','#ff9023','#ffe333','#7aff72','#29d7ff','#d372ff'])
   }else if(n===2)this.frost(rig.iceAge);
   else if(n===3)this.speedLines(a,rig.zap,[white,'#64eaff',sun]);
   else if(n===5&&rig.ghostAge<.48&&!this.mild){
    const t=rig.ghostAge/.48;
    c.save();c.globalAlpha=(1-t)*.65;
    for(let j=1;j<4;j++)ring(c,a.x,a.y,(S+85*t*j*.52)*unit,'#ede6ff',unit*3);
    c.restore()
   }else if(n===6&&m.shot.hit)this.vortex(m,a,piece)
  }
  if(n){
   ring(c,a.x,a.y,(piece.r+2)*unit,b.color,2.5*unit);
   for(let j=0;j<3;j++){
    const angle=TAU*j/3+(this.mild?0:this.now*2.4);
    star(c,a.x+Math.cos(angle)*unit*(piece.r+7),a.y+Math.sin(angle)*unit*(piece.r+7),(j===0?6:4)*unit,j%2?white:b.color)
   }
   if(!this.field.gl&&n<8)sticker(c,'balls',n,a.x,a.y,53*unit,-f[j+3]*.2)
  }
 }

 // These effects use simulation time so a replay, pause or slow tablet
 // never changes a fuse, releases a bubble or spawns another runner.
 specials(m){
  const c=this.c,s=m.shot,f=this.field.frames,rep=this.field.replay;
  const t=rep?m.replayTime(m.t):s&&s.elapsed||0;
  if(m.phase==='goal'||rep&&this.field.blastAge>=0)return;
  const project=(x,y,z)=>{
   const a=this.screen(x,y,z);
   if(rep&&this.field.gl&&this.field.v.z>=1)return null;
   if(rep)a.scale=clamp(this.field.gl?Math.hypot(this.screen(x+1,y,z).x-a.x,this.screen(x,y+1,z).x-a.x):this.field.fake.scale,.09,4);
   return a
  };
  if(m.hasBall(8))for(let id=10;id<m.pieces.length;id++){
   if(m.pieces[id].type!==8)continue;
   const j=id*4,a=f.mask&(1<<id)?null:project(f[j],f[j+1],f[j+2]+S);
   if(a){
    const u=a.scale,hot=s&&s.detonate||m.fuse<=1;
    c.save();c.translate(a.x,a.y);c.scale(u,u);
    ring(c,0,0,18,ink);ring(c,0,0,18,hot?'#ff5933':'#ffc24d',2.5);
    text(c,String(rep&&s.blast&&t<s.blast.at?0:m.fuse),0,-1,29,hot?'#fff58d':white);
    const d=this.mild?0:Math.sin(18*this.now)*2;
    line(c,9,-16,16,-25,'#fb923d',4);star(c,17,-26,7+d,sun);c.restore()
   }
  }
  if(s&&s.blasts)for(const blast of s.blasts){
    const u=(t-blast.at)/.56,b=project(blast.x,blast.y,2);
    if(b&&u>=0&&u<1){
     c.save();c.translate(b.x,b.y);c.scale(b.scale,b.scale*.8);
     c.globalAlpha=.8*(1-u);const r=350*(1-(1-u)**3);
     ring(c,0,0,r,'#ff681341');ring(c,0,0,r,sun,11*(1-u));
     ring(c,0,0,r*.88,white,4*(1-u));c.restore()
    }
  }
  if(m.hasBall(9)){
   for(const gum of rep?s.gums:m.gums){
    if(rep&&(t<gum.at||t>=gum.until))continue;
    const i=gum.id*4,j=gum.ball*4,a=project(f[i],f[i+1],15),b=project(f[j],f[j+1],S);
    if(a&&b){
     const r=a.scale*35;
     line(c,a.x,a.y,b.x,b.y,'#ffb5e9b0',r*.74);
     ring(c,a.x,a.y,r,'#fa45af70');ring(c,a.x,a.y,r,'#ff93d6',r*.13);
     ring(c,a.x,a.y,r*.91,white,r*.045);
     ring(c,a.x-r*.45,a.y-r*.51,r*.15,'#fffaff')
    }
   }
  }
  if(s&&s.runners)for(const runner of s.runners){
   const age=t-runner.at;
   if(age<0||t>=runner.end)continue;
   const x=runner.x+runner.vx*age,y=runner.y+runner.vy*age;
   const a=project(x,y,8);if(!a)continue;
   const u=a.scale,hop=this.mild?0:abs(Math.sin(24*age));
   c.save();c.translate(a.x,a.y);c.scale(u*(runner.vx>0?-1:1),u);
   ring(c,0,3,13,'#03193570');
   for(const j of [-1,1])line(c,j*5,-5,j*9+6*Math.cos(24*age),8-hop*5,'#ffa62d',4);
   sticker(c,'balls',10,0,-13-hop*10,46,this.mild?0:.24*Math.sin(24*age));c.restore()
  }
  if(rep&&s.kos)for(const hit of s.kos){
   const age=t-hit.at,a=project(hit.x,hit.y,14);
   if(age>=0&&age<.32&&a)text(c,'KO!',a.x,a.y-age*110*a.scale,30*a.scale,sun)
  }
 }
 // A barrier sits directly on the goal line until it is used up.
 shield(k){
  const c=this.c,t=this.mild?0:this.now;
  const x=(k?1:-1)*(W-7),a=this.screen(x,-G,14),b=this.screen(x,G,14);
  c.save();c.translate(a.x,a.y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x));
  const scale=(a.scale+b.scale)*.5,length=Math.hypot(b.x-a.x,b.y-a.y);
  const h=23*scale;
  c.fillStyle='#4020ceba';c.fillRect(0,-h*.6,length,1.2*h);
  for(const j of [-1,1])line(c,0,h*.68*j,length,h*.68*j,'#8cfeff',3*scale)
  for(let i=0;i<9;i++){
   const v=length*(i+.5)/9;
   c.save();c.translate(v,0);c.rotate(-Math.PI/2);
   star(c,0,0,(i===4?17:10)*scale*(1+.14*Math.sin(t*6+i)),i===4?sun:white);c.restore()
  }
  c.restore()
 }
 // Carry the effect on the moving disc itself, not just the impact spot.
 chargedPucks(m){
  const c=this.c,s=m.shot;
  if(!s)return;
  const replay=this.field.replay,t=replay?m.replayTime(m.t):s.elapsed,f=this.field.frames;
  for(let i=0;i<10;i++){
   if(f.mask&(1<<i))continue;
   const fire=s.fire[i]!=null,age=t-(fire?s.fire[i]:s.bolts[i]);
   if(!(age>=0&&age<1.46))continue;
   const n=i*4,a=this.screen(f[n],f[n+1],14);
   if(replay&&(!this.field.gl?false:this.field.v.z>=1))continue;
   const scale=replay?Math.min(this.u*.003,a.scale||this.u*.0019):a.scale;
   const r=R*scale,z=this.mild?0:age;
   c.save();c.translate(a.x,a.y);c.scale(r,r);
   c.globalAlpha=clamp((1.46-age)*2.6);
   if(fire){
    const puck=m.pieces[i];
    const wind=replay?0:clamp(-puck.vx*.00058,-.83,.83);
    const count=this.low?5:9;
    for(let j=0;j<count;j++){
     const x=2*j/(count-1)-1;
     const y=-Math.sqrt(1-x*x)*.68;
     const height=(1.25+.46*Math.sin(29*z+j*11))*(1-.51*abs(x));
     c.beginPath();c.moveTo(x-.36,y+.31);
     c.quadraticCurveTo(x-.57+wind*.7,y-.46,x+wind+.18*Math.cos(22*z+j),y-height);
     c.quadraticCurveTo(x+.11+wind*.62,y-.53,x+.34,y+.3);
     c.fillStyle=j%2?'#ff5200':'#ff9a06';c.fill()
    }
    ring(c,0,0,1.11,'#ff511c',.21);ring(c,0,0,1.02,'#ffe634',.106);
    for(let j=-2;j<=2;j++)glint(c,j*.38+wind*.62,-1.05-.24*Math.sin(j*3+z*22),.16,'#fff668')
   }else{
    c.beginPath();
    for(let j=0;j<22;j++){
     const a=j*TAU/22+z*3,r=j%2?1.14:1.51+.13*Math.sin(18*z+j);
     c.lineTo(r*Math.cos(a),r*Math.sin(a))
    }
    c.closePath();c.strokeStyle='#156aff';c.lineWidth=.23;c.stroke();
    c.strokeStyle='#fff961';c.lineWidth=.085;c.stroke()
   }
   c.restore()
  }
 }
 // Split Chomper's wave along the centre line. Each foamy crest chases
 // the swept pucks to its own touchline. The stomp cracks the turf instead.
 powerField(m){
  if(!m.shot||this.mild||m.last&&m.shot.stompAt==null)return;
  const h=m.shot.power,t=m.shot.elapsed-(m.shot.stompAt||0),c=this.c;
  if((h!==7&&h!==2)||t>.72)return;
  c.save();
  c.globalAlpha=.85*clamp((.72-t)*3);
  if(h===7){
   const foam=cloud(7),rows=this.low?12:22;
   const travel=H*Math.min(1,1-(1-Math.min(t/.58,1))**2);
   for(const dir of [-1,1]){
    const crest=[];
    for(let i=0;i<=rows;i++){
     const x=-W+10+(2*W-20)*i/rows;
     const y=dir*clamp(travel+Math.sin(i*1.5+9*t)*12,0,H);
     crest.push(this.screen(x,y,6))
    }
    for(let j=0;j<3;j++){
     c.beginPath();
     for(const a of crest)c.lineTo(a.x,a.y-j*15*a.scale*dir);
     c.lineWidth=this.field.scale*[17,22,16][j];c.strokeStyle=['#daffff','#00cbffbb','#005dda70'][j];c.stroke()
    }
    for(let i=1;i<rows;i++){
     const a=crest[i],r=(15+5*Math.sin(14*t+i*2))*a.scale;
     c.drawImage(foam,a.x-r,a.y-r,2*r,2*r);
     if(!this.low)ring(c,a.x+9*a.scale,a.y-dir*r*1.33,3.2*a.scale,white)
    }
   }
  }else{
   const center=m.shot.origin,radius=(m.last?460:310)*clamp(t*4);
   for(let j=0;j<11;j++){
    const angle=TAU*j/11;
    c.beginPath();
    for(let i=0;i<=5;i++){
     const theta=angle+Math.sin(i*11+j*4)*.16;
     const length=(.14+.14*i)*radius*(1+.22*Math.sin(j*41));
     const x=center.x+Math.cos(theta)*length,y=center.y+Math.sin(theta)*length;
     if(abs(x)>W||abs(y)>H)break;
     const a=this.screen(x,y,2);c.lineTo(a.x,a.y)
    }
    c.strokeStyle='#172f11';c.lineWidth=8*this.field.scale;c.stroke();
    c.strokeStyle='#d1ff29';c.lineWidth=3*this.field.scale;c.stroke()
   }
  }
  c.restore()
 }
 // Mark affected pieces while the finger is still down. These are targets,
 // not predictions: a ricochet can still completely change the play.
 superTargets(m,aim){
  const c=this.c,k=m.turn,h=m.hero,dir=k?-1:1,col=heroes[h].tint;
  const t=this.mild?0:this.now,b=m.ball;
  const target=(p,tag)=>{
   const a=this.screen(p.x,p.y,14),r=(36+1.4*Math.sin(t*7))*a.scale;
   ring(c,a.x,a.y,r,ink,6*a.scale);ring(c,a.x,a.y,r,col,3.5*a.scale);
   if(tag){
    const y=a.y+r*(p.y< -198?.92:-.94);
    ring(c,a.x,y,r*.55,ink);ring(c,a.x,y,r*.48,col);
    text(c,tag,a.x,y,r*.67,white)
   }
  };
  const arrow=(p,dx,dy)=>{
   const d=Math.hypot(dx,dy)||1;
   const a=this.screen(p.x,p.y,14),z=this.screen(p.x+dx*60/d,p.y+dy*60/d,14);
   this.arrow(z.x,z.y,z.x-a.x,z.y-a.y,17*a.scale,col)
  };
  if(h===0){
   for(let i=0;i<2;i++)arrow(b,dir,i?.39:-.39)
  }else if(h===1){
   for(const p of m.guards())target(p,'!')
  }else if(h===2||h===7){
   for(const p of m.pieces){
    if(p.out||m.owner(p)===k||p.team===2)continue;
    const x=p.x-b.x,y=p.y-b.y;
    if(h===2&&Math.hypot(x,y)>=450)continue;
    if(h===7)arrow(p,-dir*.27,Math.sign(p.y)||(p.id%2?1:-1));
    else arrow(p,x,y)
   }
  }else if(h===3)this.shield(k);
  else if(h===5){
   for(const i of [0,1]){
    const a=this.screen(b.x,b.y,57+22*i);
    this.arrow(a.x,a.y,0,-1,15*a.scale,col)
   }
  }else if(h===4){
   for(const y of [-78,78]){
    const a=this.screen(dir*(W-10),y,14);star(c,a.x,a.y,15*a.scale,sun)
   }
  }else if(h===6){
   const a=this.screen(dir*(W-14),m.corner(),16);
   for(let i=0;i<3;i++)ring(c,a.x,a.y,(26-i*9)*a.scale,i%2?white:col)
  }
 }
 // Rings live on the overlay: no new WebGL meshes or texture uploads.
 survivors(m,aim){
  const c=this.c,t=this.mild?0:this.now,s=m.shot,counts=[m.left(0),m.left(1)];
  for(const p of m.pieces){
   if(p.out)continue;
   const a=this.screen(p.x,p.y,p.h+14),r=a.scale*R;
   if(m.shields[p.team]||m.ready&&m.hero===3&&p.team===m.turn){
    ring(c,a.x,a.y,r*1.29,'#be62ff46');ring(c,a.x,a.y,r*1.29,'#eea2ff',r*.12);
    ring(c,a.x,a.y,r*1.2,white,r*.04);
    glint(c,a.x-r*.7,a.y-r,r*.34,white)
   }
   if(counts[p.team]===1){
    const u=1.12+.046*Math.cos(6*t);
    ring(c,a.x,a.y,u*r,'#673201',r*.23);ring(c,a.x,a.y,u*r,sun,r*.15);
    for(let j=0;j<3;j++){
     const phi=TAU*j/3+2*t;
     star(c,a.x+Math.cos(phi)*u*r,a.y+Math.sin(phi)*u*r,r*.26,sun)
    }
   }
   if(s&&s.power>=0&&(s.id===p.id||s.trio&&s.trio.includes(p.id)||s.hook&&s.hook.id===p.id)){
    const col=heroes[s.power].tint;
    ring(c,a.x,a.y,1.05*r,col,r*.09);
    if(!this.mild&&Math.hypot(p.vx,p.vy)>150)this.emit('hit',p.x,p.y,[col,white],1,.29,110)
   }
  }
  if(m.mouth>G)for(const d of [-1,1]){
   const a=this.screen(d*W,-m.mouth,9),b=this.screen(d*W,m.mouth,9);
   line(c,a.x,a.y,b.x,b.y,'#ffda3dc9',a.scale*5)
  }
 }
 highlight(m,aim){
  if(!m.last){
   if(m.phase==='aim'&&m.ready)this.superTargets(m,aim);
   if(m.shields[0])this.shield(0);if(m.shields[1])this.shield(1)
  }else this.survivors(m,aim);
  if(m.phase==='moving')this.chargedPucks(m);
  const c=this.c;
  for(const p of m.pieces){
   if(p.out||p.team===2)continue;
   const a=this.screen(p.x,p.y,13.6),s=a.scale;
   if(p.borrow!=null){
    // A ghost possesses the puck until its new owner takes one turn.
    const k=m.owner(p),r=R*s;
    c.save();c.translate(a.x,a.y);c.scale(r,r);
    ring(c,0,0,1.04,'#451089');ring(c,0,0,.92,team[k]);ring(c,0,0,.98,'#f5dfff',.1);
    const lift=this.mild?0:.10*Math.sin(8*this.now);
    c.translate(0,lift);c.beginPath();c.arc(0,-.12,.61,Math.PI,TAU);
    c.lineTo(.61,.57);c.lineTo(.29,.38);c.lineTo(0,.62);c.lineTo(-.29,.38);c.lineTo(-.61,.57);c.fillStyle=white;c.fill();
    ring(c,-.24,-.14,.104,ink);ring(c,.24,-.14,.104,ink);c.restore()
   }
   if(p.ice){
    c.save();c.translate(a.x,a.y);c.scale(R*s,R*s);c.beginPath();
    for(let j=0;j<8;j++){const angle=(j+.5)*TAU/8;c.lineTo(1.27*Math.cos(angle),1.27*Math.sin(angle))}
    c.closePath();c.fillStyle='#36caf5dd';c.fill();c.strokeStyle='#d6fcff';c.lineWidth=.11;c.stroke();
    for(let j=0;j<6;j++){
     c.rotate(TAU/6);
     line(c,0,0,0,.83,white,.10);
     for(const d of [-1,1])line(c,0,.43,d*.21,.63,white,.09)
    }
    c.restore();continue
   }
   if(p.stun){
    ring(c,a.x,a.y,R*s,'#302980bf');ring(c,a.x,a.y,(R+1)*s,sun,2*s);
    for(let j=0;j<3;j++){
     const theta=TAU*j/3+(this.mild?0:4*this.now);
     star(c,a.x+Math.sin(theta)*R*s,a.y+Math.cos(theta)*R*s*.34-12*s,10*s,sun)
    }
    continue
   }
   if(m.phase!=='aim'||!m.playable(p)||aim&&p.id!==aim.id)continue;
   const color=m.ready?sun:white;
   for(let i=0;i<16;i++){
    const angle=i*TAU/16+(this.mild?0:this.now*1.17);
    const r=36+(this.mild?0:Math.sin(this.now*4)*1.1);
    const {x,y}=this.screen(p.x+Math.cos(angle)*r,p.y+Math.sin(angle)*r,13.6);
    ring(c,x,y,Math.max(1.4,3*s),'#073f4c93');ring(c,x,y,Math.max(1.1,2.25*s),color)
   }
  }
  if(!aim)return;
  const p=m.pieces[aim.id],a=this.screen(p.x,p.y,13.6),d=Math.hypot(aim.dx,aim.dy),q=clamp(d/MAX),s=a.scale,r=MAX*s;
  ring(c,a.x,a.y,r,'#ff173734');ring(c,a.x,a.y,r,'#ff8185bd',2*s);
  if(d<10)return;
  const nx=aim.dx/d,ny=aim.dy/d;
  const endPull=this.screen(p.x-nx*MAX*q,p.y-ny*MAX*q,13.6);
  line(c,a.x,a.y,endPull.x,endPull.y,white,13*s);
  line(c,a.x,a.y,endPull.x,endPull.y,team[m.turn],8*s);
  ring(c,endPull.x,endPull.y,10*s,white);
  ring(c,a.x,a.y,(R+8)*s,ink,9*s);
  c.beginPath();c.arc(a.x,a.y,(R+8)*s,-1.57,TAU*q-1.57);c.lineWidth=6*s;c.strokeStyle=q>.9?sun:white;c.stroke();
  // Project the contact normal. This helps kids learn how to cut the ball around the goalie.
  let first=null,distance=Math.min(495,(W-R-Math.sign(nx)*p.x)/(abs(nx)||.00001),(H-R-Math.sign(ny)*p.y)/(abs(ny)||.00001));
  for(const obj of m.pieces){
   if(obj.out||obj===p)continue;
   const t=Mayhem.alongRay(p,nx,ny,obj,R+obj.r);
   if(t<distance){distance=t;first=obj}
  }
  const gate=m.venue===3?m.portalHint(p,nx,ny,d,first,distance):null;
  if(gate&&!gate.ball){distance=gate.distance;first=null}
  const ex=p.x+nx*distance,ey=p.y+ny*distance,b=this.screen(ex,ey,13.6);
  const col=first&&first.team===2?sun:white;
  if(distance>41){
   const start=this.screen(p.x+nx*41,p.y+ny*41,13.6);
   line(c,start.x,start.y,b.x,b.y,'#00394799',8*s);
   c.setLineDash([13*s,9*s]);c.lineDashOffset=-this.now*50*s;
   line(c,start.x,start.y,b.x,b.y,col,5*s);c.setLineDash([]);
   if(first){
    c.beginPath();
    for(let i=0;i<=28;i++){
     const step=i*TAU/28,z=this.screen(ex+R*Math.cos(step),ey+R*Math.sin(step),13.6);
     c.lineTo(z.x,z.y)
    }
    c.strokeStyle=col;c.lineWidth=2.5*b.scale;c.stroke()
   }
   else if(!gate)this.arrow(b.x,b.y,b.x-a.x,b.y-a.y,16*b.scale,col)
  }
  if(first&&(first.team===2||m.ko&&first.team!==m.turn)){
   const bx=gate?gate.nx:(first.x-ex)/(R+first.r),by=gate?gate.ny:(first.y-ey)/(R+first.r);
   if(first.team===2&&m.ready&&m.hero===4&&bx*(m.turn?-1:1)>=.18){
    const x=m.turn?-W:W,y=m.dunkTarget(bx,by,first.y,first.x);
    const a=this.screen(first.x,first.y,first.r),end=this.screen(x,y,16);
    c.save();c.globalAlpha=.78;c.setLineDash([9*s,9*s]);
    c.beginPath();c.moveTo(a.x,a.y);
    for(let j=1;j<=24;j++){
     const u=j/24,v=this.screen(first.x+(x-first.x)*u,first.y+(y-first.y)*m.dunkLane(u),16);
     c.lineTo(v.x,v.y)
    }
    c.strokeStyle='#663201';c.lineWidth=8*s;c.stroke();c.strokeStyle=sun;c.lineWidth=4*s;c.stroke();
    c.restore();ring(c,end.x,end.y,18*end.scale,white,3*end.scale);return
   }
   const span=gate?gate.distance:Math.min(366,(W-Math.sign(bx)*first.x)/(abs(bx)||.00001),(H-Math.sign(by)*first.y)/(abs(by)||.00001));
   const end=this.screen(first.x+bx*span,first.y+by*span,first.r);
   for(let l=first.r+12;l<span-10;l+=15){
    const g=this.screen(first.x+bx*l,first.y+by*l,first.r);
    ring(c,g.x,g.y,s*4.6,ink);ring(c,g.x,g.y,s*3.4,sun)
   }
   if(!gate&&span>50){
    const start=this.screen(first.x,first.y,first.r);
    this.arrow(end.x,end.y,end.x-start.x,end.y-start.y,16*end.scale,sun)
   }
  }
  if(gate)this.exitCue(m,gate)
 }
 exitCue(m,gate){
  // A single notch on the exit rim, not a trajectory or a landing spot.
  const c=this.c,{nx,ny,exit}=gate,p=m.marks[exit];
  const r=Mayhem.grounds[3].radius+21;
  const a=this.screen(p.x,p.y),b=this.screen(p.x+nx*r,p.y+ny*r);
  const size=Math.max(5,9*b.scale);
  c.save();c.translate(b.x,b.y);c.rotate(Math.atan2(b.y-a.y,b.x-a.x));
  c.globalAlpha=.88;c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.moveTo(-size,-size);c.lineTo(0,0);c.lineTo(-size,size);
  c.strokeStyle=ink;c.lineWidth=.83*size;c.stroke();
  c.strokeStyle=gateArt(exit).ice;c.lineWidth=.47*size;c.stroke();
  c.restore()
 }
 arrow(x,y,nx,ny,size,color){
  const c=this.c;c.save();c.translate(x,y);c.rotate(Math.atan2(ny,nx));c.beginPath();
  c.moveTo(0,0);c.lineTo(-size*1.32,-size*.83);c.lineTo(-size,0);c.lineTo(-size*1.32,size*.83);c.closePath();
  c.strokeStyle=ink;c.lineWidth=size*.33;c.stroke();c.fillStyle=color;c.fill();c.restore()
 }
 captains(m,aim){
  const f=this.field,c=this.c,t=m.t;
  const goal=m.phase==='goal',move=m.phase==='moving';
  // Screen-space sideline anchors must not shrink or slide with a camera punch.
  const space=Math.max(.094*this.w,this.w*.5-550*f.baseScale);
  for(let k=0;k<2;k++){
   const h=m.opt.picks[k],turn=m.turn===k,win=m.scorer===k||goal&&m.shot.split&&m.winner==null;
   const tall=h===0||h===1||h===6;
   const base=Math.min(this.u*.267,space*(tall?1.29:(h===2||h===7) ? .98 : 1.10));
   const grow=goal?(this.mild?1:pop((t-.02)*3.2)):0;
   const peak=win?Math.min(.402*this.w,this.u*.645):Math.min(.164*this.w,this.u*.28);
   const size=base+(peak-base)*grow;
   const idle=space*(tall?.56:.50);
   const wing=win?Math.min(this.w*.203,this.w*.405-this.u*.29):.108*this.w;
   const offset=idle+(wing-idle)*grow;
   const x=k?this.w-offset:offset,y=this.h*.816;
   let pose=0,angle=0,lift=0,squash=1;
   if(goal){
    if(win){
     pose=t<.13&&!this.mild?2:3;
     const beat=Math.sin(t*10);
     lift=abs(beat)*size*.124;angle=.07*beat
    }else pose=t<.77?4:5
   }else if(this.cheer>this.now)pose=this.saver===k?3:4;
   else if(move){
    const danger=m.last?!turn&&m.shot.kos.length:abs(m.ball.y)<G*1.6&&m.ball.x*(k?1:-1)>266;
    if(danger)pose=4;else if(turn&&t<.51){pose=2;lift=size*.072*Math.sin(t*6)}
    else if(turn&&m.shot.power>=0)pose=1
   }else if(turn&&aim)pose=1;
   const t0=this.now*4+k*1.75;
   if(!this.mild){squash=1+.021*Math.sin(t0);angle+=.022*Math.sin(t0*.5)}
   else {lift=angle=0}
   c.save();
   // Let a loose ball or a puck in a tight corner show through the captain.
   if(!goal&&m.pieces.some(p=>{
    if(p.out||p.x*(k?1:-1)<285||p.y<40)return false;
    const a=f.screen(p.x,p.y,p.team===2?20:13.6);
    return abs(a.x-x)<size*.43+p.r*a.scale&&a.y>y-size-p.r*a.scale
   }))c.globalAlpha=.28;
   c.save();c.translate(x,y);c.scale(1,.24);ring(c,0,0,size*.31,'#000b2ec7');ring(c,0,0,size*.29,team[k],size*.029);c.restore();
   if(goal&&win){
    const a=c.createRadialGradient(x,y-size*.53,0,x,y-size*.53,size*.65);
    a.addColorStop(0,bright[k]+'f0');a.addColorStop(.67,team[k]+'7a');a.addColorStop(1,team[k]+'00');
    ring(c,x,y-size*.53,size*.66,a);
    for(let i=0;i<9;i++){
     const theta=i*.52-3.65;
     glint(c,x+.41*size*Math.cos(theta),y-size*(.53-.52*Math.sin(theta)),
       size*(.021+.015*Math.cos((this.mild?0:t)*9+i*7)),i%2?white:sun)
    }
   }
   paint(c,h,k,pose,x,y-lift,size,angle,squash);c.restore()
  }
 }

 roulette(m){
  const c=this.c,t=m.t,w=this.w,h=this.h,u=this.u,reveal=m.phase==='reveal';
  const fade=reveal?clamp((1.36-t)*5):1;
  const count=balls.length-1,n=reveal?m.ballType:1+(Math.floor(t*13)+m.ballType+5)%count;
  c.save();c.globalAlpha=fade;c.fillStyle='#02062e96';c.fillRect(0,0,w,h);
  c.translate(w/2,h*.485);
  const scale=reveal&&!this.mild?1+.11*Math.sin(clamp(t*4)*Math.PI):1;c.scale(scale,scale);
  for(let j=0;j<18;j++){
   const a=j*TAU/18+(this.mild?0:t*.4);
   c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*u*.4,Math.sin(a)*u*.4);c.lineTo(Math.cos(a+.09)*u*.33,Math.sin(a+.09)*u*.33);
   c.closePath();c.fillStyle=balls[n].color+'39';c.fill()
  }
  if(!reveal){
   for(const j of [-1,1])sticker(c,'balls',1+(count-1+n+j)%count,u*.26*j,-u*.034,u*.19);
   text(c,'BALL ROULETTE',0,-u*.264,u*.07,sun)
  }
  if(m.mode==='tour'&&reveal)text(c,'STOP '+m.round+' • '+this.field.home.name.toUpperCase(),0,-u*.281,u*.059,sun);
  if(m.double&&reveal){
   sticker(c,'balls',n,-u*.122,-u*.044,u*.29,-.14);
   sticker(c,'balls',m.secondType,u*.122,-u*.044,u*.29,.14)
  }else sticker(c,'balls',n,0,-u*.045,u*.355,.07*Math.sin(t*12));
  ribbon(c,0,u*.177,u*.59,u*.1,'#123797');
  const short=id=>balls[id].name.replace(' Ball','').replace('Fireball','Fire');
  const label=(m.double&&reveal?short(n)+' + '+short(m.secondType):balls[n].name).toUpperCase();
  text(c,label,0,u*.169,u*Math.min(.079,1.19/label.length),m.double?white:balls[n].color);
  if(reveal)text(c,m.double?'BOTH BALLS CAN SCORE!':balls[n].tip.toUpperCase(),0,u*.275,u*.044);
  c.restore()
 }
 // Fast streaks radiate first, followed by a slower second shell and
 // a gravity-driven shower. Each hero has their own particle silhouette.
 blast(m,t,replay){
  const c=this.c,u=this.u,d=m.last?-Math.sign(m.goalPiece.x)||1:m.scorer?1:-1,o=this.screen(m.goalPiece.x,m.goalPiece.y,20);
  const b=this.burst;if(!b)return;
  const {id:n,all,colors:pal}=b;
  const quiet=this.mild,unit=u/660;
  c.save();c.lineCap='round';
  const end=clamp((CELEBRATE-t)*3.3),r=u*(.12+.72*(1-Math.exp(-t*5)));
  const glow=c.createRadialGradient(o.x,o.y,1,o.x,o.y,r);
  glow.addColorStop(0,'#fffdec');glow.addColorStop(.16,pal[2]+'cf');glow.addColorStop(.52,pal[0]+'6f');glow.addColorStop(1,pal[0]+'00');
  c.globalAlpha=(quiet?.28:1)*clamp(1.22-t*1.23);
  ring(c,o.x,o.y,r,glow);
  if(!quiet)for(let j=0;j<3;j++){
   const f=clamp((t-j*.094)*1.7);
   if(f===0||f===1)continue;
   c.globalAlpha=.91*(1-f);
   const rad=u*(.085+.87*f*(1.58-.58*f));
   c.save();c.translate(o.x,o.y);c.scale(1,replay?.47:.8);
   ring(c,0,0,rad,pal[j],u*.029*(1-f));
   ring(c,0,0,rad*.98,white,u*.006*(1-f));
   c.restore()
  }
  // A rolling wall opens from the goal. The centre stays open so the
  // ball and the first few pucks can still be seen flying out of it.
  if(!quiet&&b.clouds.length){
   const puff=cloud(n),span=replay?1.13:1;
   for(const f of b.clouds){
    const x=(t-f.wait)/f.life;
    if(x<=0||x>=1)continue;
    const k=1-(1-x)**3,r=k*f.reach*span;
    const px=o.x+u*d*(r*Math.cos(f.a)+(replay?0:.2*k));
    const py=o.y+u*(r*.73*Math.sin(f.a)-x*f.rise);
    const size=u*f.size*span*(.21+.94*Math.sin(x*2.1));
    c.save();c.translate(px,py);c.rotate(f.spin*x);
    c.globalAlpha=.82*clamp(x*8)*clamp(1.48-x*1.5);
    c.drawImage(puff,-size*.5,-size*.5,size,size);c.restore()
   }
  }
  const paths=(f,x)=>{
   const ease=x*(1.84-.84*x),drift=f.group===3;
   const twist=n===3?.29*Math.sin(f.a+ease*3.8)*ease:0;
   const a=f.dx*ease+twist,parabola=x*x*(drift?.71:.12);
   const y=f.dy*ease+parabola+(drift?.016*Math.sin(f.spin*x*2):0);
   const z=f.dz*ease;
   if(replay){
    // Fan the directed spray towards both edges of the replay lens. The
    // anchor still tracks the goal when the camera eases back.
    const s=u*(quiet?.38:1.16);
    const width=f.group===1?(f.spin>0?1:-1)*.72:1.11;
    return {x:o.x+d*(a-(drift?.34*ease:0))*s*width,y:o.y+(y*.74-z*.85)*s}
   }
   const s=u*(quiet?.36:1.14);
   return {x:o.x+d*a*s,y:o.y+(y-z*.42)*s}
  };
  for(let j=0;j<all.length;j++){
   const f=all[j],x=(t-f.wait)/f.life;
   if(x<=0||x>=1)continue;
   const p=paths(f,x);
   if(p.x< -32||p.y< -32||p.x>this.w+32||p.y>this.h+32)continue;
   const size=unit*f.size*(replay?1.6:1.18)*(.65+.35*Math.sin(f.blink+8*x)**2);
   c.globalAlpha=end*clamp((1-x)*3.6);
   if(f.group<2){
    const q=paths(f,Math.max(0,x-(f.group?.09:.044)));
    line(c,q.x,q.y,p.x,p.y,f.color,size*1.34);
    line(c,q.x,q.y,p.x,p.y,white,size*.42);
    if(j%4===0)glint(c,p.x,p.y,size*1.86,f.color)
   }else if(f.group===2){
    if(n===7){ring(c,p.x,p.y,size,f.color,unit*2);ring(c,p.x-size*.28,p.y-size*.3,size*.2,white)}
    else if(n===2){c.save();c.translate(p.x,p.y);c.rotate(f.spin*x);c.fillStyle=f.color;c.fillRect(-size,-size*.7,size*1.7,size*1.4);c.restore()}
    else if(n===4||n===0)star(c,p.x,p.y,size,f.color);
    else glint(c,p.x,p.y,size,f.color)
   }else{
    c.save();c.translate(p.x,p.y);c.rotate(f.a+x*f.spin);c.fillStyle=f.color;
    if(n===6){
     c.beginPath();c.ellipse(0,0,size*.43,size*1.45,0,0,TAU);c.fill()
    }else if(n===7)ring(c,0,0,size*.6,f.color);
    else c.fillRect(-size,-size*.46,size*2,size*(.12+.85*abs(Math.sin(x*11+f.blink))));
    c.restore()
   }
  }
  if(!quiet)this.signature(n,o,d,t,pal,replay);
  c.restore()
 }
 signature(n,o,d,t,pal,replay){
  const c=this.c,u=this.u*(replay?1.14:1);
  c.save();c.translate(o.x,o.y);c.scale(u*d,u);
  // Scratch's airborne chickens are the one intentional sprite gag.
  if(n===6){
   for(let j=0;j<3;j++){
    const f=(t-.045-.188*j)/1.55;
    if(f<=0||f>=1)continue;
    c.globalAlpha=clamp((1-f)*4);
    const y=replay?f*(1.28*f-1.05-.18*j):f*(1.24*f-.66-.42*j);
    const x=replay?(j===1?-.79:j===2?.14:.76)*f:.045+f*(.98-.16*j);
    sticker(c,'bursts',6,x,y,.196*pop(6*f),f*(j%2?-7:6.5))
   }
  }else if(n===1){
   // Lightning forks hold their shape for a few frames.
   for(let j=0;j<9;j++){
    const f=(t-.041*j)/.91;
    if(f<=0||f>=1)continue;
    const a=replay?j*TAU/9:(j-4)*.39,r=(1-(1-f)**4)*(.64+.39*Math.sin(4*j+1)**2);
    c.save();c.rotate(a);c.globalAlpha=(1-f)*.97;c.beginPath();c.moveTo(0,0);
    for(let k=1;k<=12;k++)c.lineTo(k/12*r,.05*Math.sin(k*9+j*8+Math.floor(f*6)));
    c.moveTo(r*.5,.01);c.lineTo(r*.51,.09);c.lineTo(r*.64,.11);c.lineTo(r*.8,.24);
    c.strokeStyle=pal[0];c.lineWidth=.034;c.stroke();
    c.strokeStyle=pal[1];c.lineWidth=.018;c.stroke();
    c.strokeStyle=white;c.lineWidth=.007;c.stroke();c.restore()
   }
  }else{
   const num=n===5?3:n===4?5:n===7?9:7;
   for(let j=0;j<num;j++){
    const f=(t-.045*j)/(n===7?1.52:1.31);
    if(f<=0||f>=1)continue;
    const v=j/(num-1)-.5;
    const point=p=>{
     const a=(replay?j*TAU/num:2.49*v)+(n===3?p*5:0);
     const q=p*(1.68-.68*p),lateral=replay?1.49*v:.66+.7*v;
     if(n===7)return [q*lateral,-Math.sin(p*3.86)*(.43-.38*abs(v))+.1*q];
     if(n===5)return [q*lateral,-(.41-.27*abs(v))*Math.sin(p*4.75)+p*v*.26];
     if(n===4)return [q*lateral,-(.26+.22*(j%2===0))*Math.sin(p*3.3)+p*.14];
     const r=(j%2?.74:.96)*q;
     return [r*Math.cos(a),.63*r*Math.sin(a)+(n===2?.35*q*q-.19*q:-.08*q)]
    };
    for(let i=9;i>0;i--){
     const [x,y]=point(Math.max(0,f-i*.025)),[x1,y1]=point(Math.max(0,f-(i-1)*.025));
     c.globalAlpha=(1-i/10)*clamp((1-f)*3);
     line(c,x,y,x1,y1,pal[(i+j)%4],.041-i*.0033);
     line(c,x,y,x1,y1,white,.009)
    }
    const [x,y]=point(f),[x0,y0]=point(Math.max(0,f-.024));
    mascotSpark(c,n,x,y,f,Math.atan2(y-y0,x-x0),pal,j)
   }
  }
  c.restore()
 }
 explosion(m){
  const c=this.c,t=m.t,k=m.scorer,n=m.opt.picks[k],u=this.u,s=m.shot;
  if(t<.15)return;
  c.save();c.globalAlpha=clamp((2.04-t)*6);
  c.translate(this.w*.50,this.h*.483);
  const grow=this.mild?1:pop((t-.15)*4.1);
  c.scale(grow,grow);c.rotate(-.055);
  let shout=s.slam?'SLAM DUNK!':'GOAL!';
  if(m.last)shout=s.kos.length>1?koLabel(s.kos):s.chomp!=null?'CHOMP!':s.lastStand?'LAST STAND!':'ROUND WON!';
  else if(s.goals&&s.goals.length===2)shout=s.split?'ONE EACH!':'DOUBLE GOAL!';
  else if(m.goalActor)shout='TEAM KO!';
  text(c,shout,0,-u*.036,u*(shout.length>8?.125:.177),sun);
  const shared=s.split&&m.winner==null;
  ribbon(c,0,u*.099,u*.556,u*.084,shared?'#3d146e':team[k]);
  text(c,shared?(m.clutch?'SUDDEN DEATH!':'BOTH SCORE!'):heroes[n].name.toUpperCase(),0,u*.093,u*.064);
  if(s.credit.portals){
   // A pair of mini wormholes flank the medal. Keep the usual goal
   // total below so a bank and portal combo still reads as one goal.
   c.save();c.translate(0,-u*.203);
   ribbon(c,0,0,u*.54,u*.078,'#3d146e','#aaffff');c.scale(u,u);
   for(let i=0;i<2;i++){
    c.save();c.translate(i?.277:-.277,0);c.scale(.00089,.00089);
    paintGate(c,i,this.mild?0:t,0,true);c.restore()
   }
   c.restore();
   text(c,'PORTAL PRO  +'+Mayhem.awards.portals.pts,0,-u*.207,u*.056,'#c2ffff');
   if(s.credit.banks)text(c,'BANK SHOT!',0,-u*.291,u*.045,white)
  }else if(s.credit.banks)text(c,'BANK SHOT!',0,-u*.19,u*.058,white);
  text(c,shared?'RED +'+s.earned[0]+'   BLUE +'+s.earned[1]:'+'+s.earned[k]+' PTS',0,u*.185,u*.058,sun);
  c.restore()
 }
 replayHit(m){
  const f=(m.t-m.cut.impactAt)/.47,p=m.cut.contact;
  if(f<0||f>=1||this.mild||!p.force||this.field.blastAge>=0)return;
  const c=this.c,u=this.u,h=this.screen(p.x-p.nx*S,p.y-p.ny*S,14);
  c.save();c.translate(h.x,h.y);c.globalAlpha=(1-f)**1.5;
  const r=u*(.02+.168*(1-(1-f)**2));
  ring(c,0,0,r,white,.006*u*(1-f));
  for(let j=0;j<15;j++){
   const a=j*TAU/15+.03*Math.sin(j*31),x=Math.cos(a),y=Math.sin(a);
   const s=r*(.72+.52*Math.sin(8*j)**2);
   line(c,x*s*.61,y*s*.61,x*s,y*s,j%3?sun:white,u*.006*(1-f))
  }
  glint(c,0,0,u*.056*(1-f)**3,white);
  c.restore()
 }
 reminder(m){
  const c=this.c,u=this.u,t=m.t;
  const player=m.captain(),who=player.name.toUpperCase();
  const title=who+(who.endsWith('S')?'’ TURN':'’S TURN');
  const size=this.mild?1:pop(t*5.1);
  c.save();c.globalAlpha=clamp((1.8-t)*3.8);
  c.translate(this.w*.5,this.h*.48);c.rotate(-.036);c.scale(u*size,u*size);
  const k=this.mild?0:Math.sin(t*7)*.012;
  // Stacked team pennant + matching gold bolts on both sides.
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1);
   c.translate(.34+k,0);
   for(let i=-1;i<2;i++){
    line(c,.018,.04*i,.086+.027*(1-abs(i)),.064*i,ink,.019);
    line(c,.018,.04*i,.086+.027*(1-abs(i)),.064*i,sun,.009)
   }
   c.restore()
  }
  c.restore();
  c.save();c.globalAlpha=clamp((1.8-t)*3.8);
  c.translate(this.w*.5,this.h*.48);c.rotate(-.036);c.scale(size,size);
  ribbon(c,0,-.079*u,Math.max(.4,title.length*.0255)*u,.079*u,team[m.turn]);
  text(c,title,0,-.083*u,.05*u);
  text(c,m.finalPuck?'LAST PUCK!':'SUPER READY!',0,.008*u,.104*u,sun);
  ribbon(c,0,.103*u,Math.max(.34,player.power.length*.025)*u,.064*u,ink,sun);
  text(c,player.power.toUpperCase(),0,.101*u,.044*u);
  for(const sign of [-1,1])glint(c,sign*.275*u,(.087+k)*u,.021*u,white);
  c.restore()
 }
 gatePulse(m,i,time){
  const list=m.shot&&m.shot.transitions;
  if(this.mild||!list)return 0;
  for(let j=list.length-1;j>=0;j--){
   const q=list[j],age=time-q.at-(i===q.from?0:.05);
   if(age>=0)return clamp(1-age/.38)
  }
  return 0
 }
 replayGates(m,t){
  // Project each gate into the turf plane of the low replay camera.
  const c=this.c;
  for(let i=0;i<2;i++){
   const {x,y}=m.marks[i],a=this.screen(x,y,1);
   if(this.field.gl&&this.field.v.z>=1)continue;
   const b=this.screen(x+1,y,1),d=this.screen(x,y+1,1);
   if(Math.hypot(b.x-a.x,b.y-a.y)>6||Math.hypot(d.x-a.x,d.y-a.y)>6)continue;
   c.save();c.transform(b.x-a.x,b.y-a.y,d.x-a.x,d.y-a.y,a.x,a.y);
   paintGate(c,i,this.mild?0:t,this.gatePulse(m,i,t),this.low);c.restore()
  }
  const f=this.field.frames;
  c.save();c.globalCompositeOperation='destination-out';
  for(let j=0;j<m.pieces.length;j++){
   if(f.mask&(1<<j))continue;
   const k=j*4,x=f[k],y=f[k+1],z=f[k+2]+(j>=10?m.pieces[j].r:9),a=this.screen(x,y,z);
   if(this.field.gl&&this.field.v.z>=1)continue;
   const scale=Math.hypot(this.screen(x+1,y,z).x-a.x,this.screen(x,y+1,z).x-a.x);
   if(scale>0&&scale<15)ring(c,a.x,a.y,m.pieces[j].r*scale,white)
  }
  c.restore()
 }
 hazards(m){
  const v=m.venue,c=this.c,t=this.mild?0:this.now,g=Mayhem.grounds[v],mark=m.marks;
  if(v<1||v>5||!mark&&v<=3||this.field.replay||m.phase==='goal')return;
  const s=m.shot;
  c.save();
  if(v===1){
   c.globalAlpha=s&&s.charged ? .26 : 1;
   for(const sign of [-1,1]){
    const a=this.screen(sign*mark.offset,sign*(H-13));
    c.save();c.translate(a.x,a.y);c.scale(a.scale,a.scale);
    line(c,-g.span,0,g.span,0,'#051431',29);
    line(c,-g.span,0,g.span,0,'#116cf5',22);
    c.beginPath();
    for(let j=0;j<=20;j++)c.lineTo(g.span*(j/10-1),j%2?8*Math.sin(t*15+j*13): -7);
    c.strokeStyle='#49faff';c.lineWidth=9;c.stroke();c.strokeStyle=white;c.lineWidth=3;c.stroke();
    for(const k of [-1,1])ring(c,k*g.span,0,10,sun);
    c.restore()
   }
  }else if(v===2){
   const age=s?s.elapsed-g.delay:-1;
   if(age>.36){c.restore();return}
   const a=this.screen(mark.x,mark.y),hit=age>=0;
   c.translate(a.x,a.y);c.scale(a.scale,a.scale*this.field.cos);
   const r=g.radius;
   ring(c,0,0,r,hit?'#d4ff6060':'#6d28034d');
   c.setLineDash([18,10]);c.lineDashOffset=-t*40;
   ring(c,0,0,r,'#3a1908',11);ring(c,0,0,r,hit?white:'#ffca36',6);
   c.setLineDash([]);
   if(s&&!hit)ring(c,0,0,Math.max(1,-age/g.delay*r),white,4);
   c.rotate(mark.x>0?-.34:.34);
   const k=this.mild?1:hit?1.36-age*.8:age>-.19?1-age*3:.94+.07*Math.sin(t*5);
   c.scale(k,k);c.fillStyle=hit?'#74c833':'#491e0e';c.strokeStyle=hit?'#234921':'#ffc442';c.lineWidth=5;
   c.beginPath();c.moveTo(-36,19);c.lineTo(-66,-39);c.lineTo(-21,-17);c.lineTo(0,-77);c.lineTo(21,-17);c.lineTo(66,-39);c.lineTo(36,19);
   c.bezierCurveTo(36,72,-36,72,-36,19);c.fill();c.stroke();
   for(const j of [-1,0,1])ring(c,44*j,j?-23:-45,7,'#fff0ae')
  }else if(v===3||v===5){
   const pads=v===3?mark:g.pads;
   for(let i=0;i<2;i++){
    const p=pads[i],a=this.screen(p.x,p.y);
    c.save();c.translate(a.x,a.y);c.scale(a.scale,a.scale*this.field.cos);
    if(v===3){
     paintGate(c,i,t,this.gatePulse(m,i,s?s.elapsed:0),this.low)
    }else ring(c,0,0,g.radius+6+4*Math.sin(t*5),'#adffe6',3);
    c.restore()
   }
  }
  c.restore();
  if(v!==4){
   // Cut out the actors on this transparent layer before drawing other effects.
   c.save();c.globalCompositeOperation='destination-out';
   for(const p of m.pieces){
    if(p.out)continue;
    const a=this.screen(p.x,p.y,p.h+14);ring(c,a.x,a.y,(p.r+2)*a.scale,white)
   }
   c.restore()
  }else{
   const bonus=this.crownBonus;
   if(bonus&&bonus.until>this.now){
    const where=this.screen(bonus.x,bonus.y-94-26*(1+this.now-bonus.until));
    text(c,m.opt.supers?'+20 SUPER':'+20 PTS',where.x,where.y,29*where.scale,sun)
   }
   const king=m.king();if(!king)return;
   const a=this.screen(king.x,king.y,15);
   c.save();c.translate(a.x,a.y);c.scale(a.scale,a.scale);
   ring(c,0,0,33,sun,5);
   c.translate(0,king.y<-210?51:-51);
   c.beginPath();c.moveTo(-18,10);c.lineTo(-23,-13);c.lineTo(-9,-3);c.lineTo(0,-19);
   c.lineTo(9,-3);c.lineTo(23,-13);c.lineTo(18,10);c.closePath();
   c.strokeStyle='#542705';c.lineWidth=7;c.stroke();c.fillStyle=sun;c.fill();
   ring(c,0,1,5,team[m.owner(king)]);c.restore()
  }
 }
 lagoon(m){
  if(m.venue!==7||this.field.replay||m.phase==='goal'||this.mild)return;
  const c=this.c,t=this.now,s=this.field.scale;
  c.save();
  c.beginPath();
  for(const x of [-W,W]){const a=this.screen(x,-H);c.lineTo(a.x,a.y)}
  for(const x of [W,-W]){const a=this.screen(x,H);c.lineTo(a.x,a.y)}
  c.clip();
  // All motion lives on the existing foreground. No per-frame texture uploads.
  const u=(t+3)%16/11;
  if(u<1){
   const x=1320*u-660,y=126*Math.sin(5*u-2.5)-45;
   const p=this.screen(x,y),q=this.screen(x+10,y+4.77*Math.cos(5*u-2.5));
   c.save();c.translate(p.x,p.y);c.rotate(Math.atan2(q.y-p.y,q.x-p.x));
   c.scale(p.scale,p.scale*.9);
   const wag=17*Math.sin(t*4.2);
   c.globalAlpha=.53;c.fillStyle='#00204b';c.beginPath();c.moveTo(120,0);
   for(const k of [1,-1]){
    c.bezierCurveTo(116,k*17,92,k*31,50,k*31);
    c.quadraticCurveTo(29,69*k,-15,80*k);
    c.lineTo(9,28*k);c.quadraticCurveTo(-33,23*k,-57,14*k+wag*.32);
    c.lineTo(-81,28*k+wag*.5);c.lineTo(-74,10*k+wag*.5);
    c.quadraticCurveTo(-105,5*k+wag,-117,5*k+wag);
    c.lineTo(-150,41*k+wag);c.quadraticCurveTo(-144,20*k+wag,-131,wag);
    c.lineTo(-105,wag);c.lineTo(-35,0);c.fill();c.beginPath();c.moveTo(120,0)
   }
   c.fill();c.globalAlpha=.65;c.beginPath();c.moveTo(23,0);c.lineTo(-26,-18);c.lineTo(-19,0);c.fill();
   c.restore()
  }
  const n=this.low?12:30,light=waterArt()[3];
  for(let i=0;i<n;i++){
   const h=(t*.49+i*.618)%1;
   const a=this.screen((i*279)%940-470+23*h,(i*171)%504-252+5*Math.sin(t+i));
   const r=(9+3*(i%5))*s;
   c.globalAlpha=.78*Math.sin(Math.PI*h)**2;
   c.drawImage(light,a.x-r,a.y-r,r*2,r*2)
  }
  c.restore();
  // Keep the letters visible through the splash, including on a hard tackle.
  if(m.phase==='moving'&&this.spray)this.spray.draw(this,m,m.shot.elapsed);
  c.save();c.globalCompositeOperation='destination-out';
  for(const p of m.pieces){
   if(p.out)continue;
   const a=this.screen(p.x,p.y,p.h+14);ring(c,a.x,a.y,p.r*a.scale,white)
  }
  c.restore()
 }
 stadiumPlay(m){
  const c=this.c,s=m.shot,rep=this.field.replay,f=this.field.frames;
  if(!s||this.field.blastAge>=0||(!rep&&m.phase!=='moving'))return;
  const t=rep?m.replayTime(m.t):s.elapsed;
  if(m.venue===3&&rep)this.replayGates(m,t);
  if(m.venue===7&&rep&&!this.mild&&this.spray)this.spray.draw(this,m,t);
  if(s.flock){
   const g=Mayhem.grounds[6],u=(t-s.flock.start)/g.duration;
   if(u>=0&&u<1)for(let i=-2;i<=2;i++){
    const x=i*g.spread(u),y=s.flock.side*H*(1-2*u);
    const hop=this.mild?0:Math.abs(Math.sin(22*u+i*2));
    const a=this.screen(x,y,4+12*hop);
    if(rep&&this.field.gl&&this.field.v.z>=1)continue;
    const unit=a.scale||clamp(Math.abs(this.screen(x+12,y,4+12*hop).x-a.x)/12,.25,this.u*.003);
    c.save();c.globalAlpha=clamp(12*Math.min(u,1-u));
    ring(c,a.x,a.y+(5+hop*12)*unit,14*unit,'#001a4580');
    sticker(c,'bursts',6,a.x,a.y,59*unit,this.mild?0:.22*Math.cos(22*u+i*2));
    c.restore()
   }
  }
  if(s.power===4&&f[s.id*4+2]>1){
   const i=s.id*4,a=this.screen(f[i],f[i+1],f[i+2]+13);
   if(rep&&this.field.gl&&this.field.v.z>=1)return;
   const unit=a.scale||this.u*.0018;
   if(!rep)ring(c,a.x,a.y,32*unit,'#ffce32',4*unit);
   for(const k of [-1,1])star(c,a.x+33*unit*k,a.y-16*unit,9*unit,sun)
  }
 }
 draw(m,aim,dt){
  const c=this.c;this.now+=dt;
  c.clearRect(0,0,this.w,this.h);c.lineCap='round';c.lineJoin='round';
  if(m.phase==='win'||m.phase==='tag')return;
  this.hazards(m);this.lagoon(m);this.stadiumPlay(m);
  if(aim||m.ready)this.seenTurn=true;
  if(m.phase==='replay'){
   this.trailsFor(m,dt);
   this.specials(m);this.replayHit(m);
   if(this.field.blastAge<0)this.chargedPucks(m);
   if(this.field.blastAge>=0)this.blast(m,this.field.blastAge,true);
   return
  }
  // The 3D ball stays legible through thick trails, impacts and the vortex.
  // Mask only the transparent effects canvas, never the stadium itself.
  this.trailsFor(m,dt);
  if(m.phase==='moving')this.powerField(m);
  this.drawParticles(dt);
  if(m.phase==='moving')for(let i=10;i<m.pieces.length;i++){
   const b=m.pieces[i];if(b.out)continue;
   const p=this.screen(b.x,b.y,b.r+b.h);
   c.save();c.globalCompositeOperation='destination-out';
   ring(c,p.x,p.y,b.r*.92*p.scale,'rgba(0,0,0,.94)');c.restore();
   if(!this.field.gl&&b.type>0&&b.type<8)sticker(c,'balls',b.type,p.x,p.y,53*p.scale,-b.spin*.2)
  }
  this.specials(m);
  if(m.phase!=='goal')this.highlight(m,aim);
  if(m.phase!=='goal')this.captains(m,aim);
  if(m.phase==='reveal'||m.phase==='roll')this.roulette(m);
  else if(m.phase==='goal'){this.blast(m,m.t,false);this.captains(m,aim);this.explosion(m)}
  else if(!aim&&m.canPower&&!(m.opt.stage!=null&&m.turn===1)&&!this.seenTurn&&m.t<1.8)this.reminder(m);
  else if(!aim){
   const main=m.phase==='aim'&&!this.seenTurn&&m.t<1.16;
   if(main||this.until>this.now){
    const age=main?m.t:this.now-this.noteStart,u=this.u;
    const fade=main?clamp((1.16-m.t)*5):clamp((this.until-this.now)*6);
    const name=heroes[m.hero].name.toUpperCase();
    const cpu=m.opt.stage!=null&&m.turn===1;
    const word=main?(cpu?'CPU • '+name:name+(name.endsWith('S')?'’ TURN':'’S TURN')):this.note;
    c.save();c.globalAlpha=fade;c.translate(this.w*.5,this.h*.293);c.rotate(-.032);
    const k=this.mild?1:pop(age*5.8);c.scale(k,k);
    ribbon(c,0,0,u*Math.max(.41,.056+word.length*.0272),u*.08,main?team[m.turn]:'#2c2d88');
    text(c,word,0,-.006*u,u*.055,main?white:sun);
    c.restore()
   }
  }
 }
}
window.Show=Show;
})();
