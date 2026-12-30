// Fixed 60 Hz. Flight paths, weapons, and response times can be tuned independently.
const W = 360, H = 512, EXIT_TICKS=38;
// One encounter per newspaper issue. Entries are wing numbers and absolute
// launch times in seconds. A second appearance is a fresh flight on its route.
// Batteries are [entry time, world lane, gun type, extra armor].
const ZONES=[
  ['Outer Patrol',3,'S','#5fe4d1','orbital'],
  ['Cinder Belt',4,'SF','#ffb363','belt'],
  ['Cloud Sea',5,'SFT','#82e4ff','storm'],
  ['Orbital Ring',6,'SFTH','#cfacff','ring'],
  ['Vesper City',6,'SFTH','#ffbe70','city'],
  ['The Last Light',0,'','#ffcc72','harbor']
];
const STAGES=[
 [
  ['First contact','132',[0,.97,1.97],0,[],'Tap to fire all Scouts. Land four shield hits for a bonus.','blocks',4],
  ['The hooks','213',[0,2,4],.09,[],'Tap a wing to change its route. Hit the shield from two wings.','wings',2],
  ['The last buoy','321',[0,1.8,4.8],.20,[],'Stagger your fire. Every returning pilot reinforces the flagship.','saved',3]
 ],
 [
  ['Copper Drift','1324',[0,1.8,4.6,6.9],1.05,[[2,82,'C']],'Shield down. Hit the white cockpit. The twin gun fires on its own.','near',3],
  ['Fuse Alley','24131',[0,2.2,4.2,6.8,8.7],1.21,[[1,254,'C'],[8.1,118,'C']],'Tap a lit turret for one extra salvo before it passes.','burst',2],
  ['Shrapnel Mile','43124',[0,1.6,4.6,7.4,9.6],1.34,[[1.4,84,'F'],[8,274,'C']],'Flak throws a wide fan. Open Batteries to change a gun.','near',5],
  ['The ore train','124341',[0,1.9,3.8,6.4,9.1,11],1.44,[[.7,234,'C'],[5.4,119,'F',3],[9.2,65,'F']],'An armored flak post guards the train. Cover it with crossing fire.','bypass',1]
 ],
 [
  ['High weather','513245',[0,2,4.8,7,9.7,12],1.52,[[2.3,263,'C'],[8.9,88,'F']],'New Tracker wings aim twice. Crosswinds bend your straight shots.','near',5,{wind:18}],
  ['Thunderheads','2435124',[0,1.6,4.4,5.6,8.4,11.6,13],1.65,[[.8,89,'M'],[6.6,257,'F'],[12,152,'M']],'Seekers chase briefly before coasting. Tap the purple launchers.','burst',2],
  ['Eye of the storm','3521431',[0,2.7,4.8,6.5,9.5,12.2,14],1.76,[[1,232,'M'],[6.2,87,'C',2],[10.8,263,'F']],'Focus is online. Press Focus, then tap a lane ahead of Earth.','focus',2,{focus:true}],
  ['Storm surge','14523254',[0,2.1,3.5,6.7,8.9,11.2,13.1,15],1.89,[[.3,110,'F'],[5.7,244,'C'],[10.6,157,'M'],[15.2,81,'C']],'Golden storm gates halve your reload for a few seconds.','volley',11,{gates:[4,12],wind:16}]
 ],
 [
  ['Sentinel docks','1624531',[0,2.3,4.2,7.6,10.4,12.9,15],1.82,[[1,282,'C'],[7.3,80,'F'],[13.8,200,'M']],'Meteor bombers take two hits and split a shell above the ring.','saved',3],
  ['The dynamo','32614563',[0,1.2,3.4,6.3,9.3,12,14.3,16.5],2.0,[[1.2,135,'R'],[5.8,254,'F'],[12.4,83,'R'],[16.4,240,'C']],'Sun coils fire rings. Burst a coil just before Earth draws level.','burst',3],
  ['Mirror station','42356114',[0,2.8,4.6,7.7,9.9,12.7,15.6,17.5],2.12,[[.5,83,'F'],[.5,277,'F'],[8.2,202,'M'],[15.3,107,'C',2]],'Paired flak guns can close both exits. Earth can salvage a shield.','near',7,{plate:true}],
  ['Lights out','631542136',[0,2.3,4.5,6.8,7.9,10.7,13.6,16,18.2],2.17,[[.8,259,'M'],[6.5,94,'R'],[10,187,'C'],[15.7,277,'M']],'The eclipse leaves guns on reserve power. Tap to wake each one.','burst',3,{blackout:true,plate:true}]
 ],
 [
  ['Canal approach','14362514',[0,2.9,5.3,8.6,11.5,14.8,16.7,19],2.08,[[1,90,'C',2],[6,276,'M'],[11.5,79,'F'],[16.9,253,'R']],'The city runs on sunlight. Each bypassed turret feeds the Dawn Ray.','bypass',2,{plate:true,grid:true}],
  ['The night express','5246134521',[0,1.3,4,6.8,9.3,11.2,13.8,16,18.5,20.6],2.37,[[1,92,'C'],[5.7,257,'M'],[9.1,109,'C'],[14.5,172,'R'],[19.7,283,'F']],'Catch the express. Its three power gates let you chain volleys.','volley',16,{gates:[2,10,18],plate:true,grid:true}],
  ['Nine bridges','2165432615',[0,3,5,6.8,9.3,11.7,14.6,16.8,20.3,22],2.47,[[1.2,99,'F'],[1.2,261,'M'],[8.1,184,'R',2],[14,260,'F'],[14,100,'M'],[20,159,'R']],'Guns arrive in pairs. Chain both bursts as the pilot banks.','burst',4,{wind:12,plate:true,grid:true}],
  ['All hands','614352623145',[0,1.9,4.8,6.2,8.6,11.4,12.9,15.5,17.6,20,22.5,24.8],2.58,[[.3,254,'R'],[5.2,80,'M'],[8.7,245,'C'],[13,103,'F',2],[18,273,'R'],[22.4,166,'M']],'Final approach. All six wings make a second pass over the port.','saved',3,{plate:true,gates:[6,18],grid:true}]
 ],
 [['Flagship command','',[],.42,[],'Drag to steer and sweep the Dawn Ray.','hits',1]]
];
const FINAL=STAGES.length-1;
let issueCount=0;
const SECTORS=ZONES.map(([name,wings,types,accent,art],sector)=>{
  let offset=0;
  const missions=STAGES[sector].map(([title,order,seconds,pace,ports,brief,goal,need,extra={}],i)=>{
    const entries=[...order].map((id,j)=>({wing:+id-1,start:Math.round(seconds[j]*60)-27}));
    const length=Math.round(((seconds.at(-1)||0)+8.3)*60);
    const issue=++issueCount;
    const m={title,entries,length,offset,pace,ports,brief,goal,need,issue,sector,...extra};
    offset+=length*pace;
    return m;
  });
  return {name,wings,tools:[...types],accent,art,missions,waves:missions.length};
});
const GUNSITES={
  C:{name:'Twin',color:'#67f0c1',hp:3,gap:78,speed:218,from:4,info:'Two aimed rounds with a short reload.'},
  F:{name:'Flak',color:'#ffc052',hp:3,gap:113,speed:166,from:6,info:'Five pellets cover a broad lane.'},
  M:{name:'Seeker',color:'#d4acff',hp:2,gap:93,speed:197,from:9,info:'Rockets turn for half a second, then coast.'},
  R:{name:'Sun coil',color:'#ff8251',hp:4,gap:128,speed:151,from:13,info:'A ring of sparks covers both sides.'}
};
const objectiveName={blocks:'Shield hits',wings:'Wings on target',saved:'Survivors',volley:'Volleys',near:'Near hits',focus:'Focus shots',burst:'Turret bursts',bypass:'Guns passed',hits:'Pilot hits'};
const mission=(s,w)=>SECTORS[s].missions[w-1];
const worldX=(m,dist)=>m.pace?Math.sin(dist/310+m.issue*.9)*16+Math.sin(dist/109)*5:0;
function sitePool(m,selected=[]){
  return m.ports.map(([time,lane,base,armor=0],i)=>{
    const k=selected[i]||base;
    const max=GUNSITES[k].hp+armor+2;
    const d=m.pace*time*60+H+20;
    return {id:i,k,lane,d,x:lane,y:d,max,hp:max,active:false,live:true,used:false,
      dx:0,dy:0,ready:false,spin:0,age:0,gun:24,shots:0,last:-30,flash:0};
  });
}
const BOSS={hull:87,y:420,edge:84,speed:171,charge:36,burn:40,radius:12,
  cooldown:337,hotCooldown:260,gap:116,hotGap:90,armor:82};
