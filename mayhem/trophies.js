/* Offline only. The players are people, not their selected captains. */
(function(root){
'use strict';
const {heroes,medals}=root.Mayhem||require('./match.js').Mayhem;
const names=['Rexton','Bevin'],key='mayhemTrophies1';
const count=v=>Number.isSafeInteger(v)&&v>=0?v:0;
function player(p={}){
 return {wins:count(p.wins),goals:count(p.goals),best:count(p.best),run:count(p.run),
  picks:heroes.map((_,i)=>count(p.picks&&p.picks[i])),
  high:[count(p.high&&p.high[0]),count(p.high&&p.high[1])]}
}
class Cabinet {
 constructor(storage){
  this.storage=storage;
  let data={};
  try{data=JSON.parse(storage.getItem(key))||{};this.local=true}catch(e){this.local=false}
  this.players=names.map((_,i)=>player(data.players&&data.players[i]||{}));
  // Bit 0 and 1 are the two kids. Bit 2 is an Arcade player.
  this.stamps=medals.map((_,i)=>count(data.stamps&&data.stamps[i])&7);
  this.finished=new WeakSet()
 }
 get earned(){return this.stamps.filter(Boolean).length}
 get matches(){return this.players[0].wins+this.players[1].wins}
 favorite(i){
  const p=this.players[i],n=Math.max(...p.picks);
  return n?p.picks.indexOf(n):-1
 }
 save(){
  try{
   this.storage.setItem(key,JSON.stringify({players:this.players,stamps:this.stamps}));this.local=true
  }catch(e){this.local=false}
 }
 stamp(id,k,red,solo){
  if(!medals[id]||solo&&k!==0)return false;
  const mask=solo?4:1<<(k^red);
  if(this.stamps[id]&mask)return false;
  this.stamps[id]|=mask;this.save();return true
 }
 finish(m){
  if(m.opt.stage!=null||m.winner==null||this.finished.has(m))return;
  this.finished.add(m);
  for(let k=0;k<2;k++){
   const p=this.players[k^m.opt.red],a=m.score[k],b=m.score[1-k];
   if(!m.last)p.goals+=a;
   // Each kickoff is a vote, including a partner subbed in for a goal.
   if(m.appearances)m.appearances[k].forEach((n,i)=>p.picks[i]+=n);
   else p.picks[m.opt.picks[k]]++;
   if(k!==m.winner){p.run=0;continue}
   p.wins++;p.run++;p.best=Math.max(p.best,p.run);
   if(m.last)continue;
   if(a-b>p.high[0]-p.high[1]||a-b===p.high[0]-p.high[1]&&a>p.high[0])p.high=[a,b]
  }
  this.save()
 }
}
root.Trophies={Cabinet,names};
})(typeof window==='undefined'?module.exports:window);
