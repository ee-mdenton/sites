const TAU=Math.PI*2;
function line(x,y,xx,yy,color,w=1) {
  c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);
  c.lineWidth=w;c.strokeStyle=color;c.stroke();
}
function dot(x,y,r,color){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill();
}
function ring(x,y,r,color,w=1){
  c.beginPath();c.arc(x,y,r,0,TAU);c.strokeStyle=color;c.lineWidth=w;c.stroke();
}
function poly(coords,color){
  c.beginPath();for(let i=0;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1]);
  c.closePath();c.fillStyle=color;c.fill();
}
function label(t,x,y,size,color){
  c.textAlign='center';c.fillStyle=color;c.font='bold '+size+'px Arial';c.fillText(t,x,y);
}

function shield(p,aspect){
  if(!game.shield)return;
  const r=TUNE.shieldRadius;
  const flash=effects.some(e=>e.kind==='block' && e.life<8);
  c.save();c.translate(p.x,p.y);c.scale(1,aspect);
  const g=c.createRadialGradient(0,0,14,0,0,r+2);
  g.addColorStop(0,'#adeaff00');g.addColorStop(1,flash?'#ffda7499':'#6cd1ff69');
  dot(0,0,r+1,g);ring(0,0,r+1,flash?'#fff7bd':'#9fdfff',1.4);
  c.rotate(clock*.008);
  for(let j=0;j<3;j++){
    c.rotate(TAU/3);c.beginPath();c.arc(0,0,r+4,0,1.2);c.strokeStyle='#8de1ffa6';c.lineWidth=2.1;c.stroke();
  }
  c.restore();
}

