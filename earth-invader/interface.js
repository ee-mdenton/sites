const el=id=>document.getElementById(id);
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d',{alpha:false});
const main=document.querySelector('main'),game=new Game();
const pad=n=>String(n).padStart(2,'0');
const plural=(n,label)=>n+' '+label+(n===1?'':'s');
const coral='#ff647b',white='#f8fafc';
const motion=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let wing=0,expanded=false,tab='flight',editing=false,stroke=null,draft=null;
let savedSketches=Array(6).fill(null),paused=false,aiming=false,aimX=180,aimPointer=null;
let demo,previous,elapsed=0,clock=0,effects=[],upgradeUntil=0,newsUntil=0,news='',shake=0,warning=false;
const saveKey='vesper.flight.1';
const getLocal=k=>{try{return localStorage.getItem(k);}catch{return null;}};
const saveLocal=(k,v)=>{try{localStorage.setItem(k,v);return true;}catch{return false;}};
let home=true,audio,sound=getLocal('vesper.sound')!=='off',music=getLocal('vesper.music')!=='off';
const AudioEngine=window.AudioContext||window.webkitAudioContext;
let musicLevel,musicSource,songLoading=false,mediaTrack;
function mix(){
  const v=!music||document.hidden||home?0:paused?0.046:game.mode==='fight'?(game.boss?0.32:0.245):0.13;
  if(mediaTrack){
    mediaTrack.volume=v;
    if(!v)mediaTrack.pause();
    else if(mediaTrack.paused)mediaTrack.play().catch(()=>{});
  }
  if(!audio)return;
  musicLevel.gain.setTargetAtTime(v,audio.currentTime,.145);
  if(document.hidden||home||(!sound&&!music)){
    if(audio.state==='running')audio.suspend().catch(()=>{});
  }
}
function mediaScore(){
  if(!mediaTrack&&music&&!home){
    mediaTrack=new Audio('assets/sunward.mp3');mediaTrack.loop=true;
  }
  mix();
}
async function startScore(){
  if(!music||home||!audio||songLoading||musicSource)return;
  songLoading=true;
  try{
    const data=await fetch('assets/sunward.mp3');
    if(!data.ok)throw Error('Music unavailable');
    const buffer=await audio.decodeAudioData(await data.arrayBuffer());
    const source=audio.createBufferSource();
    source.buffer=buffer;source.loop=true;
    source.connect(musicLevel);source.start();musicSource=source;
    mix();
  }catch{mediaScore();}finally{songLoading=false;}
}
function enableAudio(){
  if(!AudioEngine||mediaTrack){mediaScore();return;}
  if(!sound&&!music){mix();return;}
  try{
    if(!audio){
      audio=new AudioEngine();
      musicLevel=audio.createGain();musicLevel.gain.value=0;musicLevel.connect(audio.destination);
    }
    if(audio.state!=='running')audio.resume().catch(()=>{});
    startScore();mix();
  }catch{mediaScore();}
}
function tone(start,end,duration,gain=.032,delay=0,wave='sine'){
  if(!audio || !sound || audio.state!=='running' || document.hidden)return;
  const t=audio.currentTime+delay, osc=audio.createOscillator(), env=audio.createGain();
  osc.type=wave;osc.frequency.setValueAtTime(start,t);
  osc.frequency.exponentialRampToValueAtTime(end,t+duration);
  env.gain.setValueAtTime(.0001,t); env.gain.linearRampToValueAtTime(gain,t+.006);
  env.gain.exponentialRampToValueAtTime(.0001,t+duration);
  osc.connect(env).connect(audio.destination);osc.start(t);osc.stop(t+duration+.01);
}
function audioLabel(){
  el('audio').hidden=el('gameAudio').hidden=el('homeAudio').hidden=!AudioEngine;
  el('audio').setAttribute('aria-pressed',sound);
  el('audio').title=sound?'Mute effects':'Enable effects';
  for(const key of ['game','home']){
    const fx=el(key+'Audio'),song=el(key+'Music');
    fx.setAttribute('aria-pressed',sound);song.setAttribute('aria-pressed',music);
    fx.innerHTML=icon(sound?'speaker':'off')+'Effects '+(sound?'on':'off');
    song.innerHTML=icon('music')+'Music '+(music?'on':'off');
  }
}
el('audio').onclick=el('homeAudio').onclick=el('gameAudio').onclick=()=>{
  sound=!sound;saveLocal('vesper.sound',sound?'on':'off');
  enableAudio();audioLabel();tone(435,655,.085);
};
el('homeMusic').onclick=el('gameMusic').onclick=()=>{
  music=!music;saveLocal('vesper.music',music?'on':'off');
  enableAudio();audioLabel();
};

const icons={
  speaker:'M2 9H6L12 4V20L6 15H2ZM15 8Q20 12 15 16M18 4Q27 12 18 20',
  off:'M2 9H6L12 4V20L6 15H2ZM16 9L22 15M22 9L16 15',
  music:'M9 17V5L20 3V15M9 8L20 6M9 17A3.5 2.5 0 1 1 2 17A3.5 2.5 0 1 1 9 17M20 15A3.5 2.5 0 1 1 13 15A3.5 2.5 0 1 1 20 15',
  book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
  turret:'M3 20H21V16H3ZM6 16V12L10 9V3H14V9L18 12V16M10 12H14',
  menu:'M3 6H21M3 12H21M3 18H21',
  pause:'M8 4V20M16 4V20',
  arrow:'M3 12H21M14 5L21 12L14 19',
  shield:'M12 2L21 6V12Q20 18 12 22Q4 18 3 12V6ZM8 11L11 14L16 9',
  bolt:'M14 2L4 14H11L10 22L20 9H13Z',
  salvo:'M4 17L12 9L20 17M4 10L12 2L20 10M12 10V22',
  target:'M12 1V6M12 18V23M1 12H6M18 12H23M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M14 12A2 2 0 1 1 10 12A2 2 0 1 1 14 12',
  flip:'M12 2V22M9 6L2 18H9ZM15 6L22 18H15Z',
  close:'M5 15L12 8L19 15',
  path:'M3 22Q12 10 11 6C10 0 2 3 3 11S12 20 21 10M15 10H21V16',
  cross:'M4 22C12 14 28 11 20 5C12 -1 -9 8 19 21M13 22L20 21L19 15',
  pincer:'M4 22Q-1 16 7 6T13 13L10 21M6 16L10 22L16 19',
  weave:'M2 22L21 16L3 10L21 4M15 2L21 4L19 10',
  pen:'M3 21L4 15L17 2L22 7L9 20ZM14 5L19 10M4 15L9 20',
  reward:'M12 1L22 7V17L12 23L2 17V7ZM12 7L17 10V15L12 18L7 15V10Z',
  check:'M3 12L9 18L21 5'
};
const icon=name=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
audioLabel();
el('practice').innerHTML=icon('target')+'Flight drills';
el('manual').innerHTML=icon('book')+'Field manual';
const ships={H:'M0 -12L4 -6L7 -9L9 -3L13 3L11 6L6 5L6 10L-6 10L-6 5L-11 6L-13 3L-9 -3L-7 -9L-4 -6Z',S:'M0 -11L10 7L0 4L-10 7Z',F:'M0 -10L12 0L12 8L0 4L-12 8L-12 0Z',
  T:'M0 -11L5 -5L11 -7L8 6L4 3L0 10L-4 3L-8 6L-11 -7L-5 -5Z'};
