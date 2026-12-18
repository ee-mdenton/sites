/* Names are heard only when locked in. Field calls work for every pairing. */
(function(){
 'use strict';
 const lines={
  h0:"Rexton!",h1:"Bevin!",h2:"Rex Rampage!",h3:"Captain Nova!",
  h4:"King Jam!",h5:"Trey Buckets!",h6:"Scratch McButts!",h7:"Chomper!",
  start:"Get ready... Let's play!",sudden:"Next goal wins!",shot:"Nice shot!",
  tackle:"What a tackle!",goal:"Goal!",bank:"Nice bank shot!",post:"Off the post!",
  save:"What a save!",over:"Round over!",win:"What a game!"
 };
 let enabled=true,last=-Infinity,previous='',lastReaction=-Infinity;
 // Serialize quick selections without delaying UI. A real goal always wins.
 const lengths=[1179,983,1634,1322,1176,1409,1581,964];
 let timer=0,until=0;
 function stop(){clearTimeout(timer);timer=0;until=0;Music.silence()}
 function pick(id){
  Music.fx('lock');
  if(!enabled){Music.cheer('cheerpick');return}
  const wait=Math.max(0,until-performance.now());
  const call=()=>{
   timer=0;
   if(!enabled||document.hidden)return;
   until=performance.now()+lengths[id]+80;
   say('h'+id,true);Music.cheer('cheerpick')
  };
  if(wait){clearTimeout(timer);timer=setTimeout(call,wait)}
  else call()
 }
 function kickoff(){
  // Skip the generic introduction if both names are still being called.
  if(!timer&&performance.now()>=until)say('start',true)
 }
 function say(key,force=false){
  if(!enabled||!lines[key]||document.hidden)return;
  const now=performance.now();
  if(force&&key[0]!=='h'){clearTimeout(timer);timer=0;until=0}
  if(!force&&(timer||now<until))return;
  if(!force&&(now-last<2200||now-lastReaction<4700||key===previous&&now-last<8500))return;
  if(!force)lastReaction=now;
  previous=key;last=now;
  Music.announce(key)
 }
 window.Announcer={say,stop,lines,pick,kickoff,set(on){enabled=on;if(!enabled)stop()}}
})();