function fighter(p,ghost=false,aspect=1) {
  if(p.partner){
    const w=p.partner;
    c.save();c.translate(w.x,w.y);c.scale(1,aspect);
    if(ghost)c.globalAlpha=.84;
    c.save();c.rotate(Math.PI);
    jet(0,9,11+Math.sin(clock*.5)*2,2.6,'#ff7956');
    sprite('escort',22);
    c.restore();
    if(w.clock>TUNE.partnerCooldown-4)dot(0,10,3,white);
    for(let i=0;i<2;i++){
      line(-7+i*8,15,-1+i*8,15,'#091628',4);
      line(-7+i*8,15,-1+i*8,15,i<w.hp?'#a9eaff':'#58394b',2.6);
    }
    c.restore();
  }
  const lean=clamp(p.vx/TUNE.speed,-1,1);
  c.save();c.translate(p.x,p.y);c.scale(1,aspect);
  if(ghost)c.globalAlpha=.92;
  glow(0,0,35,'#f02d3c',.45);
  c.save();c.rotate(Math.PI-lean*.146);c.scale(1-Math.abs(lean)*.095,1);
  const w=48;
  for(const dx of [-7.3,7.3])jet(dx,17,17+Math.sin(clock*.67+dx)*4,3.6,'#ff6b38');
  sprite('E',w,0,-2.4);
  c.restore();
  for(const x of GUNS[p.level].barrels){
    if(!ghost&&p.clock>GUNS[p.level].cooldown-4){
      glow(x,15,10,'#ff8d43');dot(x,15,2.1,'#fffbd7');
    }
  }
  dot(0,0,TUNE.radius+1.65,'#361726');dot(0,0,TUNE.radius,white);
  if(p.plate){
    dot(0,0,24,'#9bbaff22');ring(0,0,24,'#d5acff',1.5);
    c.rotate(clock*.012);
    for(let i=0;i<4;i++){c.rotate(TAU/4);line(-4,-25,4,-25,'#ffeaff',2.5);}
  }
  c.restore();shield(p,aspect);
}
const wingWidths={S:25,F:29,T:28,H:33};
function alien(s,tick,aspect=1) {
  const {x,y,type,dx,dy}=s,color=TYPES[type].color;
  c.save();c.translate(x,y);c.scale(1,aspect);
  const roll=clamp(dx*.172,-.55,.55);
  c.rotate(roll);c.scale(1-Math.abs(roll)*.17,1);
  const l=9+Math.min(5,Math.abs(dy)*1.3)+2*Math.sin(clock*.48+s.wing);
  const gap=type==='T'?4:type==='H'?5.7:type==='S'?2.25:3.1;
  for(let f of [-1,1])jet(f*gap,9,l,type==='H'?2.7:1.95,color);
  glow(0,0,17,'#000714',.56);
  sprite(type,wingWidths[type]);
  if(type==='H'&&s.hp===1){
    glow(-7,1,8,'#ff784a');
    dot(-7,1,1.7,'#ffdfa4');
  }
  if(s.flash>=0&&tick-s.flash<5){
    glow(0,-11,8,color);dot(0,-12,2.5,white);
  }
  c.restore();
}
function shots(scene,aspect=1) {
  for(const b of scene.rounds){
    line(b.x,b.y-27,b.x,b.y,'#ff455750',6);
    line(b.x,b.y-16,b.x,b.y,b.partner?'#ff8dba':'#ff475b',b.partner?3.1:4.4);
    line(b.x,b.y-10,b.x,b.y,'#fff5d0',1.8);
  }
  for(const b of scene.shots){
    const color=TYPES[b.type].color;
    line(b.x,b.y,b.x-b.vx*.058,b.y-b.vy*.058,color+'80',b.r*1.14);
    c.save();c.translate(b.x,b.y);c.scale(1,aspect);
    if(b.type==='gunM'){
      c.rotate(Math.atan2(b.vx,-b.vy));
      jet(0,5,11,2.4,'#ee87ff');
      poly([0,-7,4,1,5,6,0,4,-5,6,-4,1],'#41156a');
      poly([0,-6,3,1,4,5,0,3,-4,5,-3,1],color);line(0,-4,0,2,white,2);
    }else{
      dot(0,0,b.r+1.15,'#061222');dot(0,0,b.r,color);
      dot(0,-.6,b.r*.53,'#fffce9');
      if(b.focus||b.burst||b.split>0)ring(0,0,b.r+2.1,b.focus?'#edb2ff':white,1);
    }
    c.restore();
  }
}
function pickup(d,aspect) {
  c.save();c.translate(d.x,d.y);c.scale(1,aspect);
  const size=d.value>1?12:9,color=d.plate?'#dda9ff':d.wing?'#96e6ff':'#ffe26b';
  glow(0,0,20,color,.7);
  ring(0,0,size+3+Math.sin(clock*.16)*1.5,color+'ba',1);
  poly([-size,-6,-size+4,-10,size-4,-10,size,-6,size,6,size-4,10,-size+4,10,-size,6],'#0a2336');
  c.lineWidth=1.75;c.strokeStyle=color;c.stroke();
  if(d.plate){
    poly([0,-6,-5,-4,-4,2,0,6,4,2,5,-4],color);
  }else label(d.wing?'W':d.value>1?'P'+d.value:'P',0,4,12,color);
  c.restore();
}
function impact(x,y,t,color) {
  if(t<.16)dot(x,y,9,white);
  c.save();c.globalAlpha*=1-t;ring(x,y,3+t*20,color,1.5);
  glow(x,y,23+t*15,'#ff832a');
  for(let i=0;i<9;i++){
    const a=i*TAU/9,dx=Math.cos(a),dy=Math.sin(a),r=3+t*(17+(i%3)*6);
    dot(x+dx*r*.5,y+dy*r*.5,(1-t)*(4+i%3),i%2?'#ff7734':'#ffbd59');
    line(x+dx*r,y+dy*r,x+dx*(r+6),y+dy*(r+6),i%2?'#fff8bd':color,2.2);
  }
  dot(x,y,9*(1-t),'#fff5bb');c.restore();
}
// Track the last wing the player selected, even when other wings use the
// same ship. The leader hands the marker to the next survivor.
function markWing(scene,aspect=1) {
  const lead=scene.fleet.find(s=>s.wing===wing && s.active && s.live && s.x>0 && s.x<W && s.y<H);
  if(!lead)return;
  const color=TYPES[lead.type].color;
  c.save();
  if(scene===game){
    c.beginPath();
    for(let i=0;i<=72;i+=3){
      const p=position(wing,lead.member,lead.age+i,lead.route);
      c.lineTo(p.x,p.y);
    }
    c.setLineDash([3,5]);c.lineWidth=1.8;c.strokeStyle=color+'a6';c.stroke();
    c.setLineDash([]);
  }
  c.translate(clamp(lead.x+19,11,W-11),lead.y-14*aspect);c.scale(1,aspect);
  dot(0,0,8.4,'#0b1321');ring(0,0,8.4,color,1.35);
  label(wing+1,0,4,11.5,white);c.restore();
}
// Last Light carries a miniature city on its spine. Its two outer batteries
// overheat at half hull. Only the pilot's white cockpit scores a life.
function cityShip(a,aspect){
  const t=motion?clock:0,hot=a.open,k=hot?'#ff9562':'#68efdd';
  const live=game.mode==='fight';
  if(live && (a.burn||a.charge)){
    const y=a.y-33,r=BOSS.radius;
    c.save();
    if(a.charge){
      const f=1-a.charge/BOSS.charge;
      c.setLineDash([5,6]);c.lineDashOffset=-t*.4;
      for(const dir of [-1,1])line(a.x+dir*r,0,a.x+dir*r,y,'#ffe091d9',1.25);
      c.setLineDash([]);
      c.fillStyle='rgba(255,183,65,'+(.07+f*.18)+')';c.fillRect(a.x-r,0,r*2,y);
      line(a.x,0,a.x,y,'#ffffff92',.8+f*2);
      for(let i=0;i<7;i++){
        const b=i*TAU/7+t*.08,d=(1-f)*40;
        dot(a.x+Math.cos(b)*d,y+Math.sin(b)*d,1.6,'#ffe38b');
      }
    }else{
      const g=c.createLinearGradient(a.x-39,0,a.x+39,0);
      g.addColorStop(0,'#ff8e1800');g.addColorStop(.35,'#ffab41ba');g.addColorStop(.5,'#fff7d8');
      g.addColorStop(.65,'#ffab41ba');g.addColorStop(1,'#ff8e1800');
      c.fillStyle=g;c.fillRect(a.x-39,0,78,y+5);
      line(a.x,0,a.x,y,'#ffbe4c',r*2);line(a.x,0,a.x,y,'#fff5b9',r*1.6);
      line(a.x,0,a.x,y,white,r*1.1+Math.sin(t)*2);
      for(let i=0;i<18;i++){
        const dy=(t*12+23*i)%y,dx=a.x+(i%2?-1:1)*(15+i%7);
        line(dx,dy,dx,dy+11,'#fff6cbb5',1.3);
      }
    }
    c.restore();
  }
  c.save();c.translate(a.x,a.y);c.scale(1,clamp(aspect,.75,1.25));
  const batt=live&&a.pulse>(hot?BOSS.hotGap:BOSS.gap)-7;
  for(let dir of [1,-1]){
    for(const pos of [8,21,34,47]){
      jet(pos*dir,43-pos*.18,(hot?33:24)+Math.sin(t*.3+pos)*5,4,hot?'#ff8949':'#5aecff');
    }
  }
  if(art.ark)c.drawImage(art.ark,-87,-59,174,116);
  for(const f of [-1,1]){
    const x=63*f;
    if(batt){
      glow(x,-42,16,k);line(x,-51,x,-42,'#fff3cc',3);
    }
    if(hot){
      line(x-7,-21,x-7,-39,k,1.8);line(x+7,-21,x+7,-39,k,1.8);
      glow(x,-20,19,'#ff893c',.7);
    }
    dot(x,-24,2.3,k);
  }
  glow(0,-1,(hot?29:25)+Math.sin(t*.14)*3,hot?'#ff6334':'#ffc945',.8);
  dot(0,-1,5+Math.sin(t*.1),white);
  if(a.charge||a.burn){
    line(0,0,0,-45,'#ffe47f',7);line(0,0,0,-47,white,3);
    glow(0,-44,32,'#ffb13f');
    dot(0,-44,a.burn?13:10-6*a.charge/BOSS.charge,white);
    ring(0,-44,15+2*Math.cos(t*.41),'#ffcd72',2);
  }
  if(a.flash&&a.hp)ring(0,0,20+(5-a.flash)*2,'#ffd9a6b8',1.6);
  c.restore();
  if(!a.hp){
    const f=1-game.freeze/68;
    for(let i=0;i<9;i++){
      const u=f*2.05-i*.135;
      if(u>0 && u<1)impact(a.x+Math.sin(i*8)*65,a.y+Math.cos(i*2)*26,u,i%2?coral:'#ffcd71');
    }
    ring(a.x,a.y,3+f*102,'#ffd885ab',2);
  }
}
function flyThrough(p,aspect){
  const u=game.exit/EXIT_TICKS;
  c.save();
  if(motion){
    const x=(W/2-p.x)*u*.29,y=(H+80-p.y)*u*u;
    c.translate(x,y);
    for(let dx of [-7,7]){
      line(p.x+dx,p.y-15,p.x+dx-x*.45,p.y-30-y*.39,'#ff753984',5);
      line(p.x+dx,p.y-15,p.x+dx-x*.3,p.y-24-y*.23,'#ffd27d',2);
    }
  }else c.globalAlpha=1-u;
  fighter(p,false,aspect);c.restore();
}
function fightScene(aspect){
  const {tick,p,hit,freeze}=game;
  if(game.exit){flyThrough(p,aspect);return;}
  if(game.boss)cityShip(game.boss,aspect);
  else if(!hit && game.mode==='fight')markWing(game,aspect);
  for(const s of game.fleet)if(s.active && s.live)alien(s,tick,aspect);
  const t=1-freeze/TUNE.pause;
  if(game.lives && !hit)fighter(p,false,aspect);
  if(!game.lives && !hit)impact(p.x,p.y,.65,coral);
  shots(game,aspect);
  for(const d of game.drops)pickup(d,aspect);
  for(const e of effects) {
    if(e.kind==='wreck')impact(e.x,e.y,e.life/27,'#ffca60');
    if(e.kind==='split'&&e.life<9)ring(e.x,e.y,3+e.life*1.2,'#9fdfff',1.4);
    if(e.kind==='shatter'&&e.life<16)impact(e.x,e.y,e.life/16,'#e7b5ff');
    if(e.kind==='burst'&&e.life<19){c.save();c.globalAlpha=1-e.life/19;ring(e.x,e.y,22+e.life*1.9,GUNSITES[e.k].color,2);c.restore();}
    if(e.kind==='armor' && e.life<10){
      c.save();c.globalAlpha=1-e.life/10;dot(e.x,e.y,3,white);ring(e.x,e.y,3+e.life*.95,'#ffb464',1.9);c.restore();
    }
    if(e.kind==='lost' && e.life<22)impact(e.x,e.y,e.life/22,coral);
    if(e.kind==='bonus'){
      const lift=motion?Math.min(12,e.life*.36):0;
      const x=clamp(e.x,53,W-53),y=Math.max(12,e.y-36-lift);
      c.save();c.globalAlpha=Math.min(1,(60-e.life)/15);
      c.translate(x,y);c.scale(1,aspect);
      c.fillStyle='#081422ed';c.fillRect(-45,-8,90,17);
      label('+1 SALVAGE',0,4,12,'#ffdc77');c.restore();
    }
    if(e.kind==='block' && e.life<15){
      c.save();c.globalAlpha=1-e.life/15;
      ring(e.x,e.y,3+e.life*1.15,'#ffe784',2);
      dot(e.x,e.y,Math.max(0,5-e.life*.4),'#fffac7');c.restore();
    }
    if(e.kind==='focus' && e.life<22){
      ring(e.x,e.y,4+e.life*1.8,'#dfb8ff88',1.7);
    }
    if(e.kind==='crack' && e.life<14)ring(e.x,e.y,6+e.life,'#ff93a1',2.2);
    if(e.kind==='join' && p.partner && e.life<26)ring(p.partner.x,p.partner.y,11+e.life*.65,'#9cdeff',1.7);

    if(e.kind==='kill' && e.life<20)impact(e.x,e.y,e.life/20,TYPES[e.type].color);
    if(e.kind==='upgrade' && e.life<26)ring(p.x,p.y,15+e.life*.72,'#ffdb65',1.8);
    if(e.kind==='pickup' && e.life<15)ring(p.x,p.y,10+e.life,'#ffdb65');
  }
  if(aiming && !hit){
    c.save();c.setLineDash([6,5]);line(aimX,0,aimX,H,'#ddbdffc4',1.5);
    for(const s of game.active)line(s.x,s.y,aimX,p.y,'#dbadff77',1.1);
    c.setLineDash([]);ring(aimX,p.y,14,'#f4e4ff',2);
    line(aimX-21,p.y,aimX+21,p.y,'#fceeff',1.5);
    c.restore();
  }
  if(hit){
    const color=TYPES[hit.type].color;
    line(hit.sx,hit.sy,hit.x,hit.y,color+'cc',1.5);
    ring(hit.sx,hit.sy,10,color,1.7);
    if(!game.boss)label(hit.wing<0?'★':hit.wing+1,hit.sx,hit.sy+4,12,white);
    impact(p.x,p.y,t,coral);
  }else if(tick<upgradeUntil && game.mode==='fight'){
    const x=clamp(p.x,55,W-55);
    label(GUNS[p.level].name.toUpperCase()+' ↑',x,Math.max(14,p.y-34),12,'#ffe26b');
  }
}
function arrowAt(x,y,dx,dy,color,aspect){
  c.save();c.translate(x,y);c.scale(1,aspect);c.rotate(Math.atan2(dy/aspect,dx));
  poly([6,0,-5,-4.5,-2,0,-5,4.5],color);
  c.restore();
}
function routeGuide(route,color,aspect){
  const custom=route.kind===CUSTOM;
  const a=custom?route.trace.from:0, b=custom?route.trace.to:PATH_TICKS;
  const at=t=>position(wing,0,t,route);
  c.save();c.lineCap='round';c.lineJoin='round';
  c.setLineDash([4,6]);c.lineDashOffset=-clock*.33;
  c.beginPath();
  for(let i=0;i<=PATH_TICKS;i+=3){
    const p=at(i);c.lineTo(p.x,p.y);
  }
  c.strokeStyle=color+'8c';c.lineWidth=2;c.stroke();c.setLineDash([]);
  if(custom){
    c.beginPath();
    for(let i=a;i<=b;i++){
      const p=at(i);c.lineTo(p.x,p.y);
    }
    c.lineWidth=2.2;c.strokeStyle=color+'ad';c.stroke();
    const first=at(a),last=at(b);
    dot(first.x,first.y,4.1,color);
    ring(last.x,last.y,4.5,color,2);
  }
  for(let i=50;i<465;i+=76) {
    const p=at(i),q=at(i+2);
    arrowAt(p.x,p.y,q.x-p.x,q.y-p.y,color,aspect);
  }
  c.restore();
}
function demoShips(aspect){
  for(const s of demo.fleet)if(s.active)alien(s,demo.tick,aspect);
  shots(demo,aspect);
}