const shipIcon=portrait,wingIcon=portrait;
el('closeWing').innerHTML=icon('close');
el('lives').innerHTML='<svg viewBox="0 0 24 24"><path d="M12 22L2 12Q-3 4 6 2Q9 1 12 5Q15 1 18 2Q27 4 22 12Z"/></svg>'.repeat(TUNE.lives);
const lifeBoxes=Array.from(el('lives').children);
function put(id,str){const item=el(id);if(item.textContent!==str)item.textContent=str;}
function note(text,mark='target',metric='',warn=false){
  const box=el('signal');
  if(box.dataset.mark!==mark){box.dataset.mark=mark;box.innerHTML=icon(mark);}
  put('note',text);put('metric',metric);el('metric').hidden=!metric;
  el('bar').classList.toggle('warn',warn);
}
function tip(text,warn){note(text,'pen','',warn);}
let previousPilot;
function readPilot(){
  const p=game.p;
  const sig=[game.lives,p.level,p.power,p.plate,p.partner?.hp].join('-');
  if(previousPilot===sig)return;
  previousPilot=sig;
  lifeBoxes.forEach((item,i)=>item.classList.toggle('spent',i>=game.lives));
  el('lives').setAttribute('aria-label',plural(game.lives,'life').replace('lifes','lives'));
  put('gun',GUNS[p.level].name);
  put('power',p.level<GUNS.length-1?p.power+'/'+GUNS[p.level+1].need:'MAX');
  el('plate').hidden=!p.plate;
  el('partner').hidden=!p.partner;
  if(p.partner)put('partner','W '+p.partner.hp+'/2');
}
function courseMap(){
  const m=game.m;
  el('course').style.setProperty('--map','url("assets/voyage.webp")');
  put('routeBanner',game.boss?'Final defense':'Route to Vesper');
  put('routeNo',game.boss?'FLAGSHIP':pad(m.issue)+' / '+pad(issueCount-1));
  el('routeMap').innerHTML=SECTORS.map((z,s)=>'<div class="'+(s===game.sector?'here':s<game.sector?'behind':'')+'">'+
    '<i>'+(s===FINAL?'✦':s<game.sector?'✓':pad(s+1))+'</i><span>'+['Patrol','Belt','Sea','Ring','City','Ark'][s]+'</span></div>').join('');
  el('goalIcon').innerHTML=icon(game.boss?'shield':m.issue===19?'salvo':'reward');
  put('targetText',game.boss?'Last stand':m.issue===19?'Reinforce the hull':'Bonus · 1 salvage');
  put('routeGoal',game.boss?'Stop Earth':objectiveName[m.goal]);
  routeReadout();
}
function routeReadout(){
  put('routeCount',game.boss?game.lives+(game.lives===1?' life':' lives'):game.goalProgress+' / '+game.m.need);
}
el('navigation').onclick=()=>{
  paused=true;aimPointer=null;stopSteering();mix();
  const m=game.m;
  put('chartName',game.boss?game.zone.name:pad(m.issue)+' · '+m.title);
  el('milestones').innerHTML=el('routeMap').innerHTML;
  put('briefing',m.brief);
  const cond=game.boss?'Lives left':objectiveName[m.goal];
  el('tally').innerHTML=[
    [cond,game.boss?game.lives:game.goalProgress+' / '+m.need],
    ['Pilots home',game.stats.survivors],['City guns',game.stats.bypassed]
  ].map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('');
  el('flightTimes').innerHTML=game.boss?
    'Each returning pilot added one hull. Surviving city guns trim the ray’s reload by '+(Math.min(game.gridBonus,10)*7/60).toFixed(1)+'s.':
    (m.issue===19?'The city now needs every surviving ship.':'Earn 1 extra salvage for meeting the objective or taking a life.')+
    '<strong>Flight order</strong><span>'+m.entries.map(e=>'<i style="--type:'+TYPES[game.plan[e.wing]].color+'">'+(e.wing+1)+'</i>').join('')+'</span>'+
    '<small>'+m.entries.length+' flights · '+game.fleet.length+' fighters · '+plural(m.ports.length,'turret')+'</small>';
  put('chartBack',game.mode==='fight'?'Resume':'Back to fleet');
  el('chart').showModal();
};
el('chartBack').onclick=()=>el('chart').close();
el('chart').onclose=unpause;
function header(){
  courseMap();
  const zone=game.zone;
  main.style.setProperty('--zone',zone.accent);
  put('zoneTag',(game.drill?'Drill · ':'')+(game.boss?'Final defense':zone.name+'  /  '+game.wave+' of '+zone.waves));
  el('navigation').setAttribute('aria-label',zone.name+' · '+game.m.title+'. View route and orders.');
  put('zoneName',game.boss?zone.name:game.m.title);put('funds',String(game.left));
  main.dataset.sector=game.sector;
  el('way').hidden=!!game.boss||game.mode!=='fight';
  if(!el('way').hidden){
    el('way').lastElementChild.innerHTML=game.m.entries.map(e=>'<b style="left:'+100*Math.max(0,e.start+27)/game.m.length+'%"></b>').join('');
  }
  el('steps').innerHTML=Array.from({length:zone.waves},(_,i)=>'<i class="'+(i+1<game.wave?'done':i+1===game.wave?'now':'')+'"></i>').join('');
  readPilot();
}
function createButton(parent,action){
  const b=document.createElement('button');b.onclick=action;el(parent).append(b);return b;
}
const wingButtons=Array.from({length:6},(_,i)=>{
  const b=createButton('wings',()=>{
    if(game.mode!=='plan' || editing)return;
    if(expanded && wing===i)collapse();
    else{
      wing=i;expanded=true;showPlan();tone(415,545,.054,.018);
    }
  });
  b.setAttribute('aria-controls','details');return b;
});
const patternButtons=[...routes.map(r=>r.name),'Draw'].map((name,kind)=>{
  const b=createButton('patterns',()=>{
    if(kind===CUSTOM){openEditor();return;}
    const old=game.paths[wing],result=game.choosePreset(wing,kind);
    if(!result.error && old.kind===CUSTOM)savedSketches[wing]=old;
    pathFeedback(result,'Swapped');
  });
  b.className='choice';b.dataset.kind=kind;
  b.innerHTML=icon(['path','cross','pincer','weave','pen'][kind])+'<span>'+name+'</span><small></small>';
  return b;
});
const shop=['S','F','T','H'].map(k=>{
  const b=createButton('shop',()=>{
    const why=game.costError(wing,k);
    if(why){note(why,'reward','',true);tone(180,105,.12);return;}
    game.equip(wing,k);showPlan();tone(350,680,.094);
  });
  b.className='choice';b.dataset.type=k;b.style.setProperty('--tint',TYPES[k].color);
  b.innerHTML=shipIcon(k)+'<span>'+TYPES[k].name+'</span><small></small>';
  return b;
});
function showWings(){
  const n=game.plan.length;
  el('wings').style.setProperty('--n',n);el('wings').classList.toggle('dense',n>4);
  el('wings').classList.toggle('four',n===4);
  wingButtons.forEach((b,i)=>{
    b.hidden=i>=n;if(i>=n)return;
    const k=game.plan[i],t=TYPES[k],p=game.paths[i],name=pathName(p);
    b.style.setProperty('--tint',t.color);
    b.setAttribute('aria-label','Wing '+(i+1)+', '+t.name+', '+name+(p.flip?', mirrored':''));
    b.setAttribute('aria-expanded',expanded && i===wing);
    b.title='Wing '+(i+1)+' · '+t.name+' · '+name+(p.flip?' mirrored':'');
    b.innerHTML='<span class="number">'+(i+1)+'</span>'+wingIcon(k)+'<span class="wingText"><b>'+t.name+
      '</b>'+name+'<i>'+(p.flip?'◀':'▶')+'</i></span>';
  });
}
function showChoices(){
  const path=game.paths[wing],key=game.plan[wing],flight=tab==='flight';
  const mate=repeatAt(game.paths,wing,mirror(path));
  el('details').style.setProperty('--tint',TYPES[key].color);
  el('flightTab').setAttribute('aria-pressed',flight);el('shipTab').setAttribute('aria-pressed',!flight);
  el('shipTab').hidden=game.shield;el('wingHint').hidden=!game.shield;
  put('wingHint','Scouts only');
  el('patterns').hidden=el('flip').hidden=!flight;el('shop').hidden=flight;
  el('flip').innerHTML=icon('flip')+'Mirror'+(mate>=0?' ⇄ '+(mate+1):'');
  el('flip').title=mate<0?'Flip horizontally':'Flip both directions with wing '+(mate+1);
  patternButtons.forEach((b,kind)=>{
    const active=path.kind===kind;
    b.setAttribute('aria-pressed',active);
    if(kind===CUSTOM){
      b.querySelector('span').textContent=active?'Edit':'Draw';
      b.querySelector('small').textContent=active?'1 paid':'1 salvage';
      b.title='Draw your own route. Costs 1 salvage per wing.';
    }else{
      const {route,other}=presetAction(game.paths,wing,kind);
      const pair=repeatAt(game.paths,wing,mirror(route));
      b.dataset.mirror=route.flip;
      b.querySelector('small').textContent=active?(route.flip?'Mirrored':'Original'):
        other>=0?'Swap '+(other+1):path.kind===CUSTOM?'+1 back':pair>=0?'Pair '+(pair+1):'Free';
      b.title=other>=0?'Swap routes with wing '+(other+1):pair>=0?'Fly opposite wing '+(pair+1):'Fly '+routes[kind].name;
    }
  });
  el('shop').style.setProperty('--types',game.zone.tools.length);
  for(const b of shop){
    const k=b.dataset.type,owned=k===key;
    b.hidden=!game.zone.tools.includes(k);b.setAttribute('aria-pressed',owned);
    b.querySelector('small').textContent=owned?'Equipped':k==='S'?'+'+TYPES[key].cost+' back':
      game.plan.filter(v=>v===k).length>=TUNE.maxType?'Limit 2':TYPES[k].cost+' salvage';
  }
}
function pathFeedback(result,verb){
  if(result.error){tip(result.error,true);return;}
  showPlan();tone(365,530,.068,.025);
  if(result.other>=0)note(verb+' routes on wings '+(wing+1)+' and '+(result.other+1)+'.','flip');
}
function collapse(){expanded=false;tab='flight';showPlan();}
el('closeWing').onclick=collapse;
el('flip').onclick=()=>pathFeedback(game.flipPath(wing),'Mirrored');
el('flightTab').onclick=()=>{tab='flight';showPlan();};
el('shipTab').onclick=()=>{tab='ships';showPlan();};
function planNote(){
  if(expanded){
    const starts=game.m.entries.filter(e=>e.wing===wing).map(e=>((e.start+27)/60)+'s');
    const t=game.plan[wing];
    if(tab==='ships')note({S:'Scouts shoot straight pairs.',F:'Fans fire a three-shot spread.',T:'Trackers aim twice at the pilot.',H:'Meteors take two hits. Their shells split.'}[t],'salvo','Wing '+(wing+1));
    else note('Wing '+(wing+1)+' · '+starts.join(' + ')+' · '+TYPES[t].name+'s','path',pathName(game.paths[wing]));
  }else note(game.m.brief,game.shield?'shield':game.m.ports.length?'turret':'target');
}
function showPlan(){
  if(editing || game.mode!=='plan')return;
  wing=Math.min(wing,game.plan.length-1);
  if(game.shield)tab='flight';
  put('funds',String(game.left));
  put('dockNote',game.shield?(expanded?'Editing wing '+(wing+1):'Tap a wing to edit'):'');
  el('batteries').hidden=!game.mounts.length;
  el('batteries').innerHTML=icon('turret')+'Batteries · '+game.mounts.length;
  el('details').hidden=!expanded;
  el('tech').hidden=game.shield;
  el('tech').innerHTML=icon('bolt')+(game.autoOwned?'Auto '+(game.auto?'on':'off'):'Auto fire · '+TUNE.autoCost);
  el('tech').classList.toggle('enabled',game.auto);
  showWings();if(expanded)showChoices();
  planNote();startDemo();checkpoint();draw();
}

