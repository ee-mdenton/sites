/* Pool Soccer Mayhem | local two-player and offline Arcade controller */
(function(){
'use strict';
const $=id=>document.getElementById(id),$$=s=>Array.from(document.querySelectorAll(s));
const {heroes,lastHeroes,balls,Match,MAX,R,modes,medals,normalize}=Mayhem;
const {names,Cabinet}=Trophies;
let storage;try{storage=window.localStorage}catch(e){}
const book=new Cabinet(storage);
const team=k=>k?'Blue':'Red',side=k=>team(k).toLowerCase(),icon=n=>'<i aria-hidden="true" data-icon="'+n+'"></i>';
const button=(id,value,cl='plain')=>'<button type="button" class="'+cl+'" id="'+id+'">'+value+'</button>';
const ballImg=n=>'<span class="ball b'+n+'"'+(n>=8?' style="background-image:url('+Art.ballURL(n)+');background-size:100% 100%"':'')+'></span>';
const pressed=(el,on)=>el.setAttribute('aria-pressed',on?'true':'false');
const click=(id,fn)=>$(id).onclick=fn;
function icons(){
 $$('i[data-icon]:empty').forEach(el=>{el.innerHTML='<svg focusable="false" aria-hidden="true"><use href="#ic-'+el.dataset.icon+'" xlink:href="#ic-'+el.dataset.icon+'"></use></svg>'})
}
const defaults={master:85,music:40,sfx:90,voice:84};
const prefs={...defaults,classicCamera:false,low:false,mild:matchMedia('(prefers-reduced-motion: reduce)').matches,
 to:3,series:3,mode:'',red:0,mayhem:true,tag:false,ko:false,double:false,second:2,supers:true,classicSupers:false,stadium:true,classicStadium:false,ball:0,replays:true,next:Math.random()<.5?0:1};
try{
 const saved=JSON.parse(localStorage.getItem('mayhemOptions1')||'{}');
 for(const k of Object.keys(prefs)){
  if(k in defaults){
   const v=saved[k];
   if(v===false)prefs[k]=0;
   else if(Number.isFinite(v))prefs[k]=Math.min(100,Math.max(0,Math.round(v)))
  }else if(typeof saved[k]===typeof prefs[k])prefs[k]=saved[k]
 }
}catch(e){}
const targets=[1,3,5,7];
if(!targets.includes(prefs.to))prefs.to=3;
if(!Number.isInteger(prefs.ball)||!balls[prefs.ball])prefs.ball=0;
if(![1,3,5].includes(prefs.series))prefs.series=3;
if(!Number.isInteger(prefs.second)||!balls[prefs.second])prefs.second=2;
if(!Object.hasOwnProperty.call(modes,prefs.mode))Object.assign(prefs,normalize(prefs));
prefs.red=Number(prefs.red===1);prefs.mayhem=prefs.mode!=='classic';
prefs.next=prefs.next===1?1:0;
function save(){
 try{localStorage.setItem('mayhemOptions1',JSON.stringify(prefs))}catch(e){}
 Music.set(prefs);Announcer.set(prefs.master>0&&prefs.voice>0);
 document.body.classList.toggle('mild',prefs.mild)
}
save();icons();
let page,modal=null,first,picker,picks,chosen,match,field,show,aim=null;
let frame=0,lastFrame=0,slowFor=0,autoLow=false,rollTick=0,paused=false,booting=false;
let lastFocus,run=null;
const stage=$('game'),canvas=$('effects');
function unlock(){
 Music.unlock();
 if(!paused)Music.scene(page==='match'&&match&&match.phase!=='win'?(match.clutch?'clutch':'game'):'menu')
}
// The opening tap can be on the stadium as well as on a button.
document.addEventListener('pointerup',()=>{if(!document.hidden)unlock()},{once:true});
document.addEventListener('click',e=>{
 if(e.target.closest('button')&&!e.target.closest('button').disabled){unlock();Music.fx('tap')}
},true);
function sparks(container,n,colors){
 const outer=document.createElement('div');outer.className='sparks';outer.setAttribute('aria-hidden','true');
 for(let i=0;i<n;i++){
  const el=document.createElement('b');
  el.style.cssText='top:'+Math.random()*122+'%;left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*5+'s;animation-duration:'+(1.7+Math.random()*3)+'s;background:'+colors[i%colors.length];
  outer.appendChild(el)
 }
 container.appendChild(outer)
}
sparks($('title'),28,['#fff','#ffdf45','#49deff','#ff3d37']);
function go(next){
 page=next;stage.dataset.page=page;
 $$('.page').forEach(e=>{e.hidden=e.id!==next});
 $$('.tools')[0].hidden=next==='match';$('back').hidden=next==='title';
 if(next!=='match'){
  cancel();cpu=null;cancelAnimationFrame(frame);frame=0;match=null;
  Music.scene('menu');
  if(next!=='setup'){Announcer.stop();Music.stopCrowd()}
 }
 close()
}
let solo=false,cpu=null,checkpoint=null,park=null;
const powersKey=()=>prefs.mayhem?'supers':'classicSupers';
const roster=()=>prefs.mode==='last'?lastHeroes:heroes;
function groundTip(rule){return !prefs[powersKey()]&&rule.classic?rule.classic:rule.tip}
const stadiumKey=()=>prefs.mayhem?'stadium':'classicStadium';
const cupKey='mayhemArcade1';
function validSave(s){
 const v=s&&s.rules;
 return Arcade.valid(s)&&v&&(!v.mode||['tag','ko','double'].includes(v.mode)||Object.hasOwnProperty.call(modes,v.mode))&&
   (v.mode==='last'?[1,2,3]:targets).includes(v.to)&&
   (v.second==null||Number.isInteger(v.second)&&!!balls[v.second])&&typeof v.mayhem==='boolean'&&
   typeof v.replays==='boolean'&&(v.effects===undefined||typeof v.effects==='boolean')&&Number.isInteger(v.ball)&&v.ball>=0&&v.ball<balls.length
}
try{
 const prior=JSON.parse(localStorage.getItem(cupKey));
 if(validSave(prior)){prior.rules=normalize(prior.rules);checkpoint=prior}
}catch(e){}
function saveCup(r){
 checkpoint=r&&JSON.parse(JSON.stringify(r));
 try{
  if(r)localStorage.setItem(cupKey,JSON.stringify(r));else localStorage.removeItem(cupKey)
 }catch(e){}
}
function home(){
 solo=false;run=null;
 const resume=$('continueRun');resume.hidden=!checkpoint;
 if(checkpoint)resume.innerHTML=icon('play')+'Continue • '+heroes[checkpoint.player].name+' • '+(checkpoint.level+1)+'/7';
 go('title')
}
function pickStart(single=false){
 solo=single;run=null;park=null;
 first=picker=solo?0:prefs.next;chosen=first;picks=[-1,-1];go('draft');draft()
}
// Fullscreen must be requested inside the tap, before Art.ready or any await.
const root=document.documentElement;
const installed=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches||
 (matchMedia('(display-mode: fullscreen)').matches&&!fullElement());
const fullElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
let triedFull=false;
function syncFull(){
 const b=$('screenMode');
 if(b)b.textContent=fullElement()?'Exit fullscreen':'Fullscreen'
}
function screenHelp(){
 const tip=$('screenTip');
 if(tip)tip.textContent='On iPad: Safari → Share → Add to Home Screen. Open the game from its icon.'
}
function toggleFull(){
 triedFull=true;
 const exit=fullElement(),el=exit?document:root;
 const fn=exit?(document.exitFullscreen||document.webkitExitFullscreen):
  (root.requestFullscreen||root.webkitRequestFullscreen||root.webkitRequestFullScreen);
 if(!fn){screenHelp();return}
 try{
  const result=fn.call(el);
  if(result&&result.catch)result.catch(screenHelp)
 }catch(e){screenHelp()}
}
for(const name of ['fullscreenchange','webkitfullscreenchange']){
 document.addEventListener(name,()=>{syncFull();requestAnimationFrame(()=>{resize();wake()})})
}
document.addEventListener('webkitfullscreenerror',screenHelp);
async function enter(single,resume=false){
 if(!triedFull&&!installed()&&!fullElement()&&
    (navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches))toggleFull();
 if(booting)return;booting=true;
 await Art.ready;booting=false;
 if(page!=='title'||modal)return;
 if(resume&&checkpoint){
  solo=true;run=JSON.parse(JSON.stringify(checkpoint));first=picker=0;
  remember(run.rules);ladder()
 }else pickStart(single)
}
function choose(i){
 if(picks.includes(i))return;
 chosen=i;Music.fx('select');updateDraft(true)
}
function draft(){
 $('draft').querySelector('h1').innerHTML=solo?'Pick your <em>captain</em>':'Pick your <em>champions</em>';
 $('roster').textContent='';
 roster().forEach((hero,i)=>{
  const b=document.createElement('button');
  b.className='pick';b.style.setProperty('--tint',hero.tint+'bc');
  b.setAttribute('aria-label',hero.name+' — '+hero.power);
  b.appendChild(Art.thumb(i,Number(i===1),0,true));
  b.insertAdjacentHTML('beforeend','<span class="name">'+hero.name+'</span>');
  if(picks.includes(i)){
   const k=picks.indexOf(i);b.disabled=true;
   b.insertAdjacentHTML('beforeend','<span class="badge '+side(k)+'">'+icon('check')+' '+team(k)+'</span>')
  }
  b.onclick=()=>choose(i);$('roster').appendChild(b)
 });
 icons();updateDraft()
}
function updateDraft(act=false){
 $('first').innerHTML=solo?'Arcade cup • <em>7 rivals</em>':'<em>'+team(picker)+'</em> '+(first===picker?'picks first':'picks next');
 $('talent').textContent=roster()[chosen].tip;
 $$('.pick').forEach((b,i)=>{b.classList.toggle('active',chosen===i);pressed(b,chosen===i)});
 $('confirm').className='cta '+side(picker);$('confirm').innerHTML=icon('check')+'Lock in';
 $('teams').textContent='';
 for(let k=0;k<2;k++){
  const idx=k===picker?chosen:picks[k],hero=roster()[idx];
  const el=document.createElement('div');el.className='side '+side(k);
  el.innerHTML='<b>'+(solo?(k?'Boss':'You'):team(k))+(picks[k]>=0?' ✓':'')+'</b>';
  if(solo&&k){
   if(chosen<2){el.appendChild(Art.thumb(1-chosen,1,1));el.insertAdjacentHTML('beforeend','<strong>'+heroes[1-chosen].name+'</strong><small>Final boss</small>')}
   else el.insertAdjacentHTML('beforeend','<span class="question">?</span><small>Rexton or Bevin</small>')
  }else if(hero){
   const portrait=Art.thumb(idx,k,picks[k]>=0?3:0);
   el.appendChild(portrait);
   if(act&&k===picker&&!prefs.mild){
    const pose=f=>{
     if(page!=='draft'||!portrait.isConnected)return;
     const ctx=portrait.getContext('2d');ctx.clearRect(0,0,352,352);
     Art.paint(ctx,idx,k,f,176,352,352)
    };
    setTimeout(()=>pose(1),70);setTimeout(()=>pose(2),240);setTimeout(()=>pose(0),615)
   }
   el.insertAdjacentHTML('beforeend','<strong>'+hero.name+'</strong><small>'+hero.power+'</small>')
  }else el.insertAdjacentHTML('beforeend','<span class="question">?</span>');
  $('teams').appendChild(el)
 }
 icons()
}
click('play',()=>enter(false));
click('single',()=>enter(true));
click('continueRun',()=>enter(true,true));
click('confirm',()=>{
 if(picks.includes(chosen))return;
 picks[picker]=chosen;Announcer.pick(chosen);
 if(solo){go('setup');setup()}
 else if(first===picker){
  picker=1-picker;chosen=picks.includes(picker)?first:picker;draft()
 }else{go('setup');setup()}
});
function back(){
 if(page==='ladder'){go('setup');setup()}
 else if(page==='setup'&&solo){chosen=picks[0];run=null;picker=0;picks=[-1,-1];go('draft');draft()}
 else if(page==='setup'){
  picker=1-first;chosen=picks[picker];picks[picker]=-1;go('draft');draft()
 }else if(page==='draft'&&first!==picker){
  Announcer.stop();Music.stopCrowd();picker=first;chosen=picks[first];picks[first]=-1;draft()
 }else if(page==='draft')home()
}
click('back',back);
for(const [id,[title,,symbol]] of Object.entries(modes)){
 const badge=id==='classic'?ballImg(0):id==='mayhem'?ballImg(1):icon(symbol);
 document.querySelector('.modes').insertAdjacentHTML('beforeend',button(id,badge+'<strong>'+title+'</strong>','mode'));
 click(id,()=>{prefs.mode=id;prefs.mayhem=id!=='classic';slot='ball';setup()})
}
click('switchSides',()=>{prefs.red=1-prefs.red;setup()});
let slot='ball';
const modTips={
 tag:'Draft a partner. Swap between goals and share Super power.',
 ko:'Sink rivals in their net until kickoff. Clear all five to score!',
 double:'Play with two balls. Both can score on the same shot.',
 supers:'Charge your captain’s special move, then tap Super before shooting.',
 stadiumFx:'Turn on the stadium’s special tricks.'
};
for(const key of Object.keys(modTips))click(key,()=>{
 const field=key==='stadiumFx'?stadiumKey():key==='supers'?powersKey():key;
 prefs[field]=!prefs[field];
 if(key==='double')slot='ball';
 setup();
 if(prefs[field])$('modeTip').textContent=key==='tag'&&prefs.mode==='last'?'Draft a partner. Switch captains between rounds!':modTips[key]
});
click('randomize',()=>{
 const pick=a=>a[Math.floor(Math.random()*a.length)],coin=()=>Math.random()<.5;
 const mode=pick(Object.keys(modes));
 Object.assign(prefs,{mode,mayhem:mode!=='classic',to:pick(targets),series:pick([1,3,5]),tag:coin(),ko:coin(),double:coin(),
  ball:Math.floor(Math.random()*balls.length),second:Math.floor(Math.random()*balls.length)});
 prefs[stadiumKey()]=coin();prefs[powersKey()]=coin();
 if(!solo)park=Math.floor(Math.random()*Field.homes.length);
 slot='ball';Music.fx('reveal');setup()
});
click('ballOne',()=>{slot='ball';setup()});
click('ballTwo',()=>{slot='second';setup()});
const ballButtons=balls.map((b,i)=>{
 const el=document.createElement('button');el.setAttribute('aria-label',i?b.name:'Ball Roulette');
 el.innerHTML=i?ballImg(i):icon('shuffle');
 el.onclick=()=>{prefs[slot]=i;setup();if(i&&i<8)Music.fx('ball',.7,i)};
 $('ballChoice').appendChild(el);return el
});
$('ballChoice').insertAdjacentHTML('afterend','<div id="lastBall" aria-live="polite"></div>');
function setup(){
 const id=prefs.mode,tour=id==='tour',last=id==='last',locked=id!=='mayhem',pair=!locked&&prefs.double;
 if(!pair)slot='ball';
 $('kickoff').innerHTML=icon(solo?'trophy':'play')+(solo?'See lineup':prefs.tag?'Pick partners':last?'Battle!':'Kick off');
 for(const key of Object.keys(modes))pressed($(key),key===id);
 $('modeTip').textContent=modes[id][1];
 $('switchSides').hidden=solo;
 $('switchSides').innerHTML='<span>'+names[prefs.red]+'</span>'+icon('shuffle')+'<span>'+names[1-prefs.red]+'</span>';
 $('switchSides').setAttribute('aria-label','Swap players. Red: '+names[prefs.red]+'. Blue: '+names[1-prefs.red]);
 pressed($('replays'),prefs.replays);
 pressed($('stadiumFx'),prefs[stadiumKey()]);
 pressed($('supers'),prefs[powersKey()]);pressed($('tag'),prefs.tag);
 $('ko').disabled=$('double').disabled=last;
 pressed($('ko'),last||prefs.ko);pressed($('double'),!last&&prefs.double);
 $('choosePark').hidden=solo||tour;
 $('choosePark').innerHTML=icon('gamepad-2')+(park==null?'Stadium: Random':Field.homes[park].name);
 const target=last?prefs.series:tour?5:prefs.to;
 $('goalPrefix').textContent=last?'Best of':'First to';
 $('goalUnit').textContent=(last?'round':'goal')+(target===1?'':'s');
 $('goals').setAttribute('aria-label',last?'Best of rounds':'Goals to win');
 $$('#goals button').forEach(el=>{
  const n=Number(el.textContent);
  el.hidden=last&&n===7;el.disabled=tour;pressed(el,n===target)
 });
 $('ballSlots').hidden=!pair;
 if(pair)for(const [i,key] of ['ball','second'].entries()){
  const el=$(i?'ballTwo':'ballOne'),n=prefs[key];
  el.innerHTML='Ball '+(i+1)+(n?ballImg(n)+balls[n].name:icon('shuffle')+'Random');
  pressed(el,key===slot)
 }
 $('ballChoice').hidden=locked;$('lockedBall').hidden=!locked;
 $('lockedBall').innerHTML=last?icon('crown')+' Last puck: +25% power'+(prefs.supers?' & instant Super':''):
  tour?icon('shuffle')+' Stadium + '+(prefs.double?'two balls':'ball')+' shuffle':
  ballImg(0)+(prefs.double?'Two classic balls'+ballImg(0):'Classic ball');
 ballButtons.forEach((el,i)=>pressed(el,prefs[slot]===i));
 const n=prefs[slot],b=balls[n];$('lastBall').hidden=locked;
 $('lastBall').textContent=n?b.name+' • '+b.tip:'A new ball after every goal!';
 icons();save()
}
click('choosePark',()=>{
 const options=[null,7,0,6,1,2,3,4,5],active=prefs[stadiumKey()];
 dialog('Choose stadium','<div class="parkList"></div>');
 const grid=$('dialog').querySelector('.parkList');
 for(const id of options){
  const home=Field.homes[id],rule=Mayhem.grounds[id],el=document.createElement('button');
  el.style.setProperty('--park',home?home.light:'#ffea49');
  el.style.setProperty('--shade',home?home.dark:'#393583');
  el.setAttribute('aria-pressed',park===id);
  if(home){
   el.appendChild(Field.preview(id,active));
   el.appendChild(Art.thumb(id,Number(id===1),0,true))
  }else el.innerHTML='<i aria-hidden="true">?</i>';
  const title=home?home.name:'Random';
  const detail=!home?'Any of 8 stadiums':!rule?'Standard pitch':active?groundTip(rule):rule.name+' • Off';
  el.insertAdjacentHTML('beforeend','<strong>'+title+'</strong><span>'+detail+'</span>');
  el.onclick=()=>{park=id;close();setup()};
  grid.appendChild(el)
 }
});
click('replays',()=>{prefs.replays=!prefs.replays;setup()});
$$('#goals button').forEach(el=>el.onclick=()=>{prefs[prefs.mode==='last'?'series':'to']=Number(el.textContent);setup()});
function ladder(){
 const n=run.level,id=run.order[n],boss=n===6;
 picks=[run.player,id];go('ladder');
 $('ladder').classList.toggle('boss',boss);
 $('ladder').style.setProperty('--venue',Field.homes[id].main);
 $('levelText').innerHTML=(boss?'Final boss':'Match '+(n+1)+' of 7')+' • <em>'+run.points+' pts</em> • '+Field.homes[id].name;
 $('levelRule').textContent=modes[prefs.mode][0]+(prefs.mode==='last'?' • Best of '+prefs.series:prefs.mode==='tour'?' • First to 5':prefs.to===1?' • 1 goal wins':' • First to '+prefs.to);
 for(let k=0;k<2;k++){
  const e=$(k?'theirHero':'yourHero'),i=picks[k],h=roster()[i];
  e.classList.toggle('longName',h.name.length>12);
  e.textContent='';e.appendChild(Art.thumb(i,k,k?1:3));
  e.insertAdjacentHTML('beforeend','<div><b>'+(k?(boss?'Boss':'CPU'):'You')+'</b><strong>'+h.name+'</strong></div><small>'+(prefs[powersKey()]?h.power:'')+'</small>')
 }
 $('venueTip').textContent=run.rules.effects&&Mayhem.grounds[id]?groundTip(Mayhem.grounds[id]):'';
 const path=$('path');path.textContent='';
 run.order.forEach((idx,i)=>{
  const li=document.createElement('li'),won=i<n;
  li.className=won?'done':n===i?'now':'';
  if(i===n)li.setAttribute('aria-current','step');
  li.setAttribute('aria-label',(won?'Won':i===n?'Next':'Rival')+': '+heroes[idx].name);
  li.appendChild(Art.thumb(idx,1,won?5:0,true));
  li.insertAdjacentHTML('beforeend','<b>'+(won?icon('check'):i===6?icon('crown'):i+1)+'</b>');
  path.appendChild(li)
 });
 $('fight').innerHTML=icon(boss?'crown':'play')+(boss?'Beat the boss':'Kick off');
 icons();Announcer.pick(id)
}
function rules(){
 const {red,mode,tag,ko,double,mayhem,to,series,ball,second,replays}=prefs;
 return normalize({red,mode,tag,ko,double,effects:prefs[stadiumKey()],supers:prefs[powersKey()],
  mayhem,to:mode==='last'?(series+1)/2:to,ball,second,replays})
}
function remember(opt){
 if(opt.mode==='last')prefs.series=opt.to*2-1;
 else{
  if(opt.mode!=='tour')prefs.to=opt.to;
  if(opt.mode==='mayhem'){prefs.ball=opt.ball;prefs.second=opt.second}
  prefs.double=opt.double;prefs.ko=opt.ko
 }
 prefs.mode=opt.mode;prefs.mayhem=opt.mayhem;prefs.tag=opt.tag;prefs.replays=opt.replays;
 prefs[stadiumKey()]=!!opt.effects;prefs[powersKey()]=opt.supers
}
function startCup(){
 run.rules=rules();saveCup(run);ladder()
}
click('fight',()=>begin({...run.rules,first:0,picks:picks.slice(),stage:run.level}));
click('cupSettings',()=>{go('setup');setup()});
click('kickoff',()=>{
 if(solo){
  if(!run)run=Arcade.bracket(picks[0]);
  if(checkpoint&&checkpoint.level>0&&!run.rules){
   dialog('New arcade cup?','<p>This replaces your saved run at match '+(checkpoint.level+1)+'.</p><div class="actions">'+button('no','Go back')+button('yes','Start','cta')+'</div>');
   click('no',close);click('yes',startCup)
  }else startCup()
 }else{
  prefs.next=1-first;save();begin({...rules(),first:1-first,picks:picks.slice()})
 }
});

function dialog(title,body){
 if(!modal)lastFocus=document.activeElement;
 cancel();Music.charge(0);paused=true;Announcer.stop();modal=title;$('overlay').hidden=false;
 $('dialog').classList.toggle('optionsPanel',title==='Settings');
 $('dialog').classList.toggle('guidePanel',title==='Ball guide'||title==='Super guide');
 $('dialog').classList.toggle('bookPanel',title==='Rivalry tracker'||title==='Stadium medals');
 $('dialog').classList.toggle('stadiumPanel',title==='Choose stadium');
 $('dialog').classList.toggle('installPanel',title==='Install Mayhem'||title==='Offline play');
 $('dialog').innerHTML=button('closeDialog',icon('x'),'icon close')+'<h2 id="dialogTitle">'+title+'</h2>'+body;
 $('closeDialog').setAttribute('aria-label','Close');click('closeDialog',close);
 $('dialog').scrollTop=0;icons();
 const focus=$('dialog').querySelector('.cta')||$('closeDialog');
 focus.focus({preventScroll:true})
}
function close(){
 $('overlay').hidden=true;modal=null;paused=false;
 if(lastFocus&&lastFocus.isConnected&&!lastFocus.closest('[hidden]'))lastFocus.focus({preventScroll:true});
 lastFocus=null;
 if(match&&page==='match'&&match.phase!=='win')wake()
}
function openBook(trophies=false){
 const r=book.players,medalCount=book.earned+'/8';
 const tabs='<div class="tabs recordTabs">'+button('vsTab',icon('users')+'Rivalry','')+
  button('medalsTab',icon('trophy')+'Medals '+medalCount,'')+'</div>';
 let body;
 if(trophies){
  const list=medals.map((item,i)=>{
   const g=Field.homes[i],stamp=book.stamps[i];
   const owners=[...names,'Arcade'].filter((_,k)=>stamp&(1<<k));
   const who=owners.length===3?'Both + Arcade':owners.join(' + ');
   return '<div class="stamp '+(stamp?'earned':'')+'" style="--park:'+g.light+';--shade:'+g.dark+'">'+
    '<div class="coin">'+icon(item.icon)+'</div><small>'+g.name+'</small><strong>'+item.name+'</strong>'+
    '<div>'+item.tip+'</div><b>'+(stamp?icon('check')+who:'Not earned')+'</b></div>'
  }).join('');
  body='<div class="stamps">'+list+'</div>'
 }else{
  const streak=r.findIndex(v=>v.run>0);
  const summary=book.matches?(streak<0?'':names[streak]+' • '+r[streak].run+' in a row!'):'Finish a 2-player match to start!';
  const row=(label,values)=>'<div class="recordRow"><span>'+values[0]+'</span><b>'+label+'</b><span>'+values[1]+'</span></div>';
  body='<div class="vsHead"><strong>Rexton</strong><b>'+r[0].wins+' : '+r[1].wins+'</b><strong>Bevin</strong></div>'+
   '<div class="recordSummary">'+book.matches+(book.matches===1?' game':' games')+' • '+summary+'</div>'+
   row('Lifetime goals',r.map(p=>p.goals))+row('Best streak',r.map(p=>p.best))+
   row('Biggest win',r.map(p=>p.high[0]?p.high.join(' : '):'—'))+
   row('Favorite captain',r.map((p,i)=>(heroes[book.favorite(i)]||{}).name||'—'))
 }
 dialog(trophies?'Stadium medals':'Rivalry tracker',tabs+body+
  '<div class="bookNote">'+(book.local?(trophies?'Turn stadium effects on to collect medals.':'2 players only • Switch sides in Match Setup.')+' Saved in this browser.':'Storage unavailable • This session only.')+'</div>');
 pressed($('vsTab'),!trophies);pressed($('medalsTab'),trophies);
 click('vsTab',()=>openBook());click('medalsTab',()=>openBook(true))
}
click('cabinet',()=>openBook());
function settings(){
 const sliders=[['master','volume-2','Master volume'],['music','music','Music'],['sfx','audio-lines','Sound effects'],['voice','mic','Announcer']];
 const switches=[['classicCamera','orbit','Classic camera'],['low','gamepad-2','Light mode'],['mild','sparkles','Less motion']];
 dialog('Settings','<div class="options">'+
  '<section class="mixer" aria-label="Sound mixer"><h3>Sound mixer</h3>'+
  sliders.map(([key,i,title])=>'<div class="level" data-level="'+key+'"><label for="'+key+'">'+icon(i)+title+'</label>'+
   '<output for="'+key+'" id="'+key+'Read"></output>'+
   '<input type="range" min="0" max="100" step="1" id="'+key+'"></div>').join('')+'</section>'+
  '<section class="videoPrefs" aria-label="Game settings"><h3>Gameplay</h3>'+
  switches.map(([key,i,title])=>button(key,icon(i)+title+'<b aria-hidden="true"></b>','toggle')).join('')+
  '<p class="caption" id="screenTip">Light mode saves power on older iPads.</p></section></div>'+
  '<div class="mixActions">'+button('resetAudio',icon('rotate-ccw')+'Reset sound')+
  (installed()?'':button('screenMode','Fullscreen'))+button('done','Done','cta')+'</div>');
 if($('screenMode')){syncFull();click('screenMode',toggleFull)}
 function draw(key){
  const slider=$(key),v=prefs[key];
  slider.value=v;
  slider.style.setProperty('--fill',v+'%');
  slider.setAttribute('aria-valuetext',v===0?'Muted':v+'%');
  $(key+'Read').textContent=v===0?'Off':v+'%';
  slider.parentNode.classList.toggle('muted',v===0)
 }
 for(const [key] of sliders){
  const slider=$(key);draw(key);
  slider.oninput=()=>{
   prefs[key]=Number(slider.value);draw(key);save()
  };
  slider.onchange=()=>{
   if(key==='sfx'||key==='master')Music.fx('kick',.85);
   if(key==='voice'&&prefs.voice)Announcer.say('shot',true)
  }
 }
 click('resetAudio',()=>{
  Object.assign(prefs,defaults);
  for(const [key] of sliders)draw(key);
  save();Music.fx('select')
 });
 for(const [key] of switches){
  pressed($(key),prefs[key]);
  click(key,()=>{
   prefs[key]=!prefs[key];pressed($(key),prefs[key]);save();
   autoLow=false;slowFor=0;resize()
  })
 }
 click('done',match?pause:close)
}
function lastGuide(){
 dialog('Last Puck Standing','<p>Take turns. Sink all five rivals in <em>either goal!</em><br>Your own pucks bounce back on your turn.</p>'+
  '<p class="caption">One puck left? Get +25% power'+(prefs.supers?' and a full Super':'')+'!<br>Six turns with no KO? The goals start getting wider.</p>'+
  '<div class="actions">'+button('superGuide',icon('zap')+'Supers')+button('done','Got it','cta')+'</div>');
 click('superGuide',superGuide);click('done',close)
}
function help(){
 if((match&&match.last)||page==='setup'&&prefs.mode==='last')return lastGuide();
 const steps=['Pick a puck','Pull back','Let go!'].map((line,i)=>{
  const x=i===2?97:70,y=i===2?63:78;
  return '<div><svg viewBox="0 0 190 130" aria-hidden="true"><rect height="130" width="190" fill="#1a9b61"/><path d="M145 0 V130 M120 27 H190 V103 H120 Z" stroke="#ffffff88" fill="none" stroke-width="3"/>'+
   (i===1?'<circle r="55" cx="70" cy="78" fill="#ff172f66"/><path d="M30 105 L122 48" stroke-width="6" stroke-dasharray="8,4" stroke="white"/>':'')+
   (i===2?'<path d="M14 85 L60 66 M33 99 L69 80" stroke="#ffdf2c" stroke-width="6"/>':'')+
   '<circle cx="'+x+'" cy="'+y+'" r="25" fill="#ff2144" stroke="#081237" stroke-width="5"/><text fill="white" font-size="32" x="'+x+'" y="'+(y+11)+'" text-anchor="middle">R</text>'+
   (!i?'<circle cx="70" cy="78" r="32" stroke="#fff" stroke-width="4" stroke-dasharray="4 7" fill="none"/>':'')+
   '<circle cx="'+(i===2?148:137)+'" cy="'+(i===2?32:41)+'" r="17" fill="white" stroke="#15254f" stroke-width="2"/><path d="M136 32 L145 38 L142 48 L132 48 L129 38 Z" fill="#041335" transform="translate('+(i===2?'11 -9':'0 0')+')"/>'+
   (i<2?'<use href="#ic-pointer" x="'+(i===0?53:12)+'" y="'+(i===0?63:86)+'" width="56" height="56" color="#fff77d"/>':'')+
   '</svg><strong>'+line+'</strong></div>'
 }).join('');
 dialog('How to play','<div class="howsteps">'+steps+'</div><p>Take turns. Hit the ball into the other goal!</p>'+
 '<p class="caption">Pull farther for more power. Slide back to cancel.<br>'+(match&&match.ko?'Knock rivals into their goal. All five out? You score!':'Tap a full Super before shooting to use it!')+'</p><div class="actions">'+button('guide',icon('sparkles')+'Balls')+button('superGuide',icon('zap')+'Supers')+button('gotIt','Got it','cta')+'</div>');
 click('guide',ballGuide);click('superGuide',superGuide);click('gotIt',match?pause:close)
}
function ballGuide(){
 const tips=['No special powers.','Burn every puck you hit and blast it away!','Freeze the first puck. Bump it free! All five? The oldest thaws.','Send pucks flying. Each one zaps the next!','Speed up on the first four bounces!','The first rival you hit joins you for your next turn.','Pull pucks along behind the ball!','Bounce harder off the walls!',
  '3… 2… 1… Boom! Every third shot blasts nearby pucks.',
  'The first rival sticks. The next bump pops them free!',
  'Each wall bounce hatches a runner. Up to three at once!',
  'Plow through a line of rivals! Bounces less off walls.'];
 const guide=balls.map((b,i)=>'<div>'+ballImg(i)+'<span><strong>'+b.name+'</strong>'+(tips[i]||b.tip)+'</span></div>').join('');
 dialog('Ball guide','<div class="guide ballGuide">'+guide+'</div><div class="actions">'+button('superGuide',icon('zap')+'Supers')+button('done','Got it','cta')+'</div>');
 click('superGuide',superGuide);click('done',close)
}
function superGuide(){
 const guide=roster().map(h=>'<div><span><strong>'+h.power+'</strong>'+h.tip+'</span></div>').join('');
 dialog(prefs.mode==='last'?'Last Puck Supers':'Super guide','<div class="guide superGuide">'+guide+'</div><div class="actions">'+button('guide',prefs.mode==='last'?icon('target')+'Rules':icon('sparkles')+'Balls')+button('done','Got it','cta')+'</div>');
 $$('.superGuide div').forEach((el,i)=>{
  el.prepend(Art.thumb(i,i===1?1:0,0,true));el.setAttribute('aria-label',heroes[i].name+': '+el.textContent)
 });
 click('guide',prefs.mode==='last'?lastGuide:ballGuide);click('done',close)
}
function matchSetup(){
 const opt=match.opt;
 picks=match.squads[0].slice();first=1-opt.first;picker=opt.first;
 if(run){picks[0]=run.player;first=picker=0}
 remember(opt);
 Announcer.stop();Music.stopCrowd();go('setup');setup()
}
function playerSelect(){
 const single=!!run;
 pickStart(single)
}
function pause(){
 if(!match||match.phase==='win')return;
 const rule=Mayhem.grounds[match.venue];
 const tip=match.last?'Sink rivals in either goal!':match.venue===3?'Score through a portal! +'+Mayhem.awards.portals.pts+' pts':rule&&groundTip(rule);
 dialog('Paused','<div class="ground">'+modes[match.mode][0]+' • '+Field.homes[match.opt.host].name+(tip?' • '+tip:'')+'</div><div class="pauseGrid">'+button('resume',icon('play')+'Resume','cta')+
  button('restart',icon('rotate-ccw')+'Restart')+button('quit',icon('house')+'Home')+
  button('matchSetup',icon('gamepad-2')+'Match setup')+button('playerSelect',icon('users')+'Player select')+
  button('learn',icon('circle-help')+'How to play')+button('gear2',icon('settings')+'Settings')+'</div>'+
  (match.opt.supers?'<p class="hint">'+match.captain().power+' • '+match.captain().tip+'</p>':''));
 click('resume',close);click('learn',help);click('gear2',settings);
 click('matchSetup',()=>ask('Match setup?',matchSetup));
 click('playerSelect',()=>ask('Player select?',playerSelect));
 click('restart',()=>ask('Restart match?',()=>start({...match.opt,picks:match.squads[0].slice()})));click('quit',()=>ask('Leave match?',home))
}
function ask(title,yes){
 dialog(title,'<p>The score will reset.</p><div class="actions">'+button('no','Go back')+button('yes','Yes','cta')+'</div>');
 click('no',pause);click('yes',yes)
}
click('how',help);click('gear',settings);click('pause',pause);click('ballInfo',()=>match.last?lastGuide():ballGuide());
click('skipBtn',()=>{if(match)match.advance()});
$('overlay').onclick=e=>{if(e.target===$('overlay'))close()};
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(modal)close();else if(aim)cancel();else if(match)pause();else back()
 }
 if(modal&&e.key==='Tab'){
  const btns=$$('#dialog button,#dialog input').filter(el=>!el.disabled&&el.getClientRects().length);
  if(!e.shiftKey&&document.activeElement===btns[btns.length-1]){e.preventDefault();btns[0].focus()}
  else if(e.shiftKey&&document.activeElement===btns[0]){e.preventDefault();btns[btns.length-1].focus()}
 }
});
function resize(){
 if(!field)return;
 const w=stage.clientWidth,h=stage.clientHeight;
 cancel();field.resize(w,h,prefs.low||autoLow);show.resize(w,h,prefs.mild);
 if(match&&!document.hidden&&w>=h&&match.phase!=='win')render(0)
}
const kickoffs=new Mayhem.Kickoffs();
// The second captain is drafted in reverse order. In Arcade, choose a
// fresh partner per opponent, so nobody can draft away the next boss.
function startTag(options){
 const bench=[-1,-1];
 const choosePartner=k=>{
  const choices=heroes.map((h,i)=>i).filter(i=>!options.picks.includes(i)&&!bench.includes(i));
  dialog((solo?'Your':team(k))+' partner','<div class="partnerGrid"></div><div class="caption">Tap a teammate. '+(options.to===1?'Then pick your starter!':options.mode==='last'?'Switch between rounds!':'Switch after a goal!')+'</div>');
  const grid=$('dialog').querySelector('.partnerGrid');
  for(const i of choices){
   const h=roster()[i],b=document.createElement('button');
   b.className='partner '+side(k);
   b.appendChild(Art.thumb(i,k,0,true));
   b.insertAdjacentHTML('beforeend','<strong>'+h.name+'</strong><small>'+(options.supers?h.power:'')+'</small>');
   b.onclick=()=>{
    bench[k]=i;Announcer.pick(i);
    if(solo){
     const left=choices.filter(id=>id!==i);
     bench[1]=left[(run.level+options.picks[1])%left.length]
    }else if(bench[1-k]===-1){choosePartner(1-k);return}
    start({...options,bench})
   };
   grid.appendChild(b)
  }
 };
 choosePartner(solo?0:options.first)
}
function begin(options){
 if(options.tag)startTag(options);
 else start(options)
}
function tagChoice(){
 const m=match,k=m.tagSide,box=$('tagIn');
 if(solo&&k===1){
  const swap=m.round>0&&(m.score[0]>m.score[1]||m.round%2);
  const current=Number(m.opt.picks[k]===m.squads[1][k]);
  m.tag(1,swap?1-current:current);return
 }
 box.className=side(k);box.hidden=false;
 box.innerHTML='<h2>'+(solo?'Your':team(k))+' <em>'+(m.round?'next captain':'starter')+'</em></h2><div class="tagCards"></div>'+
  '<div class="tagCharge">'+(m.opt.supers?icon('zap')+(m.shields[k]?'Shield up!':'Shared Super • '+m.meters[k]+'%'):'Pick your captain!')+'</div>';
 m.squads.forEach((squad,i)=>{
  const id=squad[k],h=roster()[id],b=document.createElement('button');
  b.className='tagCard';b.id='sub'+i;
  b.appendChild(Art.thumb(id,k,m.opt.picks[k]===id?0:1));
  b.insertAdjacentHTML('beforeend','<strong>'+h.name+'</strong><span>'+(m.opt.supers?h.power:'')+'</span><b>'+(!m.round?'Start':m.opt.picks[k]===id?'Stay in':'Tag in!')+'</b>');
  b.onclick=()=>{if(match===m&&m.tag(k,i))Announcer.pick(id)};
  box.querySelector('.tagCards').appendChild(b)
 });
 icons()
}
function syncNames(){
 for(let k=0;k<2;k++){
  const hero=heroes[match.opt.picks[k]],plate=$(side(k)+'Name');
  plate.textContent=hero.name;plate.classList.toggle('longName',hero.name.length>12)
 }
}
function start(options){
 $('tagIn').hidden=$('medalToast').hidden=true;
 if(options.mode==='tour')options={...options,host:solo?options.picks[1]:Math.floor(Math.random()*Field.homes.length),to:5,ball:0};
 // A restart keeps the ground; a new two-player match draws a fresh host.
 if(options.host==null)options={...options,host:solo?options.picks[1]:park==null?Math.floor(Math.random()*Field.homes.length):park};
 cpu=null;Music.charge(0);go('match');$('winner').hidden=true;
 if(!field){
  field=new Field($('arena'));show=new Show(canvas,field);
  field.onFallback=()=>{resize();wake()}
 }
 match=new Match(options,event,kickoffs);show.clear();field.setMatch(match);
 $('powers').hidden=!match.opt.supers;
 $('powers').innerHTML=[0,1].map(k=>button('power'+k,icon('zap')+'<span></span><small><b></b></small>','power '+side(k))).join('');
 syncNames();
 for(const k of [0,1]){
  click('power'+k,()=>{
   if(computerTurn()||match.turn!==k||!match.canPower||aim||modal)return;
   show.seenTurn=true;
   if(match.arm())Music.fx('select')
   hud()
  })
 }
 Music.scene('game');Music.fx('start');Announcer.kickoff();
 if(match.tagEnabled&&match.opt.to===1){
  match.ballType=0;match.tagSide=match.turn;match.phaseTo('tag')
 }else match.kickoff();
 resize();wake()
}
function hud(){
 const m=match,k=m.turn,p=m.phase,h=m.captain(),r=m.phase==='replay';
 $('hud').hidden=r||p==='win'||p==='tag';$('skip').hidden=!r;
 if(p==='tag')return;
 $('score').textContent=m.last?m.left(0)+' : '+m.left(1):m.score[0]+' : '+m.score[1];
 $('target').textContent=(solo?(run.level===6?'Boss':'Cup '+(run.level+1)+'/7')+' • ':'')+(m.clutch?'Next goal wins!':m.score.includes(m.opt.to-1)?'Match point!':'First to '+m.opt.to);
 $('ballInfo').hidden=p==='roll';
 $('ballInfo').setAttribute('aria-label',m.last?'Last Puck rules':'Ball effects');
 $('ballInfo').innerHTML=(m.last?icon('target')+' Pucks':m.double?ballImg(m.ballType)+'+'+ballImg(m.secondType):ballImg(m.ballType)+(m.ballType===9?'Bubblegum':m.ballType===11?'Wrecking':balls[m.ballType].name))+icon('circle-help');
 for(let i=0;i<2;i++){
  $(side(i)+'Name').classList.toggle('on',i===(p==='goal'?m.scorer:k));
  const b=$('power'+i),ready=m.canPower&&k===i,charged=!m.shields[i]&&m.meters[i]>=100;
  b.setAttribute('aria-disabled',!ready||computerTurn());b.tabIndex=ready&&!computerTurn()?0:-1;
  b.classList.toggle('armed',ready&&m.ready);b.classList.toggle('charged',charged);pressed(b,ready&&m.ready);
  b.querySelector('span').textContent=m.shields[i]?'Shield up!':ready?(m.ready?'Super on!':computerTurn()?'CPU ready!':'Tap super!'):charged?'Ready!':'Super '+m.meters[i]+'%';
  b.querySelector('b').style.width=(m.shields[i]?100:m.meters[i])+'%';
  b.setAttribute('aria-label',team(i)+' '+m.captain(i).power+(m.shields[i]?' active':' '+m.meters[i]+'%'))
 }
 if(m.last){
  $('target').textContent='Rounds '+m.score.join(' – ')+' • Best of '+(m.opt.to*2-1)+(m.mouth>Mayhem.G?' • Wide goals!':'')
 }else if(m.ko){
  $('target').textContent=m.left(0)+' RED • '+$('target').textContent+' • '+m.left(1)+' BLUE'
 }
 const bar=$('ticker');bar.className=side(k);
 if(p==='aim'){
  const name=h.name+(h.name.endsWith('s')?'’ turn':'’s turn');
  bar.innerHTML=computerTurn()?'<b>CPU</b> • '+(m.ready?h.power:h.name+' is aiming'):m.ready?'<em>'+h.tip+'</em>':'<b>'+(solo?'You':team(k))+'</b> • '+(m.canPower?'Tap super!':m.round===1&&!m.played?'Pull back & release':name)
  if(m.last&&!m.ready&&!computerTurn()){
   bar.innerHTML='<b>'+team(k)+'</b> • '+(m.finalPuck?'Last puck! +25% power':m.canPower?'Tap super!':'Sink rivals in either goal!')
  }else if(!m.played&&m.venue>=0&&!m.ready&&!computerTurn()){
   bar.innerHTML='<b>'+team(k)+'</b> • <em>'+groundTip(Mayhem.grounds[m.venue])+'</em>'
  }
 }else if(p==='moving'&&m.shot.power>=0){
  bar.innerHTML='<b>'+icon('zap')+h.power+'</b>'
 }else bar.textContent='';
 icons()
}