const TUNE = {
  lives:3, pause:44, drawLimit:3, autoCost:4, maxType:2,
  speed:182, accel:1300, think:9, horizon:0.56, radius:6,
  gunSpeed:380, pickupSpeed:178, collect:25, partnerCooldown:51,
  shieldRadius:25,shieldGoal:4, salvoGap:82, scoutAuto:150, focusGap:282,
  patrols:[[180,1],[214,-1],[135,1],[238,-1],[110,1]],
};
const TYPES={
  S:{name:'Scout',color:'#56efd1',cost:0,radius:3.2,speed:218},
  F:{name:'Fan',color:'#ffc167',cost:2,radius:3.6,speed:169},
  T:{name:'Tracker',color:'#c5a0ff',cost:4,radius:4.4,speed:249},
  H:{name:'Meteor',color:'#73caff',cost:5,radius:5.1,speed:199},
  ...Object.fromEntries(Object.entries(GUNSITES).map(([k,t])=>['gun'+k,t])),
  B:{name:'Crown gun',color:'#55f3d5'},L:{name:'Dawn ray',color:'#ffcf70'}
};
const GUNS=[
  {name:'Single',need:0,cooldown:33,barrels:[0]},
  {name:'Rapid',need:3,cooldown:27,barrels:[0]},
  {name:'Twin',need:8,cooldown:22,barrels:[-8,8]},
  {name:'Triple',need:15,cooldown:27,barrels:[-17,0,17]}
];
const clamp = (x,a,b) => Math.min(b,Math.max(a,x));
const inside = x => clamp(x,19,W-19);
const layout = n => Array(n).fill('S');
const drawings = paths => paths.filter(path=>path.kind===CUSTOM).length;
const price = (plan,paths) => plan.reduce((n,k)=>n+TYPES[k].cost,0)+drawings(paths);
const initialRoutes=[[0,false],[1,false],[2,true],[0,true],[1,true],[2,false]];
const defaultPath=i=>({kind:initialRoutes[i][0],flip:initialRoutes[i][1],trace:null});
function expandPaths(paths,n) {
  const next=paths.slice();
  while(next.length<n){
    const open=[defaultPath(next.length),...initialRoutes.map((_,i)=>defaultPath(i)),
      {kind:3,flip:false},{kind:3,flip:true}];
    next.push(open.find(r=>repeatAt(next,-1,r)<0));
  }
  return next;
}
const PATH_TICKS=480, CUSTOM=4, CEILING=134;
const routes = [
  {name:'Hook', shape:'V', path:[[32,551],[77,350],[128,249],[78,179],[40,252],[103,326],[239,308],[317,231],[420,195]]},
  {name:'Cross', shape:'Trail', path:[[91,548],[162,407],[284,337],[300,263],[183,206],[51,250],[62,334],[172,398],[280,556]]},
  {name:'Pincer', shape:'Line', path:[[155,552],[100,428],[47,333],[78,247],[113,177],[136,242],[101,324],[66,405],[122,554]]},
  {name:'Weave', shape:'Trail', path:[[44,550],[159,431],[308,361],[174,305],[56,270],[160,213],[300,189],[218,300],[100,550]]}
];
const pathName = path => path.kind===CUSTOM?'Path '+path.letter:routes[path.kind].name;
const distance = (a,b) => Math.hypot(b[0]-a[0],b[1]-a[1]);
const routeLength = points => points.reduce((d,p,i)=>i?d+distance(points[i-1],p):0,0);