// The preview uses the actual routes and gun logic. Only the target is held still.
function startDemo(){
  demo=new Game();demo.prepare(game.snapshot());
  if(editing && draft)demo.paths[wing]=draft;
  demo.fleet=makeFleet(demo.plan,demo.sector,demo.wave,demo.paths);
  const solo=expanded||editing;
  if(solo)demo.fleet=demo.fleet.filter(s=>s.wing===wing&&s.start===entryTick(wing,game.sector,game.wave));
  demo.mode='fight';demo.tick=solo?entryTick(wing,game.sector,game.wave):0;
  demo.origin=demo.tick;demo.until=Math.max(...demo.fleet.map(s=>s.start+PATH_TICKS+s.delay));
  const warm=solo?(editing?42:92):game.shield?183:Math.max(234,Math.round(game.m.ports[0][0]*60+92));
  for(let i=0;i<warm;i++)demoStep();
}
function demoStep(){
  if(demo.tick>=demo.until){
    demo.fleet=makeFleet(demo.plan,demo.sector,demo.wave,demo.paths).filter(s=>!(expanded||editing)||s.wing===wing);
    if(expanded||editing)demo.fleet=demo.fleet.filter(s=>s.start===demo.origin);
    demo.mounts=sitePool(game.m,game.battery);demo.boost=0;
    demo.shots=[];demo.tick=demo.origin;demo.passed=demo.volleyClock=0;demo.order=null;
  }
  demo.events=[];demo.fly();if(!expanded&&!editing)demo.groundStep(true);
  if((demo.tick-demo.origin)%108===61)demo.requestFire();
  demo.weapons();demo.fireUp(demo.p.x,demo.p.y,true);demo.tick++;
}
function editorMessage(warning=''){
  const paid=game.paths[wing].kind===CUSTOM;
  const error=draft?game.checkPath(wing,draft).error:'';
  el('drawTitle').textContent='Wing '+(wing+1)+' · '+(draft?'Path preview · 2×':'Draw a flight path');
  el('drawNote').textContent=warning || error || (draft?
    'Redraw or confirm. Each drawn wing costs 1 salvage until removed.':
    'Drag below the line from start to finish. Up to three wings can use drawn paths.');
  el('drawNote').classList.toggle('warn',!!(warning || error));
  el('go').textContent=(warning && draft?'Keep preview':'Use path')+(paid?'':' · 1 salvage');
  el('go').disabled=!draft || !!stroke || !!error;
  for(const b of el('copies').children){
    b.setAttribute('aria-pressed',!!draft && sameFlight(draft,mirror(game.paths[+b.dataset.wing])));
  }
}
function openEditor(){
  const path=game.paths[wing];
  if(path.kind!==CUSTOM) {
    if(drawings(game.paths)>=TUNE.drawLimit){tip('3 drawn wings max. Replace one first.',true);return;}
    if(game.left<1){tip('Earn 1 salvage to draw a route.',true);return;}
  }
  editing=true;
  draft=path.kind===CUSTOM?path:savedSketches[wing];
  if(draft && game.checkPath(wing,draft).error)draft=null;
  const copies=el('copies');
  copies.replaceChildren();
  game.paths.forEach((source,i)=>{
    if(i===wing || source.kind!==CUSTOM || game.checkPath(wing,mirror(source)).error)return;
    const b=document.createElement('button');
    b.textContent='Mirror wing '+(i+1);b.dataset.wing=i;
    b.onclick=()=>{if(!stroke){draft=mirror(source);editorMessage();startDemo();draw();}};
    copies.append(b);
  });
  copies.hidden=!copies.childElementCount;
  renderMode();editorMessage();startDemo();draw();
}
function exitEditor(apply){
  if(apply && (!draft || stroke))return;
  if(apply){
    const result=game.setPath(wing,draft);
    if(result.error){editorMessage(result.error);return;}
    savedSketches[wing]=draft;tone(425,625,.08);
  }
  editing=false;draft=stroke=null;
  renderMode();draw();
}
function pointOf(e){
  const r=canvas.getBoundingClientRect();
  return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];
}
function addPoint(e){
  const next=drawPoint(...pointOf(e)), points=stroke.points;
  const d=distance(points[points.length-1],next);
  if(d<2 || stroke.length>1600)return;
  points.push(next);stroke.length+=d;
}
// Keep a fast finishing stroke from being interpreted as a scroll fling
// that consumes the next tap on an action or pause after drawing or aiming.
canvas.addEventListener('touchstart',e=>{if(editing || game.mode==='fight')e.preventDefault();},{passive:false});
canvas.addEventListener('pointerdown',e=>{
  if(!editing || paused || stroke || !e.isPrimary || e.button!==0)return;
  const [x,y]=pointOf(e);
  if(y<CEILING){editorMessage('Start below the red line, outside Earth airspace.');return;}
  e.preventDefault();canvas.setPointerCapture(e.pointerId);
  stroke={id:e.pointerId,points:[drawPoint(x,y)],length:0};
  el('go').disabled=true;
  el('go').textContent='Use path';
  el('drawTitle').textContent='Wing '+(wing+1)+' · Drawing';
  el('drawNote').classList.remove('warn');
  el('drawNote').textContent='Lift to preview the flight. The dotted lines show entry and exit.';
});
canvas.addEventListener('pointermove',e=>{
  if(!stroke || stroke.id!==e.pointerId)return;
  for(const sample of e.getCoalescedEvents?.() || [])addPoint(sample);
  addPoint(e);
});
canvas.addEventListener('pointerup',e=>{
  if(!stroke || stroke.id!==e.pointerId)return;
  addPoint(e);
  const {trace,error}=makeTrace(stroke.points);
  stroke=null;
  if(trace){
    draft={kind:CUSTOM,flip:false,trace};
    const match=repeatAt(game.paths,wing,mirror(draft));
    if(match>=0 && game.paths[match].kind===CUSTOM && repeatAt(game.paths,wing,draft)<0){
      draft=mirror(game.paths[match]);
    }
    startDemo();
  }
  editorMessage(error);
});
function abortStroke(e){
  if(!stroke || (e.pointerId!=null && stroke.id!==e.pointerId))return;
  stroke=null;editorMessage('Drawing interrupted. Try again.');
}
for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,abortStroke);
window.addEventListener('blur',abortStroke);
window.addEventListener('resize',abortStroke);