function preview(aspect){
  if(expanded)routeGuide(game.paths[wing],TYPES[game.plan[wing]].color,aspect);
  fighter(demo.p,true,aspect);
  if(!expanded){
    for(const s of demo.fleet)if(s.active && !s.member){
      c.save();c.setLineDash([3,6]);c.beginPath();
      for(let i=0;i<=76;i+=3){const p=position(s.wing,0,s.age+i,s.route);c.lineTo(p.x,p.y);}
      c.lineWidth=1.4;c.strokeStyle=TYPES[s.type].color+'89';c.stroke();c.restore();
    }
  }
  demoShips(aspect);
}
function editorScene(){
  const color=TYPES[game.plan[wing]].color, aspect=skyAspect;
  c.fillStyle='#381b3099';c.fillRect(0,0,W,CEILING-1);
  fighter(demo.p,true,aspect);
  c.save();
  c.setLineDash([5,5]);line(0,CEILING,W,CEILING,'#ff849a88',1.5);
  c.restore();
  for(let x=20;x<W;x+=32)for(let y=158;y<H;y+=32)dot(x,y,1,'#87a9d352');
  if(stroke){
    const pts=stroke.points, first=pts[0], end=pts[pts.length-1];
    c.save();
    c.setLineDash([4,5]);
    for(const p of [first,end])line(...p,...gate(p),color+'9e',1.8);
    c.setLineDash([]);c.lineCap='round';c.lineJoin='round';
    c.beginPath();for(const p of pts)c.lineTo(...p);
    c.lineWidth=3;c.strokeStyle=stroke.length>1600?coral:color;c.stroke();
    c.restore();
    dot(...first,4.5,color);ring(...end,6,white,2);
  }else if(draft){
    routeGuide(draft,color,aspect);
    demoShips(aspect);
  }else{
    c.save();c.translate(180,314);c.scale(1,aspect);
    c.setLineDash([4,6]);c.beginPath();c.moveTo(-86,4);
    c.bezierCurveTo(-33,12,-65,-67,-5,-31);c.bezierCurveTo(52,4,61,-54,80,-54);
    c.strokeStyle=color+'95';c.lineWidth=2.5;c.stroke();c.setLineDash([]);
    dot(-86,4,4.5,color);arrowAt(80,-54,1,-.3,color,1);
    label('Drag to draw',0,38,17,white);c.restore();
  }
}