// Sample by distance so a slow finger and a fast mouse fly the same curve.
// Both the preview and the battle read the finished path in simulation ticks.
function sample(points, count) {
  const length=routeLength(points), result=[points[0]];
  let j=1, offset=0;
  for(let i=1;i<count;i++) {
    const here=i*length/count;
    while(j<points.length-1 && here>offset+distance(points[j-1],points[j])){
      offset+=distance(points[j-1],points[j]); j++;
    }
    const a=points[j-1], b=points[j], u=(here-offset)/(distance(a,b)||1);
    result.push([a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])]);
  }
  result.push(points[points.length-1]);
  return result;
}
function gate([x,y]) {
  if(H-y<=Math.min(x,W-x))return [x,H+32];
  return [x<W/2?-32:W+32,y];
}
function drawPoint(x,y) {
  return [clamp(x,14,W-14),clamp(y,CEILING,H-14)];
}
function makeTrace(stroke) {
  const points=stroke.map(([x,y])=>drawPoint(x,y));
  const length=routeLength(points);
  if(length<100)return {error:'Draw a longer line. Try about a third of the field or more.'};
  if(length>1600)return {error:'That flight is too long. Try fewer turns.'};
  const even=sample(points,Math.ceil(length/7));
  const smooth=even.map((p,i)=>i===0 || i===even.length-1?p:
    p.map((v,k)=>(even[i-1][k]+2*v+even[i+1][k])/4));
  const curve=[gate(smooth[0]),...smooth,gate(smooth[smooth.length-1])];
  const total=routeLength(curve);
  // Keep about one ship of separation on bends, even with long drawings.
  const gap=clamp(Math.round(PATH_TICKS*30/total),8,42);
  const from=Math.round(PATH_TICKS*distance(curve[0],curve[1])/total);
  const to=PATH_TICKS-Math.round(PATH_TICKS*distance(curve[curve.length-2],curve[curve.length-1])/total);
  return {trace:{points:sample(curve,PATH_TICKS),gap,from,to}};
}
function trailGap(path) {
  return path.kind===CUSTOM?path.trace.gap:path.kind===1?16:path.kind===3?19:0;
}
function position(wing, member, age, route=defaultPath(wing)) {
  const k=route.kind, side=[0,-1,1][member];
  const tick=clamp(age-member*trailGap(route),0,PATH_TICKS);
  if(k===CUSTOM) {
    const [x,y]=route.trace.points[Math.round(tick)];
    const spread=side*10*Math.sin(Math.PI*tick/PATH_TICKS);
    return {x:route.flip?W-x-spread:x+spread,y};
  }
  const path=routes[k].path, time=tick/60;
  const i=Math.min(Math.floor(time),path.length-2), u=time-i;
  const a=path[Math.max(0,i-1)], b=path[i], d=path[i+1], e=path[Math.min(i+2,path.length-1)];
  const at=j=>b[j]+.5*u*((d[j]-a[j])+u*((2*a[j]-5*b[j]+4*d[j]-e[j])+u*(3*b[j]-a[j]-3*d[j]+e[j])));
  let x=at(0),y=at(1);
  if(k===1 || k===3)x+=side*(k===1?8:14)*Math.sin(Math.PI*tick/PATH_TICKS);
  if(k===0){ x+=side*26; y+=Math.abs(side)*28; }
  if(k===2){ x+=side*30; y+=side*11*Math.sin(time*1.35); }
  return {x:route.flip ? W-x : x, y};
}
// Compare strokes in flight order, independent of pointer speed. Small
// variations in an attempted copy still count as the same flight.
function sameFlight(a,b,reverse=false) {
  if(a.kind!==CUSTOM && b.kind!==CUSTOM)return a.kind===b.kind && a.flip===b.flip;
  if(!reverse && a.kind===CUSTOM && a.trace===b.trace && a.flip===b.flip)return true;
  let error=0;
  for(let i=0;i<=PATH_TICKS;i+=12){
    const p=position(0,0,i,a), q=position(0,0,reverse?PATH_TICKS-i:i,b);
    error+=(p.x-q.x)**2+(p.y-q.y)**2;
    if(error>41*14*14)return false;
  }
  return true;
}
const mirror = route => ({...route,flip:!route.flip});
function repeatAt(paths,i,route) {
  return paths.findIndex((p,j)=>j!==i && sameFlight(p,route));
}
function retraced(a,b) {
  return a.kind===CUSTOM && b.kind===CUSTOM && sameFlight(a,b,true) && !sameFlight(a,mirror(b));
}
function validPaths(paths) {
  if(paths.length<3 || paths.length>6 || drawings(paths)>TUNE.drawLimit)return false;
  return paths.every((p,i)=>{
    if(typeof p.flip!=='boolean' || (p.kind===CUSTOM?!p.trace:!routes[p.kind]))return false;
    return repeatAt(paths,i,p)<0 && !paths.some((q,j)=>i!==j && retraced(p,q)) &&
      paths.filter((q,j)=>i!==j && sameFlight(q,mirror(p))).length<=1;
  });
}
// A full pattern is still selectable by exchanging routes with its owner.
// The ship type and entry time always belong to the numbered wing.
function presetAction(paths,i,kind) {
  const current=paths[i];
  if(current.kind===kind)return {route:current,other:-1};
  let route={kind,flip:current.flip,trace:null};
  const other=repeatAt(paths,i,route);
  if(other>=0 && repeatAt(paths,i,mirror(route))<0){
    return {route:mirror(route),other:-1};
  }
  return {route,other};
}
function entryTick(wing,sector,wave){
  return mission(sector,wave).entries.find(e=>e.wing===wing).start;
}
function makeFleet(plan,sector,wave,paths) {
  return mission(sector,wave).entries.flatMap(({wing,start},flight)=>[0,1,2].map(member=>{
    const route=paths[wing],type=plan[wing],age=-start;
    const delay=member*trailGap(route),here=position(wing,member,age,route);
    return {type,wing,member,route,start,age,flight,...here,dx:0,dy:0,live:true,active:false,
      hp:type==='H'?2:1,delay,flash:-30,echo:0,nextAuto:55+delay+member*5};
  }));
}
function wingman(p,side,hp=2) {
  return {x:clamp(p.x+side*39,11,W-11),y:p.y+18,side,hp,clock:15,dx:0,dy:0};
}
function powers(p) {
  return {power:p.power,side:p.partner?.side || 0,hp:p.partner?.hp || 0,plate:!!p.plate};
}
function pilot([x,dir]=[180,1],saved={power:0,side:0}) {
  const power=saved.power,level=GUNS.filter(gun=>gun.need<=power).length-1;
  const p={x,y:66,vx:0,vy:0,dir,want:dir*TUNE.speed*.45,think:0,focus:null,plate:!!saved.plate,clock:18,power,level,partner:null};
  if(saved.side && saved.hp)p.partner=wingman(p,saved.side,saved.hp);
  return p;
}
function closest(x,y,dx,dy) {
  const t=clamp(-(x*dx+y*dy)/(dx*dx+dy*dy||1),0,1);
  return (x+dx*t)**2+(y+dy*t)**2;
}
// An imperfect pilot. Steer toward a firing lane or a falling pickup, then
// test reachable speeds against fire that is already visible. Never turn a shot.
function steer(p, fleet, drops, shots) {
  let target=null, goal=p.x+90*p.dir, best=Infinity;
  for(const s of fleet) {
    if(!s.active || !s.live) continue;
    const lead=clamp(s.dx*60*(s.y-p.y)/TUNE.gunSpeed*(0.08*p.level),-48,48);
    const tx=inside(s.x+lead);
    const rating=Math.abs(tx-p.x)+(s.y-p.y)*.22-(s===p.focus?32:0);
    if(rating<best){best=rating; target=s; goal=tx;}
  }
  p.focus=target;
  let prize=Infinity;
  for(const d of drops) {
    const ahead=d.y-p.y, cross=Math.abs(d.x-p.x);
    if(ahead < -10 || ahead>205 || cross>ahead*TUNE.speed/TUNE.pickupSpeed+20) continue;
    const rating=cross+.48*ahead;
    if(rating<prize){prize=rating; goal=d.x;}
  }
  const danger=[];
  for(const b of shots) {
    if(b.vy>=0)continue;
    const time=(b.y-p.y)/(p.vy-b.vy);
    if(time>0 && time<TUNE.horizon) danger.push({time,at:b.x+b.vx*time,r:b.r+TUNE.radius});
  }
  const ideal=clamp((goal-p.x)*5,-TUNE.speed,TUNE.speed);
  let lowest=Infinity;
  for(const v of [ideal,0,90,-90,TUNE.speed,-TUNE.speed]) {
    let risk=Math.abs(ideal-v)*.045+Math.abs(p.vx-v)*.012;
    for(const d of danger) {
      const ramp=Math.min(d.time, Math.abs(v-p.vx)/TUNE.accel);
      const predicted=inside(p.x+v*d.time+(p.vx-v)*ramp*.5);
      const gap=Math.abs(predicted-d.at)-d.r;
      risk+=Math.max(0,10-gap)**2/(.18+d.time);
    }
    if(risk<lowest){lowest=risk;p.want=v;}
  }
  p.think=TUNE.think;
}
class Game {
  constructor(){ this.restart(); }
  restart(){
    this.last=null;
    this.prepare({sector:0,wave:1,lives:TUNE.lives,bank:0,plan:[],paths:[],
      autoOwned:false,auto:false,stats:{bypassed:0,sites:0,bursts:0,volleys:0,shield:0,partners:0,focused:0,waves:0,survivors:0,fallen:0,fired:0,near:0}});
  }
  prepare(state) {
    const {sector,wave,lives,bank,plan,paths,saved,stats,autoOwned,auto}=state;
    this.sector=sector;this.wave=wave;this.lives=lives;this.bank=bank;
    this.zone=SECTORS[sector];this.shield=sector===0;this.drill=!!state.drill;
    this.m=mission(sector,wave);
    this.battery=this.m.ports.map((port,i)=>state.battery?.[i]||port[2]);
    this.mounts=sitePool(this.m,this.battery);
    this.bursts=this.bypass=this.fortsLost=this.boost=this.gridBonus=0;
    this.gridBonus=stats.bypassed||0;
    const max=BOSS.hull+stats.survivors;
    this.boss=sector===FINAL?{x:180,y:BOSS.y,goal:180,dir:0,hp:max,max,flash:0,open:false,
      beat:0,pulse:30,cool:0,charge:0,burn:0,ray:null,lasers:0,rayHits:0}:null;
    this.autoOwned=autoOwned;this.auto=auto;this.stats={...stats};
    this.plan=layout(this.zone.wings).map((_,i)=>plan[i]||'S');
    this.paths=this.boss?[]:expandPaths(paths,this.zone.wings);
    this.fleet=makeFleet(this.plan,sector,wave,this.paths);
    this.p=pilot(TUNE.patrols[(wave+sector-1)%TUNE.patrols.length],saved);
    this.summary=state.summary||null;
    this.exit=0;
    this.tick=this.hits=this.freeze=this.kills=this.passed=this.collected=this.escorts=this.escortLosses=0;
    this.blocks=this.volleyClock=this.focusClock=this.volleys=this.focused=0;
    this.paidSound=false;
    this.peak=this.p.level;this.order=null;this.hit=null;
    this.closestMiss=null;this.lastHit=null;
    this.fired=this.near=0;this.firstLost=null;this.over=false;this.gunAtStart=this.p.level;
    this.shieldByWing=Array(this.plan.length).fill(0);
    this.shots=[];this.rounds=[];this.drops=[];this.events=[];
    this.mode='plan';
  }
  get left(){return this.bank-price(this.plan,this.paths)-(this.autoOwned?TUNE.autoCost:0);}
  get remaining(){return this.fleet.length-this.kills-this.passed;}
  get reward(){return 1+Number(this.goalProgress>=this.m.need || this.hits>0);}
  get active(){return this.fleet.filter(s=>s.active && s.live && s.x>0 && s.x<W && s.y<H);}
  get canFocus(){return this.m.issue>=10 && !this.boss;}
  get goalProgress(){
    const m=this.m;
    const n={blocks:this.blocks,wings:this.shieldByWing.filter(x=>x>0).length,saved:this.passed,
      volley:this.volleys,near:this.near,focus:this.focused,burst:this.bursts,bypass:this.bypass,hits:this.hits};
    return n[m.goal]||0;
  }
  get groundLeft(){return this.mounts.some(g=>g.live);}
  get overdrive(){return this.boost>0;}
  setGun(i,k){
    if(this.mode!=='plan'||!this.mounts[i]||!GUNSITES[k]||GUNSITES[k].from>this.m.issue)return false;
    this.battery[i]=k;this.mounts=sitePool(this.m,this.battery);return true;
  }
  fireSite(g,burst=false){
    if(!g.live||!g.active||g.y<this.p.y+105)return false;
    const t=GUNSITES[g.k],angle=Math.atan2(this.p.x-g.x,g.y-this.p.y);
    const count=g.k==='R'?12:g.k==='F'?5:g.k==='M'?1:2;
    g.spin=angle;g.last=this.tick;g.shots++;
    this.events.push({kind:burst?'burst':'cannon',x:g.x,y:g.y,k:g.k});
    for(let i=0;i<count;i++){
      const x=g.x,y=g.y-4;
      const a=g.k==='R'?i*Math.PI*2/count+(g.shots%2?.14:0):
        g.k==='F'?angle+(i-2)*.194:angle+(g.k==='C'?(i-.5)*.139:0);
      const speed=t.speed*(burst?1.14:1);
      this.shots.push({type:'gun'+g.k,x,y,sx:g.x,sy:g.y,wing:-(g.id+1),mount:g.id,
        vx:Math.sin(a)*speed,vy:-Math.cos(a)*speed,r:g.k==='M'?4.3:3.3,homing:g.k==='M'?30:0,burst});
      this.fired++;
    }
    return true;
  }
  burst(i){
    const g=this.mounts[i];
    if(this.mode!=='fight'||this.freeze||this.m.issue<5||!g||g.used||!g.ready)return false;
    if(!this.fireSite(g,true))return false;
    this.bursts++;g.used=true;return true;
  }
  groundStep(preview=false){
    const m=this.m;
    if(this.boost)this.boost--;
    if(m.gates && m.gates.includes(this.tick/60)){
      this.boost=190;this.volleyClock=0;this.events.push({kind:'gate'});
    }
    for(const g of this.mounts){
      const lastX=g.x,lastY=g.y,d=m.pace*this.tick;
      g.x=g.lane+worldX(m,d);g.y=g.d-d;g.dx=g.x-lastX;g.dy=g.y-lastY;
      if(!g.live)continue;
      if(g.y<-26){g.live=g.active=g.ready=false;this.bypass++;this.events.push({kind:'passed',x:g.x});continue;}
      if(g.y>H+17)continue;
      g.active=true;g.age++;
      if(g.flash>0)g.flash--;
      g.spin=Math.atan2(this.p.x-g.x,g.y-this.p.y);
      const front=g.y>this.p.y+105 && g.y<H-3;
      g.ready=front && !g.used && m.issue>=5;
      if(front && --g.gun<=0 && (!m.blackout||g.used)){
        this.fireSite(g);
        g.gun=GUNSITES[g.k].gap;
      }
    }
  }