// Save plans and full newspaper stops only. An interrupted battle restarts
// from its launch loadout. Drills have their own volatile game state.
let campaign,canStore=true;
try{
  const item=JSON.parse(getLocal(saveKey));
  const z=SECTORS[item?.at?.sector];
  if(z&&z.missions[item.at.wave-1]&&item.at.plan.length===z.wings&&
     item.at.plan.every(k=>z.tools.includes(k))&&item.at.paths.length===z.wings&&
     (!z.wings||validPaths(item.at.paths))&&!item.at.drill)campaign=item;
}catch{}
function checkpoint(){
  if(home||game.drill||editing)return;
  const at=game.mode==='fight'?game.last:game.snapshot();
  const recap=game.mode==='recap';
  campaign={at,prev:game.last,report:recap?game.summary:null,ark:recap?game.boss:null,over:recap&&game.over};
  canStore=saveLocal(saveKey,JSON.stringify(campaign));
}
function loadCheckpoint(){
  const {at,prev,report,ark,over}=campaign;
  game.prepare(at);game.last=prev;
  if(report){
    game.mode='recap';game.summary=report;game.over=over;
    if(ark)game.boss=ark;
  }
}
function unpause(){
  paused=home||!!document.querySelector('dialog[open]');previous=undefined;elapsed=0;mix();
}
function goHome(){
  stopSteering();aimPointer=stroke=draft=null;
  home=paused=true;mix();editing=expanded=aiming=false;
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  el('hangar').hidden=false;main.hidden=true;
  const state=campaign&&!campaign.over?campaign.at:null;
  const label=state?'Continue defense':'Defend Vesper';
  const sector=state?SECTORS[state.sector]:null;
  el('begin').innerHTML='<span>'+label+'</span>'+icon('arrow');
  el('teaser').innerHTML=state?sector.name+' · '+(campaign.report?'Vesper Daily':state.sector===FINAL?'Last stand':'Wave '+state.wave+' of '+sector.waves)+
     '<br><strong>'+mission(state.sector,state.wave).title+'</strong>':'Earth sent one pilot.<br><strong>You command the entire fleet.</strong>';
  if(!canStore)el('teaser').innerHTML+='<small>Save lasts until you close this tab.</small>';
  warmSector(state?.sector||0);
}
function enter(){
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  home=false;wing=0;savedSketches.fill(null);
  el('hangar').hidden=true;main.hidden=false;
  enableAudio();tone(276,540,.136,.024);
  resetView();
}
el('begin').onclick=()=>{
  if(campaign&&!campaign.over)loadCheckpoint();
  else game.restart();
  enter();
};
function menuOpen(){
  if(document.querySelector('dialog[open]'))return;
  paused=true;aimPointer=null;abortStroke({});stopSteering();mix();
  const battle=!home&&game.mode==='fight';
  put('menuTitle',home?'Field manual':battle?'Paused':'Flight command');
  put('menuNote',home?'A pilot’s guide to defending Vesper.':game.boss?game.zone.name+' · '+game.boss.hp+' hull':
    game.zone.name+' · '+game.m.title+(game.drill?' · Drill':''));
  el('instructions').open=home;el('lore').open=false;
  el('drill').hidden=home;
  el('retry').hidden=home||!game.last;
  el('toHome').hidden=home;
  el('replayActions').hidden=(home&&!campaign)||(!home&&game.drill&&!game.last);
  el('restart').hidden=!home&&game.drill;
  if(game.last)put('retry',game.last.sector===FINAL?'Retry boss':'Retry '+(game.last.sector+1)+'–'+game.last.wave);
  put('resume',home?'Back to title':battle?'Resume':game.mode==='recap'?'Back to the Daily':'Back to fleet');
  el('guide').showModal();el('guide').scrollTop=0;
}
el('manual').onclick=el('menu').onclick=menuOpen;
el('guide').onclose=unpause;
el('resume').onclick=()=>{el('guide').close();if(!home)enableAudio();};
el('toHome').onclick=goHome;
function retry(){
  if(!game.retry())return;
  if(el('guide').open)el('guide').close();
  wing=Math.min(wing,Math.max(0,game.plan.length-1));resetView();
}
el('retry').onclick=el('retryEnd').onclick=retry;
function restart(){
  game.restart();enter();
}
el('restart').onclick=()=>el('confirm').showModal();
el('fresh').onclick=restart;
el('keep').onclick=()=>el('confirm').close();
let lastDrill=1;
function launchDrill(s,w){
  if(!game.rehearse(s,w))return;
  lastDrill=s;enter();
}
function school(){
  paused=true;mix();
  const list=el('drillList');list.replaceChildren();
  SECTORS.forEach((z,s)=>{
    const area=document.createElement('details'),head=document.createElement('summary');
    area.name='school';area.open=s===lastDrill;
    head.style.setProperty('--place','url("assets/'+z.art+'.webp")');
    head.innerHTML='<small>'+(s===FINAL?'★':pad(s+1))+'</small>'+z.name+'<i></i>';
    area.append(head);list.append(area);
    head.onclick=()=>{
      for(const d of list.children)if(d!==area)d.open=false;
      warmSector(s);
    };
    z.missions.forEach((m,i)=>{
      const b=document.createElement('button');
      b.dataset.drill=(s+1)+'-'+(i+1);
      b.innerHTML='<span>'+pad(m.issue)+'</span> '+m.title+icon('arrow');
      b.onclick=()=>launchDrill(s,i+1);area.append(b);
    });
  });
  el('school').showModal();el('school').scrollTop=0;
}
el('practice').onclick=el('drill').onclick=school;
el('school').onclose=unpause;
el('closeSchool').onclick=()=>el('school').close();
let port=0;
function gunMenu(){
  const m=game.m;
  put('armoryInfo',m.blackout?'Tap each turret in flight to switch on its reserve power.':
    m.issue===4?'Your first twin gun fires on its own. New guns unlock along the route.':
    'Choose a free weapon for each position. In flight, tap the lit ring once for an extra salvo.');
  const list=el('hardpoints'),rack=el('ordnance');
  list.replaceChildren();rack.replaceChildren();
  for(const g of game.mounts){
    const b=createButton('hardpoints',()=>{port=g.id;gunMenu();});
    b.setAttribute('aria-pressed',port===g.id);
    b.setAttribute('aria-label','Position '+(g.id+1)+', '+GUNSITES[g.k].name+', '+m.ports[g.id][0]+' seconds');
    b.innerHTML='<small>'+(g.id+1)+'</small>'+portrait('gun'+g.k)+'<span>'+m.ports[g.id][0]+'s</span>';
  }
  for(const [k,data] of Object.entries(GUNSITES)){
    if(data.from>m.issue)continue;
    const b=createButton('ordnance',()=>{
      if(!game.setGun(port,k))return;
      tone(310,530,.083);gunMenu();checkpoint();
    });
    b.setAttribute('aria-pressed',k===game.battery[port]);b.dataset.gun=k;
    b.style.setProperty('--tint',data.color);
    b.innerHTML=portrait('gun'+k)+'<span>'+data.name+'</span>';
  }
  const g=game.mounts[port],data=GUNSITES[g.k];
  put('gunInfo','No. '+(port+1)+' · '+g.max+' hull. '+data.info);
}
el('batteries').onclick=()=>{
  paused=true;port=0;mix();put('armoryZone',game.zone.name+' · '+game.m.title);
  gunMenu();el('armory').showModal();
};
el('stow').onclick=()=>el('armory').close();
el('armory').onclose=()=>{unpause();if(!home&&game.mode==='plan'&&!game.boss)showPlan();};
el('tech').onclick=()=>{
  if(game.autoOwned){game.toggleAuto();showPlan();return;}
  paused=true;mix();
  el('buyAuto').disabled=game.left<TUNE.autoCost;
  put('buyAuto','Install · '+TUNE.autoCost+' salvage');
  put('techNote',game.left<TUNE.autoCost?
    'You need '+(TUNE.autoCost-game.left)+' more salvage. Switch a wing to Scouts or use a free route for a refund.':
    'Costs '+TUNE.autoCost+' salvage for this invasion. You can switch it on and off after installation.');
  el('techDialog').showModal();
};
el('techDialog').onclose=unpause;
el('later').onclick=()=>el('techDialog').close();
el('buyAuto').onclick=()=>{
  if(!game.toggleAuto())return;
  el('techDialog').close();tone(350,780,.12);showPlan();note('Auto fire installed for all Scouts.','bolt');
};
// Each issue is printed from the same four inks. Draw a different formation,
// weather and skyline as the invader approaches the city.
function printArt(s,won,lost){
  const ark=!!game.boss||game.m.issue===19;
  const issue=game.stats.waves+Number(!!game.boss);
  const ink='#102e30',cream='#fff0c7',red=lost?'#c13e26':'#e25631';
  const [sky,light]=[['#206164','#3e8780'],['#b34524','#df6632'],['#2e536e','#4e8fa1'],['#53406c','#725087'],['#96492f','#db7031'],['#903326','#c14b2e']][s.sector];
  const x=200+(issue%3-1)*32,y=100;
  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 212" preserveAspectRatio="xMidYMid slice">';
  const path=(d,fill,attr='')=>'<path fill="'+fill+'" d="'+d+'" '+attr+'/>';
  const group=(d,a)=>'<g transform="'+a+'">'+d+'</g>';
  const sun=(x,y,r,paint)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+paint+'"/>';
  const star=path('M0 -7L1.5 -1.5L6 0L1.5 1.5L0 7L-1.5 1.5L-6 0L-1.5 -1.5Z',cream);
  svg+='<rect width="400" height="212" fill="'+sky+'"/>';
  for(let i=0;i<21;i++)svg+=group(path('M0 0L-8 -320H37Z',light),'translate('+x+' '+y+') rotate('+(i*360/21+issue*3)+')');
  svg+=sun(x,y,77,cream)+sun(x,y,67,s.sector===1?'#ffaa46':red);
  for(let i=0;i<28;i++){
    const px=(17+i*103+issue*31)%400,py=(i*i*3+i*157)%185;
    if(Math.abs(px-x)>80)svg+=group(star,'translate('+px+' '+py+') scale('+(i%5===0?1:.43)+')');
  }
  if(s.sector===3)svg+=group('<ellipse rx="162" ry="25" stroke="'+cream+'" stroke-width="5" fill="none"/><ellipse rx="177" ry="34" stroke="'+ink+'" stroke-width="2" fill="none"/>','translate('+x+' '+y+') rotate(-15)');
  if(s.sector===1)for(let i=0;i<9;i++){
    const px=(33+i*105)%400,py=186-px*.36+Math.cos(i)*16;
    svg+=group(path('M-18 -7L-8 -15L7 -13L17 -5L13 9L-2 15L-14 11Z',ink)+path('M-18 -7L-8 -15L7 -13L-9 -7L-14 11Z',cream),'translate('+px+' '+py+') scale('+(i%3*.32+.42)+')');
  }
  const jet=(type,px,py,size,tilt)=>{
    const body=ships[type]||ships.S;
    const tail=path('M-1.55 2L-1.4 80L-.25 15L.75 52L1.55 2Z',cream);
    return group(tail+path(body,ink,'stroke="'+cream+'" stroke-width="1.1" stroke-linejoin="round"')+
      path('M-2 1L0 -6L2 1L0 3Z',cream)+path('M-1.7 4L0 2L1.7 4L0 10Z',red),
      'translate('+px+' '+py+') rotate('+tilt+') scale('+size+')');
  };
  if(ark){
    const half='M0 -38L14 -9L39 -22L53 -14L75 -32L99 8L70 3L54 22L22 17L0 34Z';
    const panel='M16 0L40 -13L53 -6L73 -20L85 1L66 -5L47 10L24 9Z';
    let emblem='';
    for(const k of [1,-1])emblem+=group(path(half,ink,'stroke="'+cream+'" stroke-width="3"')+
      path(panel,'#56807a')+path('M28 0L44 -4L60 -2L45 2L29 4Z',cream),'scale('+k+' 1)');
    svg+=group(emblem+path('M0 -33L15 5L0 27L-15 5Z',ink)+sun(0,1,14,cream)+sun(0,1,10,red)+star,
       lost?'translate(196 104) rotate(13)':'translate(200 102)');
    if(lost){
      for(let i=0;i<5;i++)svg+=group(path('M0 15L-9 1L-2 4L-2 -27L3 -5L14 -23L7 3L15 1Z',i%2?red:cream),'translate('+(146+i*19)+' '+(102+i*5)+') scale(1.3)');
    }else svg+=jet('S',129,142,1.3,22)+jet('S',271,142,1.3,-22);
  }else if((issue===2 && s.kills) || issue===15){
    // Street lantern, with the eight-pointed Vesper star in the flame.
    const lantern=path('M-17 -45Q0 -84 17 -45L11 -41Q0 -68 -11 -41Z',ink)+
      path('M-34 -29L-10 -44L0 -50L10 -44L34 -29L30 -22L25 30L33 42L0 49L-33 42L-25 30L-30 -22Z',ink,'stroke="'+cream+'" stroke-width="2.7"')+
      path('M-22 -19H22L17 26L0 30L-18 26Z','#ffb04e')+
      path('M-12 -19H12L10 26L0 30L-10 26Z',red)+
      group(star,'scale(2.4 2.9) translate(0 1)')+
      path('M-23 36L0 40L23 36L0 44ZM-22 -30L0 -41L22 -30Z',light);
    for(const [dx,dy,z] of [[-79,72,.5],[79,72,.5],[0,101,1.3]]){
      svg+=group(path('M-1 -165V-59H1V-165Z',ink)+lantern,'translate('+(200+dx)+' '+dy+') scale('+z+')');
    }
  }else if(issue===5 || issue===10 || issue===16 || won){
    // The press prints a squadron portrait in honor of the fallen.
    let portrait=path('M-83 72L-74 44L-32 27L-20 11H19L39 28L73 43L83 72Z',ink,'stroke="'+cream+'" stroke-width="3"');
    portrait+=path('M-63 42L-45 38L-33 72H-50ZM40 38L58 42L48 72H28Z','#439087');
    portrait+=path('M-42 -13Q-42 -64 2 -62Q46 -60 46 -11L34 22L17 33H-10L-36 16Z',ink,'stroke="'+cream+'" stroke-width="3"');
    portrait+=path('M-33 -35Q-12 -68 23 -47L37 -32L5 -39L-32 -23Z','#51968b');
    portrait+=path('M-20 -24L23 -32Q43 -35 43 -20V-7L21 11L10 3L-7 9L-25 -5Z',cream);
    portrait+=path('M-10 -18L17 -24Q15 -9 1 -8ZM27 -25L39 -28Q38 -12 26 -11Z',ink);
    portrait+=path('M-13 16L9 9L25 16L19 27H0Z','#51968b');
    portrait+=sun(-31,-9,14,cream)+sun(-31,-9,10,ink)+group(star,'translate(-31 -9)');
    portrait+=path('M-42 -12L-53 -66L-47 -65L-35 -12Z',ink)+sun(-51,-65,4,cream);
    portrait+=group(star,'translate(8 55) scale(1.8)');
    svg+=group(portrait,'translate(200 106) rotate(-6)')+jet('S',277,46,1.3,33);
  }else if(issue===6){
    const receipt=path('M-70 -46H70V48L62 42L54 48L46 42L38 48L30 42L22 48L14 42L6 48L-2 42L-10 48L-18 42L-26 48L-34 42L-42 48L-50 42L-58 48L-70 42Z',cream,'stroke="'+ink+'" stroke-width="3"')+
      path('M-56 -33H-8V-27H-56ZM-56 -22H11V-19H-56ZM-56 23H-14V26H-56ZM12 23H56V26H12Z',ink)+sun(45,-24,12,ink)+group(star,'translate(45 -24)');
    const stamp='<rect x="-80" y="-13" width="160" height="31" fill="'+cream+'" stroke="#ae3721" stroke-width="4"/>'+
      '<text x="0" y="10" font-family="Arial,sans-serif" text-anchor="middle" font-size="21" font-weight="900" fill="#ae3721">BORROWED</text>';
    svg+=group(receipt,'translate(200 100) rotate(7)')+group(stamp,'translate(200 105) rotate(-12)');
  }else if(issue===3){
    const shield=path('M0 -60L44 -43L41 -2Q36 38 0 56Q-36 38 -41 -2L-44 -43Z',ink,'stroke="'+cream+'" stroke-width="4"')+
      path('M0 -46L31 -34L29 -1Q26 27 0 42Q-26 27 -29 -1L-31 -34Z',light)+
      path('M-4 -70L17 -22L-5 0L17 9L3 69L-7 14L-23 5L2 -26Z',cream);
    svg+=group(shield,'translate(200 102) rotate(12)');
    svg+=jet('S',125,119,1.15,24)+jet('S',274,117,1.15,-24);
  }else{
    const tilt=[-21,18,0,-12,25][issue%5];
    const lead=s.hit||s.miss;
    const type=lead?lead.type:game.plan[Math.max(s.shieldWing,0)];
    svg+=jet('S',126,128,1.4,tilt)+jet('S',274,128,1.4,tilt);
    if(issue%2===0)svg+=jet('S',147,80,.93,tilt)+jet('S',253,80,.93,tilt);
    svg+=jet(issue===4?'F':issue===9?'T':issue===12?'H':type,200,91,4.05,tilt);
  }
  for(let i=0;i<45;i++){
    const px=i*9.3,h=10+((i*67+issue*17)%33)+(i%7===0?14:0);
    svg+='<rect x="'+px+'" y="'+(212-h)+'" width="10" height="'+h+'" fill="'+ink+'"/>';
    if(i%3===0)svg+=path('M'+px+' '+(212-h)+'l4 -16 4 16Z',ink);
    for(let k=0;k<3;k++)if(!lost && h>12+k*7)svg+='<rect x="'+(px+3)+'" y="'+(219-h+k*7)+'" width="3" height="2" fill="'+(k%2?cream:'#ffba52')+'"/>';
  }
  return svg+'</svg>';
}
const pilots=['Venn','Orri','Tala','Kesh','Rill','Nemi','Aro','Sula','Tavi','Kel','Sorrel','Pip','Iri','Rook','Lark','Yana','Odo','Mira','Pell','Nox','Jori','Ren','Saia','Uma','Caro','Tev'];
function sourceName(b){
  return b.wing<0?(TYPES[b.type]?.name||'Battery')+' #'+(-b.wing):'Wing '+(b.wing+1);
}
function bulletin(s){
  const n=game.stats.waves;
  const lost=s.firstLost;
  const name=lost?'Lt. '+pilots[(n-1+lost.member*13)%pilots.length]:'the patrol';
  if(game.over){
    if(game.drill)return !game.lives?
      ['Drill aced!','The gunnery school has requested a copy of your flight record. The crew has requested a day off.']:
      ['A useful wreck','Only the simulator was lost. The Ministry advises firing just before the pilot crosses your bow.'];
    if(!game.lives)return game.boss?
      ['Dawn over Vesper','The last Earth engine fell silent. On Deck Nine, the baker opened early. For the first time in years, the bread was free.']:
      ['The sky is ours!', sourceName(s.hit)+' stopped Earth before the city had to fire a shot. The children of Deck Nine want a ride.'];
    return ['Keep a light on','The city has fallen. A baker carried the last spark of our sun aboard Lifeboat Nine. We printed this edition by its light.'];
  }
  const tales=[
    [s.blocks?'First sparks!':'The watch begins',s.blocks?
      'Earth sent one pilot to take back the sunlight that powers our city. Our Scouts have already scratched his precious shield.':
      'One pilot has come for the sunlight that powers our city. Command assures us he is travelling alone.'],
    [lost?'A lantern for '+name.slice(4):'Full attendance',lost?
      'The baker on Deck Nine put a light in the window for '+name+' of Wing '+(lost.wing+1)+'. By dusk, the whole street was glowing.':
      'Every pilot came home. The Ministry has declared a holiday lasting the time it takes to refuel.'],
    ['The shield is down!','The invader burned through his launch shield reaching the Belt. Every pilot who made it home now welds armor to the city.'],
    ['Rock solid resolve','These rocks used to be our moon. Today the miners opened their hangars and gave the fleet their best spread guns.'],
    [lost?'An empty chair':'Rations doubled',lost?
      name+' was halfway through a chess match when the sirens sounded. The entire ward has voted to leave the board as it is.':
      'Every ship returned. The canteen has been ordered to issue a second biscuit to each pilot.'],
    ['A modest loan','Earth says we stole a piece of its sun. The Ministry has released the receipt. It says “borrowed” in very clear handwriting.'],
    ['Freight must run','The last ore train cleared the Belt. Its manifest lists six crates of tracking lenses and a note from the miners. “Make it count.”'],
    ['Letters from home','“Dear pilots, when you fly past our window we can see your faces. Next time we promise to wave.” — Class Seven, Deck Nine'],
    ['Lightning in a jar','Our engineers have taught a rocket to follow a warm engine. The Ministry advises citizens to let their tea cool before climbing onto the roof.'],
    [lost?'A street earns a name':'A city looks up',lost?
      'The people of Vesper have renamed Hangar Road for '+name+'. The new sign has already gone up beside the runway.':
      'The lamps stayed dark tonight. Every pilot came home in time to see the Ring pass over the city.'],
    ['A very fine storm','The crews put lightning rods on the last two gates. In seven minutes the Cloud Sea supplied a month of power. We spent it in six seconds.'],
    ['Heavy weather','Until yesterday the Meteor was a mail tug. The dockworkers gave it armor and three tons of shells. The post will be a little late.'],
    ['An honest day’s sun','The sun coil crews have voted to donate their lunch hour to the fight. The union has ruled that time spent in orbit counts as night work.'],
    ['The second sky','Every gunner at Mirror Station sees two Earth ships through the glass. Our correspondent stood outside and counted one.'],
    ['Lights out','The Ring went dark on command. From orbit the only lights left were lanterns. There were enough of them to read by.'],
    ['Home waters','The city has opened its floodgates. Every gun the invader leaves standing sends its spare current down the canal to the Dawn Ray.'],
    ['The last express','The last tram has reached the shelters. The conductor has taken his old seat at the starboard battery. He punched his own ticket.'],
    ['Nine bridges','The city engineers have raised all nine bridges. One of them has written home asking how high a bridge would need to be to stop a spaceship.'],
    ['Wake the Last Light','The streets of Vesper run along the spine of our flagship. The city is turning to face Earth. Commander, the helm is yours.']
  ];
  const story=tales[n-1];
  if(s.hits && n!==19){
    story[0]=s.hits>1?'Twice in one day!':['An ace falls!','Earth feels the sting','A pilot humbled'][n%3];
  }
  return story;
}
function caption(s){
  if(game.boss)return game.boss.lasers?'Dawn Ray · '+game.boss.rayHits+'/'+game.boss.lasers+' hits':'Side guns · '+plural(s.volleys,'volley');
  if(s.hits)return sourceName(s.hit)+' · '+(s.hits===1?'Earth lost a life':s.hits+' lives taken');
  if(game.shield)return plural(s.blocks,'shield hit')+(s.goalProgress>=game.m.need?'  ★':'');
  if(s.escortLosses)return 'Earth wingman down';
  if(s.miss)return 'Closest shot · '+sourceName(s.miss);
  return plural(s.volleys+s.focused,'volley')+' · '+Math.round(s.seconds)+'s';
}
let lockTimer=0;
function guard(button,ms){
  clearTimeout(lockTimer);
  button.disabled=true;
  lockTimer=setTimeout(()=>{button.disabled=false;},ms);
}
function showRecap(){
  const s=game.summary,stats=game.stats,final=game.over,won=!game.lives;
  const last=s.wave===game.zone.waves;
  const next=SECTORS[game.sector+Number(last)];
  const [title,copy]=bulletin(s);
  const issue=stats.waves+Number(!!game.boss);
  put('issue',game.drill?'Training edition':'No. '+pad(issue)+' · '+(game.boss?'Extra':'Wave '+s.wave+'/'+game.zone.waves));
  put('dateline',game.boss?'Flagship command':game.zone.name);
  put('headline',title);put('dispatch',copy);
  el('woodcut').innerHTML=printArt(s,won,final&&!won);
  const figures=game.boss?
    [['Hull left',game.boss.hp],['Lives taken',s.hits],['Shots fired',s.fired],['Near hits',s.near]]:
    [['Survivors',s.survivors],['Fallen',s.kills],['Shots fired',s.fired],['Near hits',s.near]];
  el('figures').innerHTML=figures.map(([k,v])=>'<div'+(k==='Fallen'&&v?' class="lost"':'')+'><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('');
  put('citation',caption(s));
  el('record').hidden=!game.m.ports.length;
  if(game.m.ports.length)put('record',s.fortsLost+' guns lost  ·  '+s.bypass+' passed  ·  '+s.bursts+' bursts');
  put('dividend',game.drill?'Drill':final?(won?'Earth stopped':game.drill?'Drill over':'City lost'):
    s.reward?'+'+s.reward+' salvage':'+'+stats.survivors+' hull');
  el('retryEnd').hidden=!final&&!game.drill;
  put('retryEnd',game.boss?'Retry boss':'Retry wave');
  let titleButton;
  if(game.drill){
    titleButton='More drills';
    put('nextZone','Flight school · Drill complete');
    put('nextHint',game.boss?'Your campaign is safe. Try another wave or return to the title from the menu.':
      objectiveName[game.m.goal]+' '+s.goalProgress+'/'+game.m.need+' · '+(s.hits?'Earth hit. ':'')+'Campaign save untouched.');
  }else if(final){
    titleButton='New invasion';
    put('nextZone',won?'Vesper saved':'Earth broke through');
    put('nextHint',stats.survivors+' returned · '+stats.fallen+' fallen · '+stats.fired+' shots fired');
  }else{
    const boss=last && game.sector===FINAL-1;
    titleButton=boss?'For Vesper!':!s.kills?'Salute the fleet':
      ['Honor the fallen','Light their lanterns','Raise the colors'][(s.wave-1)%3];
    const nextM=next.missions[last?0:s.wave];
    put('nextZone',boss?'Final defense · The Last Light':next.name+' · '+nextM.title);
    put('nextHint',boss?stats.survivors+' survivors reinforced the hull. '+stats.bypassed+' city guns feed the Dawn Ray.':
      last?['Shield down. Fan wings and auto fire unlocked.','Tracker wings ready. Watch for crosswinds.','Meteor bombers ready. The Ring is our last outpost.','Bypassed city guns power the Dawn Ray.'][game.sector]:
      issue===1?'Each survivor adds one point of hull to the flagship.':
      issue===2?'Draw your own path for 1 salvage. Only a mirrored wing may share it.':
      nextM.brief);
  }
  el('salute').innerHTML=titleButton+icon('arrow');
  el('press').style.setProperty('--zone',final?(won?'#5bf4d4':'#ff98a4'):next.accent);
  guard(el('salute'),520);
  el('headline').focus({preventScroll:true});
}
function renderMode(){
  const battle=game.mode==='fight',planning=game.mode==='plan' && !editing;
  const recap=game.mode==='recap',boss=!!game.boss;
  header();
  main.classList.toggle('flagship',boss);
  main.classList.toggle('report',recap);
  main.classList.toggle('battle',battle);
  main.classList.toggle('plotting',editing);
  if(!planning||boss)el('details').hidden=true;
  el('menu').innerHTML=icon(battle?'pause':'menu');
  el('menu').setAttribute('aria-label',battle?'Pause game':'Game menu');
  el('menu').title=battle?'Pause · Esc':'Game menu';
  el('press').hidden=!recap;
  el('course').hidden=recap||editing;
  el('zoneHead').hidden=el('arena').hidden=el('actions').hidden=recap;
  el('treasury').hidden=boss||battle;
  el('planner').hidden=!planning || boss;
  el('editor').hidden=el('airspace').hidden=el('cancel').hidden=!editing;
  el('bar').hidden=editing || recap;
  el('event').hidden=true;
  el('combat').hidden=!battle || boss;
  el('fire').hidden=!battle;
  el('focus').hidden=!battle || !game.canFocus;
  el('go').hidden=battle || recap;el('go').disabled=false;
  el('brief').hidden=!planning || !boss;
  el('hull').hidden=!boss || recap;
  el('phase').hidden=!battle || !boss;
  canvas.classList.toggle('drawing',editing);canvas.classList.toggle('firing',battle);
  canvas.setAttribute('aria-label',editing?'Draw your route':battle?
    (boss?'Drag to steer the flagship':'Tap to fire a volley'):'Flight preview');
  el('live').classList.toggle('fight',battle);
  put('live',editing?'Draw':battle?'Live':boss?'Stand by':'Preview · 2×');
  if(recap)showRecap();
  else if(planning && boss){
    put('brieflore',(game.drill?'Drill crew ready. ':'Vesper rides on your back. ')+
      (game.stats.survivors?plural(game.stats.survivors,'survivor')+' reinforced the hull. ':'Every fighter fell. ')+'Your side guns fire automatically.');
    put('go',game.drill?'Begin boss drill':'Take the helm');
    readHull();
    note('Drag to steer. Fire the ray and sweep across the pilot.','target');
  }else if(planning){
    el('go').innerHTML=(game.drill?'Launch drill':'Launch wave '+game.wave)+icon('arrow');
    showPlan();
  }else if(battle)readout();
}
let steering=null,phaseUntil=0;
function stopSteering(){
  steering=null;
  if(game.boss){
    game.boss.dir=0;
    game.boss.goal=game.boss.x;
  }
}
function resetView(){
  unpause();expanded=editing=aiming=false;stroke=draft=aimPointer=null;tab='flight';
  stopSteering();phaseUntil=0;
  newsUntil=clock=upgradeUntil=shake=0;effects=[];news='';warning=false;
  delete el('event').dataset.key;
  warmSector(game.sector);
  if(game.mode==='recap'&&game.wave===game.zone.waves&&!game.over)warmSector(game.sector+1);
  renderMode();checkpoint();mix();draw();
}
el('cancel').onclick=()=>exitEditor(false);
el('salute').onclick=()=>{
  if(game.mode!=='recap' || paused || el('salute').disabled)return;
  enableAudio();
  if(game.drill){school();return;}
  if(game.over)restart();
  else if(game.advance()){
    wing=Math.min(wing,Math.max(0,game.plan.length-1));resetView();
  }else return;
  // A double tap on the salute must never carry through to the launch pad.
  guard(el('go'),360);
  tone(440,640,.12);tone(660,880,.13,.022,.07);
};
el('go').onclick=()=>{
  if(game.mode!=='plan' || paused || el('go').disabled)return;
  if(editing){exitEditor(true);return;}
  enableAudio();
  if(!game.launch()){tip('Check your wing assignments.',true);return;}
  if(game.boss){tone(65,185,.73,.085,0,'triangle');tone(110,220,.42,.039,.14);}
  else tone(240,510,.14);
  resetView();
};

function announce(message,duration=90,warn=false){
  news=message;newsUntil=game.tick+duration;warning=warn;
}
function processEvents(){
  let shieldChime=false;
  for(const e of game.events){
    switch(e.kind){
      case 'crossed':
        aiming=false;aimPointer=null;tone(95,457,.35,.033,0,'triangle');tone(365,52,.36,.043,.24,'triangle');break;
      case 'cannon':tone(e.k==='M'?395:185,58,.16,.035,0,'triangle');break;
      case 'burst':
        shake=motion?2.5:0;tone(280,43,.245,.078,0,'triangle');tone(950,210,.15,.034,.043);
        announce(GUNSITES[e.k].name+' burst fired.',47);break;
      case 'passed':if(game.m.grid)announce('Power sent to the Dawn Ray.',57);tone(352,590,.112,.016);break;
      case 'wreck':tone(144,30,.27,.059,0,'triangle');shake=motion?1.8:0;break;
      case 'guard':tone(388,660,.22,.025);announce('Earth salvaged a one-hit shield.',90);break;
      case 'shatter':tone(630,150,.23,.044);announce('Shield broken. Hit the cockpit.',62);break;
      case 'gate':tone(415,880,.25,.037);tone(820,1350,.17,.027,.105);announce('Power gate! Double firing rate.',80);break;
      case 'split':tone(642,185,.074,.012);break;
      case 'prime':tone(118,870,.58,.04,0,'triangle');break;
      case 'beam':tone(910,95,.6,.065,0,'triangle');tone(150,45,.55,.075);break;
      case 'barrage':tone(305,68,.24,.052,0,'triangle');break;
      case 'open':
        phaseUntil=game.tick+94;announce('Overdrive. The ray charges faster.',95);
        tone(165,495,.41);tone(220,660,.33,.038,.2);break;
      case 'armor':tone(190,62,.053,.018);break;
      case 'breach':shake=motion?7:0;tone(142,24,.95,.13,0,'triangle');tone(200,40,.74,.06,.26);break;
      case 'gun':tone(325,120,.071,.009,0,'triangle');break;
      case 'kill':tone(155,36,.14,.042,0,'triangle');break;
      case 'pickup':tone(480,880,.1,.021);break;
      case 'upgrade':
        tone(540,690,.14);tone(860,1130,.19,.022,.08);upgradeUntil=game.tick+60;
        announce('Earth unlocked '+GUNS[e.level].name.toLowerCase()+' fire.',72);break;
      case 'join':
        tone(480,665,.1);tone(730,980,.15,.025,.09);
        announce('Wingman online. Two hits destroy it.');break;
      case 'crack':tone(570,170,.11,.02);announce('Wingman needs one more hit.',68);break;
      case 'lost':tone(290,56,.24,.045,0,'triangle');announce(game.boss?'Earth wingman down.':(e.wing<0?'Battery '+(-e.wing):'Wing '+(e.wing+1))+' shot down the wingman.');break;
      case 'volley':tone(730,152,.115,.039,0,'triangle');tone(330,93,.13,.026,.018);break;
      case 'auto':tone(420,215,.08,.008);break;
      case 'focus':tone(240,980,.15,.04);tone(860,138,.16,.043,.05,'triangle');break;
      case 'block':
        if(!shieldChime){tone(525+Math.min(6,game.blocks)*39,886,.08,.025);shieldChime=true;}
        break;
      case 'hit':
        shake=motion?5:0;newsUntil=upgradeUntil=0;aiming=false;aimPointer=null;
        tone(160,30,.44,.10,0,'triangle');tone(390,90,.31,.043,.04);break;
    }
    if(['block','kill','upgrade','pickup','lost','join','crack','focus','armor','wreck','split','shatter','burst'].includes(e.kind))effects.push({...e,life:0});
  }
  if(!game.paidSound&&!game.boss&&game.lives&&game.m.issue!==19&&game.goalProgress>=game.m.need){
    game.paidSound=true;tone(970,1275,.16,.035,.09);
    effects.push({kind:'bonus',life:0,x:game.p.x,y:game.p.y});
    announce('Objective complete. Bonus earned.',71);
  }
  game.events.length=0;
}
function boostGun(id){
  if(home||paused||!game.burst(id))return false;
  processEvents();readout();draw();return true;
}
function act(target=null){
  if(paused || game.mode!=='fight' || game.freeze)return;
  if(game.boss){game.ignite();return;}
  if(!game.requestFire(target)){
    if(!game.active.length)announce(game.remaining?'Waiting for the next wing.':'Last shots in flight.',30);
    return;
  }
  if(target!==null){aiming=false;aimPointer=null;}
}
function aim(){
  if(!game.canFocus || game.mode!=='fight' || game.freeze || paused || game.focusClock>0 || !game.remaining)return;
  aiming=!aiming;aimX=game.p.x;aimPointer=null;
  tone(450,aiming?800:330,.065,.024);
  readout();draw();
}
function buttonPress(button,fn){
  button.addEventListener('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0)return;
    e.preventDefault();fn();
  });
  button.addEventListener('click',e=>{if(e.detail===0)fn();});
}
buttonPress(el('fire'),()=>act(aiming?aimX:null));
buttonPress(el('focus'),aim);
// Dragging the sky sets a destination. Sliding off the fire button steers
// relative to its starting point, so one thumb can fire and sweep the ray.
function startSteering(e,relative){
  if(!game.boss || game.mode!=='fight' || paused || e.button!==0 || !e.isPrimary)return;
  const x=pointOf(e)[0];
  steering={id:e.pointerId,offset:relative?game.boss.x-x:0,relative};
  e.currentTarget.setPointerCapture(e.pointerId);
  if(!relative)game.steerArk(x);
}
function steerPointer(e){
  if(!steering || steering.id!==e.pointerId || paused)return;
  game.steerArk(pointOf(e)[0]+steering.offset);
}
for(const item of [canvas,el('fire')]){
  item.addEventListener('pointermove',steerPointer);
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])item.addEventListener(ev,e=>{
    if(steering && steering.id===e.pointerId){
      if(ev==='pointerup' && !steering.relative)steerPointer(e);
      steering=null;
    }
  });
}
el('fire').addEventListener('pointerdown',e=>startSteering(e,true));
// Suppress compatibility gestures after a swipe, so the next tap takes effect.
el('fire').addEventListener('touchstart',e=>{
  if(game.boss && game.mode==='fight')e.preventDefault();
},{passive:false});
const directions={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};
window.addEventListener('keyup',e=>{
  if(game.boss && directions[e.code]===game.boss.dir)stopSteering();
});
window.addEventListener('blur',stopSteering);