function event(name,q){
 const m=match;
 field.rig.event(name,q,m);
 show.event(name,q,m);
 if(name==='stadium'){field.setHome(m.opt.host,m.venue);return}
 if(name==='tagged'){field.setMatch(m);syncNames();return}
 if(name==='medal'){
  if(book.stamp(q.id,q.team,m.opt.red,solo)){
   const el=$('medalToast');
   el.innerHTML=icon(medals[q.id].icon)+(solo?'You':names[q.team^m.opt.red])+' • '+medals[q.id].name;
   el.hidden=false;icons();clearTimeout(el.timer);el.timer=setTimeout(()=>{el.hidden=true},2100)
  }
  return
 }
 if(name==='firstGoal'){hud();Music.fx('crush',.82);return}
 if(name==='ko'||name==='bomb'){
  Music.fx('stomp');hud();
  if(name==='ko'&&m.shot.kos.length>=2){
   Music.cheer('cheergoal');Announcer.say('shot')
  }
  return
 }
 if(name==='lastStand'||name==='widen'){Music.fx('ready');hud();return}
 if(name==='iron'){Music.fx('iron',q.v/1450);return}
 if(name==='hatch'){Music.fx('chicken');return}
 if(name==='pop'||name==='stick'){Music.fx('hit',.72);return}
 if(name==='replayHit'){if(q.force)Music.fx('slowKick',q.force/1400);return}
 if(name==='replayGoal'){Music.fx('replayBoom',.9,q);return}
 if(name==='points'){
  const key=q.key,a=(m.last?Mayhem.survivalAwards:Mayhem.awards)[key];
  if(!a||key==='rounds'||key==='duels')return;
  if(key==='hits'||key==='goals'||key==='banks'||m.shot.credit.goals)return;
  const badge=document.createElement('span');
  badge.className='awarded '+side(q.team);
  badge.textContent=a.label+' +'+q.points;
  const plate=$(side(q.team)+'Name'),old=plate.querySelector('.awarded');
  if(old)old.remove();
  plate.appendChild(badge);
  setTimeout(()=>badge.remove(),1310);
  return
 }
 if(name==='phase'){
  $('tagIn').hidden=true;
  if(q==='tag'){hud();tagChoice();return}
  if(q==='aim'||q==='win')cpu=null;
  if(q==='aim')field.dirty=true;
  if(q==='roll')rollTick=-1;
  if(q==='reveal'){
   Music.fx('reveal');if(m.ballType<8)Music.fx('ball',.65,m.ballType);

  }
  if(q==='aim'){
   Music.scene(m.clutch?'clutch':'game');Music.fx(m.canPower&&!computerTurn()?'ready':'turn',.82,m.turn);
   if(m.lastAnnounce!==m.round){
    m.lastAnnounce=m.round;
    if(!m.last&&m.clutch&&m.opt.to!==1)Announcer.say('sudden',true);

   }
  }
  if(q==='goal'){
   $$('.awarded').forEach(a=>a.remove());
   const n=m.opt.picks[m.scorer];Music.fx('goal');Music.fx('burst',1,n);Music.cheer('cheergoal');
   if(n===6)Music.fx('chicken');
   Announcer.say(m.last?'over':m.shot.rail&&m.scorer===m.turn?'bank':'goal',true)
  }
  if(q==='replay')Music.fx('replay')
  if(q==='win'){$('medalToast').hidden=true;result()}
  hud();return
 }
 if(name==='shot'){m.played=true;Music.fx('shoot',Math.min(1,q));return}
 if(name==='kick'||name==='hit'||name==='wall'){
  Music.fx(name,Math.min(1,q.v/950));
  if(name==='kick'&&q.drive&&q.v>=1360){
   field.rig.event('bigHit',q,m);show.event('bigHit',q,m);
   Music.fx('crush',Math.min(1,q.v/1680))
  }
  if(name==='kick'&&q.type&&q.type<8&&m.shot.hit&&!m.shot.sound){
   m.shot.sound=true;Music.fx('ball',.85,q.type)
  }
 }else if(name==='super'||name==='ready'){
  Music.fx(name,1,q);if(name==='super')hud()
 }
 else if(name==='near'||name==='save')Music.fx(name);
 else if(name==='bolt'&&q.chain)Music.fx('chain',.69,q.chain);
 else if(name==='burn'||name==='pierce')Music.fx('flame',.8);
 else if(name==='ice'||name==='thaw')Music.fx('ball',.75,2);
 else if(name==='ghost')Music.fx('ball',.9,5);
 else if(name==='fence')Music.fx('chain',1,4);
 else if(name==='stomp'){Music.fx('stomp');field.rig.event('bigHit',q,m)}
 else if(name==='spring')Music.fx('ball',.68,7);
 else if(name==='land')Music.fx('hit',.84);
 else if(name==='warp')Music.fx('ball',.8,6);
 else if(name==='crown')Music.fx('select');
 else if(name==='turbo')Music.fx('flame',.7);
 else if(name==='flock')Music.fx('chicken');
 else if(name==='rise')Music.fx('shoot',.9);
 else if(name==='denied')Music.fx('crush',.62);
 else if(name==='block'){Music.fx('crush',.65);hud()}
 else if(name==='reaction')Announcer.say(q)
}
function result(){
 if(!solo)book.finish(match);
 const w=$('winner'),k=match.winner,stats=match.stats;
 const champion=heroes[match.opt.picks[k]].name;
 const won=solo&&k===0,champ=won&&run.level===6;
 if(won){
  run.points+=stats[0].points;
  if(champ)saveCup(null);
  else{run.level++;saveCup(run)}
 }
 const action=!solo?'Rematch':champ?'New cup':won?'Next rival':'Try again';
 Music.scene('menu');Music.fx('win');Music.cheer('cheerwin');Announcer.say(match.clutchFinish?'win':'over',true);
 w.hidden=false;w.className=side(k)+(solo?' cupResult':'')+(champ?' cupChamp':'');
 const high=stats[0].points===stats[1].points?-1:stats[0].points>stats[1].points?0:1;
 const badges={rounds:'trophy',kos:'target',combos:'zap',duels:'bolt',comebacks:'crown',blocks:'shield',goals:'goal',shots:'target',saves:'shield',tackles:'zap',banks:'sparkles',portals:'orbit',hits:'circle-play'};
 const hasPortal=stats.some(s=>s.portals>0);
 const awards=match.last?Mayhem.survivalAwards:Mayhem.awards;
 const rows=Object.keys(awards).filter(key=>key!=='portals'||hasPortal).map(key=>{
  const a=awards[key];
  return '<div class="statLine '+(key==='rounds'?'goals':key)+'" role="row"><strong role="cell">'+stats[0][key]+'</strong>'+
   '<div role="rowheader">'+icon(badges[key])+a.title+'<small>+'+a.pts+'</small></div>'+
   '<strong role="cell">'+stats[1][key]+'</strong></div>'
 }).join('');
 const points=i=>'<strong role="cell">'+stats[i].points+'</strong>';
 w.innerHTML=button('home',icon('house'),'icon')+
  '<h2 id="champion">'+icon('trophy')+'<span>'+champion+(champ?' <em>wins the cup!</em>':' <em>wins!</em>')+'</span>'+icon('trophy')+'</h2>'+
  '<div class="result"><div id="stats" class="'+(hasPortal?'hasPortal':'')+'" role="table" aria-label="Match stats">'+
  '<div class="columns" role="row"><span role="columnheader">Red</span><span role="columnheader">Match stats</span><span role="columnheader">Blue</span></div>'+
  rows+'<div class="statLine totals" role="row">'+points(0)+'<div role="rowheader">Points</div>'+points(1)+'</div></div>'+
  '<div class="actions gameActions">'+button('rematch',action,'cta')+button('endSetup','Match setup')+button('newPicks','Player select')+'</div></div>';
 $('home').setAttribute('aria-label','Home');
 w.insertAdjacentHTML('beforeend',button('endRecords',icon('trophy'),'icon'));
 $('endRecords').setAttribute('aria-label','Records and medals');
 click('endRecords',()=>openBook(solo||match.medals.some(a=>a.length)));
 for(let i=0;i<2;i++){
  const h=match.opt.picks[i],winner=k===i;
  const earned=match.medals[i],lastMedal=medals[earned[earned.length-1]];
  const wing=document.createElement('div');
  wing.className='wing '+side(i)+(winner?' champ':' runner');
  wing.innerHTML='<div class="podium"></div><strong>'+heroes[h].name+'</strong>'+
   (i===high?'<div class="medal">'+icon('star')+'Top points</div>':'')+
   (lastMedal?'<div class="portalMedal">'+icon(lastMedal.icon)+lastMedal.name+(earned.length>1?' +'+(earned.length-1):'')+'</div>':'');
  const portrait=Art.thumb(h,i,winner?3:5);
  wing.appendChild(portrait);w.appendChild(wing)
 }
 sparks(w,prefs.low||autoLow?28:64,['#fff','#ffc600','#a3eeff','#ff2476']);icons();
 if(solo){
  const line=champ?'Champion':won?'Match '+run.level+' won':'Match '+(run.level+1)+' of 7';
  w.insertAdjacentHTML('beforeend','<div class="cupTotal">'+line+' • '+run.points+' cup pts</div>')
 }
 click('home',home);
 click('rematch',()=>{
  if(!solo)start({...match.opt,picks:match.squads[0].slice(),first:1-match.opt.first,host:null});
  else if(champ){run=Arcade.bracket(run.player);startCup()}
  else if(won)ladder();
  else start({...match.opt,picks:match.squads[0].slice()})
 });
 click('newPicks',playerSelect);
 click('endSetup',()=>{
  if(champ)run=Arcade.bracket(run.player);
  matchSetup()
 })
}
function cancel(){
 if(!aim)return;
 const id=aim.pointerId;aim=null;Music.charge(0);
 if(canvas.hasPointerCapture&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)
}
function touchDown(e){
 if(!match||paused||aim||computerTurn()||e.button!==0||!e.isPrimary)return;
 const m=match,p=m.phase;
 if(p!=='aim'){
  if(p==='replay'||p==='reveal'&&m.t>.18||p==='roll'&&m.t>.12||p==='goal'&&m.t>.55)m.advance();
  return
 }
 const pt=field.table(e.clientX,e.clientY),puck=m.nearest(pt.x,pt.y,Math.max(44,25/field.scale));
 if(!puck)return;
 e.preventDefault();unlock();Music.fx('tap');
 if(canvas.setPointerCapture)try{canvas.setPointerCapture(e.pointerId)}catch(e){}
 show.seenTurn=true;
 aim={id:puck.id,pointerId:e.pointerId,x:e.clientX,y:e.clientY,grip:field.rig.grip(puck),dx:0,dy:0}
}
function pull(e){
 if(!aim||e.pointerId!==aim.pointerId)return;
 e.preventDefault();
 const g=aim.grip;
 aim.dy=(aim.y-e.clientY)/(g.scale*g.slope);
 aim.dx=(aim.x-e.clientX)/g.scale-g.shear*aim.dy;
 Music.charge(Math.min(1,Math.hypot(aim.dx,aim.dy)/MAX))
}
function release(e){
 if(!aim||e.pointerId!==aim.pointerId)return;
 pull(e);const a=aim;cancel();
 if(match&&!paused)match.fire(a.id,a.dx,a.dy)
}
if(window.PointerEvent){
 canvas.addEventListener('pointerdown',touchDown);
 window.addEventListener('pointermove',pull,{passive:false});
 window.addEventListener('pointerup',release);
 canvas.addEventListener('lostpointercapture',e=>{if(aim&&aim.pointerId===e.pointerId)cancel()});
 window.addEventListener('pointercancel',e=>{if(aim&&aim.pointerId===e.pointerId)cancel()});
}else{
 // Safari on the earliest iPads uses Touch Events. Preserve a single finger
 // across the whole shot, including when it crosses a HUD control.
 function finger(fn){
  return e=>{
   for(let i=0;i<e.changedTouches.length;i++){
    const p=e.changedTouches[i];
    if(aim&&aim.pointerId!==p.identifier)continue;
    if(fn===touchDown&&e.touches.length>1)return;
    e.preventDefault();
    fn({clientX:p.clientX,clientY:p.clientY,pointerId:p.identifier,isPrimary:true,button:0,preventDefault(){}});
    break
   }
  }
 }
 for(const [eventName,fn] of [['touchstart',touchDown],['touchmove',pull],['touchend',release],['touchcancel',cancel]]){
  canvas.addEventListener(eventName,finger(fn),{passive:false})
 }
}
window.addEventListener('blur',cancel);
window.addEventListener('resize',()=>{resize();wake()});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){cancel();Music.suspend();Announcer.stop();if(match&&!modal&&match.phase!=='win')pause()}
 else {Music.resume();wake()}
});
function computerTurn(){return !!(solo&&match&&match.turn===1&&match.phase==='aim')}
function cpuTick(){
 if(!computerTurn()){cpu=null;return}
 const m=match;
 if(!cpu)cpu={think:Arcade.plan(m,run.level),cmd:null,aim:null};
 const bot=cpu;
 if(!bot.cmd){bot.cmd=bot.think();if(!bot.cmd)return}
 const a=bot.cmd,wait=a.boost?1.30:.89;
 if(m.t<wait)return;
 if(a.boost&&!m.ready){m.arm();Music.fx('select');hud()}
 const u=clamp01((m.t-wait)/.57),pull=u*u*(3-2*u);
 bot.aim={id:a.id,dx:a.dx*pull,dy:a.dy*pull};
 Music.charge(Math.min(1,Math.hypot(bot.aim.dx,bot.aim.dy)/MAX));
 if(m.t<wait+.84)return;
 Music.charge(0);cpu=null;
 m.fire(a.id,a.dx,a.dy)
}
function clamp01(x){return Math.max(0,Math.min(1,x))}
function render(dt){
 const guide=aim||(cpu&&cpu.aim);
 const power=guide?Math.min(1,Math.hypot(guide.dx,guide.dy)/MAX):0;
 field.prepare(match,dt,power,prefs.mild,prefs.classicCamera);field.render(match);show.draw(match,guide,dt)
}
function wake(){
 if(!match||frame||paused||match.phase==='win'||document.hidden)return;
 lastFrame=0;frame=requestAnimationFrame(tick)
}
function tick(now){
 frame=0;
 if(!match||paused||document.hidden||field.w<field.h||match.phase==='win')return;
 const sec=lastFrame?(now-lastFrame)*.001:1/60;
 if(lastFrame&&(prefs.low||autoLow||match.phase==='tag'||match.phase==='aim'&&!aim&&match.t>1.25)&&sec<.030){
  frame=requestAnimationFrame(tick);return
 }
 lastFrame=now;
 if(!prefs.low&&!autoLow){
  slowFor=Math.max(0,slowFor+(sec>.045?Math.min(.1,sec):-sec*.5));
  if(slowFor>1.4&&!aim){autoLow=true;resize()}
 }
 const dt=Math.min(.067,sec);
 // Bend presentation time only. The collision solver still steps at 180 Hz
 // and replay samples retain their original simulation timestamps.
 const age=field.rig.bigAge;
 const slow=!prefs.mild&&match.phase==='moving'?Math.max(0,Math.min(dt,.128-age)):0;
 match.update(dt-slow*.78);
 if(match.phase==='moving'&&match.hasBall(11)){
  let speed=0;
  for(const p of match.pieces)if(p.type===11&&!p.out)speed=Math.max(speed,Math.hypot(p.vx,p.vy));
  if(speed>190)Music.fx('rumble',Math.min(1,speed/1400))
 }
 if(solo)cpuTick();
 if(match.phase==='roll'&&Math.floor(match.t*13)!==rollTick){
  rollTick=Math.floor(match.t*13);Music.fx('roll',match.t/1.13)
 }

 if(match.phase!=='win'){
  render(dt);frame=requestAnimationFrame(tick)
 }
}
home();
if(window.MayhemInstall)window.MayhemInstall({dialog,close,installed});
})();