// The HUD remains at native resolution. Only back off the 2D backing
// store after a sustained slowdown. Never change the 60 Hz simulation.
let skyAspect=1,renderLimit=2,intervalSum=0,intervalCount=0;
let skyWidth=0,skyHeight=0,lastHudTime=0;
function pacing(interval){
  if(renderLimit<=1||interval<=0||interval>175)return;
  intervalCount++;intervalSum+=interval;
  if(intervalCount<24)return;
  const mean=intervalSum/intervalCount;
  intervalSum=intervalCount=0;
  if(mean<=24)return;
  const reduced=renderLimit===2&&mean<31?1.55:renderLimit>1.2&&mean<43?1.2:1;
  renderLimit=reduced;
  document.body.classList.add('economy');
  sizeSky(skyWidth,skyHeight);
}
function sizeSky(w,h){
  if(w<1||h<1)return;
  skyWidth=w;skyHeight=h;
  const ratio=Math.min(window.devicePixelRatio||1,renderLimit,980/w,1500/h);
  const pw=Math.round(w*ratio),ph=Math.round(h*ratio);
  if(pw!==canvas.width||ph!==canvas.height){canvas.width=pw;canvas.height=ph;}
  skyAspect=clamp(w*H/(W*h),.67,2.35);
  draw();
}
const skyObserver=new ResizeObserver(entries=>{
  for(const {contentRect:r} of entries)sizeSky(r.width,r.height);
});
skyObserver.observe(canvas);
function draw(){
  if(home||game.mode==='recap')return;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  const aspect=skyAspect;
  field(aspect);
  if(game.mode==='plan'){
    if(game.boss){cityShip(game.boss,aspect);fighter(game.p,true,aspect);}
    else if(editing)editorScene();else preview(aspect);
  }else if(game.mode==='fight'){
    c.save();
    if(shake>0)c.translate(Math.sin(clock*2.6)*shake,Math.cos(clock*2.1)*shake*.65);
    fightScene(aspect);c.restore();
  }
}
function frame(now){
  if(previous!==undefined && !home && !paused && !document.hidden && game.mode!=='recap'){
    pacing(now-previous);
    elapsed+=Math.min(150,now-previous)*.06;
    let changed=false;
    while(elapsed>=1){
      elapsed--;clock++;changed=true;
      if(game.mode==='plan' && !game.boss){
        if(!editing || (draft && !stroke)){demoStep();demoStep();}
      }else if(game.mode==='fight'){
        game.step();shake=Math.max(0,shake-.36);
        for(const e of effects)e.life++;
        effects=effects.filter(e=>e.life<(e.kind==='bonus'?60:27));
        processEvents();
        if(game.mode!=='fight'){
          if(game.over)tone(game.lives?355:440,game.lives?130:880,.48);
          else if(game.wave===game.zone.waves){tone(325,490,.26);tone(510,690,.21,.025,.16);}
          else tone(360,610,.135,.02);
          resetView();break;
        }
      }
    }
    if(changed){
      if(game.mode==='fight'&&(renderLimit>1.2||now-lastHudTime>=74||game.freeze||game.order)){
        lastHudTime=now;readout();
      }
      draw();
    }
  }
  previous=now;
  requestAnimationFrame(frame);
}
goHome();
// Shareable shortcuts open a single training wave without touching the campaign.
const drillParam=new URLSearchParams(location.search).get('drill')?.match(/^([1-6])-([1-4])$/);
if(drillParam){
  const s=Number(drillParam[1])-1,w=Number(drillParam[2]);
  if(mission(s,w)){
    launchDrill(s,w);
    try{history.replaceState(null,'',location.pathname);}catch{}
  }
}
requestAnimationFrame(frame);