canvas.addEventListener('pointerdown',e=>{
  if(game.mode!=='fight' || paused || e.button!==0 || !e.isPrimary)return;
  e.preventDefault();
  if(game.boss){startSteering(e,false);return;}
  if(!aiming){
    const [x,y]=pointOf(e);
    for(const g of game.mounts){
      const dy=(g.y-y)/skyAspect;
      if(g.ready&&(g.x-x)**2+dy*dy<37**2&&boostGun(g.id))return;
    }
    act();return;
  }
  aimPointer=e.pointerId;canvas.setPointerCapture(e.pointerId);aimX=inside(pointOf(e)[0]);
});
canvas.addEventListener('pointermove',e=>{
  if(aiming && !paused && (aimPointer===e.pointerId || e.pointerType==='mouse'))aimX=inside(pointOf(e)[0]);
});
canvas.addEventListener('pointerup',e=>{
  if(aiming && e.pointerId===aimPointer){
    aimPointer=null;aimX=inside(pointOf(e)[0]);act(aimX);
  }
});
canvas.addEventListener('pointercancel',()=>{aimPointer=null;});
window.addEventListener('keydown',e=>{
  if(home || document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey)return;
  if(e.key==='Escape'){
    e.preventDefault();
    if(editing)exitEditor(false);
    else if(aiming)aim();
    else if(expanded)collapse();
    else menuOpen();
    return;
  }
  if(game.mode!=='fight' || paused)return;
  if(game.boss && directions[e.code]){
    e.preventDefault();game.steerArk(game.boss.x,directions[e.code]);return;
  }
  if(/^Digit[1-6]$/.test(e.code)&&!e.repeat&&boostGun(Number(e.code.slice(5))-1)){
    e.preventDefault();return;
  }
  if(e.code==='Space'){
    e.preventDefault();if(!e.repeat)act(aiming?aimX:null);
  }else if(e.code==='KeyF' && !e.repeat)aim();
  else if(aiming && ['ArrowLeft','ArrowRight'].includes(e.code)){
    e.preventDefault();aimX=inside(aimX+(e.code==='ArrowLeft'?-12:12));
  }else if(e.code==='KeyP' && !e.repeat)menuOpen();
});
document.addEventListener('visibilitychange',()=>{
  previous=undefined;
  if(document.hidden && !home && game.mode==='fight' && !paused)menuOpen();
  mix();
});
function meter(id,ticks,max,ready,label,symbol,waiting=false){
  const button=el(id),caption=waiting?label:ticks>0?label+' · '+(Math.ceil(ticks/6)/10).toFixed(1)+'s':ready;
  const charge=Math.round(30*(1-ticks/max));
  if(+button.dataset.fraction!==charge){
    button.dataset.fraction=charge;button.style.setProperty('--charge',charge/30);
  }
  button.classList.toggle('loading',ticks>0 && !waiting);
  button.classList.toggle('waiting',waiting);
  if(button.dataset.caption!==caption){
    button.dataset.caption=caption;button.innerHTML=icon(symbol)+caption;
  }
}
function readHull(){
  const a=game.boss;
  put('hullCount',a.hp+' / '+a.max);
  put('phaseName',a.hp===0?'Hull breached':a.open?'Phase II · Overdrive':'Phase I · Crown guns');
  el('hull').classList.toggle('open',a.open);
  const bar=el('hullTrack');
  if(bar.dataset.hp!==a.hp+'-'+a.max){
    bar.dataset.hp=a.hp+'-'+a.max;
    bar.firstElementChild.style.width=100*a.hp/a.max+'%';
    bar.setAttribute('aria-valuenow',a.hp);bar.setAttribute('aria-valuemax',a.max);
  }
}
function arkReadout(){
  const a=game.boss;
  readHull();
  const busy=!a.hp || !!game.freeze || !!a.charge || !!a.burn;
  const msg=!a.hp?'Hull breached':game.freeze?'Earth down':a.charge?'Charging · steer now':a.burn?'Sweep the beam':'Dawn Ray';
  meter('fire',a.cool,Math.max(a.cool,a.open?BOSS.hotCooldown:BOSS.cooldown),'Fire Dawn Ray',msg,'bolt',busy);
  put('phase',!game.freeze && game.tick<phaseUntil?'PHASE II  /  OVERDRIVE':'');
  el('event').hidden=!game.freeze;
  if(!a.hp){
    el('event').innerHTML='<strong>Hull breached</strong>Abandon ship';
    note('All hands to the lifeboats.','shield');
  }else if(game.hit){
    el('event').innerHTML='<strong>Earth −1 life</strong>'+TYPES[game.hit.type].name;
    note(game.lives?'The pilot lost all upgrades.':'The city is safe.','check');
  }else if(a.charge||a.burn)note('Drag across the pilot’s path.','target',a.burn?'Firing':'Charging');
  else if(game.tick<newsUntil)note(news,'bolt');
  else if(!a.cool)note('Fire, then drag to sweep the white cockpit.','target');
  else if(a.open)note('Overdrive. The ray charges faster.','bolt');
  else note('Drag or use ← → to dodge. Side guns fire automatically.','path');
}
function readout(){
  const {p,remaining,hit}=game;
  routeReadout();
  readPilot();
  if(game.boss){arkReadout();return;}
  const progress0=Math.min(.98,game.tick/game.m.length);
  const progress=progress0+(1-progress0)*(game.exit/EXIT_TICKS);
  const stage=el('way');
  const fraction=Math.floor(progress*385);
  if(stage.dataset.at!==String(fraction)){
    stage.dataset.at=fraction;
    stage.firstElementChild.style.transform='scaleX('+(fraction/385)+')';
    stage.setAttribute('aria-valuenow',Math.round(100*progress));
  }
  put('fleet',remaining+' / '+game.fleet.length+' ships');
  put('autoState',game.overdrive?'Overdrive':game.auto?'Auto on':'');
  put('controls',aiming?'Tap a lane':game.mounts.some(g=>g.ready)?'Tap a lit gun':'Tap to fire');
  const waiting=game.freeze||!game.active.length;
  meter('fire',aiming?0:game.volleyClock,game.overdrive?Math.max(game.volleyClock,Math.round(TUNE.salvoGap*.5)):TUNE.salvoGap,
    aiming?'Fire focus':'Fire volley',waiting?(hit?'Pilot down':remaining?'Incoming':game.groundLeft?'Guns only':'In flight'):'Reload',
    aiming?'target':'salvo',!!waiting);
  if(game.canFocus){
    if(el('focus').getAttribute('aria-pressed')!==String(aiming))el('focus').setAttribute('aria-pressed',aiming);
    meter('focus',game.focusClock,TUNE.focusGap,aiming?'Cancel':'Focus','Focus','target');
  }
  const m=game.m,metrics=(game.goalProgress>=m.need?'★ ':'')+game.goalProgress+'/'+m.need;
  if(game.exit)note(game.wave===game.zone.waves?'Earth cleared '+game.zone.name+'.':'Earth passed this wave.','path',metrics);
  else if(hit)note(game.lives?'Earth lost all gun upgrades.':'The last pilot is down.','check');
  else if(aiming)note('Tap a lane ahead of the pilot.','target');
  else if(game.tick<newsUntil)note(news,warning?'pen':'bolt',metrics,warning);
  else if(!remaining&&game.groundLeft)note('Hold the line with your batteries.','turret',metrics);
  else if(!remaining)note(game.shots.length?'Last shots in flight.':'Resolving pickups.','salvo',metrics);
  else if(game.shield&&game.m.issue===1)note('Tap to fire. Four shield hits earn a bonus.','shield',metrics);
  else if(m.issue===4&&game.tick<185)note('Hit the white cockpit to take a life.','target',metrics);
  else if(p.plate&&game.tick<100)note('Break the purple shield with one hit.','shield',metrics);
  else if(m.issue===5&&game.mounts.some(g=>g.ready))note('Tap the glowing gun for a burst.','turret',metrics);
  else if(m.issue===10&&game.focused===0&&!game.focusClock)note('Press Focus, then tap a firing lane.','target',metrics);
  else if(m.issue===15&&game.mounts.some(g=>g.ready))note('Tap the dark gun to wake its crew.','turret',metrics);
  else note(objectiveName[m.goal]+(game.hits||game.goalProgress>=m.need?(m.issue===19?' · Target met':' · Bonus earned'):m.issue===19?' · Final approach':' · Bonus objective'),game.shield?'shield':'target',metrics);
  el('event').hidden=!hit;
  if(hit&&el('event').dataset.key!==game.wave+'-'+game.lives+'-'+game.sector){
    el('event').dataset.key=game.wave+'-'+game.lives+'-'+game.sector;
    el('event').innerHTML='<strong>Earth −1 life</strong>'+sourceName(hit)+(hit.wing>=0?' · '+TYPES[hit.type].name:'')+(game.hits===1&&game.lives&&m.issue!==19?' · +1 salvage':'');
  }
}

