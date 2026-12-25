/* Lightweight stadium. The playing plane maps table (x,y) onto Three (x,0,z).
   The camera rig projects the field, input plane and 2D effects together. */
(function(){
'use strict';
const {W,H,G,R,S,heroes,balls}=Mayhem,TAU=2*Math.PI;
const tint=['#ff2944','#109aff'],deep=['#bd0031','#0046d6'];
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));
function paper(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);return c
}
function circle(c,x,y,r,fill,stroke,width=1){
 c.beginPath();c.arc(x,y,r,0,TAU);
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function line(c,x,y,u,v,color,width){
 c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
function noise(seed){
 return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
}
function label(c,text,x,y,n,color){
 c.font='italic 900 '+n+'px ImpactGame, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(text,x,y)
}
// Swap artwork in the four original canvas maps, once per change of host.
// The two goal colors, lights, pitch markings and all collisions stay fixed.
const homes=[
 ['Rocket Park',  '#a72f44','#dc7052','#360c27','#f5273c','#ffbd49','ROCKET RUSH'],
 ['Bolt Bowl',    '#20519e','#3f9ac6','#0a1645','#1370ee','#4affff','THUNDER'],
 ['Dino Valley',  '#287338','#7cb544','#123720','#48ac21','#dfff4c','ROAR!'],
 ['Star Station', '#44338d','#9961cc','#150c40','#9043e7','#ff89e5','NOVA'],
 ['Crown Court',  '#955125','#df983d','#411835','#bd4a22','#ffdf4f','KING JAM'],
 ['Splash City',  '#07705c','#20b78e','#052d38','#02a77d','#71ffe6','TRIPLE'],
 ['Chicken Dome', '#963972','#d36aba','#420c52','#df299a','#fff387','CLUCK!'],
 ['Shark Bay',    '#00698c','#1ab8bb','#061f4c','#008bcc','#57f7ff','CHOMP!']
].map(([name,edge,center,dark,main,light,chant],id)=>({id,name,edge,center,dark,main,light,chant}));
function mow(c,n){
 c.save();c.fillStyle=c.strokeStyle='#03122e20';
 if(n===0){
  // Inward racing chevrons.
  for(const d of [-1,1]){
   c.save();c.scale(d,1);
   for(let x=-115;x<560;x+=142){
    c.beginPath();c.moveTo(x,0);c.lineTo(x+124,-H);c.lineTo(x+189,-H);
    c.lineTo(x+65,0);c.lineTo(x+189,H);c.lineTo(x+124,H);c.fill()
   }
   c.restore()
  }
 }else if(n===1){
  for(let x=-780;x<800;x+=160){
   c.beginPath();c.moveTo(x+168,-H);c.lineTo(x+80,-30);c.lineTo(x+126,-30);
   c.lineTo(x-37,H);c.lineTo(x+35,12);c.lineTo(x-10,12);c.lineTo(x+80,-H);c.fill()
  }
 }else if(n===2){
  for(let x=-6;x<6;x++)for(let y=-4;y<4;y++)if((x+y)%2)c.fillRect(x*W/6,y*H/4,W/6,H/4)
 }else if(n===3){
  for(let j=0;j<16;j++){
   c.rotate(TAU/16);c.beginPath();c.moveTo(0,0);c.lineTo(660,-63);c.lineTo(660,63);c.fill()
  }
 }else if(n===4){
  for(let j=-8;j<8;j++){
   const y=j*H/8;
   c.fillStyle=j%2?'#fff5b915':'#74231320';c.fillRect(-W,y,W*2,H/8);
   for(let x=-W+j%3*64;x<W;x+=210)line(c,x,y,x,y+H/8,'#431b2424',1.8)
  }
 }else if(n===5){
  c.rotate(-.48);
  for(let x=-650;x<660;x+=190)for(let i=0;i<3;i++)c.fillRect(x+i*34,-640,20,1280)
 }else if(n===6){
  c.rotate(Math.PI/4);
  for(let j=-6;j<6;j++)if(j%2)c.fillRect(j*104,-650,104,1300);
  for(let j=-6;j<6;j++)if(j%2)c.fillRect(-650,j*104,1300,104)
 }else{
  c.lineWidth=36;
  for(let y=-330;y<380;y+=82){
   c.beginPath();c.moveTo(-510,y);
   for(let x=-510;x<510;x+=170)c.bezierCurveTo(x+52,y-48,x+118,y+48,x+170,y);
   c.stroke()
  }
 }
 c.restore()
}
// Paint the playable markings into the same field texture as the chalk.
function stadiumRules(c,id){
 const g=Mayhem.grounds[id];
 if(!g)return;
 c.save();
 if(id===7){
  const rng=noise(172);
  // Bake lagoon depth, light refraction and foam into the pitch once.
  const sea=c.createLinearGradient(0,-H,0,H);
  for(const [u,col] of [[0,'#84ffff'],[.09,'#04dada'],[.36,'#0078bb'],[.58,'#0056a3'],[.88,'#00cbcf'],[1,'#75fff1']])sea.addColorStop(u,col);
  c.fillStyle=sea;c.fillRect(-W,-H,2*W,2*H);
  for(let j=0;j<13;j++){
   c.beginPath();
   for(let x=-W;x<=W+10;x+=10){
    const y=-H+j*46+15*Math.sin(x/74+j*2)+7*Math.cos(x/28-j);
    c.lineTo(x,y)
   }
   c.lineWidth=19;c.strokeStyle='#00faff10';c.stroke()
  }
  // Broken pools of refracted light. Stamp a tiny soft caustic into
  // the static texture instead of stroking a repeating wave pattern.
  const fleck=paper(96,64,ctx=>{
   const glow=ctx.createRadialGradient(48,32,0,48,32,31);
   glow.addColorStop(0,'#baffff85');glow.addColorStop(.42,'#56fff870');glow.addColorStop(1,'#42dfff00');
   ctx.fillStyle=glow;ctx.fillRect(0,0,96,64);
   for(let i=0;i<32;i++){
    const u=rng(),x=14+u*70,y=35+Math.sin(5*u)*6+rng()*9;
    circle(ctx,x,y,1+rng()*5,i%4?'#9affff50':'#eeffff95')
   }
  });
  for(let i=0;i<220;i++){
   const x=rng()*2*W-W,y=rng()*2*H-H,d=18+rng()*77;
   c.save();c.translate(x,y);c.rotate((rng()-.5)*1.34);
   c.globalAlpha=(.15+rng()*.37)*(.52+Math.abs(y)/H);
   c.drawImage(fleck,-d/2,-d*.22,d,d*.44);c.restore()
  }
 }else if(id===4){
  circle(c,0,0,g.radius,'#ffbe2555','#ffec67',8);
  circle(c,0,0,g.radius-12,null,'#fff8bc',3)
 }else if(id===5){
  for(const p of g.pads){
   c.save();c.translate(p.x,p.y);
   circle(c,0,0,g.radius,'#081941','#85ffdc',6);
   circle(c,0,0,36,'#ff7725','#ffdb65',3);
   for(const k of [-1,1]){
    line(c,-20,k*11+6,0,k*11-8,'white',8);line(c,0,k*11-8,20,k*11+6,'white',8)
   }
   c.restore()
  }
 }else if(id===0||id===6)for(const d of [-1,1]){
  c.save();c.scale(1,d);c.translate(0,-H);
  if(id===0){
   for(const k of [-1,1]){
    c.save();c.scale(k,1);
    const len=g.end-g.start;
    c.fillStyle='#702411';c.fillRect(g.start,0,len,32);
    c.fillStyle='#ff6714';c.fillRect(g.start,4,len,24);
    for(let j=0;j<9;j++){
     const x=g.start+len*(j+.5)/9;
     line(c,x-8,9,x,21,'#fff68f',5);line(c,x,21,x+8,9,'#fff68f',5)
    }
    c.restore()
   }
  }else{
   c.fillStyle='#50213d';c.fillRect(-g.width,0,2*g.width,35);
   c.fillStyle='#ce4c24';c.fillRect(-g.width+4,2,2*g.width-8,28);
   for(const side of [-1,1]){
    c.save();c.scale(side,1);
    for(let x=33;x<81;x+=12)line(c,x,3,x,28,'#ffae53',8);
    line(c,30,26,81,5,'#fff5cb',5);c.restore()
   }
   c.fillStyle='#331430';c.fillRect(-26,0,52,32);
   // Chicken sign above the run.
   circle(c,0,16,14,'#fff5c6');
   for(const x of [-5,0,5])circle(c,x,4,4,'#ff3041');
   for(const x of [-6,6])circle(c,x,14,2.2,'#241b45');
   c.fillStyle='#ff9700';c.beginPath();c.moveTo(-6,18);c.lineTo(6,18);c.lineTo(0,25);c.fill()
  }
  c.restore()
 }
 c.restore()
}
function grass(c,w,h,g,venue){
 const rng=noise(32);
 c.scale(w/(2*W),h/(2*H));c.translate(W,H);
 const base=c.createLinearGradient(0,-H,0,H);base.addColorStop(0,g.edge);base.addColorStop(.5,g.center);base.addColorStop(1,g.edge);
 c.fillStyle=base;c.fillRect(-W,-H,W*2,H*2);
 mow(c,g.id);
 if(venue===7)stadiumRules(c,venue);
 for(let i=0;i<(w<400?0:55000);i++){
  c.fillStyle=i%2?'#efffba1b':'#00332625';c.fillRect(rng()*W*2-W,rng()*H*2-H,.6+rng(),rng()*2.6)
 }
 const v=c.createRadialGradient(0,-15,110,0,0,W*1.16);v.addColorStop(0,'#beff670f');v.addColorStop(1,g.dark+'80');
 c.fillStyle=v;c.fillRect(-W,-H,W*2,H*2);
 c.fillStyle='#fff1';circle(c,0,0,89,'#baffbe18');
 const white='rgba(237,255,246,.92)';
 c.lineJoin='round';c.strokeStyle=white;c.lineWidth=4;
 c.strokeRect(-W+6,-H+6,W*2-12,H*2-12);line(c,0,-H+6,0,H-6,white,4);
 circle(c,0,0,88,null,white,4);circle(c,0,0,6,white);
 for(const k of [0,1]){
  c.save();c.scale(k?-1:1,1);
  c.fillStyle=k?'#0485ff24':'#ff566412';c.fillRect(-W+6,-149,115,298);
  c.strokeStyle=white;c.lineWidth=4;c.strokeRect(-W+6,-149,119,298);
  c.beginPath();c.arc(-W+93,0,59,-1,1);c.stroke();
  circle(c,-W+92,0,4.5,white);
  for(const t of [-1,1]){
   c.save();c.scale(1,t);c.beginPath();c.arc(-W+6,-H+6,30,0,Math.PI/2);c.stroke();c.restore()
  }
  for(let i=0;i<4;i++){
   c.strokeStyle='#b7ffe424';c.lineWidth=8;c.beginPath();c.moveTo(-W+32+i*21,-40);c.lineTo(-W+53+i*21,0);c.lineTo(-W+32+i*21,40);c.stroke()
  }
  c.restore()
 }
 for(let q=0;q<2;q++){
  c.save();if(q){c.rotate(Math.PI/2);c.scale(1,-1)}
  const x=q?H:W,y=q?W:H;
  for(const d of [-1,1]){
   const edge=c.createLinearGradient(x*d,0,(x-20)*d,0);edge.addColorStop(0,'#00223c73');edge.addColorStop(1,'#00223c00');
   c.fillStyle=edge;c.fillRect(d*x,-y,-20*d,2*y)
  }
  c.restore()
 }
 if(venue!==7)stadiumRules(c,venue)
}
function rim(c,w,h,g){
 const rng=noise(68);
 c.fillStyle=g.dark;c.fillRect(0,0,w,h);
 c.translate(w/2,h/2);
 for(let j=0;j<18;j++){
  for(let i=-80;i<80;i++)for(const d of [-1,1]){
   let x=i*11+rng()*5,y=d*(6+j*10);
   const color=[g.main,g.light,g.main,'#ffd24a','#f8fbff',g.dark,g.light][Math.floor(rng()*7)];
   c.globalAlpha=.21+.57*rng();circle(c,x,y,2+rng()*2,color);
   c.fillRect(x-4,y+d*3,8,d*6)
  }
 }
 c.globalAlpha=1;
 for(let i=0;i<66;i++){
  const x=rng()*w-w/2,y=rng()*h-h/2;
  const flare=c.createRadialGradient(x,y,0,x,y,14);
  flare.addColorStop(0,'#fff');flare.addColorStop(.22,'#95d4ffd9');flare.addColorStop(1,'#69c9ff00');
  circle(c,x,y,14,flare)
 }
}
function boards(c,w,h,g){
 c.fillStyle=g.dark;c.fillRect(0,0,w,h);
 for(let i=0;i<8;i++){
  const x=i*w/8;
  c.fillStyle=i%2?g.main:g.dark;c.fillRect(x,2,w/8-3,h-4);
  label(c,[g.name.toUpperCase(),g.chant,'MAYHEM',g.chant][i%4],x+w/16,h*.47,h*.57,i%2?'#fff':g.light)
 }
 c.fillStyle=g.light;c.fillRect(0,0,w,3);
 c.fillStyle=g.dark;c.fillRect(0,h-4,w,4)
}
function badge(k,hero){
 return paper(256,256,(c,w)=>{
  c.translate(w/2,w/2);const g=c.createLinearGradient(0,-110,20,110);
  g.addColorStop(0,k?'#83f9ff':'#ffa77b');g.addColorStop(.28,k?'#0099ff':'#ff3349');g.addColorStop(1,deep[k]);
  circle(c,0,0,128,'#0a1535');circle(c,0,0,116,g,'#fffd',6);
  circle(c,0,0,95,null,'#ffffff50',3);
  c.save();c.rotate(-.13);
  for(const y of [-1,1]){
   for(let x=-1;x<=1;x++)circle(c,x*24,88*y,4,'#fff')
  }
  c.restore();
  c.shadowColor='#091539a8';c.shadowOffsetY=7;label(c,k?'B':'R',0,-6,169,'white')
 })
}

function orbTexture(n){
 return paper(512,256,(c,w,h)=>{
  // True spherical maps. Retain a tiny procedural fallback for a missing asset.
  if(window.Art&&Art.wrap(n,c,w,h))return;
  const cols=[['#f7fdff','#10172d'],['#ff6e06','#c92400'],['#aaffff','#1bacff'],['#ffe70c','#4a078a'],['#fff','#ff57a1'],['#e9daff','#7850b5'],['#8c34ef','#1b0255'],['#ff8325','#47211d'],
   ['#263155','#ff6411'],['#f34aab','#ffb6e5'],['#fff5cb','#ffb82d'],['#4d607f','#afdbff']][n];
  const vectors=[],phi=(1+Math.sqrt(5))/2;
  for(const i of [-1,1])for(const j of [-1,1])for(let k=0;k<3;k++){
   const a=[0,i,phi*j];vectors.push([a[k],a[(k+1)%3],a[(k+2)%3]].map(x=>x/Math.hypot(1,phi)))
  }
  const img=c.createImageData(w,h),colors=cols.map(t=>[1,3,5].map(q=>parseInt(t.slice(q,q+2),16)));
  const rain=['#ff3677','#ff7903','#ffee00','#27f290','#00b9ff','#a049ff'].map(t=>[1,3,5].map(q=>parseInt(t.slice(q,q+2),16)));
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const a=TAU*i/w,b=Math.PI*j/h,x=Math.cos(a)*Math.sin(b),y=Math.cos(b),z=Math.sin(a)*Math.sin(b);
   let m=-2,l=-2,u=-2,f=-2;
   for(let k=0;k<12;k++){
    const v=vectors[k],r=v[0]*x+v[1]*y+v[2]*z;
    if(r>m){f=u;u=l;l=m;m=r}else if(r>l){f=u;u=l;l=r}else if(r>u){f=u;u=r}else if(r>f)f=r
   }
   const hex=m-l<.212,edge=Math.abs(m-l-.212)<.012||(hex&&u-f<.026);
   let rgb=colors[hex?0:1];
   if(n===4&&hex)rgb=rain[Math.floor(j*6/h)];
   if(n===7)rgb=colors[Math.min(Math.abs(x),Math.abs(y),Math.abs(z),Math.abs(y-.58),Math.abs(y+.58))<.03?1:0];
   // Sample bands, bolts and chicken faces in sphere coordinates so the
   // seam and both poles remain continuous as the ball spins.
   if(n===8)rgb=Math.abs(y)<.07||m>.895?colors[1]:colors[0];
   if(n===9)rgb=m>.98?[255,250,255]:m>.965||m<.85?colors[1]:colors[0];
   if(n===10){
    const dx=Math.min(Math.abs(x),Math.abs(z));
    rgb=y>.78&&dx<.34?[235,39,23]:dx+Math.abs(y+.14)*1.48<.32?[255,125,0]:
     (dx-.39)**2+(y-.14)**2<.025?[15,23,43]:colors[0]
   }
   if(n===11){
    const strip=Math.min(Math.abs(x),Math.abs(z)),lat=Math.abs(y);
    rgb=lat<.083&&Math.cos(a*14)>.58?[241,253,255]:
     lat<.16||strip<.09?colors[1]:lat<.22||strip<.14?[14,20,50]:colors[0]
   }
   const idx=(j*w+i)*4;
   for(let t=0;t<3;t++)img.data[idx+t]=rgb[t]*(edge&&n<7?.54:1);
   img.data[idx+3]=255
  }
  c.putImageData(img,0,0)
 })
}

function shadow(c,w,h){
 const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'#00142eea');g.addColorStop(.58,'#00162dc4');g.addColorStop(1,'#00142e00');
 c.fillStyle=g;c.fillRect(0,0,w,h)
}
function stadium(c,w,h,g){
 const rng=noise(88);c.fillStyle=g.dark;c.fillRect(0,0,w,h);
 for(let i=0;i<17;i++){
  const y=i*55;
  c.fillStyle=g.main+'77';c.fillRect(0,y,w,4);
  for(let x=0;x<w;x+=10){
   c.fillStyle=i%3?g.main:g.light;
   c.globalAlpha=.085+rng()*.2;
   c.fillRect(x,y+4,9,42)
  }
  c.globalAlpha=1
 }
 for(let i=0;i<2200;i++){
  let x=rng()*w,y=rng()*h;
  c.globalAlpha=.05+rng()*.32;circle(c,x,y,1+rng()*2.5,g.light)
 }
 c.globalAlpha=1;
}
class Field {
 constructor(el){
  this.rig=new ArenaCamera();this.el=el;this.w=1;this.h=1;this.low=false;this.quality=1;this.zoom=1;this.view=[];
  // Allocate once. No per-frame theme work or extra draw calls.
  const blank=()=>{};
  this.pitch=paper(1536,872,blank);this.audience=paper(1536,320,blank);this.signs=paper(2048,56,blank);
  this.floor=paper(1536,920,blank);this.shade=paper(96,96,shadow);
  this.groundMaps=[];
  this.orbs=[];this.kits=[];this.frames=new Float32Array(48);
  if(window.THREE)try{this.build()}catch(err){console.warn('Switching to lightweight stadium.',err.message);this.light()}
  else this.light()
 }
 light(){
  if(this.ctx)return;
  const can=document.createElement('canvas');this.el.replaceWith(can);can.id='arena';this.el=can;
  this.gl=null;this.ctx=can.getContext('2d',{alpha:false});this.resize(this.w,this.h,this.low);
  // A context loss must switch the input mapping and the view atomically,
  // even if the next animation frame is throttled or paused.
  if(this.onFallback)this.onFallback()
 }
 build(){
  const T=THREE,gl=new T.WebGLRenderer({canvas:this.el,alpha:false,antialias:true,powerPreference:'low-power',stencil:false});
  this.gl=gl;this.el.addEventListener('webglcontextlost',e=>{e.preventDefault();this.light()});
  const scene=this.scene=new T.Scene();scene.background=new T.Color('#080e34');
  this.top=new T.OrthographicCamera(-1,1,1,-1,.5,3600);
  this.live=new T.PerspectiveCamera(32,1,10,4200);
  this.cam=new T.PerspectiveCamera(52,1,2,4000);this.v=new T.Vector3();
  const mat=(color,extra={})=>new T.MeshBasicMaterial(Object.assign({color},extra));
  const mesh=(geom,material,x,y,z,root=scene)=>{
   const a=new T.Mesh(geom,material);a.position.set(x,y,z);root.add(a);return a
  };
  const tex=(can)=>{
   const map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;
   return map
  };
  this.texture=tex;
  function sheet(map,w,h,x,y,z,rx=-Math.PI/2,ry=0){
   const a=mesh(new T.PlaneGeometry(w,h),mat('#fff',{map,side:T.DoubleSide}),x,y,z);
   a.rotation.order='YXZ';a.rotation.set(rx,ry,0);return a
  }
  const backdrop=tex(this.floor);
  sheet(backdrop,2430,1450,0,-32,0);
  // A small UV grid lets the Black Hole lens bend only the turf. Rails,
  // players and hit tests don't move. One field draw, no framebuffer copies.
  const surface=new T.PlaneGeometry(W*2,H*2,64,36);
  const turf=mesh(surface,mat('#fff',{map:tex(this.pitch)}),0,0,0);
  turf.rotation.x=-Math.PI/2;
  this.grassUV=surface.attributes.uv;
  this.grassUV.setUsage(T.DynamicDrawUsage);
  this.flatUV=this.grassUV.array.slice();this.warped=false;
  const crowd=tex(this.audience),ad=tex(this.signs);
  this.groundMaps=[backdrop,crowd,ad,turf.material.map];
  const bankPos=[],bankUv=[],boardPos=[],boardUv=[];
  function quad(a,b,d,e,pos,uv){
   // Subdivide the bowl in both directions. Wide trapezoids stretched the
   // crowd at the seams when each side consisted of just two triangles.
   const sub=pos===bankPos?12:1;
   const spans=pos===bankPos?6:1;
   const corner=(u,v)=>a.map((n,i)=>(n+(b[i]-n)*u)*(1-v)+(d[i]+(e[i]-d[i])*u)*v);
   for(let i=0;i<sub;i++)for(let j=0;j<spans;j++){
    const u=i/sub,v=j/spans,next=(i+1)/sub,down=(j+1)/spans;
    const p=corner(u,v),q=corner(next,v),l=corner(u,down),r=corner(next,down);
    pos.push(...p,...q,...l,...l,...q,...r);uv.push(u,v,next,v,u,down,u,down,next,v,next,down)
   }
  }
  function panel(pos,uv,map){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   return mesh(g,mat('#fff',{map,side:T.DoubleSide}),0,0,0)
  }
  // Bake all colored stadium rails, lights, net frames and stands into a single draw.
  const xyz=[],rgb=[],box=new T.BoxGeometry(1,1,1).toNonIndexed(),ink=new T.Color();
  function block(x,y,z,w,h,d,color){
   const p=box.attributes.position,n=box.attributes.normal;ink.set(color);
   for(let k=0;k<p.count;k++){
    xyz.push(x+p.getX(k)*w,y+p.getY(k)*h,z+p.getZ(k)*d);
    const k0=.73+n.getY(k)*.27-n.getX(k)*.08+n.getZ(k)*.12;
    rgb.push(ink.r*k0,ink.g*k0,ink.b*k0)
   }
  }
  const posts=[],net=new T.BufferGeometry(),nets=[],rails=[];
  function wire(x,y,z,u,v,w){posts.push(x,y,z,u,v,w)}
  for(const d of [-1,1]){
   const color=tint[d<0?0:1],light=d<0?'#ffb193':'#a1ffff';
   let start=xyz.length;
   // Illuminated goal wells, white uprights, lightly meshed roofs.
   block(d*(W+32),-4,0,66,7,G*2,color);
   block(d*(W+64),24,0,7,55,G*2,deep[d<0?0:1]);
   block(d*(W+64),52,0,7,5,G*2+4,light);
   for(let j=-G;j<=G;j+=11){
    wire(d*W,55,j,d*(W+63),51,j);wire(d*(W+63),51,j,d*(W+63),0,j)
   }
   for(let j=0;j<=6;j++)wire(d*(W+j*10),55-j*.6,-G,d*(W+j*10),55-j*.6,G);
   for(let j=1;j<=5;j++)wire(d*(W+63),j*10,-G,d*(W+63),j*10,G);
   for(const a of [-1,1]){
    block(d*W,27,a*G,8,56,8,'#ffffff');block(d*(W+32),53,a*G,68,6,7,'#fff');
    block(d*(W+33),6,a*G,66,12,7,color);
    for(let j=1;j<=6;j++)wire(d*(W+j*10),53,a*G,d*(W+j*10),0,a*G);
    nets.push([start,xyz.length]);start=xyz.length;
    const len=H-G;
    block(d*(W+8),-3,a*(H-len/2),16,34,len+8,'#081836');
    block(d*(W+6),15,a*(H-len/2),10,4,len-4,color);
    block(d*(W+6),17.4,a*(H-len/2),3,1,len-4,'#fff');
    rails.push([start,xyz.length]);
    block(d*(W/2+2),-3,a*(H+8),W+15,34,17,'#081836');
    block(d*(W/2+2),15,a*(H+7),W+12,4,9,color);
    block(d*(W/2+2),17.4,a*(H+7),W+12,1,3,light);
    for(let i=0;i<12;i++)block(d*(23+i*41.5),18,a*(H+12),30,1,3,light);
    start=xyz.length
   }
   block(d*W,56,0,6,6,2*G,'#fff');nets.push([start,xyz.length]);
   // LED boards face the field, with inclined grandstands behind them.
   quad([d*639,-5,d*338],[-d*639,-5,d*338],[d*639,28,d*338],[-d*639,28,d*338],boardPos,boardUv);
   quad([d*639,-5,-d*338],[d*639,-5,d*338],[d*639,28,-d*338],[d*639,28,d*338],boardPos,boardUv);
   quad([d*639,24,d*338],[-d*639,24,d*338],[d*880,152,d*584],[-d*880,152,d*584],bankPos,bankUv);
   quad([d*639,24,-d*338],[d*639,24,d*338],[d*880,152,-d*584],[d*880,152,d*584],bankPos,bankUv);
   block(0,28,d*338,1278,5,6,'#21a0ff');block(d*639,28,0,6,5,676,color);
   block(0,151,d*584,1760,12,13,'#122876');block(d*880,151,0,13,12,1168,'#132567');
   block(0,110,d*510,1610,5,14,'#21346d');block(d*804,110,0,14,5,1020,'#16236a');
   for(let i=0;i<7;i++){
    const x=(i-3)*206;
    block(x,157,d*584,188,12,10,'#394ab1');block(x,166,d*584,190,5,12,'#95f9ff');
    for(let j=0;j<9;j++)block(x-80+20*j,189,d*584,15,19,12,'#e5ffff')
   }
   for(let j=-2;j<=2;j++){
    block(d*870,163,j*205,11,6,184,color);
    for(let i=-4;i<=4;i++)block(d*870,185,j*205+i*19,12,17,14,'#d7fcff')
   }
  }
  this.banks=panel(bankPos,bankUv,crowd);panel(boardPos,boardUv,ad);
  net.setAttribute('position',new T.Float32BufferAttribute(posts,3));
  scene.add(new T.LineSegments(net,new T.LineBasicMaterial({color:'#fff',transparent:true,opacity:.52})));
  const stadiumGeo=new T.BufferGeometry();
  stadiumGeo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  stadiumGeo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  mesh(stadiumGeo,mat('#fff',{vertexColors:true}),0,0,0);box.dispose();
  // Refit only net and end-board vertices when the goal width changes.
  // Preserve the batched stadium and reuse the original position buffers.
  let opening=G;
  this.fitGoals=width=>{
   if(opening===width)return;
   opening=width;
   const stadium=stadiumGeo.attributes.position,lines=net.attributes.position;
   for(const [a,b] of nets)for(let i=a+2;i<b;i+=3)stadium.array[i]=xyz[i]*width/G;
   for(const [a,b] of rails)for(let i=a+2;i<b;i+=3){
    const z=xyz[i];stadium.array[i]=Math.sign(z)*(H-(H-Math.abs(z))*(H-width)/(H-G))
   }
   for(let i=2;i<posts.length;i+=3)lines.array[i]=posts[i]*width/G;
   stadium.needsUpdate=lines.needsUpdate=true;net.computeBoundingSphere()
  };
  const sh=mat('#fff',{map:tex(this.shade),transparent:true,depthWrite:false,opacity:.74});
  const cylinder=new T.CylinderGeometry(R,R*.97,12.7,36,1,false); // Solid underside when the blast flips a puck.
  const circleGeo=new T.CircleGeometry(R,40);
  const cm=[mat('#fff'),mat('#fff')];this.cm=cm;
  const bands=tint.map((col,i)=>new T.MeshLambertMaterial({color:deep[i],emissive:deep[i],emissiveIntensity:.43}));
  const shadowPlane=new T.PlaneGeometry(2.84,2.84);
  // Older iOS devices without the instancing extension keep the plain meshes.
  const instances=this.instances=gl.capabilities.isWebGL2||gl.extensions.has('ANGLE_instanced_arrays');
  function batch(g,m,count){
   const a=new T.InstancedMesh(g,m,count);a.instanceMatrix.setUsage(T.DynamicDrawUsage);
   a.frustumCulled=false;scene.add(a);return a
  }
  if(instances){
   this.blobs=batch(shadowPlane,sh,12);
   this.rims=bands.map(b=>batch(cylinder,b,5));
   this.caps=cm.map(b=>batch(circleGeo,b,5));
   this.tmp=new T.Matrix4();this.up=new T.Matrix4().makeTranslation(0,7,0);
   this.lid=new T.Matrix4().makeRotationX(-Math.PI/2);this.lid.setPosition(0,13.6,0)
  }
  for(let i=0;i<12;i++){
   const s=instances?new T.Object3D():mesh(shadowPlane,sh,0,.7,0);s.rotation.x=-Math.PI/2;
   const actor=new T.Group();if(!instances||i>=10)scene.add(actor);
   if(i>=10){
    const material=new T.MeshPhongMaterial({shininess:39,specular:'#444444'});
    // Move the equator toward the kickoff camera, clear of the UV poles.
    const sphere=new T.SphereGeometry(S,32,20).rotateX(-Math.PI/3-.28).rotateY(-.7);
    mesh(sphere,material,0,S,0,actor)
   }else if(!instances){
    const k=i>=5?1:0;mesh(cylinder,bands[k],0,7,0,actor);
    mesh(circleGeo,cm[k],0,13.6,0,actor).rotation.x=-Math.PI/2
   }
   this.view.push({actor,s})
  }
  const key=new T.DirectionalLight(0xfff7e0,2.7);key.position.set(-600,830,-340);scene.add(key);
  scene.add(new T.HemisphereLight(0xebfaff,0x414daf,1.88))
 }
 resize(w,h,low){
  this.w=w;this.h=h;this.low=low;
  this.dirty=true;
  const cap=Math.sqrt((low?880000:2200000)/(w*h));
  this.dpr=Math.min(low?1:1.65,window.devicePixelRatio||1,cap);
  if(this.gl){this.gl.setPixelRatio(this.dpr);this.gl.setSize(w,h,false)}
  else if(this.ctx){this.el.width=Math.floor(w*this.dpr);this.el.height=Math.floor(h*this.dpr)}
 }
 setHome(id,venue=-1){
  const g=homes[id]||homes[0];
  if(g===this.home&&venue===this.venue)return;
  this.venue=venue;
  this.home=g;this.dirty=true;
  for(const [canvas,paint] of [[this.pitch,grass],[this.floor,stadium],[this.audience,rim],[this.signs,boards]]){
   const c=canvas.getContext('2d');
   c.save();paint(c,canvas.width,canvas.height,g,venue);c.restore()
  }
  if(this.gl){
   this.scene.background.set(g.dark);
   for(const map of this.groundMaps)map.needsUpdate=true
  }
 }
 setMatch(m){
  this.setHome(m.opt.host,m.venue);
  this.rig.reset();this.dirty=true;this.zoom=1;
  this.kits=m.opt.picks.map((hero,k)=>badge(k,hero));
  if(this.gl)for(let k=0;k<2;k++){
   const mat=this.cm[k];if(mat.map)mat.map.dispose();
   mat.map=this.texture(this.kits[k]);mat.needsUpdate=true
  }
 }
 // Kick the *display* poses out of both goals with the same travelling
 // shockwave. Sampling again from time zero always recovers the goal: no
 // extra collisions, touches, stats, or impulses leak into the next turn.
 displace(m,t){
  const f=this.frames,ox=m.goalPiece.x,oy=m.goalPiece.y;
  for(let i=0;i<40;i+=4){
   const x=f[i]-ox,y=f[i+1]-oy,d=Math.hypot(x,y);
   if(d>=560||t<d/1920)continue;
   const k=1-d/560,u=clamp((t-d/1920)/(1.07+.19*k),0,1);
   const travel=k*(this.mild?76:313)*(1-(1-u)**3);
   f[i]+=d?x*travel/d:(m.scorer?1:-1)*travel;
   f[i+1]+=d?y*travel/d:0;
   if(this.mild)continue;
   // First arc, then one smaller bounce.
   const a=u<.71?u/.71:(u-.71)/.29;
   const lift=k*4*a*(1-a)*(u<.71?143:29);
   f[i+2]+=lift;
   f[i+3]+=(y<0?-1:1)*k*10*u*(2-u)
  }
 }
 prepare(m,dt,pull,mild,classic){
  const w=this.w,h=this.h,replay=this.replay=m.phase==='replay',score=m.phase==='goal';
  const t=m.t;
  this.mild=mild;this.rig.frame(this,m,dt,pull,mild,classic);
  const f=this.frames;
  this.blastAge=replay?t-m.cut.goalAt:score?t:-1;
  if(replay){
   const source=m.replayTime(t);
   this.portion=(source-m.from)/Math.max(.00001,m.shot.elapsed-m.from);
   m.sample(source,f)
  }else{
   f.mask=m.outMask;
   for(const p of m.pieces){
    const idx=p.id*4;f[idx]=p.x;f[idx+1]=p.y;f[idx+2]=p.h;f[idx+3]=p.spin
   }
  }
  if(this.blastAge>=0)this.displace(m,this.blastAge);
  if(!this.gl)return;
  if(replay){
   const d=m.last?Math.sign(m.goalPiece.x)||1:m.scorer?-1:1,cam=this.cam,cut=m.cut,hit=cut.contact;
   const slot=m.goalPiece.id*4,x=f[slot],y=f[slot+1];
   const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
   // Hold one side of the play even when the ball ricochets over midfield.
   // Enter close to the striking puck, then open out for the goal wave.
   const side=hit.y>0?-1:1;
   const fly=ease((t-cut.impactAt+.06)/Math.max(.1,cut.halfAt-cut.impactAt));
   const wide=ease((t-cut.halfAt+.21)/(cut.goalAt-cut.halfAt+.51));
   const close=mild?0:1-fly;
   const back=306-129*close+241*wide;
   const high=178-75*close+112*wide;
   const flank=193-55*close+136*wide;
   const aimX=x-(hit.nx||0)*19*close,aimY=y-(hit.ny||0)*19*close;
   const shake=!mild&&this.blastAge>=0?Math.exp(-this.blastAge*9)*Math.sin(this.blastAge*47)*7:0;
   cam.position.set(aimX-d*back,high+shake,aimY*.70+side*flank);
   cam.fov=48+(1.85-clamp(w/h,1.3,2.2))*9+wide*5;cam.aspect=w/h;
   cam.lookAt(aimX,16+f[42]*.7+wide*16,aimY);
   cam.updateProjectionMatrix();cam.updateMatrixWorld()
  }else if(this.rig.dynamic){
   this.rig.place(this.live,w,h)
  }else{
   const cam=this.top,s=this.scale;
   cam.left=-this.cx/s;cam.right=(w-this.cx)/s;cam.top=this.cy/s;cam.bottom=(this.cy-h)/s;
   cam.position.set(0,1450*this.cos,1450*this.sin);cam.lookAt(0,0,0);cam.updateProjectionMatrix()
  }
 }
 screen(x,y,z=0){
  if(this.replay){
   if(this.gl){
    const point=this.v.set(x,z,y).project(this.cam);
    return {x:(1+point.x)*this.w/2,y:(1-point.y)*this.h/2}
   }
   const p=this.fake;
   if(p)return {x:p.cx+(x-p.x)*p.scale,y:p.cy+((y-p.y)*.68-z*.72)*p.scale}
  }
  return this.rig.screen(x,y,z)
 }
 table(x,y){
  return this.rig.table(x,y)
 }
 lens(m){
  const power=!this.low&&!this.mild&&m.phase==='moving'&&m.hasBall(6)?m.shot.gravity||0:0;
  if(!power&&!this.warped)return;
  const uv=this.grassUV,base=this.flatUV,a=uv.array;
  a.set(base);
  if(power){
   const {x,y}=m.pieces[m.shot.lens];
   for(let i=0;i<a.length;i+=2){
    const dx=(base[i]-.5)*2*W-x,dy=(.5-base[i+1])*2*H-y;
    const q=1-(dx*dx+dy*dy)/(147*147);
    if(q<=0)continue;
    // Keep boundary paint attached to the rails when the ball skims a wall.
    const edge=Math.min(1,base[i]*24,(1-base[i])*24,base[i+1]*14,(1-base[i+1])*14);
    const stretch=power*q*q*q*edge;
    a[i]+=stretch*(.70*dx+.26*dy)/(2*W);
    a[i+1]-=stretch*(.70*dy-.26*dx)/(2*H)
   }
  }
  uv.needsUpdate=true;this.warped=!!power
 }
 render(m){
  // The field is still between shots. Keep the last presented surface and
  // animate the captains and touch hints on the lighter foreground alone.
  const still=m.phase==='aim'||m.phase==='roll'||m.phase==='reveal';
  if(!this.dirty&&still&&this.staticRound===m.round&&this.staticZoom===this.zoom)return;
  this.staticRound=still?m.round:-1;this.staticZoom=this.zoom;this.dirty=false;
  if(!this.gl){this.flat(m);return}
  this.fitGoals(m.mouth);this.lens(m);
  const frames=this.frames;
  for(let i=10;i<m.pieces.length;i++){
   const mat=this.view[i].actor.children[0].material,n=m.pieces[i].type;
   if(!this.orbs[n]){
    const tex=this.orbs[n]=this.texture(orbTexture(n));
    tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.ClampToEdgeWrapping;
    tex.anisotropy=Math.min(this.low?1:4,this.gl.capabilities.getMaxAnisotropy())
   }
   if(mat.map!==this.orbs[n]){mat.map=this.orbs[n];mat.needsUpdate=true}
  }
  for(let i=0;i<12;i++){
   const p=i*4,{actor,s}=this.view[i],height=frames[p+2];
   const piece=m.pieces[i],live=!!piece&&!(frames.mask&(1<<i));
   // Instanced shadows and puck faces share draw calls: collapse just
   // the retired instance, and restore its scale at the next kickoff.
   actor.visible=s.visible=live;
   actor.scale.setScalar(live?(i<10?1:piece.r/S):0);
   actor.position.set(frames[p],height,frames[p+1]);
   if(i>=10){actor.children[0].rotation.set(.28+frames[p+3]*.32,.7,-frames[p+3])}
   else actor.rotation.set(0,frames[p+3],this.blastAge<0?height*.005:height*.021);
   s.position.set(frames[p]+3,.5,frames[p+1]+5);
   s.scale.setScalar(live?piece.r*(1+height*.003):0);
   if(this.instances){
    s.updateMatrix();this.blobs.setMatrixAt(i,s.matrix);
    if(i<10){
     const k=i>=5?1:0;actor.updateMatrix();
     this.rims[k].setMatrixAt(i%5,this.tmp.multiplyMatrices(actor.matrix,this.up));
     this.caps[k].setMatrixAt(i%5,this.tmp.multiplyMatrices(actor.matrix,this.lid))
    }
   }
  }
  if(this.instances){
   this.blobs.instanceMatrix.needsUpdate=true;
   for(let k=0;k<2;k++)this.caps[k].instanceMatrix.needsUpdate=this.rims[k].instanceMatrix.needsUpdate=true
  }
  this.banks.material.color.set(this.replay?'#f1faff':'#a2b7df');
  this.gl.render(this.scene,this.replay?this.cam:this.rig.dynamic?this.live:this.top)
 }
 flat(m){
  const G=m.mouth,c=this.ctx,f=this.frames,w=this.w,h=this.h;
  c.setTransform(this.dpr,0,0,this.dpr,0,0);c.fillStyle='#071643';c.fillRect(0,0,w,h);
  c.save();
  let s=this.scale,cs=this.cos,sn=this.sin;
  if(this.replay){
   s*=this.mild?1.6:2.2-this.portion*.54;cs=.68;sn=.72;
   const slot=m.goalPiece.id*4,cx=w*.5,cy=h*.57,x=f[slot]*.84,y=f[slot+1]*.8;
   this.fake={cx,cy,x,y,scale:s};c.translate(cx,cy);c.scale(s,s*cs);c.translate(-x,-y)
  }else{c.translate(this.cx,this.cy);c.scale(s,s*cs)}
  c.drawImage(this.floor,-1250,-700,2500,1400);
  c.drawImage(this.audience,-820,-617,1640,315);c.drawImage(this.audience,-820,302,1640,315);
  c.drawImage(this.signs,-660,-340,1320,34);c.drawImage(this.signs,-660,306,1320,34);
  c.fillStyle='#041332';c.fillRect(-W-18,-H-18,W*2+36,H*2+36);
  for(let k=0;k<2;k++){
   c.save();c.scale(k?-1:1,1);
   c.fillStyle=tint[k];c.fillRect(-W-11,-H-10,W+11,2*H+20);c.fillRect(-W-64,-G,64,G*2);
   for(let j=-G;j<=G;j+=11)line(c,-W-65,j,-W,j,'#ffffff90',1.6);
   for(let j=-W-64;j<=-W;j+=10)line(c,j,-G,j,G,'#ffffff90',1.6);
   c.strokeStyle='white';c.lineWidth=5;c.strokeRect(-W-64,-G,68,G*2);c.restore()
  }
  c.drawImage(this.pitch,-W,-H,W*2,H*2);
  for(let i=0;i<m.pieces.length;i++){
   if(f.mask&(1<<i))continue;
   const p=i*4,x=f[p],y=f[p+1],height=f[p+2];
   c.drawImage(this.shade,x-37,y-36,82,82);c.save();
   c.translate(x,y-(height+(i<10?13:m.pieces[i].r))*sn/cs);c.rotate(f[p+3]);
   if(i<10){
    circle(c,0,4,R,'#02142e');c.drawImage(this.kits[i>=5?1:0],-R,-R,2*R,2*R)
   }else{
    const {type,r}=m.pieces[i];
    c.scale(1,1/cs);
    if(window.Art&&Art.flatBall(c,type,r)){c.restore();continue}
    circle(c,0,0,r,balls[type].color,'#162553',2.4);
    for(let j=0;j<6;j++){
     const a=j*TAU/5,f=j===5?0:S*.8;const x=Math.sin(a)*f,y=Math.cos(a)*f;
     circle(c,x,y,S*(j===5?.4:.23),m.ballType?'#333061':'#071538')
    }
   }
   c.restore()
  }
  c.restore()
 }
}
Field.homes=homes;
Field.preview=(id,on)=>paper(288,156,(c,w,h)=>grass(c,w,h,homes[id],on?id:-1));
window.Field=Field;
})();
