// Vesper flight art. World units are shared with rules.js. Source rectangles
// stay in original art coordinates, so a higher-resolution atlas can be swapped in.
const art=Object.create(null);
const cells={
  S:['squad',102,32,524,531],F:['squad',654,43,1222,528],
  T:['squad',52,639,574,1157],E:['squad',670,641,1209,1169],
  H:['heavy',28,9,636,571],escort:['heavy',751,113,1131,502],
  rock:['heavy',16,612,601,1184],pad:['heavy',648,599,1233,1183],
  gunC:['arsenal',83,12,544,600],gunF:['arsenal',710,21,1171,599],
  gunM:['arsenal',64,712,562,1214],gunR:['arsenal',692,645,1187,1214]
};
const readyArt=new Map();
function loadArt(key){
  if(readyArt.has(key))return readyArt.get(key);
  const i=new Image();
  i.decoding='async';
  const ready=new Promise(resolve=>{
    i.onload=()=>{art[key]=i;resolve(true);};
    i.onerror=()=>{readyArt.delete(key);resolve(false);};
    i.src='assets/'+key+'.webp';
  });
  readyArt.set(key,ready);
  return ready;
}
function warmSector(s){
  const names=[SECTORS[s].art,'squad','heavy'];
  if(s && s<FINAL)names.push('arsenal');
  if(s===FINAL)names.push('ark');
  if(s===FINAL-1)names.push('harbor');
  return Promise.all(names.map(loadArt));
}
function portrait(k){
  const [file,x,y,r,b]=cells[k],w=r-x+8,h=b-y+8;
  return '<svg class="portrait" viewBox="'+[x-4,y-4,w,h].join(' ')+'" aria-hidden="true">'+
    '<image width="1254" height="1254" href="assets/'+file+'.webp"/></svg>';
}
// Cache a filtered intermediate size per atlas cell. Sampling a 290 px ship
// straight into a 24 px rectangle can shimmer on a low-DPI display.
const miniatures=new Map();
function sprite(k,w,dx=0,dy=0,anchor=.5){
  const [file,x,y,r,b]=cells[k],i=art[file];
  if(!i)return;
  const ratio=i.naturalWidth/1254,sw=r-x+6,sh=b-y+6,h=w*sh/sw;
  let mini=miniatures.get(k);
  if(!mini){
    const size=k==='rock'?204:k==='pad'?136:k==='E'?128:k.startsWith('gun')?96:72;
    mini=layer(size,Math.round(size*sh/sw));
    const a=mini.getContext('2d');
    a.imageSmoothingEnabled=true;a.imageSmoothingQuality='high';
    a.drawImage(i,(x-3)*ratio,(y-3)*ratio,sw*ratio,sh*ratio,0,0,size,mini.height);
    miniatures.set(k,mini);
  }
  c.drawImage(mini,dx-w/2,dy-h*anchor,w,h);
}
function layer(w,h){
  const cv=document.createElement('canvas');
  cv.width=w;cv.height=h;
  return cv;
}
// Reuse cached light discs. Avoid live shadow blur, CSS filters and one
// gradient per particle in a busy salvo.
const lights=new Map();
function glow(x,y,r,color,opacity=1){
  if(r<=0||opacity<=0)return;
  let disc=lights.get(color);
  if(!disc){
    disc=layer(96,96);
    const ctx=disc.getContext('2d'),fade=ctx.createRadialGradient(48,48,0,48,48,48);
    fade.addColorStop(0,color);fade.addColorStop(.32,color+'9a');fade.addColorStop(.72,color+'25');fade.addColorStop(1,color+'00');
    ctx.fillStyle=fade;ctx.fillRect(0,0,96,96);lights.set(color,disc);
  }
  const a=c.globalAlpha;
  c.globalAlpha=a*opacity;c.drawImage(disc,x-r,y-r,r*2,r*2);c.globalAlpha=a;
}
function jet(x,y,l,w,color){
  glow(x,y+3,w*3.1,color,.46);
  poly([x-w,y,x,y+l,x+w,y],color+'bf');
  poly([x-w*.48,y,x,y+l*.63,x+w*.48,y],'#fff8db');
}
// Adjacent stretches of the route share a preblended strip. The scenery
// dissolves across its last sixth while the ground keeps a constant velocity.
let strip,stripName;
function scrollStrip(name){
  if(stripName===name)return strip;
  const i=art[name],w=i.naturalWidth,h=i.naturalHeight,seam=Math.round(h*.16);
  const tail=layer(w,seam),a=tail.getContext('2d');
  a.drawImage(i,0,-h+seam);a.globalCompositeOperation='destination-in';
  const alpha=a.createLinearGradient(0,0,0,seam);
  alpha.addColorStop(0,'#000');alpha.addColorStop(1,'#0000');
  a.fillStyle=alpha;a.fillRect(0,0,w,seam);
  strip=layer(w,h-seam);
  const ctx=strip.getContext('2d');
  ctx.drawImage(i,0,0);ctx.drawImage(tail,0,0);
  stripName=name;return strip;
}
function sceneryImage(name,dist,side){
  const i=art[name];
  if(!i)return;
  if(name==='orbital'||name==='harbor'){
    const w=411,h=w*i.naturalHeight/i.naturalWidth;
    c.drawImage(i,(W-w)/2+side,-15-(name==='orbital'?Math.min(62,dist*.29):39+Math.sin(dist*.004)*32),w,h);
    return;
  }
  const tile=scrollStrip(name),w=420,h=w*tile.height/tile.width,x=(W-w)*.5+side;
  let y=-((dist+92)%h);
  while(y<H){
    c.drawImage(tile,x,y,w,h+.7);
    y+=h;
  }
}
function gantry(x,y,facing,w,number){
  // A narrow, cantilevered girder. Its inner end is centered on the gun.
  c.save();c.translate(x,y);c.scale(facing,1);
  c.fillStyle='#0a1c2b';c.fillRect(-w,-8,w,20);
  c.fillStyle='#365062';c.fillRect(-w,-8,w,14);
  c.fillStyle='#162c3d';c.fillRect(-w,-5,w,8);
  for(let j=12;j<w;j+=14){
    line(-j,-5,6-j,4,'#476274',1.4);line(-j,-5,-6-j,4,'#61737b',1.4);
    if((j-12)%42===0)line(-j,-8,4-j,-8,'#ffb758',1.7);
  }
  if(number){
    c.save();c.translate(-w*.54,-11);c.scale(facing,1);
    c.fillStyle='#1e3443';c.fillRect(-13,-11,26,15);line(-13,-11,13,-11,'#d1a45a',2);
    label(pad(number),0,0,9,'#f5cf8f');c.restore();
  }
  c.restore();
}
function dust(tick,side,amount,speed,ink,wind=0){
  for(let i=0;i<amount;i++){
    const k=1+i%3;
    const x=(i*137.713+side*.4+wind*21*Math.sin((tick+i*9)*.01)+410)%406-23;
    const y=H+8-((i*i*91.264+tick*(speed*(k+3)*.25))%(H+32));
    const len=(1.3+speed*.94)*k;
    line(x,y,x-wind*len*.43,y+len,ink,k===3?1.25:.74);
  }
}
function asteroidField(dist,side,aspect,near){
  const stride=near?171:93,z=near?1.21:.55;
  for(let i=Math.floor((dist*z-100)/stride);i*stride<dist*z+H+100;i++){
    const y=i*stride-dist*z;
    const x=(i%2?W:0)+(i%2?-1:1)*(near?7:49)+Math.sin(3.8*i)*30+side*z;
    c.save();c.translate(x,y);c.scale(1,aspect);c.rotate(i*5.7+(motion?dist*.00031:0));
    const size=(near?56:21)*(1.23+.58*Math.sin(i*93));
    c.globalAlpha=near?.7:.44;
    sprite('rock',size);sprite('rock',size*.31,-size*.42,size*.68);
    c.restore();
  }
}
function cloudBanks(dist,side){
  for(let i=0;i<10;i++){
    const y=H+85-((i*83.4+dist*(.66+.14*(i%4)))%(H+165));
    const x=(i%2?354:5)+Math.sin(i*73+dist*.003)*26+side;
    glow(x,y,104,i%3?'#dbe1ce':'#85d1d1',.31);
    glow(x+24,y+21,58,'#ffcb89',.23);
    glow(x-27,y+30,48,'#e9d4a5',.22);
  }
}
function docks(dist,side){
  for(let j=Math.floor(dist/183)-1;j<(dist+H)/183+1;j++){
    const x=j%2?W:0,f=x?-1:1,y=183*j-dist;
    c.save();c.translate(x+side,y);c.scale(f,1);c.globalAlpha=.84;
    poly([-36,-108,1,-108,18,-94,18,-21,44,5,44,24,17,51,17,93,-35,95],'#192334');
    line(16,-95,16,-21,'#ad785d',2);line(14,-21,43,7,'#bb8663',2);
    for(let i=-90;i<88;i+=8)line(-21,i,10,i,'#354660',3);
    for(let i=-73;i<90;i+=55)line(18,i,18,i+13,'#f8d391',2);
    c.translate(29,11);c.rotate(Math.PI*.25);sprite('pad',29);c.restore();
  }
}
function train(dist,side,city){
  const x=city?315:40;
  for(let rail of [-8,8])line(x+side+rail,0,x+side+rail,H,'#b0906396',2.4);
  for(let i=0;i<14;i++){
    const y=i*47-dist*1.41+(city?1150:421);
    if(y<-50||y>H+50)continue;
    c.save();c.translate(x+side,y);c.globalAlpha=.81;
    c.fillStyle='#101727';c.fillRect(-13,-19,26,44);
    c.fillStyle=city?'#f2b365':'#a86040';c.fillRect(-12,-20,24,40);
    c.fillStyle='#374a56';c.fillRect(-10,-16,20,30);
    if(i===0){line(-8,-15,8,-15,'#fcffd6',4);glow(0,-24,23,'#ffcb68',.74);}
    for(let j=-10;j<12;j+=7)line(-7,j,7,j,city?'#b6c9b6':'#c97939',3);
    c.restore();
  }
}
function gateLights(y){
  if(y<-24||y>H+24)return;
  c.save();
  line(0,y,W,y,'#ffc86d38',11);line(0,y,W,y,'#ffcf707e',1.5);
  for(let f of [-1,1]){
    c.save();c.translate(f<0?W:0,y);c.scale(f,1);
    poly([0,-14,22,-9,34,0,22,9,0,14],'#c17832');
    line(0,0,27,0,'#fff7b8',4);
    glow(24,0,33,'#ffbd38',.82);
    for(let j=46;j<168;j+=22){
      line(j-4,-4,j,0,'#ffde7fa8',1.7);line(j,0,j-4,4,'#ffde7fa8',1.7);
    }
    c.restore();
  }
  c.restore();
}
function groundSite(g,scene,aspect,preview){
  if(g.y<-64||g.y>H+70)return;
  const {k,x,y,hp}=g,clr=GUNSITES[k].color,ready=g.ready&&!preview;
  if(scene.sector>=3){
    const f=g.lane>180?-1:1;
    gantry(x,y,f,Math.min(g.lane,W-g.lane)+28,g.id+1);
  }
  c.save();c.translate(x,y);c.scale(1,aspect);
  if(scene.sector===1){
    c.save();c.rotate(.9+g.id*1.61);sprite('rock',91,0,2);c.restore();
  }else if(scene.sector===2){
    for(let i of [-1,1])jet(20*i,16,17+Math.cos(clock*.2)*4,3.4,'#81def7');
  }
  sprite('pad',57);
  if(hp<=0){
    dot(0,0,18,'#181b23');ring(0,0,17,'#693e37',2);
    glow(-3,1,17,'#fb5728',.75);
    for(let j=0;j<6;j++){
      const t=motion?((clock+18*j)%52)/52:.33;
      dot(Math.sin(j*13+5*t)*8,t*31-4,4+t*6,'#292c36ab');
      if(j%2)dot(-9+j*3,8*Math.cos(j*21),1.5,'#ffb349');
    }
    c.restore();return;
  }
  if(ready){
    ring(0,0,28.5,clr,1.4);
    ring(0,0,31+Math.sin(clock*.12)*1.8,clr+'87',1);
  }
  c.save();c.rotate(k==='R'?g.age*.012:g.spin);
  if(scene.m.blackout&&!g.used)c.globalAlpha=.57;
  const kick=Math.max(0,4-(scene.tick-g.last)*.53);
  sprite('gun'+k,k==='M'?39:38,0,kick,k==='M'?.5:k==='R'?.55:.615);
  if(kick>0)glow(0,k==='R'?0:-24,6+kick*2,clr);
  c.restore();
  if(g.flash)ring(0,0,20,'#fff3dc',g.flash*.55);
  const bar=Math.min(6,31/g.max);
  for(let j=0;j<g.max;j++){
    const bx=(j-g.max/2)*bar;
    line(bx,22,bx+bar,22,'#0a1822',5.6);line(bx+.5,22,bx+bar-.6,22,j<hp?clr:'#5e4850',3);
  }
  if(ready){
    const cx=x>W/2?-20:20,cy=-20;
    dot(cx,cy,10.8,'#091829');dot(cx,cy,9,clr);
    poly([cx,cy-6,cx-4.5,cy+1,cx-1,cy+1,cx-2,cy+6,cx+5,cy-1,cx+1,cy-1,cx+2,cy-6],'#071620');
  }
  c.restore();
}
function field(aspect){
  const preview=game.mode==='plan',plain=preview&&(expanded||editing||game.boss);
  const scene=preview&&!plain?demo:game,m=scene.m,z=game.sector;
  const tick=scene.tick+(scene.exit||0),dist=motion?m.pace*tick:0,side=worldX(m,dist);
  const path=(motion?m.offset:0)+dist;
  c.fillStyle='#0a1829';c.fillRect(0,0,W,H);
  sceneryImage(game.zone.art,path*[1,.15,.36,.17,.55,1][z],side*.45);
  if(m.issue===19&&tick>m.length-540&&art.harbor){
    c.globalAlpha=clamp((tick-m.length+540)/360,0,1);
    sceneryImage('harbor',dist,side*.5);c.globalAlpha=1;
  }
  c.fillStyle=['#03172c40','#070f2852','#031b3369','#080f2640','#03132386','#021a2d55'][z];
  c.fillRect(0,0,W,H);
  const t=motion?clock:0;
  if(z===0)dust(t,0,55,.34,'#b0e2ff75');
  if(z===1){
    asteroidField(path,side,aspect,false);
    if(m.issue===7)train(dist,side,false);
    asteroidField(path,side,aspect,true);
  }
  if(z===2)cloudBanks(path,side);
  if(z===3)docks(path,side);
  if(z===4){
    if(m.issue===17)train(dist,side,true);
    if(m.issue===18){
      for(let j=0;j<9;j++){
        const y=340+j*377-dist;
        if(y<-30||y>H+30)continue;
        c.globalAlpha=.68;gantry(203+side,y,1,241,j+1);gantry(180+side,y,-1,224);c.globalAlpha=1;
      }
    }
  }
  if(z===FINAL)cloudBanks(path+.25*t,side);
  if(z!==0)dust(t,side,43,z===FINAL?.6:1+m.pace*1.38,z===2?'#dafdfa66':'#ffddae58',m.wind?1:0);
  if(m.blackout){c.fillStyle='#050c29a0';c.fillRect(0,0,W,H);}
  if(!plain&&!scene.exit){
    if(m.gates)for(const stamp of m.gates)gateLights(65+(stamp*60-tick)*m.pace);
    for(const g of scene.mounts)groundSite(g,scene,aspect,preview);
  }
  if(scene.overdrive&&!preview){
    for(let x of [0,W]){glow(x,H*.3,72,'#ffaf39',.43);glow(x,H*.7,72,'#ffaf39',.43);}
  }
  for(let x of [0,W])for(let i=1;i<20;i++)line(x,25.6*i,x+(x?-1:1)*(i%5?4:8),25.6*i,'#d2f2ff63',.9);
}

