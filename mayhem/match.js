/* Pool Soccer Mayhem. The simulation is independent of drawing and input. */
(function (root) {
'use strict';
const heroes = [
 ['Rexton','Rocket Rush','Blast through two blockers!','R','#ff7321'],
 ['Bevin','Thunder Lock','Zap two guards aside and stun them!','B','#44eaff'],
 ['Rex Rampage','Meteor Stomp','Blast rivals away from the ball!','X','#aeff27'],
 ['Captain Nova','Star Shield','Stops one ball. Recharges after the block!','N','#ea65ff'],
 ['King Jam','Royal Dunk','Hit forward. Carry it down a clear lane!','K','#ffb82c'],
 ['Trey Buckets','Three Pointer','Lob the ball over a whole crowd!','3','#28f1cd'],
 ['Scratch McButts','Magic Curve','Bend the ball toward an open corner!','S','#ef89ff'],
 ['Chomper','Tidal Wave','Sweep rivals to the sidelines!','C','#2fcdff']
].map(([name,power,tip,letter,tint])=>({name,power,tip,letter,tint}));
const lastHeroes=[
 ['Rocket Rush','Smash through rivals without slowing down!'],
 ['Chain Lightning','Hit one rival to zap two more nearby!'],
 ['Meteor Stomp','When you stop, blast nearby rivals away!'],
 ['Star Shield','Protect your whole team for one enemy turn!'],
 ['Slam Dunk','Launch the first rival toward the closer goal!'],
 ['Three Pointer','Fire a fan of pucks. Fewer left? Bigger hits!'],
 ['Magic Curve','Bend the first rival toward the closer goal!'],
 ['Feeding Frenzy','Chomp the first rival you hit. Instant KO!']
].map(([power,tip],i)=>({...heroes[i],power,tip}));
const balls = [
 ['Classic','Normal speed and bounce.','#ffffff'],
 ['Fireball','Send pucks flying in flames!','#ff6227'],
 ['Ice Ball','Freeze the first puck. Bump to thaw!','#84faff'],
 ['Lightning','Hit a puck to start a zap chain!','#ffec32'],
 ['Rainbow','Speed up with each bounce!','#ff77dc'],
 ['Ghost','Borrow a rival for your next shot!','#dbcaff'],
 ['Black Hole','Drag pucks in your trail!','#bb66ff'],
 ['Basketball','Big wall bounces!','#ff922f'],
 ['Bomb Ball','Every third shot blasts nearby pucks!','#ffab30'],
 ['Bubblegum Ball','Stick to a rival. Bump to pop!','#ff73b8'],
 ['Chicken Ball','Bank to hatch up to three runners!','#ffda41'],
 ['Wrecking Ball','Twice the size. Plow through defenders!','#a5cbef']
].map(([name,tip,color])=>({name,tip,color}));
const modes={
 classic:['Classic','Regular soccer balls. Add your own twists!','circle-play'],
 mayhem:['Mayhem','Pick a power ball or shuffle after each goal.','zap'],
 tour:['World Tour','New stadium and ball after goals. First to five!','orbit'],
 last:['Last Puck Standing','Sink all five rivals in either goal. Your own pucks bounce back.','target']
};
// Also accept the original single-choice modes from saved Arcade runs.
function normalize(o){
 const previous=o.mode,mode=['classic','mayhem','tour','last'].includes(previous)?previous:o.mayhem?'mayhem':'classic';
 return {...o,mode,mayhem:mode!=='classic',tag:!!o.tag||previous==='tag',
  ko:mode==='last'||!!o.ko||previous==='ko',
  double:mode!=='last'&&(!!o.double||previous==='double'),
  supers:o.supers==null?mode!=='classic':!!o.supers,
  ball:previous==='double'?1:o.ball||0,second:previous==='double'?2:o.second==null?2:o.second,
  to:mode==='tour'?5:o.to}
}
const medals=[
 ['Speed Demon','Hit the ball and fire up a turbo rail in one turn.','zap'],
 ['Live Wire','Trigger the electric fence on your turn.','zap'],
 ['Dino Rider','Get the stomp to launch a rival on your turn.','target'],
 ['Portal Pro','Send the ball through a portal and score in one turn.','orbit'],
 ['Hill Hero','Hold the center when your shot settles.','crown'],
 ['Air Ace','Launch the ball off a jump pad on your turn.','sparkles'],
 ['Fowl Play','Get the coop chickens to bump a rival.','star'],
 ['Shark Attack','Bank the ball off a side rail and score in one turn.','circle-play']
].map(([name,tip,icon])=>({name,tip,icon}));
// Match points are a separate contest. No influence on turns, powers or the score.
const awards=Object.freeze({
 goals:{title:'Goals',label:'Goal',pts:100},
 shots:{title:'On target',label:'On target',pts:30},
 saves:{title:'Saves',label:'Save',pts:100},
 tackles:{title:'Tackles',label:'Tackle',pts:50},
 banks:{title:'Bank goals',label:'Bank goal',pts:50},
 portals:{title:'Portal Pro',label:'Portal Pro',pts:50},
 hits:{title:'Ball hits',label:'Ball hit',pts:10}
});
const survivalAwards={
 rounds:{title:'Rounds won',label:'Round',pts:100},
 kos:{title:'Knockouts',label:'KO',pts:50},
 combos:{title:'Multi KOs',label:'Multi KO',pts:50},
 duels:{title:'Rivals hit',label:'Contact',pts:10},
 comebacks:{title:'Last stands',label:'Last stand',pts:100},
 blocks:{title:'Shield saves',label:'Saved',pts:30}
};
function sheet(){return {rounds:0,kos:0,combos:0,duels:0,comebacks:0,blocks:0,goals:0,shots:0,saves:0,tackles:0,banks:0,portals:0,hits:0,points:0,turns:0}}
const W=500,H=284,G=121,R=28,S=20,STEP=1/180,MAX=144,CELEBRATE=2.26;
const norm=Math.hypot,abs=Math.abs,sign=Math.sign;
const PAD_SPEED=115,PUCK_DRAG=2.14,BALL_DRAG=1,ROLL=76,BALL_HIT=1.99;
function launchSpeed(d,power){return (130+Math.min(d/MAX,1)*1720)*(power===0?1.39:1)}
const ROCKET_BOOST=1.19,FIRE_BOOST=1.45,IRON_SPEED=.90,IRON_KEEP=.95;
// Only soften iron on the driving strike. Deflections still see its real mass.
const launchShare=(mass,b)=>b.type===11?IRON_SPEED*mass/(mass+1.52):mass/(mass+b.m);
function alongRay(p,nx,ny,obj,r){
 const x=obj.x-p.x,y=obj.y-p.y,proj=x*nx+y*ny,off=x*ny-y*nx;
 if(proj<=0||abs(off)>r)return Infinity;
 return Math.max(0,proj-Math.sqrt(r*r-off*off))
}
function body(x,y,team,id) {
 return {x,y,team,id,vx:0,vy:0,h:0,r:team===2?S:R,m:team===2?1.52:2,spin:0,ice:false}
}
// One half of the pitch. Mirroring gives both captains the same lanes.
// Keep the original exactly as it was, including piece IDs.
const formations=[
 {name:'Classic',spots:[[436,0],[323,-154],[323,154],[180,-78],[180,78]]},
 {name:'Front three',spots:[[436,0],[310,0],[132,0],[88,-92],[88,92]]},
 {name:'Diamond',spots:[[436,0],[314,0],[154,0],[230,-158],[230,158]]},
 {name:'Deep wings',spots:[[436,0],[305,-175],[305,175],[248,-90],[248,90]]},
 {name:'Twin guards',spots:[[442,-58],[442,58],[180,-90],[180,90],[125,0]]},
 {name:'Wide attack',spots:[[436,0],[330,-102],[330,102],[158,-158],[158,158]]}
];
// Four portal pairs per formation. The second portal is reflected through center.
const portalPairs=[
 [[112,148],[264,-92],[0,174],[280,80]],
 [[120,172],[260,-116],[0,174],[295,106]],
 [[112,148],[284,-92],[0,174],[295,106]],
 [[112,148],[220,-172],[0,174],[336,92]],
 [[112,148],[260,-120],[0,174],[295,106]],
 [[76,132],[244,-116],[0,174],[244,104]]
];
class Kickoffs {
 constructor(){this.left=[];this.last=-1}
 next(){
  if(!this.left.length)this.left=formations.map((_,i)=>i);
  // This also prevents a repeat across a bag boundary or one-goal rematch.
  const choices=this.left.filter(i=>i!==this.last);
  this.last=choices[Math.floor(Math.random()*choices.length)];
  this.left.splice(this.left.indexOf(this.last),1);
  return this.last
 }
}
function lineup(index=0){
 const out=[],positions=formations[index].spots;
 for(let k=0;k<2;k++) {
  positions.forEach(([x,y],i)=>out.push(body(k?x:-x,y,k,i+k*5)));
 }
 out.push(body(0,0,2,10));
 return out
}
function limit(p,cap){
 const v=norm(p.vx,p.vy);
 if(v>cap){p.vx*=cap/v;p.vy*=cap/v}
}
const grounds={
 1:{name:'Electric Fence',tip:'Hit a live rail to zap nearby pucks!',span:120},
 2:{name:'Dino Crossing',tip:'Watch the footprint. Stomp incoming!',radius:112,delay:.62},
 3:{name:'Wormholes',tip:'In one portal, out the other!',radius:46},
 4:{name:'King of the Hill',tip:'Hold center for +20 Super!',classic:'Hold center for +20 points!',radius:88},
 5:{name:'Jump Pads',tip:'Hit a pad to jump over defenders!',radius:49,pads:[{x:-72,y:178},{x:72,y:-178}]},
 0:{name:'Turbo Rails',tip:'Bank off orange rails for speed!',start:115,end:350},
 6:{name:'Chicken Run',tip:'Hit a coop to send chickens across!',width:86,duration:.96,spread:t=>32+49*Math.sin(Math.PI*t)},
 7:{name:'Shallow Water',tip:'Pucks slide farther. The ball slows down.',puck:1.56,ball:1.15}
};
// A full deck is dealt before a repeat. A new deck cannot start on
// the same draw, even in a nine-kickoff World Tour.
function drawBag(bag,first,end,last){
 if(!bag.some(n=>n!==last)){
  bag.length=0;for(let i=first;i<end;i++)bag.push(i)
 }
 const choices=bag.filter(n=>n!==last),id=choices[Math.floor(Math.random()*choices.length)];
 bag.splice(bag.indexOf(id),1);return id
}
class Match {
 constructor(options,send=()=>{},kickoffs=new Kickoffs()){
  this.kickoffs=kickoffs;
  this.opt=normalize({...options,picks:options.picks.slice()});
  this.mode=this.opt.mode;this.double=this.opt.double;this.ko=this.opt.ko;
  this.last=this.mode==='last';this.tagEnabled=this.opt.tag;
  this.squads=[options.picks.slice(),(options.bench||[]).slice()];
  this.dry=0;this.mouth=G;
  if(this.mode==='tour')this.opt.ball=this.opt.second=0;
  this.appearances=[heroes.map(()=>0),heroes.map(()=>0)];
  this.parks=[];this.medals=[[],[]];this.focus=10;this.fuse=3;
  this.send=send;this.score=[0,0];this.stats=[sheet(),sheet()];this.meters=[50,50];
  this.turn=options.first||0;this.phase='new';this.t=0;this.bag=[];
  this.ballType=-1;this.pieces=lineup();
  // A one-round Tag draft can render before the first kickoff.
  if(this.last)this.pieces.pop();else this.ball.type=0;
  this.ready=false;this.round=0;this.move=0;this.freezeCount=0;this.shields=[false,false];
 }
 // An on-target ball has to be going our way and actually have the range.
 // Integrate dv/dt = -drag*v - 76 using the current surface.
 threat(x,y,vx,vy,r=this.ball.r,b=this.ball){
  const dir=this.turn?-1:1,forward=vx*dir;
  if(forward<=0)return false;
  const dx=W-dir*x,d=norm(vx,vy);
  if(abs(y+vy*dx/forward)>G-r)return false;
  const drag=this.ballDrag(b);
  return dx<=(d-76/drag*Math.log1p(d*drag/76))/drag*forward/d
 }
 get dragBall(){return this.ballDrag(this.ball)}
 ballDrag(b){return (this.venue===7?grounds[7].ball:BALL_DRAG)*(b&&b.type===11?.72:1)}
 hasBall(n){return !this.last&&(this.ballType===n||this.double&&this.pieces[11]&&this.pieces[11].type===n)}
 earn(k){
  const id=this.venue;
  if(id<0||this.medals[k].includes(id))return;
  this.medals[k].push(id);
  this.send('medal',{team:k,id})
 }
 award(k,key,repeat=false){
  const s=this.shot,stats=this.stats[k],value=(awards[key]||survivalAwards[key]).pts;
  if(!repeat&&s.credit[key])return;
  s.credit[key]=true;stats[key]++;stats.points+=value;
  s.earned[k]+=value;
  this.send('points',{team:k,key,points:value,total:stats.points})
 }
 captain(k=this.turn){return (this.last?lastHeroes:heroes)[this.opt.picks[k]]}
 get gum(){return this.gums&&this.gums[0]||null}
 get hero(){return this.opt.picks[this.turn]}
 get ball(){return this.last?null:this.pieces[this.focus]}
 get subject(){
  if(!this.last)return this.ball;
  const s=this.shot;
  if(!s)return this.pieces[this.turn*5];
  const q=this.pieces[s.follow];
  return q&&!q.out?q:this.pieces[s.id]
 }
 left(k){return this.pieces.reduce((n,p)=>n+Number(p.team===k&&!p.out),0)}
 get finalPuck(){return this.last&&this.left(this.turn)===1}
 get clutch(){return this.score.every(n=>n>=this.opt.to-1)}
 get canPower(){return this.opt.supers&&!this.shields[this.turn]&&this.meters[this.turn]>=100&&this.phase==='aim'}
 phaseTo(p){this.t=0;this.phase=p;this.send('phase',p)}
 kickoff(){
  for(let k=0;k<2;k++)this.appearances[k][this.opt.picks[k]]++;
  this.round++;this.freezeCount=0;this.formation=this.kickoffs.next();
  this.pieces=lineup(this.formation);this.ready=false;this.replay=null;this.shot=null;this.cut=null;
  this.focus=10;this.gums=[];this.fuse=3;this.outMask=0;this.goalActor=null;
  if(this.last){
   this.pieces.pop();this.ballType=0;this.mouth=G;this.dry=0;this.shields=[false,false];this.played=false;
   this.aim();return
  }
  if(this.mode==='tour'){
   const prev=this.opt.host;
   if(this.round===1&&grounds[prev]){
    this.parks=heroes.map((_,i)=>i).filter(i=>i!==prev)
   }else this.opt.host=drawBag(this.parks,0,heroes.length,prev);
   this.played=false;this.send('stadium',this.opt.host)
  }
  const pick=(id,prev)=>!this.opt.mayhem?0:id>0?id:drawBag(this.bag,1,balls.length,prev);
  this.ballType=this.ball.type=pick(this.opt.ball,this.ballType);
  if(this.double){
   this.secondType=pick(this.opt.second,this.ballType);
   const y=this.hasBall(11)||this.secondType===11?46:32;
   this.ball.y=-y;this.pieces.push({...body(0,y,2,11),type:this.secondType})
  }
  for(const b of this.pieces)if(b.type===11){b.r=S*2;b.m=5.8}
  if(!this.opt.mayhem){this.aim();return}
  this.phaseTo(this.opt.ball>0||this.double&&this.mode!=='tour'?'reveal':'roll')
 }
 tag(k,index){
  if(this.phase!=='tag'||this.tagSide!==k||!(index===0||index===1)||!heroes[this.squads[index][k]])return false;
  this.opt.picks[k]=this.squads[index][k];
  this.send('tagged',k);
  if(k===this.turn){this.tagSide=1-k;this.phaseTo('tag')}else this.kickoff();
  return true
 }
 // Ownership is temporary for a haunted puck. Keep the original side on
 // the piece so that returning it never depends on the order of events.
 owner(p){return p.borrow==null?p.team:p.borrow}
 playable(p,k=this.turn){return !p.out&&!p.stuck&&this.owner(p)===k&&!p.ice&&!p.stun}
 thaw(p){
  if(!p.ice)return;
  p.ice=false;p.frozenAt=0;this.send('thaw',p)
 }
 ensureMove(k){
  let oldest=null,locked=null;
  for(const p of this.pieces){
   if(p.out||this.owner(p)!==k)continue;
   if(this.playable(p,k))return;
   if(p.ice&&(!oldest||p.frozenAt<oldest.frozenAt))oldest=p;
   if(p.stun)locked=p
  }
  if(oldest){this.thaw(oldest);oldest.stun=false}
  else if(locked)locked.stun=false;
  else if(this.gum)this.popGum(false,this.pieces.find(p=>p.stuck&&this.owner(p)===k));
  // A borrowed puck may be the only remaining survivor in Knockout.
  if(this.ko&&!this.pieces.some(p=>this.playable(p,k))){
   const p=this.pieces.find(p=>!p.out&&p.team===k);
   if(p){p.borrow=null;p.stun=false;this.thaw(p);if(p.stuck)this.popGum(false,p)}
  }
 }
 freeze(p){
  if(p.ice)return;
  p.ice=true;p.frozenAt=++this.freezeCount;p.vx=p.vy=0;
  this.send('ice',p);this.ensureMove(this.owner(p))
 }
 // Effects end on the specified player's shot, never on a wall-clock
 // timer. Skipping a replay, pausing and slow devices get the same rules.
 finishEffects(){
  for(const p of this.pieces){
   if(p.team===2)continue;
   p.m=2;
   if(p.stun&&this.owner(p)===this.turn)p.stun=false;
   if(p.borrow===this.turn&&p.borrowedAt<this.move){
    p.borrow=null;this.send('returned',p)
   }
  }
  this.ensureMove(1-this.turn)
 }
 borrow(p){
  if(this.pieces.filter(q=>this.playable(q,1-this.turn)).length<=1)return;
  p.borrow=this.turn;p.borrowedAt=this.move;p.stun=false;
  this.send('ghost',p)
 }
 aim(){this.marks=this.layout();this.ensureMove(this.turn);this.shot=null;this.ready=false;this.phaseTo('aim')}
 arm(){if(this.canPower)this.ready=!this.ready;return this.ready}
 nearest(x,y,reach){
  let best=null,d=reach;
  for(const p of this.pieces)if(this.playable(p)){
   const dist=norm(p.x-x,p.y-y);if(dist<d){d=dist;best=p}
  }
  return best
 }
 // Use the same target selection for the aiming preview and the shot.
 guards(){
  const x=this.turn?-W:W,rank=q=>norm(x-q.x,q.y);
  const list=this.pieces.filter(q=>this.playable(q,1-this.turn));
  list.sort((a,b)=>rank(a)-rank(b));
  return list.slice(0,Math.max(0,Math.min(2,list.length-1)))
 }
 // Layout is shared with the art.
 get venue(){return this.opt.effects&&grounds[this.opt.host]?this.opt.host:-1}
 // Lock the warning marks when a turn begins, including for CPU previews.
 layout(){
  const v=this.venue;
  if(v===1)return {offset:[220,0,-220,320,-320,0][this.move%6]};
  if(v===2){
   const index=[8,4,9,3,6,2,7,1][this.move%8];
   const target=this.pieces[index].out?this.pieces.find(p=>p.team===1-this.turn&&!p.out)||this.pieces[index]:this.pieces[index];
   return {x:Math.max(-346,Math.min(346,target.x)),y:Math.max(-166,Math.min(166,target.y))}
  }
  if(v===3){
   // Never spawn inside a puck. Use the opening spots, not current puck positions.
   const [x,y]=portalPairs[this.formation][(this.round-1)%4];
   return [{x:-x,y:-y},{x,y}]
  }
 }
 king(){
  let best=null,d=grounds[4].radius;
  for(const p of this.pieces)if(!p.out&&p.team!==2){
   const r=norm(p.x,p.y);
   if(r<d){best=p;d=r}
  }
  return best
 }
 pulse(at,radius,force,except,ball=false){
  for(const p of this.pieces){
   if(p.out||p===except||p.h>12||(!ball&&p.team===2))continue;
   const dx=p.x-at.x,dy=p.y-at.y,d=norm(dx,dy);
   if(d>=radius)continue;
   if(this.venue===2&&p.team===1-this.turn)this.earn(this.turn);
   this.thaw(p);
   const a=d?Math.atan2(dy,dx):p.id*2.4,f=force*(1-.58*d/radius);
   p.vx+=f*Math.cos(a);p.vy+=f*Math.sin(a);
   if(this.venue===1)this.send('bolt',{x:at.x,y:at.y,tx:p.x,ty:p.y})
  }
 }
 // Trace just the two straight legs of the guide. Step a scalar speed
 // at the solver's cadence so short pulls, grazing cuts and slow rolls
 // don't advertise a portal they cannot activate. Never change the board.
 portalHint(p,nx,ny,pull,first,distance){
  if(this.venue!==3||this.phase!=='aim'||pull<10)return null;
  const power=this.canPower&&this.ready?this.hero:-1;
  // Stomp, Thunder Lock and Tidal Wave move defenders before contact.
  // Leave the exit unmarked when those supers are changing the lane.
  if(power===1||power===2||power===7)return null;
  let obj=p,v=Math.min(2550,launchSpeed(pull,power)*(this.finalPuck?1.25:1));
  for(let leg=0;leg<2;leg++){
   const ball=leg===1,drag=ball?this.ballDrag(first):this.last?1.54:PUCK_DRAG;
   let entry=distance,from=-1;
   for(let j=0;j<2;j++){
    const a=this.marks[j],r=grounds[3].radius;
    const t=norm(obj.x-a.x,obj.y-a.y)<r?0:alongRay(obj,nx,ny,a,r);
    if(t<entry){entry=t;from=j}
   }
   if(from===-1&&(ball||!first||first.team!==2||power===4||power===5||power===6))return null;
   let travel=0;
   while(v>0&&travel<=entry){
    const speed=v;
    travel+=v*STEP;v=Math.max(0,v-STEP*(drag*v+ROLL));
    if(from!==-1){
     if(speed<PAD_SPEED)return null;
     if(travel>=entry){
      const a=this.marks[from];
      if(norm(obj.x+nx*travel-a.x,obj.y+ny*travel-a.y)>grounds[3].radius)return null;
      return {ball,exit:1-from,nx,ny,distance:entry}
     }
    }
   }
   if(travel<=entry||ball||from!==-1)return null;
   // Match the slight penetration on the first collision tick. This
   // matters for narrow cuts, since the guide uses ideal contact.
   const b=first,dx=b.x-p.x-nx*travel,dy=b.y-p.y-ny*travel,d=norm(dx,dy);
   if(!d||d>=p.r+b.r)return null;
   const bx=dx/d,by=dy/d,rel=v*(nx*bx+ny*by);
   if(rel<=0)return null;
   const mass=power===0?7:p.m,share=mass/(mass+b.m);
   v=BALL_HIT*rel*launchShare(mass,b);
   if(power===0)v*=ROCKET_BOOST;
   if(b.type===1)v*=FIRE_BOOST;
   v=Math.min(2450,v);
   const push=(p.r+b.r-d)*share;
   obj={x:b.x+bx*push,y:b.y+by*push};
   nx=bx;ny=by;
   distance=Math.min(366,(W-b.r-sign(nx)*obj.x)/(abs(nx)||.00001),(H-b.r-sign(ny)*obj.y)/(abs(ny)||.00001));
   for(const q of this.pieces)if(!q.out&&q!==p&&q!==b){
    distance=Math.min(distance,alongRay(obj,nx,ny,q,b.r+q.r))
   }
  }
  return null
 }
 pads(p){
  const s=this.shot;
  if(p.h>0||p.ice||s.usedPads[p.id]||norm(p.vx,p.vy)<PAD_SPEED)return;
  const pads=this.venue===3?this.marks:grounds[5].pads;
  for(let j=0;j<2;j++){
   const a=pads[j];
   if(norm(p.x-a.x,p.y-a.y)>grounds[this.venue].radius)continue;
   s.usedPads[p.id]=true;
   if(this.venue===3){
    const exit=pads[1-j];
    const x=exit.x+p.x-a.x,y=exit.y+p.y-a.y;
    s.warpMask=(s.warpMask||0)|(1<<p.id);
    if(!s.transitions)s.transitions=[];
    s.transitions.push({from:j,at:s.elapsed});
    this.send('warp',{x:p.x,y:p.y,tx:x,ty:y,from:j});
    p.x=x;p.y=y;s.contactFrame=true
   }else{
    p.flight=s.elapsed;p.h=1;
    if(p.team===2)this.earn(this.turn);
    this.send('spring',p)
   }
   break
  }
 }
 rail(p,side,impact){
  const s=this.shot,x=abs(p.x);
  if(this.venue===1&&p.team!==2&&impact>100&&!s.charged&&abs(p.x-side*this.marks.offset)<=grounds[1].span){
   s.charged=true;this.earn(this.turn);
   p.vy=-side*Math.max(1200,abs(p.vy)*1.35);limit(p,2300);
   this.pulse(p,210,950,p);
   this.send('fence',p)
  }else if(this.venue===0&&x>=grounds[0].start&&x<=grounds[0].end&&impact>95){
   const hits=s.boosts||(s.boosts=[]);
   if(hits[p.id]>=2)return;
   hits[p.id]=(hits[p.id]||0)+1;
   p.vx*=1.45;p.vy*=1.45;
   limit(p,p.team===2?2450:2550);
   this.send('turbo',{x:p.x,y:side*H})
  }else if(this.venue===6&&x<=grounds[6].width&&impact>60&&!s.flock){
   s.flock={start:s.elapsed,side,touched:[]};
   this.send('flock',{x:0,y:side*H})
  }
 }
 runFlock(){
  const flock=this.shot.flock,t=(this.shot.elapsed-flock.start)/grounds[6].duration;
  if(t>=1)return;
  const side=flock.side,y=side*H*(1-2*t),spread=grounds[6].spread(t);
  for(const p of this.pieces){
   if(p.out||p.team===2||flock.touched[p.id]||abs(p.y-y)>43||p.h>25)continue;
   const lane=Math.max(-2,Math.min(2,Math.round(p.x/spread)));
   if(norm(p.x-lane*spread,p.y-y)>43)continue;
   flock.touched[p.id]=true;this.thaw(p);
   if(p.team===1-this.turn)this.earn(this.turn);
   p.vx+=lane*105;p.vy-=side*670;
   this.send('feathers',p)
  }
 }
 // A cut picks a corner; a straight shot still has to beat the keeper.
 dunkTarget(nx,ny,y=this.ball.y,x=this.ball.x){
  const dir=this.turn?-1:1;
  const projected=y+ny*(W-dir*x)/Math.max(.18,dir*nx);
  return abs(projected)<14?0:sign(projected)*64
 }
 dunkLane(t){return t*t*(3-2*t)}
 launchDunk(){
  const s=this.shot,b=this.ball,p=this.pieces[s.id],hit=s.impact,dir=this.turn?-1:1;
  if(hit.id!==p.id||s.dunkAim==null||hit.force<55)return;
  const x=dir*W,y=s.dunkAim,distance=norm(x-b.x,y-b.y);
  if(distance<36||W-dir*b.x<35&&abs(b.y)>G-b.r)return;
  const time=Math.max(.28,Math.min(.86,distance/1000+.11));
  s.dunk={start:s.elapsed,time,px:p.x,py:p.y,bx:b.x,by:b.y,x,y,dir};
  this.send('rise',p)
 }
 flyDunk(){
  const s=this.shot,d=s.dunk,b=this.ball,p=this.pieces[s.id];
  const u=Math.min(1,(s.elapsed-d.start)/d.time),height=Math.sin(u*Math.PI);
  // Steer both bodies through real space in small steps. They can be
  // intercepted throughout the jump; the regular goal and shield rules apply.
  const to=(q,x,y,h)=>{
   q.vx=(x-q.x)/STEP;q.vy=(y-q.y)/STEP;q.h=h
  };
  to(b,u===1?d.x:d.bx+(d.x-d.bx)*u,d.by+(d.y-d.by)*this.dunkLane(u),height*117);
  // Gather the ball above the carrier rather than dragging the trailing shoulder through the next lane.
  const gather=Math.min(1,u*5);
  to(p,d.bx+(d.x-d.bx)*u+(d.px-d.bx)*(1-gather)-d.dir*28*gather,
     d.by+(d.y-d.by)*this.dunkLane(Math.max(0,u-28*gather/Math.max(100,abs(d.x-d.bx))))+(d.py-d.by)*(1-gather),height*80);
  b.x+=b.vx*STEP;b.y+=b.vy*STEP;b.spin+=b.vx*STEP/b.r;
  p.x+=p.vx*STEP;p.y+=p.vy*STEP
 }
 dropDunk(blocker){
  const s=this.shot,d=s.dunk;
  if(!d)return;
  const p=this.pieces[s.id],b=this.ball;
  s.dunk=null;s.contactFrame=true;
  p.h=b.h=0;
  // If a shoulder clips the carrier first, knock the ball loose too.
  if(blocker){
   b.vx=-d.dir*320;b.vy=(b.y>=blocker.y?1:-1)*410;
   if(this.owner(blocker)!==this.turn)s.tackle=true
  }
  this.send('denied',b)
 }
 corner(){
  const dir=this.turn?-1:1;
  let bias=0;
  for(const q of this.pieces)if(!q.out&&this.owner(q)===1-this.turn){
   bias+=q.y/(.12+Math.hypot(W-dir*q.x,q.y)/160)
  }
  return bias>0?-80:80
 }
 fire(id,dx,dy){
  const d=norm(dx,dy), p=this.pieces[id];
  if(this.phase!=='aim'||!p||!this.playable(p)||d<10||!Number.isFinite(d))return false;
  const power=this.canPower&&this.ready?this.hero:-1;
  const v=launchSpeed(d,power)*(this.finalPuck?1.25:1);
  this.move++;
  const s=this.shot={id,power,elapsed:0,hit:false,first:false,
    bolts:[],fire:[],zaps:0,banks:0,curve:false,save:false,near:false,settle:0,tick:0,
    rail:false,reaction:null,reacted:false,credit:{},earned:[0,0],tackle:false};
  if(this.double){
   // Aimed ball gets the Super if both launch in the same tick.
   this.focus=alongRay(p,dx/d,dy/d,this.pieces[11],R+this.pieces[11].r)<alongRay(p,dx/d,dy/d,this.pieces[10],R+this.pieces[10].r)?11:10;
   s.goals=[];s.struck=[];s.rails=[]
  }
  if(this.hasBall(8)){this.fuse--;s.detonate=this.fuse===0}
  s.spent=[];s.rainbows=[];
  if(this.hasBall(9)){
   s.gums=this.gums.map(g=>({...g,at:0}));
   for(const g of this.gums)s.spent[g.ball]=true
  }
  if(this.hasBall(10))s.runners=[];
  if(this.last){s.lastStand=this.finalPuck;s.kos=[];s.touched=[]}
  if(this.ko)for(const q of this.pieces)q.lastHit=null;
  this.stats[this.turn].turns++;
  if(this.venue===3||this.venue===5)s.usedPads=[];
  this.ready=false;this.replay=[];this.acc=0;this.record();
  p.vx=dx/d*v; p.vy=dy/d*v;
  this.phaseTo('moving');
  if(power>=0){
   this.meters[this.turn]=0;
   const b=this.ball,dir=this.turn?-1:1;
   const rivals=this.pieces.filter(q=>!q.out&&this.owner(q)===1-this.turn);
   if(this.last)this.startLast(p,dx/d,dy/d,v);
   else if(power===0){
    s.rockets=2;s.rocketed=[];p.m=7
   }else if(power===1){
    // Disable the guards closest to their own net, but leave a legal move.
    for(const q of this.guards()){
     q.stun=true;
     q.vy=(sign(q.y)||(q.id%2?1:-1))*465;
     this.send('bolt',{x:p.x,y:p.y,tx:q.x,ty:q.y,id:q.id})
    }
   }else if(power===2){
    s.origin={x:b.x,y:b.y};this.wave(b,450,1750,true,'meteor')
   }else if(power===3){
    this.shields[this.turn]=true;this.send('shield',{side:this.turn})
   }else if(power===7){
    s.tide=[];
    for(const q of rivals){
     s.tide[q.id]=true;
     this.thaw(q);q.vy=(sign(q.y)||(q.id%2?1:-1))*940;
     q.vx=dir*-260
    }
    this.send('wave',{x:b.x,y:b.y,kind:'tide'})
   }
   this.send('super',power)
  }
  this.send('shot',d/MAX);
  return true
 }
 // Knockout Supers are separate from their ball-based counterparts.
 startLast(p,dx,dy,v){
  const s=this.shot;
  if(s.power===0){s.rocketed=[];p.m=7}
  if(s.power===2)s.meteor=true;
  if(s.power===3){this.shields[this.turn]=true;this.send('shield',{side:this.turn})}
  if(s.power===5){
   const others=this.pieces.filter(q=>q!==p&&this.playable(q));
   const dist=q=>norm(q.x-p.x,q.y-p.y),side=q=>Math.sign((q.y-p.y)*dx-(q.x-p.x)*dy)||1;
   const wings=others.sort((a,b)=>dist(a)-dist(b)).slice(0,2).sort((a,b)=>side(a)-side(b));
   s.trio=[p.id];p.m=4.8-wings.length*.55;
   wings.forEach((q,i)=>{
    const angle=Math.atan2(dy,dx)+(wings.length===1?side(q):i?1:-1)*.19;
    q.vx=v*Math.cos(angle);q.vy=v*Math.sin(angle);q.m=p.m;s.trio.push(q.id)
   })
  }
 }
 lastHit(p,q,mark,impulse){
  const s=this.shot;
  if(s.trio&&s.trio.includes(p.id)&&mark.force>110&&!s.landing){
   this.kickAway(q,mark.nx,mark.ny,2480-180*s.trio.length);
   this.send('pierce',q);return
  }
  if(p.id!==s.id||s.power<0||s.landing||s.first||mark.force<45)return;
  if(s.power===0){
   // Keep the shooter's incoming velocity, then let it pass through.
   p.vx+=mark.nx*impulse/p.m;p.vy+=mark.ny*impulse/p.m;
   // Knock the blocker off the lane with a little of the rocket's heading.
   const v=norm(p.vx,p.vy)||1,ax=mark.nx+.5*p.vx/v,ay=mark.ny+.5*p.vy/v;
   const speed=2460/norm(ax,ay);q.vx=ax*speed;q.vy=ay*speed;
   s.rocketed[q.id]=s.elapsed;this.send('pierce',q);return
  }
  s.first=true;
  if(s.power===1){
   let from=q;
   this.zap(p,q,mark.nx,mark.ny);
   for(let i=0;i<2;i++){
    const dist=a=>norm(a.x-from.x,a.y-from.y);
    const next=this.pieces.filter(a=>!a.out&&a.team===q.team&&s.bolts[a.id]==null&&dist(a)<350).sort((a,b)=>dist(a)-dist(b))[0];
    if(!next)break;
    const d=dist(next)||1;
    this.zap(from,next,(next.x-from.x)/d,(next.y-from.y)/d);
    next.lastHit={...mark,x:next.x,y:next.y,id:from.id};
    from=next
   }
  }else if(s.power===4||s.power===6){
   const gx=(sign(q.x)||sign(mark.nx)||1)*W;
   if(s.power===4){
    const theta=Math.atan2(-q.y,gx-q.x);
    q.vx=2080*Math.cos(theta);q.vy=2080*Math.sin(theta);
    q.flight=s.elapsed;q.h=1;s.slam=true;this.send('jump',q)
   }else{
    s.hook={id:q.id,gx,start:s.elapsed};this.kickAway(q,mark.nx,mark.ny,1380);
    this.send('wave',{x:q.x,y:q.y,kind:'curve'})
   }
  }else if(s.power===7){
   if(this.shieldsForPuck(q))return;
   s.chomp=q.id;this.send('wave',{x:q.x,y:q.y,kind:'tide'});this.knockout(q)
  }
 }
 updateLast(s){
  const p=this.pieces[s.id];
  if(s.meteor&&p.flight==null&&norm(p.vx,p.vy)<65){
   s.meteor=false;s.stompAt=s.elapsed;
   s.origin={x:p.x,y:p.y};this.wave(p,528,2680,true,'meteor')
  }
  if(s.hook){
   const {id,gx,start}=s.hook,q=this.pieces[id];
   if(q.out||s.elapsed-start>.72){s.hook=null;return}
   const a=Math.atan2(q.vy,q.vx),delta=Math.atan2(-q.y,gx-q.x)-a;
   const angle=a+Math.max(-.042,Math.min(.042,Math.atan2(Math.sin(delta),Math.cos(delta))));
   const speed=norm(q.vx,q.vy);
   q.vx=Math.cos(angle)*speed;q.vy=Math.sin(angle)*speed
  }
 }
 wave(center,radius,force,rivals,kind){
  this.send('wave',{x:center.x,y:center.y,kind});
  for(const p of this.pieces){
   if(p.out||p.team===2||(rivals&&this.owner(p)===this.turn))continue;
   const dx=p.x-center.x,dy=p.y-center.y,d=norm(dx,dy);
   if(d>0&&d<radius){
    this.thaw(p);const push=force*(1-.72*d/radius)/d;p.vx+=dx*push;p.vy+=dy*push;
    if(kind==='bolt')this.send('bolt',{x:center.x,y:center.y,tx:p.x,ty:p.y})
   }
  }
 }
 record(){
  const n=this.pieces.length*4,f=new Float32Array(n+1);
  for(const p of this.pieces){const i=p.id*4;f[i]=p.x;f[i+1]=p.y;f[i+2]=p.h;f[i+3]=p.spin}
  if(this.shot.warpMask){f.warp=this.shot.warpMask;this.shot.warpMask=0}
  if(this.outMask)f.mask=this.outMask;
  f[n]=this.shot.elapsed;this.replay.push(f)
 }
 sample(t,out){
  const a=this.replay,n=this.pieces.length*4;
  let j=a.length-1;while(j>1&&a[j-1][n]>t)j--;
  const l=a[j-1],h=a[j],blend=Math.min(1,Math.max(0,(t-l[n])/(h[n]-l[n]||1)));
  for(let i=0;i<n;i++)out[i]=h.warp&(1<<(i>>2))&&blend<1?l[i]:l[i]+blend*(h[i]-l[i]);
  out.mask=(blend<1?l:h).mask||0;
  return out
 }
 specialHit(){
  const s=this.shot,b=this.ball;
  if(s.first)return;
  s.first=true;
  if(s.power===0){
   b.vx*=ROCKET_BOOST;b.vy*=ROCKET_BOOST
  }
  if(s.power===4)this.launchDunk();
  if(s.power===5){
   s.jumpTime=s.elapsed;
   this.send('jump',b)
  }
  if(s.power===6){s.curve=true;s.corner=this.corner()}
  if(b.type===1){b.vx*=FIRE_BOOST;b.vy*=FIRE_BOOST;this.send('wave',{x:b.x,y:b.y,kind:'fire'})}
 }
 // Only a ball already in flight applies a payload. The launcher is
 // not its first target. A real second impact may hit either team.
 payload(p,nx,ny,wasIce,b){
  const s=this.shot;
  if(s.landing)return;
  if(b.type===2&&!s.spent[b.id]){
   s.spent[b.id]=true;
   if(!wasIce)this.freeze(p)
  }else if(b.type===3){
   this.zap(b,p,nx,ny)
  }else if(b.type===1&&s.fire[p.id]==null){
   s.fire[p.id]=s.elapsed;
   this.thaw(p);
   this.kickAway(p,nx,ny,1910);
   this.send('burn',p)
  }else if(b.type===9&&!s.spent[b.id]&&p.team!==this.turn&&!p.stuck){
   const link={id:p.id,nx,ny,ball:b.id};
   s.spent[b.id]=true;this.gums.push(link);p.stuck=true;
   s.gums.push({...link,at:s.elapsed});
   const vx=(p.vx*p.m+b.vx*b.m)/(p.m+b.m),vy=(p.vy*p.m+b.vy*b.m)/(p.m+b.m);
   b.vx=p.vx=vx;b.vy=p.vy=vy;
   this.send('stick',p)
  }else if(b.type===5&&!s.spent[b.id]&&this.owner(p)!==this.turn){
   s.spent[b.id]=true;this.borrow(p)
  }
 }
 popGum(launch=true,actor){
  const i=actor?this.gums.findIndex(g=>g.id===actor.id||g.ball===actor.id):0;
  if(i<0||!this.gum)return;
  const {id,nx,ny,ball}=this.gums.splice(i,1)[0],p=this.pieces[id],b=this.pieces[ball],s=this.shot;
  p.stuck=false;
  const link=s&&s.gums&&s.gums.find(g=>g.ball===ball&&g.until==null);
  if(link)link.until=s.elapsed;
  if(!launch)return;
  this.kickAway(p,nx,ny,1640);
  b.vx-=nx*325;b.vy-=ny*325;
  this.send('pop',p)
 }
 hatch(p){
  const s=this.shot;
  if(s.runners.filter(q=>s.elapsed<q.end).length>=3)return;
  // Run from the struck board back across the pitch, always inland.
  const side=abs(p.y)>=H-p.r-1;
  const vx=side?-p.x*.84:-sign(p.x)*840,vy=side?-sign(p.y)*760:-p.y*.9;
  const t=side?(2*H-p.r)/760:(2*W-p.r)/840;
  s.runners.push({at:s.elapsed,end:s.elapsed+t,x:p.x,y:p.y,vx,vy,touched:0});
  this.send('hatch',p)
 }
 runners(){
  const s=this.shot;
  let active=false;
  for(const q of s.runners){
   if(s.elapsed>=q.end)continue;
   active=true;
   const t=s.elapsed-q.at,x=q.x+t*q.vx,y=q.y+t*q.vy;
   for(const p of this.pieces){
    if(p.out||p.h>26||q.touched&(1<<p.id)||p.team===2&&t<.105)continue;
    if(norm(p.x-x,p.y-y)>p.r+15)continue;
    q.touched|=1<<p.id;this.thaw(p);
    p.vx+=q.vx*.83;p.vy+=q.vy*.83;this.send('feathers',p)
   }
  }
  return active
 }
 bomb(){
  const s=this.shot;
  s.detonate=false;this.fuse=3;
  s.blasts=[];
  for(const b of this.pieces)if(!b.out&&b.type===8){
   s.blast={x:b.x,y:b.y,at:s.elapsed};s.blasts.push(s.blast);
   this.wave(b,355,2050,false,'bomb');this.send('bomb',s.blast)
  }
 }
 remove(p){
  if(this.gum)this.popGum(false,p);
  p.out=true;p.vx=p.vy=p.h=0;p.flight=null;
  this.outMask|=1<<p.id;this.shot.contactFrame=true
 }
 shieldsForPuck(p){
  if(!this.last||!this.shields[p.team])return false;
  this.award(p.team,'blocks');
  this.send('block',{side:p.team,x:p.x,y:p.y});
  return true
 }
 knockout(p){
  if(p.out||this.phase!=='moving')return;
  const s=this.shot;
  this.remove(p);
  (s.kos||(s.kos=[])).push({id:p.id,x:p.x,y:p.y,at:s.elapsed});
  if(this.last){
   if(this.opt.supers&&this.left(p.team)<this.left(this.turn))
    this.meters[p.team]=Math.min(100,this.meters[p.team]+20);
   this.award(this.turn,'kos',true);
   if(s.kos.length===2)this.award(this.turn,'combos')
  }
  this.send('ko',p);
  const left=this.left(p.team);
  if(!left){
   this.goalActor=p;s.finishHit=p.lastHit||s.impact;
   this.goal(this.turn,p)
  }else if(this.last&&left===1){
   if(this.opt.supers)this.meters[p.team]=100;
   this.send('lastStand',p.team)
  }
 }
 kickAway(p,nx,ny,speed){
  const gain=Math.max(0,speed-p.vx*nx-p.vy*ny);
  p.vx+=nx*gain;p.vy+=ny*gain;limit(p,2550)
 }
 zap(from,to,nx,ny){
  const s=this.shot;
  if(s.bolts[to.id]!=null)return;
  this.thaw(to);s.bolts[to.id]=s.elapsed;
  this.kickAway(to,nx,ny,this.last?2120:Math.max(975,1550-s.zaps*72));
  this.send('bolt',{x:from.x,y:from.y,tx:to.x,ty:to.y,id:to.id,from:from.id,chain:++s.zaps})
 }
 collide(a,b){
  if(this.phase!=='moving'||a.out||b.out||a.stuck&&this.gums.some(g=>g.id===a.id&&g.ball===b.id))return;
  const dx=b.x-a.x,dy=b.y-a.y,rr=a.r+b.r,d2=dx*dx+dy*dy;
  if(d2>=rr*rr||a.flight!=null||b.flight!=null)return;
  const s=this.shot,isBall=b.team===2,rival=this.owner(a)!==this.turn;
  if(s.dunk){
   if(b===this.ball&&a.id===s.id)return;
   if(b===this.ball||a===this.ball)this.dropDunk();
   else if(a.id===s.id||b.id===s.id)this.dropDunk(a.id===s.id?b:a)
  }
  if(this.last&&s.rocketed&&(a.id===s.id||b.id===s.id)&&s.elapsed-s.rocketed[a.id===s.id?b.id:a.id]<.11)return;
  if(isBall&&s.rocketed&&s.elapsed-s.rocketed[a.id]<.078&&this.phase==='moving')return;
  if((a===this.ball||b===this.ball)&&s.jumpTime!=null&&s.elapsed-s.jumpTime<.235&&this.phase==='moving')return;
  const d=Math.sqrt(d2),nx=d?dx/d:1,ny=d?dy/d:0;
  const rel=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny,wasIce=a.ice;
  if(this.double&&isBall&&!s.hit&&!rival&&rel>25)this.focus=b.id;
  if(isBall&&s.power===4&&!s.hit&&a.id===s.id&&rel>55){
   // Rewind the tiny penetration to the exact contact shown by the aim guide.
   const vx=a.vx-b.vx,vy=a.vy-b.vy,v=norm(vx,vy);
   const along=(dx*vx+dy*vy)/v,back=(Math.sqrt(along*along+rr*rr-d2)-along)/v;
   const fx=(dx+vx*back)/rr,fy=(dy+vy*back)/rr;
   if(fx*(this.turn?-1:1)>=.18)s.dunkAim=this.dunkTarget(fx,fy)
  }
  if(rel>8){
   this.thaw(a);this.thaw(b)
  }
  const ia=a.ice?0:1/a.m,ib=b.ice?0:1/b.m;
  if(!ia&&!ib)return;
  const sep=(rr-d)/(ia+ib);
  a.x-=nx*sep*ia;a.y-=ny*sep*ia;b.x+=nx*sep*ib;b.y+=ny*sep*ib;
  if(rel<=0)return;
  const impulse=(isBall?BALL_HIT:1.91)*rel/(ia+ib);
  const struck=this.double?s.struck[b.id]:s.hit;
  const oldX=b.vx,oldY=b.vy,drive=isBall&&!struck&&!rival;
  const incoming=isBall&&(struck||oldX*nx+oldY*ny< -8)&&!drive;
  a.vx-=impulse*nx*ia;a.vy-=impulse*ny*ia;
  b.vx+=impulse*nx*ib;b.vy+=impulse*ny*ib;
  if(isBall&&b.type===11&&rel>40){
   if(drive&&a.team!==2){
    const launch=BALL_HIT*rel*launchShare(a.m,b);
    b.vx=oldX+nx*launch;b.vy=oldY+ny*launch
   }
   if(rel>175)this.send('iron',{x:a.x+nx*a.r,y:a.y+ny*a.r,v:rel})
  }
  if(this.ko&&!isBall&&rel>20&&a.team!==b.team){
   const target=rival?a:b,attacker=rival?b:a,dir=rival?-1:1;
   const mark={at:s.elapsed,id:attacker.id,x:target.x,y:target.y,nx:nx*dir,ny:ny*dir,force:rel};
   target.lastHit=mark;
   if(this.last){
    s.hit=true;s.contactFrame=true;
    if(rel>190)s.follow=target.id;
    if(!s.impact)s.impact=mark;
    if(!s.touched[target.id]){s.touched[target.id]=true;this.award(this.turn,'duels',true)}
    this.lastHit(attacker,target,mark,impulse);
    if(this.phase!=='moving')return
   }
  }
  if(this.gum&&rel>8){this.popGum(true,a);this.popGum(true,b)}
  if(a.team===2){
   if(rel>65)this.send('hit',{x:a.x,y:a.y,v:rel});
   return
  }
  // Iron keeps moving through a direct block, but glancing curves,
  // slow rolls, goal shields and wall bounces still work normally.
  if(isBall&&b.type===11&&incoming){
   const speed=norm(oldX,oldY),keep=IRON_KEEP;
   if(speed>100&&norm(b.vx,b.vy)<keep*speed){
    b.vx=oldX*keep;b.vy=oldY*keep
   }
  }
  if(rel>8&&isBall&&incoming){
   if(s.rockets>0&&rival&&s.rocketed[a.id]==null){
    s.rockets--;s.rocketed[a.id]=s.elapsed;
    // Peel the blocker off the shot line; give it time to clear the ball.
    const side=nx*oldY-ny*oldX>=0?1:-1;
    a.vx=ny*side*1650;a.vy=-nx*side*1650;
    this.kickAway(a,-nx,-ny,1590);
    b.vx=oldX*.94;b.vy=oldY*.94;
    this.send('pierce',a)
   }
   this.payload(a,-nx,-ny,wasIce,b)
  }else if(!isBall&&rel>8&&this.hasBall(3)){
   if(s.bolts[a.id]!=null)this.zap(a,b,nx,ny);
   else if(s.bolts[b.id]!=null)this.zap(b,a,-nx,-ny)
  }
  if(isBall&&(!s.touch||drive&&rel>25)){
   const mark={at:s.elapsed,id:a.id,x:b.x,y:b.y,nx,ny,force:rel};
   if(!s.touch)s.touch=mark;
   if(drive&&rel>25){
    if(!s.impact)s.impact=mark;
    if(this.double)s.struck[b.id]=mark
   }
   s.contactFrame=true
  }
  if(isBall&&rel>25){
   if(drive){
    if(!s.hit){s.hit=true;this.specialHit()}
    else if(b.type===1){b.vx*=FIRE_BOOST;b.vy*=FIRE_BOOST;this.send('wave',{x:b.x,y:b.y,kind:'fire'})}
    if(rel>110)this.award(this.turn,'hits')
   }
   if(!rival&&s.hit&&this.threat(b.x,b.y,b.vx,b.vy,b.r,b)){
    this.award(this.turn,'shots');
    if(drive&&rel>1120)this.react('shot',1)
   }
   if(rival&&struck){
    const stopped=oldX*(this.turn?-1:1)>0&&b.vx*oldX<=0;
    const nearGoal=a.x*(this.turn?-1:1)>W-155&&abs(a.y)<G+R;
    const onFrame=this.threat(b.x,b.y,oldX,oldY,b.r,b);
    if(onFrame)this.award(this.turn,'shots');
    if(!s.save&&nearGoal&&onFrame&&!this.threat(b.x,b.y,b.vx,b.vy,b.r,b)){
     s.save=true;this.send('save',a);this.react('save',4)
    }else if(stopped&&rel>430&&abs(oldX)>340){
     s.tackle=true;this.react('tackle',2)
    }
   }
  }
  if(rel>65)this.send(isBall?'kick':'hit',{x:a.x+nx*a.r,y:a.y+ny*a.r,v:rel,drive,type:b.type})
 }
 // A direct shot, block or save can all occur in a fraction of a second.
 // Hold the call briefly so the better play wins, and goals take priority.
 react(key,rank){
  const s=this.shot;
  if(!s.reacted&&(!s.reaction||rank>s.reaction.rank))
   s.reaction={key,rank,at:s.elapsed+(rank===1?.62:.30)}
 }
 walls(p){
  if(p.out||this.phase!=='moving')return;
  const r=p.r,ball=p.team===2,s=this.shot,side=sign(p.x),bounce=ball?(p.type===7?1.06:p.type===11?.61:.94):.84;
  let impact=0;
  if(abs(p.y)>H-p.r){
   const dir=sign(p.y);p.y=dir*(H-p.r);
   if(p.vy*dir>0){
    impact=abs(p.vy);
    if(s.tide&&s.tide[p.id]){
     p.vy*=-.12;s.tide[p.id]=false
    }else p.vy*=-bounce;
    if(ball&&s.hit&&impact>70){s.rail=true;if(this.double)s.rails[p.id]=true}
    if(this.opt.effects&&!s.landing)this.rail(p,dir,impact)
   }
  }
  if(ball&&abs(p.x)>W-r-5&&abs(p.y)<=G){
   // Round posts close the gap to the end boards.
   const dx=p.x-side*W,dy=p.y-(sign(p.y)||1)*G,d=norm(dx,dy);
   if(d<r+4&&d>0){
    const nx=dx/d,ny=dy/d,rel=p.vx*nx+p.vy*ny;
    p.x+=nx*(r+4-d);p.y+=ny*(r+4-d);
    if(rel<0){if(s.dunk&&p===this.ball)this.dropDunk();impact=-rel;p.vx-=1.94*nx*rel;p.vy-=1.94*ny*rel;
     if(!s.near&&impact>120){s.near=true;this.send('near',p);this.react('post',3)}
    }
   }
   const goalTeam=side>0?1:0;
   if(abs(p.x)>=W-r&&abs(p.y)<G-r+1&&this.shields[goalTeam]&&(side*p.vx>0||abs(p.x)>=W)){
    if(s.dunk&&p===this.ball)this.dropDunk();
    if(this.gum)this.popGum(true,p);
    this.shields[goalTeam]=false;p.x=side*(W-r-1);p.vx=-side*Math.max(660,abs(p.vx)*1.07);
    this.send('block',{side:goalTeam,x:p.x,y:p.y});
    if(goalTeam!==this.turn){s.save=true;this.send('save',p);this.react('save',4)}
    return
   }
   if(abs(p.x)>=W&&abs(p.y)<G-r+1){this.goal(p.x>0?0:1,p);return}
  }else if(abs(p.x)>W-p.r){
   if(this.ko&&!ball&&p.team!==this.turn&&(this.last||p.team===(side>0?1:0))&&
      (this.mouth>=H||abs(p.y)<this.mouth-r)&&p.vx*side>0&&!this.shieldsForPuck(p)){
    this.knockout(p);return
   }
   p.x=side*(W-p.r);
   if(p===this.ball&&s.dunk)this.dropDunk();
   if(p.vx*side>0){impact=abs(p.vx);p.vx*=-bounce}
  }
  if(impact>0&&this.gum&&(ball||p.stuck))this.popGum(true,p);
  if(impact>0&&ball&&p.type===10&&s.runners&&!s.landing)this.hatch(p);
  if(impact>70){
   this.send('wall',{x:p.x,y:p.y,v:impact,ball,type:p.type});
   if(ball&&p.type===11&&impact>150)this.send('iron',{x:p.x,y:p.y,v:impact});
   if(ball){
    s.banks++;
    if(s.hit&&this.threat(p.x,p.y,p.vx,p.vy,p.r,p))this.award(this.turn,'shots');
    if(p.type===4&&(s.rainbows[p.id]=(s.rainbows[p.id]||0)+1)<=4){p.vx*=1.28;p.vy*=1.28}
   }
  }
 }
 pullGravity(b,s){
  // Pull the wake, not the defenders directly ahead or the other ball.
  const speed=norm(b.vx,b.vy),power=Math.min(1,Math.max(0,(speed-190)/280));
  if(power>s.gravity){s.gravity=power;s.lens=b.id}
  if(!s.vortex)s.vortex=[];
  s.vortex[b.id]=power;
  if(power>0)for(const p of this.pieces)if(!p.out&&p.team!==2){
   const dx=b.x-p.x,dy=b.y-p.y,d=norm(dx,dy);
   if(d<=R+S||d>=260)continue;
   const wake=Math.min(1,Math.max(0,1.8*(dx*b.vx+dy*b.vy)/(speed*d)+.2));
   const f=STEP*3760*power*wake*(1-d/260)/d;
   p.vx+=dx*f;p.vy+=dy*f
  }
 }
 step(){
  const s=this.shot,b=this.ball;
  s.tick++;s.elapsed=s.tick*STEP;
  if(this.venue===2&&!s.stomp&&s.elapsed>=grounds[2].delay){
   s.stomp=true;this.pulse(this.marks,grounds[2].radius,1380,null,true);this.send('stomp',this.marks)
  }
  if(this.last)this.updateLast(s);
  if(s.flock)this.runFlock();
  if(s.detonate&&s.elapsed>=.52)this.bomb();
  const running=s.runners&&this.runners();
  if(s.dunk)this.flyDunk();
  if(s.hit&&s.curve&&!b.out){
   const targetX=this.turn===0?W:-W,dir=sign(targetX),speed=norm(b.vx,b.vy);
   const goal=Math.atan2(s.corner-b.y,targetX-b.x),current=Math.atan2(b.vy,b.vx);
   const turn=Math.atan2(Math.sin(goal-current),Math.cos(goal-current));
   const angle=current+Math.min(.036,Math.max(-.036,turn));
   if(speed>75&&s.elapsed-s.impact.at<.72){b.vx=Math.cos(angle)*speed;b.vy=Math.sin(angle)*speed}
  }
  if(s.hit&&!s.dunk&&this.hasBall(6)){
   s.gravity=0;
   for(let i=10;i<this.pieces.length;i++){
    const b=this.pieces[i];
    if(b.out||b.type!==6||this.double&&!s.struck[i])continue;
    this.pullGravity(b,s)
   }
  }
  if(s.jumpTime!=null)b.h=95*Math.sin(Math.PI*Math.min(1,(s.elapsed-s.jumpTime)/.31));
  for(const p of this.pieces){
   if(p.out||p.stuck)continue;
   const ball=p.team===2;
   if(s.dunk&&(p===b||p.id===s.id))continue;
   limit(p,ball?2450:2550);
   const v=norm(p.vx,p.vy);
   // Let the ball carry farther without changing the shot or its final stop.
   const drag=ball?this.ballDrag(p):this.last?(this.venue===7?1.24:1.54):this.venue===7?grounds[7].puck:PUCK_DRAG;
   // Apply rolling friction without erasing small per-step accelerations
   // from a black hole before they have had a chance to accumulate.
   const damp=v>0?Math.max(0,1-STEP*(drag+ROLL/v)):0;
   p.x+=p.vx*STEP;p.y+=p.vy*STEP;
   if(p.flight!=null){
    const u=(s.elapsed-p.flight)/.36;
    if(u>=1){
     p.h=0;p.flight=null;
     this.pulse(p,126,510,p);this.send('land',p)
    }else p.h=94*Math.sin(Math.PI*u)
   }else if(s.usedPads&&!(p===b&&s.jumpTime!=null&&s.elapsed-s.jumpTime<.31))this.pads(p);
   if(ball)p.spin+=(p.vx+.45*p.vy)*STEP/p.r;
   p.vx*=damp;p.vy*=damp;
  }
  for(let i=this.gums.length-1;i>=0;i--){
   const {id,nx,ny,ball}=this.gums[i],p=this.pieces[id],b=this.pieces[ball];
   if(b.flight!=null||b.h>12)this.popGum(true,b);
   else{
    p.x=b.x+nx*(p.r+b.r);p.y=b.y+ny*(p.r+b.r);
    p.vx=b.vx;p.vy=b.vy
   }
  }
  this.contacts();
  if(this.phase!=='moving')return;
  if(s.reaction&&!s.reacted&&s.elapsed>=s.reaction.at){
   s.reacted=true;
   if(!b||abs(b.x)<W-110||b.vx*b.x<=0||abs(b.y)>G)this.send('reaction',s.reaction.key)
  }
  if(s.tick%3===0||s.contactFrame){this.record();s.contactFrame=false}
  const moving=running||s.detonate||this.venue===2&&!s.stomp||this.pieces.some(p=>p.flight!=null||abs(p.vx)>6||abs(p.vy)>6);
  s.settle=moving||s.dunk||s.flock&&s.elapsed-s.flock.start<grounds[6].duration?0:s.settle+STEP;
  if(s.settle>.11||s.elapsed>6)this.endTurn()
 }

 contacts(){
  const pieces=this.pieces;
  for(let i=0;i<pieces.length-1;i++)for(let j=i+1;j<pieces.length;j++)this.collide(pieces[i],pieces[j]);
  for(const p of pieces)this.walls(p)
 }
 refill(){
  if(this.venue===0&&this.shot.hit&&this.shot.boosts)this.earn(this.turn);
  if(!this.opt.supers){
   const king=this.venue===4&&this.shot.landing&&this.king();
   if(king&&this.owner(king)===this.turn){
    this.stats[this.turn].points+=20;this.shot.crowned=king
   }
   return
  }
  const k=this.turn,s=this.shot,was=this.meters[k];
  // Super energy is in the active barrier. Never bank a second shield.
  if(this.shields[k])return;
  if(s.power<0)this.meters[k]=Math.min(100,was+22+(s.hit?12:0)+(this.score[k]<this.score[1-k]?13:0));
  const king=this.venue===4&&s.landing&&this.king();
  if(king&&this.owner(king)===k){
   this.meters[k]=Math.min(100,this.meters[k]+20);
   s.crowned=king
  }
  if(this.meters[k]===100&&was<100)this.send('ready',k)
 }
 endTurn(){
  const k=this.turn,s=this.shot;
  for(const p of this.pieces){
   p.flight=null;p.h=p.vx=p.vy=0;
   if(p.team!==2)p.m=2
  }
  // Land a lob cleanly even when the ball stopped on a defender.
  s.landing=true;s.dunk=null;s.jumpTime=null;s.rocketed=null;
  for(let n=0;n<16;n++){
   this.contacts();
   if(this.phase!=='moving')return
  }
  if(this.double&&s.goals.length){this.finishGoals();return}
  if(this.last){
   this.shields[1-k]=false;
   this.dry=s.kos.length?0:this.dry+1;
   if(this.dry>=6&&(this.dry-6)%2===0&&this.mouth<H){
    this.mouth=Math.min(H,this.mouth+44);this.send('widen',this.mouth)
   }
  }
  // One defensive bonus per attempt, credited to the actual defending
  // side only after play settles. No 'save' for a ball that trickled in.
  if(s.save)this.award(1-k,'saves');
  else if(s.tackle)this.award(1-k,'tackles');
  this.refill();this.finishEffects();this.turn=1-k;this.aim();
  if(s.crowned){this.earn(k);this.send('crown',s.crowned)}
 }
 get goalPiece(){return this.goalActor||this.ball}
 goal(k,b=this.ball){
  if(this.phase!=='moving'||b.out&&this.goalActor!==b)return;
  const s=this.shot;
  if(s.detonate)this.bomb();
  if(s.dunk&&b===this.ball){s.slam=true;s.dunk=null;b.h=this.pieces[s.id].h=0}
  if(!this.double||!s.goals.length)this.clutchFinish=this.clutch;
  if(this.last){
   this.score[k]++;this.scorer=k;this.award(k,'rounds');
   if(s.lastStand)this.award(k,'comebacks');
   this.finishGoals();return
  }
  this.score[k]++;
  this.award(k,'goals',true);
  if(!this.goalActor&&k===this.turn){
   if(this.double?s.struck[b.id]:s.hit){
    this.award(k,'shots');
    if(this.double?s.rails[b.id]:s.rail){
     this.award(k,'banks',true);
     if(this.venue===7)this.earn(k)
    }
   }
   // A jump or a teleported puck is not a portal goal.
   if(this.venue===3&&s.usedPads[b.id]){this.award(k,'portals',true);this.earn(k)}
  }
  if(this.double){
   if(!this.goalActor)this.remove(b);
   s.goals.push({team:k,id:b.id,at:s.elapsed,x:b.x,y:b.y,ko:!!this.goalActor});
   this.record();
   if(!this.goalActor&&s.goals.length===1){this.send('firstGoal',s.goals[0]);return}
  }
  this.scorer=k;this.finishGoals()
 }
 finishGoals(){
  const s=this.shot,[red,blue]=this.score;
  this.winner=Math.max(red,blue)>=this.opt.to&&red!==blue?Number(blue>red):null;
  if(this.double){
   // Resolve both balls before checking match point, including a split
   // score. Replay the deciding goal, not the remaining ball settling.
   s.split=s.goals.length===2&&s.goals[0].team!==s.goals[1].team;
   const last=s.split&&this.winner!=null?s.goals.find(g=>g.team===this.winner):s.goals[s.goals.length-1];
   this.scorer=last.team;s.elapsed=last.at;
   if(!last.ko){
    this.goalActor=null;this.focus=last.id;
    s.impact=s.struck[last.id];s.touch=null;s.rail=s.rails[last.id]
   }
   while(this.replay.length>1&&this.replay[this.replay.length-1][48]>last.at+.00001)this.replay.pop()
  }else this.record();
  this.refill();
  const reward=k=>{if(!this.shields[1-k])this.meters[1-k]=Math.min(100,this.meters[1-k]+20)};
  if(this.double)s.goals.forEach(g=>reward(g.team));else reward(this.scorer);
  this.phaseTo('goal')
 }
 // Build the replay clock from the recorded hit and the ball's path, not
 // from the last N seconds. A bank or a winding curve keeps its wind-up.
 planReplay(){
  const s=this.shot,end=s.elapsed,a=this.replay;
  const id=this.goalPiece.id,slot=id*4,time=this.pieces.length*4;
  const contact=(this.goalActor?s.finishHit:s.impact||s.touch)||{at:0,id:s.id,x:a[0][slot],y:a[0][slot+1],force:0};
  const hit=Math.min(contact.at,end);
  let total=0,prevX=contact.x,prevY=contact.y,prevT=hit;
  const spans=[];
  for(const f of a){
   if(f[time]<=hit+.000001)continue;
   const ds=(f.warp&(1<<id))?0:norm(f[slot]-prevX,f[slot+1]-prevY);
   if(ds>.00001)spans.push({t:prevT,end:f[time],ds,start:total});
   total+=ds;prevX=f[slot];prevY=f[slot+1];prevT=f[time]
  }
  let half=(end+hit)/2;
  for(const p of spans)if(p.start+p.ds>=total/2){
   half=p.t+(p.end-p.t)*(total*.5-p.start)/p.ds;break
  }
  half=Math.min(end,Math.max(hit,half));
  // Time in the recording (source) vs time on screen (wall). A small
  // interval around the collision plays at about 1/7 speed. Ease out of
  // the close-up, then accelerate through the halfway marker.
  const from=this.from=Math.max(0,hit-.32),inPoint=Math.max(from,hit-.048);
  const outPoint=Math.min(hit+.070,hit+(half-hit)*.65);
  const keys=[[0,from]];
  let wall=0;
  const add=(source,duration)=>{
   if(source<=keys[keys.length-1][1]+1e-7)return;
   wall+=duration;keys.push([wall,source])
  };
  add(inPoint,.105+(inPoint-from)*1.31);
  add(hit,Math.min(.32,.09+5*(hit-inPoint)));
  const impactAt=wall;
  add(outPoint,Math.min(.46,.19+4.1*(outPoint-hit)));
  add(half,Math.min(.84,(half-outPoint)*1.6+.105));
  const halfAt=wall===impactAt?wall+.24:wall;
  add(end,Math.min(.90,.102+(end-half)*.65));
  // A puck can push the ball across the line in the collision tick
  // itself. Let that contact read before the goal sound and shockwave.
  if(wall===impactAt){wall+=.42;keys.push([wall,end])}
  const velocities=keys.map(([t,y],i)=>{
   const l=keys[i-1],r=keys[i+1];
   const pre=l?(y-l[1])/(t-l[0]):0,post=r?(r[1]-y)/(r[0]-t):0;
   return !l?post:!r?pre:2*pre*post/(pre+post)
  });
  this.cut={contact,hit,half,keys,velocities,impactAt,halfAt,goalAt:wall};
  this.duration=wall+CELEBRATE;
 }
 // Shape-preserving cubic interpolation avoids popping at speed changes.
 replayTime(t){
  const {keys,velocities,goalAt}=this.cut;
  if(t>=goalAt)return this.shot.elapsed;
  if(t<=0)return this.from;
  let i=0;while(i<keys.length-2&&keys[i+1][0]<t)i++;
  const a=keys[i],b=keys[i+1],dt=b[0]-a[0],u=(t-a[0])/dt;
  return a[1]+(b[1]-a[1])*u*u*(3-2*u)+dt*u*(1-u)*((1-u)*velocities[i]-u*velocities[i+1])
 }
 advance(){
  switch(this.phase){
   case 'roll':this.phaseTo('reveal');break;
   case 'reveal':this.aim();break;
   case 'goal':
    if(this.opt.replays){
     this.planReplay();
     this.phaseTo('replay');break
    }
    this.after();break;
   case 'replay':this.after();break
  }
 }
 after(){
  if(this.winner!=null){this.phaseTo('win');return}
  // Each player opens once in the first two rounds, regardless of who
  // made the last KO. Soccer keeps its existing post-goal rotation.
  this.turn=this.last?((this.opt.first||0)^(this.round%2)):1-this.turn;
  if(this.tagEnabled){this.tagSide=this.turn;this.phaseTo('tag')}
  else this.kickoff()
 }
 update(dt){
  const before=this.t;
  this.t+=dt;
  if(this.phase==='replay'){
   if(before<=this.cut.impactAt&&this.t>this.cut.impactAt)this.send('replayHit',this.cut.contact);
   if(before<=this.cut.goalAt&&this.t>this.cut.goalAt)this.send('replayGoal',this.opt.picks[this.scorer])
  }
  if(this.phase==='moving'){
   this.acc+=dt;
   while(this.phase==='moving'&&this.acc>=STEP){this.acc-=STEP;this.step()}
  }else if(this.t>=({roll:1.13,reveal:1.36,goal:CELEBRATE,replay:this.duration}[this.phase]||Infinity))this.advance()
 }
}
root.Mayhem={Match,Kickoffs,formations,grounds,heroes,balls,modes,medals,awards,survivalAwards,normalize,alongRay,W,H,G,R,S,MAX,STEP,CELEBRATE,lastHeroes};
})(typeof window==='undefined'?module.exports:window);
