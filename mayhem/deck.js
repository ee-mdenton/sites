/* Two-player stadium audio. Files are relative to the iframe's index.html.
   Retain compressed songs, not an entire decoded four-track album. */
(function(w){
'use strict';
const playList=['air-time','neon-rally','wall-ride'];
const menu='float-mode';
const calls=['start','sudden','shot','tackle','goal','save','bank','post','over','win'];
const crowds=['cheerpick','cheergoal','cheerwin'];
for(let i=0;i<8;i++)calls.push('h'+i);
const paths=new Set([...playList,menu,...calls,...crowds]);
function shuffle(previous,failed){
 const items=playList.filter(k=>!failed.has(k));
 for(let i=items.length-1;i>0;--i){
  const j=Math.floor(Math.random()*(i+1));
  [items[i],items[j]]=[items[j],items[i]]
 }
 if(items.length>1&&items[0]===previous)[items[0],items[1]]=[items[1],items[0]];
 return items
}
// MP3 fallback for browsers which provide Audio but no usable Web Audio graph.
function Lite(){
 const music=new Audio(),voice=new Audio(),fx=[new Audio(),new Audio(),new Audio()],fans=new Audio();
 // WebKit can request a slice of a cached song even for same-origin audio.
 for(const el of [music,voice,...fx,fans])el.crossOrigin='anonymous';
 const failed=new Set(),clips={tap:'tap',select:'tap',lock:'turn',shoot:'shoot',kick:'kick',wall:'hit',hit:'hit',goal:'goal',start:'turn',turn:'turn',win:'win',near:'hit',save:'save',super:'turn',ready:'turn',slowKick:'kick',replayBoom:'goal'};
 let scene='off',previous='',bag=[],song='',fxIndex=0,duckTimer=0;
 let sleeping=false,levels,ducked=false,speaking=false,lastFx=-Infinity;
 music.preload='auto';
 function play(el){
  try{
   const playing=el.play();
   if(playing&&playing.catch)playing.catch(()=>{if(el===voice&&el.paused)quiet()})
  }catch(e){}
 }
 function gain(el,level){
  el.muted=!level;
  try{el.volume=level}catch(e){}
 }
 function balance(){
  gain(music,levels.master*levels.music*(scene==='menu'?.72:.48)*(ducked?.34:speaking?.46:1));
  gain(voice,levels.master*levels.voice*.76);
  gain(fans,levels.master*levels.sfx*.8);
  for(const el of fx)gain(el,levels.master*levels.sfx*.94)
 }
 function quiet(){
  speaking=false;voice.pause();balance()
 }
 function advance(){
  if(sleeping||scene==='off'||!levels.master||!levels.music)return;
  if(!song){
   if(!bag.length)bag=shuffle(previous,failed);
   song=scene==='menu'?menu:bag.shift();
   if(!song||failed.has(song)){song='';return}
   if(song!==menu)previous=song;
   music.loop=song===menu;
   music.src='sound/'+song+'.mp3'
  }
  if(music.paused)play(music)
 }
 music.onended=()=>{song='';advance()};
 music.onerror=()=>{if(!song)return;failed.add(song);song='';advance()};
 voice.onended=voice.onerror=quiet;
 function sync(mode,volumes,sleep){
  levels=volumes;sleeping=sleep;
  const next=mode==='clutch'?'game':mode;
  if(next!==scene){scene=next;music.pause();song='';failed.clear()}
  if(sleep||!levels.master||!levels.voice)quiet();
  if(sleep||!levels.master||!levels.sfx){fx.forEach(el=>el.pause());fans.pause()}
  balance();
  if(sleep||mode==='off'||!levels.master||!levels.music)music.pause();
  else advance()
 }
 function say(key){
  if(sleeping||!levels.master||!levels.voice||!calls.includes(key))return;
  voice.src='sound/'+key+'.mp3';speaking=true;balance();play(voice)
 }
 function effect(name){
  const key=clips[name],now=performance.now();
  if(!key||sleeping||!levels.master||!levels.sfx)return;
  if(now-lastFx<70&&(key==='hit'||key==='tap'))return;
  const el=fx[fxIndex++%fx.length];
  lastFx=now;el.src='sound/fx-'+key+'.mp3';play(el);
  if(['goal','win','shoot','kick'].includes(key)){
   clearTimeout(duckTimer);ducked=true;balance();
   duckTimer=setTimeout(()=>{ducked=false;balance()},key==='goal'||key==='win'?1400:290)
  }
 }
 function cheer(key){
  if(sleeping||!levels.master||!levels.sfx||!crowds.includes(key))return;
  fans.src='sound/'+key+'.mp3';play(fans)
 }
 return {sync,say,effect,cheer,stopVoice:quiet,stopCrowd:()=>fans.pause()}
}
w.StadiumLite=Lite;
function Deck(ctx,music,voice,duck,fallback,effects){
 let crowdId=0,fans=null,fxOn=false;
 const cache=Object.create(null),clips=Object.create(null);
 let bag=[],previous='',scene='off',track=null,waiting=null,spoken=null;
 let serial=0,speechId=0,paused=false,voiceOn=false,musicOn=false;
 const failed=new Set();
 function bytes(key){
  if(!paths.has(key))return Promise.reject(Error('Unknown clip'));
  if(!cache[key]){
   cache[key]=fetch('sound/'+key+'.mp3').then(r=>{
    if(!r.ok)throw Error('Audio request failed');
    return r.arrayBuffer()
   }).catch(e=>{delete cache[key];throw e})
  }
  return cache[key]
 }
 function decode(key){
  return bytes(key).then(raw=>new Promise((resolve,reject)=>{
   // The callback form works on older WebKit. Decoding detaches its input.
   ctx.decodeAudioData(raw.slice(0),resolve,reject)
  }))
 }
 function clip(key){
  if(!clips[key])clips[key]=decode(key).catch(e=>{delete clips[key];throw e});
  return clips[key]
 }
 function choose(){
  if(scene==='menu')return menu;
  if(!bag.length)bag=shuffle(previous,failed);
  return bag[0]
 }
 function fadeOut(item,t){
  if(!item)return;
  const now=ctx.currentTime;
  item.amp.gain.cancelScheduledValues(now);
  item.amp.gain.setTargetAtTime(0,now,t/5);
  try{item.src.stop(now+t)}catch(e){}
 }
 function player(buffer,bus){
  const src=ctx.createBufferSource(),amp=ctx.createGain();
  src.buffer=buffer;src.connect(amp);amp.connect(bus);
  return {src,amp}
 }
 function cleanup(item){item.src.disconnect();item.amp.disconnect()}
 function advance(){
  if(scene==='off'||!musicOn||paused||track||waiting)return;
  const key=choose();
  if(!key||failed.has(key)){fallback(true);return}
  const version=++serial;
  waiting=key;
  decode(key).then(buffer=>{
   if(version!==serial)return;
   waiting=null;
   if(paused)return;
   const item=player(buffer,music);
   item.key=key;
   item.amp.gain.value=0;
   item.amp.gain.setTargetAtTime(1,ctx.currentTime,.056);
   item.src.onended=()=>{
    cleanup(item);
    if(track!==item)return;
    track=null;advance()
   };
   if(key===menu){
    item.src.loop=true;
    // The audition trails into silence at 52s. Loop on a clean 16-bar phrase.
    const end=Math.min(buffer.length,Math.round(buffer.sampleRate*16*240/92));
    // The first beat already has a short fade-in. Ease the tail to zero
    // at the matching sample to keep the loop point free of clicks.
    const fade=Math.min(end,Math.round(buffer.sampleRate*.008));
    for(let c=0;c<buffer.numberOfChannels;c++){
     const samples=buffer.getChannelData(c);
     for(let i=0;i<fade;i++)samples[end-1-i]*=i/fade
    }
    item.src.loopEnd=end/buffer.sampleRate
   }else{
    previous=key;bag.shift()
   }
   track=item;item.src.start();
   if(key!==menu){
    const next=choose();
    if(next)bytes(next).catch(()=>{})
   }
  }).catch(()=>{
   if(version!==serial)return;
   waiting=null;failed.add(key);bag=bag.filter(n=>n!==key);
   if(track){cleanup(track);track=null}
   advance()
  })
 }
 function stopVoice(){
  speechId++;fadeOut(spoken,.026);spoken=null;duck(false)
 }
 function say(key){
  if(!calls.includes(key)||!voiceOn||paused)return;
  stopVoice();
  const n=speechId,when=ctx.currentTime;
  clip(key).then(buffer=>{
   // Don't announce an old impact after a slow download, pause or scene change.
   if(n!==speechId||!voiceOn||paused||ctx.currentTime-when>1.1)return;
   const item=player(buffer,voice);spoken=item;
   item.src.onended=()=>{cleanup(item);if(spoken===item){spoken=null;duck(false)}};
   item.src.start();duck(true)
  }).catch(()=>{if(n===speechId)stopVoice()})
 }
 function stopCrowd(){
  crowdId++;fadeOut(fans,.17);fans=null
 }
 function cheer(key){
  if(!crowds.includes(key)||!fxOn||paused)return;
  stopCrowd();
  const i=crowdId,when=ctx.currentTime;
  clip(key).then(buffer=>{
   if(i!==crowdId||paused||!fxOn||ctx.currentTime-when>.8)return;
   const item=player(buffer,effects);fans=item;
   item.amp.gain.value=key==='cheerpick'?.83:1;
   item.src.onended=()=>{cleanup(item);if(fans===item)fans=null};
   item.src.start(Math.max(ctx.currentTime,when+(key==='cheerpick'?.25:.055)))
  }).catch(()=>{})
 }
 function sync(mode,hasMusic,hasVoice,sleep,hasFx){
  paused=sleep;
  if(hasFx&&!fxOn)crowds.forEach(k=>clip(k).catch(()=>{}));
  if(sleep||!hasFx&&fxOn)stopCrowd();
  fxOn=hasFx;
  if(voiceOn!==hasVoice){
   voiceOn=hasVoice;
   if(hasVoice)calls.forEach(k=>clip(k).catch(()=>{}));
   else stopVoice()
  }
  if(sleep&&spoken)stopVoice();
  musicOn=hasMusic;
  const next=mode==='off'?'off':mode==='menu'?'menu':'game';
  if(next!==scene){
   // Never restart a song just because a match reaches sudden death.
   scene=next;serial++;waiting=null;
   fadeOut(track,.18);track=null;
   failed.clear();fallback(false)
  }
  advance()
 }
 return {sync,say,stopVoice,cheer,stopCrowd}
}
w.StadiumDeck=Deck
})(window);