  costError(i,type) {
    if(this.mode!=='plan' || !this.zone.tools.includes(type) || !this.plan[i])return 'Unavailable in this sector.';
    if(type!=='S' && this.plan[i]!==type && this.plan.filter(k=>k===type).length>=TUNE.maxType)return 'Both '+TYPES[type].name+' wings are in use.';
    const need=TYPES[type].cost-this.left-TYPES[this.plan[i]].cost;
    return need>0?'Need '+need+' more salvage.':'';
  }
  equip(i,type) {
    if(this.costError(i,type))return false;
    this.plan[i]=type;
    return true;
  }
  toggleAuto(){
    if(this.mode!=='plan' || this.shield || this.boss)return false;
    if(!this.autoOwned){
      if(this.left<TUNE.autoCost)return false;
      this.autoOwned=true;
    }
    this.auto=!this.auto;
    return true;
  }
  // All planner changes are atomic. A failed edit leaves the plan, refund,
  // retry snapshot and remaining budget alone.
  checkPath(i,route,other=-1) {
    if(this.mode!=='plan' || !this.paths[i] || !route ||
      (route.kind===CUSTOM?!route.trace:!routes[route.kind]))return {error:'Invalid path.'};
    const paths=this.paths.slice();
    if(other>=0)paths[other]=paths[i];
    paths[i]={...route};
    if(drawings(paths)>TUNE.drawLimit)return {error:'Three drawn wings max. Free one by choosing a preset.'};
    if(drawings(paths)-drawings(this.paths)>this.left)return {error:'A drawn wing needs 1 salvage. Choose a free route or trade for Scouts.'};
    const conflict=repeatAt(paths,i,route);
    const pair=repeatAt(paths,i,mirror(route));
    if(conflict>=0)return {error:pair<0?'Wing '+(conflict+1)+' already flies this route. Try its mirror.':
      'Both directions of this path are taken. Draw a different shape.'};
    if(paths.some((q,j)=>j!==i && retraced(route,q)))return {error:'That retraces a route backwards. Mirror it or draw a new shape.'};
    if(!validPaths(paths))return {error:'Only one mirrored pair can share a pattern.'};
    if(route.kind===CUSTOM){
      // Matching flights share an identifier even after a swap or retry.
      const free=letter=>letter && !paths.some((q,j)=>j!==i && q.letter===letter);
      if(pair>=0 && paths[pair].kind===CUSTOM)paths[i]=mirror(paths[pair]);
      else paths[i].letter=[route.letter,this.paths[i].letter,...'ABC'].find(free);
    }
    return {paths,other};
  }
  setPath(i,route,other=-1) {
    const change=this.checkPath(i,route,other);
    if(!change.error)this.paths=change.paths;
    return change;
  }
  choosePreset(i,kind) {
    const {route,other}=presetAction(this.paths,i,kind);
    return this.setPath(i,route,other);
  }
  flipPath(i) {
    const route=mirror(this.paths[i]);
    return this.setPath(i,route,repeatAt(this.paths,i,route));
  }
  snapshot(){
    const {sector,wave,lives,bank,plan,paths,autoOwned,auto,stats}=this;
    return {sector,wave,lives,bank,plan:plan.slice(),paths:paths.slice(),saved:powers(this.p),
      autoOwned,auto,stats:{...stats},drill:this.drill,battery:this.battery.slice()};
  }
  rehearse(sector=FINAL,wave=1){
    if(!SECTORS[sector]||!mission(sector,wave))return false;
    this.restart();
    const boss=sector===FINAL;
    const m=mission(sector,wave);
    this.prepare({...this.snapshot(),sector,wave,drill:true,bank:sector?[0,9,15,20,23,0][sector]:2,
      autoOwned:sector>=2&&!boss,auto:sector>=2&&!boss,
      plan:[[],['F'],['S','T','F'],['S','T','F','H'],['F','S','H','T','F'],[]][sector],
      saved:{power:[0,4,9,12,15,15][sector],side:sector>=2?1:0,hp:sector>=2?2:0,plate:false},
      stats:{...this.stats,survivors:boss?30:sector*6,waves:m.issue-1}});
    return true;
  }
  launch() {
    if(this.mode!=='plan')return false;
    if(this.boss){this.last=this.snapshot();this.mode='fight';return true;}
    if(this.left<0 || !validPaths(this.paths) ||
        this.plan.some(k=>!this.zone.tools.includes(k) || (k!=='S' && this.plan.filter(p=>p===k).length>TUNE.maxType)))return false;
    this.last=this.snapshot();
    this.fleet=makeFleet(this.plan,this.sector,this.wave,this.paths);
    this.fly(false);this.mode='fight';
    return true;
  }
  retry() {
    if(!this.last)return false;
    this.prepare(this.last);
    return true;
  }
  finish() {
    if(this.mode!=='fight')return false;
    this.settleMisses();
    const {sector,wave,hits,blocks,kills,passed,volleys,focused,escortLosses,near,fired,boss}=this;
    this.over=!this.lives || !!boss;
    const reward=this.over || (sector===FINAL-1 && wave===this.zone.waves)?0:this.reward;
    // Ships in reserve never left the hangar. At a mid-wave victory, count
    // those already in the air and those that completed their flight.
    const launched=this.fleet.filter(s=>s.age>=0).length;
    const survivors=launched-kills,miss=this.closestMiss,hit=this.lastHit;
    const stats=this.stats;
    if(!boss)stats.waves++;
    stats.volleys+=volleys;stats.shield+=blocks;stats.partners+=escortLosses;
    stats.focused+=focused;stats.fired+=fired;stats.near+=near;
    stats.survivors+=survivors;stats.fallen+=kills;
    if(this.m.grid)stats.bypassed+=this.bypass;
    stats.sites+=this.fortsLost;stats.bursts+=this.bursts;
    if(hit)stats.lastHit=hit;
    if(miss && (!stats.closest || miss.gap<stats.closest.gap))stats.closest=miss;
    this.summary={sector,wave,hits,blocks,kills,passed,launched,survivors,volleys,focused,
      reward,miss,hit,near,fired,escortLosses,bursts:this.bursts,bypass:this.bypass,fortsLost:this.fortsLost,
      goalProgress:this.goalProgress,firstLost:this.firstLost,seconds:this.tick/60,
      shieldWing:blocks?this.shieldByWing.indexOf(Math.max(...this.shieldByWing)):-1};
    this.bank+=reward;
    this.shots=[];this.rounds=[];this.drops=[];this.order=null;
    // The press is a real stop. No fleet or launch action exists until acknowledged.
    this.mode='recap';return true;
  }
  advance(){
    if(this.mode!=='recap' || this.over)return false;
    const next=this.wave===this.zone.waves;
    this.prepare({...this.snapshot(),battery:undefined,sector:this.sector+Number(next),
      wave:next?1:this.wave+1,summary:this.summary});
    return true;
  }
  // One press orders a synchronized volley. A small input buffer catches a
  // slightly early tap. No shots are banked while the field is empty.
  requestFire(target=null) {
    if(this.mode!=='fight' || this.freeze || this.order || !this.active.length)return false;
    const aimed=target!==null;
    if(aimed && (!Number.isFinite(target) || !this.canFocus))return false;
    if((aimed?this.focusClock:this.volleyClock)>7)return false;
    this.order={aimed,x:aimed?inside(target):null};
    return true;
  }
  shoot(s,action){
    const gun=TYPES[s.type];
    let angles=[0];
    if(action==='focus'){
      // Small offsets turn the converging volley into a narrow crossing net.
      const lane=inside(this.order.x+[0,-18,18][s.member]);
      angles=[Math.atan2(lane-s.x,s.y-9-this.p.y)];
    }else if(s.type==='T')angles=[Math.atan2(this.p.x-s.x,s.y-9-this.p.y)];
    else if(s.type==='F')angles=[-.34,0,.34];
    for(const angle of angles){
      const speed=action==='focus'?300:gun.speed;
      this.fired++;
      this.shots.push({type:s.type,wing:s.wing,x:s.x,y:s.y-9,sx:s.x,sy:s.y,
        vx:speed*Math.sin(angle),vy:-speed*Math.cos(angle),r:gun.radius,split:s.type==='H' && action!=='focus'?Math.max(9,Math.floor((s.y-this.p.y)*.15)):0,focus:action==='focus'});
    }
    if(action==='volley' && (s.type==='T'||s.type==='S'))s.echo=s.type==='S'?10:16;
    s.flash=this.tick;
  }
  weapons(){
    if(this.volleyClock)this.volleyClock--;
    if(this.focusClock)this.focusClock--;
    const active=this.active;
    if(!active.length){this.order=null;return;}
    for(const s of active){
      if(s.echo && --s.echo===0)this.shoot(s,'echo');
      if(this.auto && s.type==='S' && s.age>=s.nextAuto){
        s.nextAuto=s.age+TUNE.scoutAuto;this.shoot(s,'auto');
        this.events.push({kind:'auto',x:s.x,y:s.y});
      }
    }
    if(!this.order)return;
    const {aimed,x}=this.order;
    if(aimed?this.focusClock:this.volleyClock)return;
    for(const s of active)this.shoot(s,aimed?'focus':'volley');
    if(aimed){this.focusClock=TUNE.focusGap;this.focused++;}
    else{this.volleyClock=this.overdrive?Math.round(TUNE.salvoGap*.5):TUNE.salvoGap;this.volleys++;}
    this.events.push({kind:aimed?'focus':'volley',x,y:this.p.y,count:active.length});
    this.order=null;
  }
  fly(retire=true) {
    for(const s of this.fleet) {
      if(!s.live)continue;
      s.age=this.tick-s.start;
      if(s.age<0)continue;
      const next=position(s.wing,s.member,s.age,s.route);
      s.dx=next.x-s.x; s.dy=next.y-s.y;
      s.x=next.x; s.y=next.y;
      s.active=s.y<=H+10 && s.x>=-9 && s.x<=W+9;
      if(retire && (s.age>=PATH_TICKS+s.delay || (s.age>390 && !s.active))){
        s.live=s.active=false;this.passed++;
      }
    }
  }
  movePilot() {
    const p=this.p;
    if(!p.think){
      if(this.boss)this.pilotVsArk();
      else {
        steer(p,this.mounts.length?this.fleet.concat(this.mounts.filter(g=>g.y>p.y+24)):this.fleet,this.drops,this.shots);
        if(this.sector>=1)p.think=6;
      }
    }
    p.think--;
    p.vx+=clamp(p.want-p.vx,-TUNE.accel/60,TUNE.accel/60);
    p.x=inside(p.x+p.vx/60);
    if(p.x<=19 || p.x>=W-19) {p.dir=p.x<=19?1:-1;p.vx=0;}
    else if(Math.abs(p.vx)>10)p.dir=Math.sign(p.vx);
    const depth=66+Math.sin(this.tick/56)*13+Math.sin(this.tick/19)*4;
    p.vy=(depth-p.y)*6; p.y+=p.vy/60;
    if(--p.clock<=0 && (this.boss || this.remaining || this.groundLeft)) {
      const gun=GUNS[p.level];
      for(const offset of gun.barrels)this.rounds.push({x:p.x+offset,y:p.y+13});
      p.clock=gun.cooldown;
      this.events.push({kind:'gun',x:p.x,y:p.y});
    }
    if(p.partner){
      const w=p.partner;
      if(p.x<55)w.side=1;
      if(p.x>W-55)w.side=-1;
      // Tuck under the fuselage on a side change instead of jumping across.
      w.dx=clamp((p.x+w.side*39-w.x)*.24,-6,6);
      const depth=18+Math.max(0,23-Math.abs(p.x-w.x))*.6;
      w.dy=(p.y+depth-w.y)*.27;
      w.x+=w.dx;w.y+=w.dy;
      if(--w.clock<=0 && (this.boss || this.remaining || this.groundLeft)) {
        this.rounds.push({x:w.x,y:w.y+9,partner:true});
        w.clock=TUNE.partnerCooldown;
        this.events.push({kind:'support',x:w.x,y:w.y});
      }
    }
  }
  fireDown() {
    // Each round stays on its own x coordinate, even after the pilot changes course.
    const dy=TUNE.gunSpeed/60;
    for(const b of this.rounds) {
      b.y+=dy;
      let target=null;
      for(const s of this.fleet) {
        if(!s.active || !s.live || s.y>H || Math.abs(s.x-b.x)>15)continue;
        if(closest(b.x-s.x+s.dx,b.y-s.y+s.dy-dy,-s.dx,dy-s.dy)>11*11)continue;
        if(!target || s.y<target.y)target=s;
      }
      for(const g of this.mounts){
        if(!g.active || !g.live || g.y<this.p.y || (target && target.y<=g.y))continue;
        if(closest(b.x-g.x+g.dx,b.y-g.y+g.dy-dy,-g.dx,dy-g.dy)<19**2)target=g;
      }
      if(!target)continue;
      b.spent=true;
      if(target.k){
        target.flash=6;
        if(--target.hp===0){
          target.active=target.live=target.ready=false;this.fortsLost++;
          this.events.push({kind:'wreck',x:target.x,y:target.y,type:'gun'+target.k});
          if(this.m.plate && !this.p.plate && !this.drops.some(d=>d.plate))
            this.drops.push({x:target.x,y:target.y,plate:true});
        }else this.events.push({kind:'armor',x:target.x,y:target.y});
        continue;
      }
      if(--target.hp){this.events.push({kind:'armor',x:target.x,y:target.y});continue;}
      const {x,y,type}=target;
      target.live=target.active=false;
      if(!this.kills)this.firstLost={wing:target.wing,member:target.member,type};
      this.kills++;
      this.events.push({kind:'kill',x,y,type});
      // Sparse Scout drops keep the opening readable. Losing expensive
      // attack wings feeds the same pilot more power for later waves.
      const backup=!this.shield && ((type==='T' && !target.member) || this.kills===8);
      if(backup && !this.p.partner && !this.drops.some(d=>d.wing)){
        this.drops.push({x,y,wing:true});
      }else if(this.p.level<GUNS.length-1 && (type!=='S' || this.kills%3===0)){
        this.drops.push({x,y,value:type==='S'?1:type==='H'?3:2});
      }
    }
    this.rounds=this.rounds.filter(b=>!b.spent && b.y<H+12);
  }
  collect() {
    const p=this.p;
    for(const d of this.drops) {
      d.y-=TUNE.pickupSpeed/60;
      if(Math.hypot(d.x-p.x,d.y-p.y)>=TUNE.collect)continue;
      if(d.plate){
        d.spent=true;p.plate=true;this.events.push({kind:'guard',x:p.x,y:p.y});
      }else if(d.wing && !p.partner){
        d.spent=true; this.collected++;this.escorts++;
        p.partner=wingman(p,p.x<W/2?1:-1);
        this.events.push({kind:'join',x:p.partner.x,y:p.partner.y});
      }else if(!d.wing && p.level<GUNS.length-1){
        d.spent=true; this.collected++;
        p.power=Math.min(GUNS[GUNS.length-1].need,p.power+d.value);
        const old=p.level;
        while(GUNS[p.level+1] && p.power>=GUNS[p.level+1].need)p.level++;
        if(p.level!==old){
          this.peak=Math.max(this.peak,p.level);p.clock=Math.min(p.clock,5);
          this.events.push({kind:'upgrade',x:p.x,y:p.y,level:p.level});
        }else this.events.push({kind:'pickup',x:p.x,y:p.y});
      }
    }
    this.drops=this.drops.filter(d=>!d.spent && d.y>-12 && (d.plate?!p.plate:d.wing?!p.partner:p.level<GUNS.length-1));
  }
  // End each shot once. A graze followed by a direct hit, or several
  // frames skimming the same target, must never inflate the press figures.
  graze(b,gap) {
    if(gap>0 && gap<=TUNE.radius*2 && (b.gap===undefined || gap<b.gap))b.gap=gap;
  }
  retire(b) {
    if(!b || b.gap===undefined || b.scored)return;
    b.scored=true;this.near++;
    if(!this.closestMiss || b.gap<this.closestMiss.gap){
      this.closestMiss={gap:b.gap,sector:this.sector,wing:b.wing,type:b.type};
    }
  }
  settleMisses(){
    for(const b of this.shots)this.retire(b);
    if(this.boss)this.retire(this.boss.ray);
  }
  strike(b) {
    const p=this.p;
    b.scored=true;
    this.hit=b;this.hits++;this.lives--;this.freeze=TUNE.pause;
    this.lastHit={sector:this.sector,wing:b.wing,type:b.type};
    this.events.push({kind:'hit',x:p.x,y:p.y});
    p.level=p.power=0;p.partner=null;p.plate=false;
  }
  steerArk(x,dir=0){
    if(!this.boss || this.mode!=='fight' || !Number.isFinite(x))return;
    this.boss.goal=clamp(x,BOSS.edge,W-BOSS.edge);
    this.boss.dir=clamp(dir,-1,1);
  }
  ignite(){
    const a=this.boss;
    if(!a || this.mode!=='fight' || this.freeze || a.cool || a.charge || a.burn || !a.hp)return false;
    a.charge=BOSS.charge;a.cool=(a.open?BOSS.hotCooldown:BOSS.cooldown)-Math.min(this.gridBonus,10)*7;
    return true;
  }
  moveArk(){
    const a=this.boss;
    if(a.dir)this.steerArk(a.x+a.dir*14,a.dir);
    const dx=clamp(a.goal-a.x,-BOSS.speed/60,BOSS.speed/60);
    a.vx=dx*60;a.x+=dx;
    if(a.flash)a.flash--;
    if(a.cool)a.cool--;
    if(a.charge===BOSS.charge)this.events.push({kind:'prime'});
    if(a.charge && !--a.charge){
      a.burn=BOSS.burn;a.lasers++;this.fired++;
      a.ray={type:'L',wing:-1,x:a.x,y:this.p.y,sx:a.x,sy:a.y-41};
      this.events.push({kind:'beam',x:a.x,y:a.y-41});
    }
    if(--a.pulse<=0){
      a.pulse=a.open?BOSS.hotGap:BOSS.gap;
      this.volleys++;a.beat++;
      this.events.push({kind:'barrage',x:a.x,y:a.y});
      for(const side of [-1,1]){
        const x=a.x+side*63,y=a.y-18;
        const center=Math.atan2(this.p.x-x,y-this.p.y)+side*Math.sin(a.beat*1.91)*.13;
        const n=a.open?3:2;
        for(let i=-n;i<=n;i++){
          const angle=center+i*(a.open?.158:.19),speed=150+Math.cos(i*1.15)*12;
          this.shots.push({type:'B',wing:-1,x,y,sx:x,sy:y,vx:Math.sin(angle)*speed,
            vy:-Math.cos(angle)*speed,r:3.65});
          this.fired++;
        }
      }
    }
  }
  pilotVsArk(){
    const a=this.boss,p=this.p;
    // Approach a battery between attacks. Break off when the lens lights.
    const offset=44*Math.sin(this.tick/103)+31*Math.sin(this.tick/47);
    const led=a.x+a.vx*.81;
    const lane=led<BOSS.edge?2*BOSS.edge-led:led>W-BOSS.edge?2*(W-BOSS.edge)-led:led;
    const target={active:true,live:true,x:inside(lane+offset),y:a.y,dx:0};
    steer(p,[target],this.drops,this.shots);
    p.think=5;
    if((a.burn || (a.charge && a.charge<=15)) && Math.abs(p.x-a.x)<50){
      const side=Math.sign(p.x-a.x) || p.dir;
      const risk=side*(p.x-a.x)+side*(p.vx-a.vx)*.18;
      if(risk<28)p.want=side*TUNE.speed;
      p.think=4;
    }
  }
  raycast(){
    const a=this.boss,p=this.p;
    if(!a.burn || this.hit)return;
    const b=a.ray;
    b.sx=b.x=a.x;b.y=p.y;
    if(p.partner && Math.abs(p.partner.x-a.x)<=BOSS.radius+7){
      this.events.push({kind:'lost',x:p.partner.x,y:p.partner.y,wing:-1});
      this.escortLosses++;p.partner=null;
    }
    const gap=Math.abs(p.x-a.x)-BOSS.radius-TUNE.radius;
    if(gap<=0 && p.plate){p.plate=false;this.events.push({kind:'shatter',x:p.x,y:p.y});a.burn=1;b.scored=true;}
    else if(gap<=0){this.strike(b);a.rayHits++;}
    else this.graze(b,gap);
    if(!--a.burn){this.retire(b);a.ray=null;}
  }
  attackArk(){
    const a=this.boss;
    for(const b of this.rounds){
      b.y+=TUNE.gunSpeed/60;
      const dx=Math.abs(b.x-a.x);
      const top=a.y-(dx<18?36:dx<38?19:dx<55?7:dx<70?15:0);
      if(b.y<top || b.y>a.y+25 || dx>BOSS.armor)continue;
      b.spent=true;a.flash=5;a.hp=Math.max(0,a.hp-1);
      this.events.push({kind:'armor',x:b.x,y:b.y});
      if(!a.hp)break;
      if(!a.open && a.hp*2<=a.max){
        a.open=true;a.pulse=Math.min(a.pulse,21);a.cool=Math.min(a.cool,120);
        this.events.push({kind:'open',x:a.x,y:a.y});
      }
      if((a.max-a.hp)%5===0 && this.p.level<3){
        this.drops.push({x:b.x,y:b.y,value:2});
      }
    }
    this.rounds=this.rounds.filter(b=>!b.spent && b.y<H+12);
    if(!a.hp){
      this.events.push({kind:'breach',x:a.x,y:a.y});
      this.freeze=68;a.burn=a.charge=0;
    }
  }
  fireUp(oldX,oldY,preview=false) {
    const p=this.p,survivors=[];
    for(const b of this.shots) {
      if(b.homing>0){
        b.homing--;const speed=Math.hypot(b.vx,b.vy);
        const desired=Math.atan2(p.x-b.x,b.y-p.y),angle=Math.atan2(b.vx,-b.vy);
        const turn=angle+clamp(desired-angle,-.041,.041);b.vx=speed*Math.sin(turn);b.vy=-speed*Math.cos(turn);
      }
      if(b.split>0 && --b.split===0 && b.y>p.y+30){
        for(const a of [-.38,.38]){
          survivors.push({...b,vx:205*Math.sin(a),vy:-205*Math.cos(a),r:3.3,split:0});
          this.fired++;
        }
        b.r=3.5;this.events.push({kind:'split',x:b.x,y:b.y});
      }
      const wind=this.m.wind&&!b.focus&&b.wing>=0?this.m.wind*Math.sin((this.tick+b.y*.3)/101):0;
      const dx=(b.vx+wind)/60,dy=b.vy/60;
      const w=p.partner;
      const pilotDist=closest(b.x-oldX,b.y-oldY,dx+oldX-p.x,dy+oldY-p.y);
      const partnerDist=w?closest(b.x-w.x+w.dx,b.y-w.y+w.dy,dx-w.dx,dy-w.dy):Infinity;
      b.x+=dx;b.y+=dy;
      if(!preview && !this.hit) {
        if(w && partnerDist<=(b.r+7)**2 && partnerDist<pilotDist){
          if(--w.hp===0){
            this.events.push({kind:'lost',x:w.x,y:w.y,wing:b.wing});
            this.escortLosses++;p.partner=null;
          }else this.events.push({kind:'crack',x:w.x,y:w.y});
          continue;
        }
        if(this.shield && pilotDist<=(b.r+TUNE.shieldRadius)**2){
          this.blocks++;this.shieldByWing[b.wing]++;this.events.push({kind:'block',x:b.x,y:b.y,wing:b.wing});
          continue;
        }
        if(!this.shield && pilotDist<=(b.r+TUNE.radius)**2){
          if(p.plate){p.plate=false;this.events.push({kind:'shatter',x:p.x,y:p.y});continue;}
          this.strike(b);continue;
        }
        const radius=b.r+(this.shield?TUNE.shieldRadius:TUNE.radius);
        if(pilotDist<=(radius+TUNE.radius*2)**2)this.graze(b,Math.sqrt(pilotDist)-radius);
      }
      if(b.x>=-10 && b.x<=W+10 && b.y>=-10 && b.y<=H+12)survivors.push(b);
      else if(!preview)this.retire(b);
    }
    this.shots=survivors;
  }
  step() {
    this.events=[];
    if(this.mode!=='fight')return;
    if(this.exit){
      // Earth outruns the camera only after every threatening shot has resolved.
      // Do not award salvage, collect power or advance a cooldown during the flyby.
      if(++this.exit>=EXIT_TICKS)this.finish();
      return;
    }
    if(this.freeze) {
      if(--this.freeze)return;
      this.settleMisses();
      this.shots=[];this.rounds=[];this.drops=[];this.order=null;
      if(this.boss){
        this.boss.burn=this.boss.charge=0;this.boss.ray=null;
        if(!this.boss.hp){this.finish();return;}
      }
      if(this.lives){this.p=pilot();if(!this.boss)this.p.plate=true;}
      this.hit=null;
    } else {
      const {x,y}=this.p;
      if(this.boss)this.moveArk();
      else {this.fly();this.groundStep();this.weapons();}
      this.movePilot();
      if(this.boss)this.attackArk();else this.fireDown();
      if(!this.freeze){
        this.collect();this.fireUp(x,y);
        if(this.boss)this.raycast();
      }
      this.tick++;
    }
    if(!this.freeze&&!this.lives){this.finish();return;}
    if(!this.freeze&&!this.boss&&!this.remaining&&!this.groundLeft&&!this.shots.length&&!this.drops.length){
      this.exit=1;this.rounds=[];this.order=null;this.events.push({kind:'crossed'});
    }
  }
}
