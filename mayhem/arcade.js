/* Offline Arcade. Each CPU plays one legal drag through the same Match
   controller as a human. No access to future shots or hidden bonuses. */
(function(root){
'use strict';
const {Match,heroes,W,H,G,R,S,MAX}=root.Mayhem||require('./match.js').Mayhem;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),dist=Math.hypot;
function bracket(player,random=Math.random){
 const boss=player<2?1-player:Number(random()<.5);
 const order=[];
 for(let i=2;i<heroes.length;i++)if(i!==player)order.push(i);
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]]
 }
 if(player>=2)order.push(1-boss);
 order.push(boss);
 return {player,order,level:0,points:0}
}
function valid(r){
 const hero=n=>Number.isInteger(n)&&n>=0&&n<heroes.length;
 if(!r||!hero(r.player)||!Array.isArray(r.order)||r.order.length!==7||
    !r.order.every(hero)||new Set([r.player,...r.order]).size!==8||
    !Number.isInteger(r.level)||r.level<0||r.level>6||
    !Number.isSafeInteger(r.points)||r.points<0)return false;
 return r.order[6]<2&&(r.player<2||r.order[5]<2)
}
// Number of attempts considered, max angular wobble in degrees, chance to
// deliberately bank, probability of spending a charged Super.
const skills=[
 [1,16,.02,.37],[2,9.4,.10,.53],[2,6.1,.15,.64],
 [3,6.4,.20,.73],[3,5.1,.27,.80],[4,4.35,.33,.88],[5,3.55,.38,.95]
];
// Price both nets equally: a cut back into your own goal is a legal KO.
function clearRoute(m,rnd,level,trial){
 const options=[];
 for(const p of m.pieces)if(m.playable(p)){
  for(const q of m.pieces)if(!q.out&&q.team!==m.turn){
   const dx=q.x-p.x,dy=q.y-p.y,d=dist(dx,dy);
   for(const side of [-1,1]){
    const gx=side*W-q.x,gy=clamp(q.y*.55,-m.mouth+R+6,m.mouth-R-6)-q.y;
    const len=dist(gx,gy)||1,ux=gx/len,uy=gy/len;
    const align=(dx*ux+dy*uy)/d,cut=align>.24;
    const x=dx-(cut?ux*R*2:0),y=dy-(cut?uy*R*2:0),l=dist(x,y)||1;
    let cost=d*.7+len*.64+(1-align)*210+rnd()*(trial?340:110);
    for(const r of m.pieces){
     if(r.out||p===r||q===r)continue;
     const rx=r.x-p.x,ry=r.y-p.y,t=(rx*x+ry*y)/l;
     if(t>0&&t<l&&Math.abs(rx*y-ry*x)<l*2*R)cost+=405;
     const ax=r.x-q.x,ay=r.y-q.y,u=ax*ux+ay*uy;
     if(u>0&&u<len&&Math.abs(ax*uy-ay*ux)<2*R)cost+=r.team===m.turn?195:60
    }
    options.push({id:p.id,angle:Math.atan2(y,x),cost})
   }
  }
 }
 options.sort((a,b)=>a.cost-b.cost);
 if(!options.length)return null;
 const pick=options[trial%3===2&&options.length>1?1:0];
 return {...pick,power:MAX*Math.min(1,.81+rnd()*.21+level*.026)}
}
function route(m,rnd,level,trial){
 if(m.last)return clearRoute(m,rnd,level,trial);
 const k=m.turn,b=m.double?m.pieces[10+((trial+m.move)%2)]:m.ball,goal=k?-W:W,dir=k?-1:1;
 const bank=trial>0&&(trial%4===3||rnd()<skills[level][2]);
 let y=(rnd()<.5?-1:1)*(32+rnd()*56);
 if(bank)y=(rnd()<.5?-1:1)*2*(H-b.r)-y;
 const phi=Math.atan2(y-b.y,goal-b.x);
 const candidates=[];
 for(const p of m.pieces){
  if(!m.playable(p))continue;
  const dx=b.x-p.x,dy=b.y-p.y,d=dist(dx,dy);
  const diff=Math.cos(phi-Math.atan2(dy,dx));
  const cut=diff>.19&&(trial>0||rnd()<.55+.061*level);
  const tx=dx-(cut?Math.cos(phi)*(R+b.r):0),ty=dy-(cut?Math.sin(phi)*(R+b.r):0);
  let cost=d-diff*154+(diff<.18?270:0)+rnd()*(trial===0?125:240);
  // Price blocked approaches and avoid vacating the keeper casually.
  if(dir*p.x< -360&&Math.abs(p.y)<G&&dir*b.x> -225)cost+=95;
  for(const q of m.pieces){
   if(q.out||p===q||q===b)continue;
   const rx=q.x-p.x,ry=q.y-p.y,l=dist(tx,ty)||1,u=(rx*tx+ry*ty)/l;
   if(u>0&&u<l&&Math.abs(rx*ty-ry*tx)<l*2*R)cost+=380
  }
  candidates.push({id:p.id,angle:Math.atan2(ty,tx),cost})
 }
 candidates.sort((a,b)=>a.cost-b.cost);
 const chosen=candidates[trial%5===4&&candidates.length>1?1:0];
 if(!chosen)return null;
 let angle=chosen.angle;
 if(trial%4===1)angle+=(rnd()-.5)*.12;
 const power=clamp(.32+.57*rnd()+level*.047,level ? .54 : .35,1)*MAX;
 return {id:chosen.id,angle,power}
}
// Score a short independent preview. No rendering, recording or real-world
// side effects. At most one trial per animation frame on the live board.
function value(m,a,superOn){
 const k=m.turn,dir=k?-1:1;
 const sim=new Match(m.opt);
 sim.record=()=>{};
 sim.turn=k;sim.phase='aim';sim.ballType=m.ballType;
 sim.pieces=m.pieces.map(p=>({...p}));sim.meters=m.meters.slice();
 sim.round=m.round;sim.formation=m.formation;sim.marks=m.marks;sim.move=m.move;sim.freezeCount=m.freezeCount;sim.shields=m.shields.slice();
 sim.focus=m.focus;sim.fuse=m.fuse;sim.gums=m.gums.map(g=>({...g}));sim.outMask=m.outMask;
 sim.mouth=m.mouth;sim.dry=m.dry;sim.ready=superOn;
 if(!sim.fire(a.id,a.power*Math.cos(a.angle),a.power*Math.sin(a.angle)))return -1e6;
 const s=sim.shot;
 for(let i=0;i<188&&sim.phase==='moving';i++)sim.step();
 if(sim.phase==='goal')return sim.scorer===k?1100:-1750;
 if(m.last){
  let score=s.kos.length*510+(s.hit?95:-130);
  for(const q of sim.pieces)if(q.team!==k&&!q.out){
   score+=(Math.abs(q.x)-Math.abs(m.pieces[q.id].x))*.28;
   if(Math.abs(q.y)<m.mouth-R)score+=q.vx*Math.sign(q.x)*.14
  }
  return score
 }
 const b=sim.ball;
 if(m.double&&s.goals.length)return (sim.score[k]-sim.score[1-k])*925;
 const progress=dir*(b.x-m.pieces[b.id].x);
 const threat=sim.threat(b.x,b.y,b.vx,b.vy);
 return progress*.66+(s.hit?82:-116)+(s.credit.shots?45:0)
   +dir*b.vx*.093-Math.abs(b.y)*.15+(threat?dir*b.vx>0?155:-260:0)
   +(s.zaps||0)*5+(s.kos&&s.kos.length||0)*130
}
function plan(m,level,rnd=Math.random){
 const [count,noise,,chance]=skills[level];
 const boost=m.canPower&&!(m.last&&m.shields[1-m.turn])&&rnd()<chance;
 let trial=0,best=null,high=-Infinity;
 return function consider(){
  const a=route(m,rnd,level,trial++);
  if(!a)return null;
  // Reject whiffs and own goals caused by aiming error, too. Leave some
  // uncertainty at release so the CPU is not a perfect trick-shot solver.
  const drift=(rnd()*2-1)*noise*Math.PI/180*(m.last?(m.dry>=6?.23:.5):1);
  const planned=level===1 ? .3*drift : level ? .39*drift : 0;
  a.angle+=planned;
  const score=count>1?value(m,a,boost):0;
  a.angle+=drift-planned;
  if(score>high){best=a;high=score}
  if(trial<count&&high<1000)return null;
  const angle=best.angle;
  return {id:best.id,dx:best.power*Math.cos(angle),dy:best.power*Math.sin(angle),boost}
 }
}
root.Arcade={bracket,valid,plan};
})(typeof window==='undefined'?module.exports:window);
