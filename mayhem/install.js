/* Home screen install UI. Browsers still own the final confirmation. */
(function(){
'use strict';
let promptEvent=null,installedHere=false,refresh=()=>{};
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();promptEvent=e;refresh()
});
window.addEventListener('appinstalled',()=>{
 installedHere=true;promptEvent=null;refresh()
});
window.MayhemInstall=function({dialog,close,installed}){
 const $=id=>document.getElementById(id),button=$('installGame');
 const apple=/iPad|iPhone|iPod/.test(navigator.userAgent)||
  (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const android=/Android/.test(navigator.userAgent);
 const inApp=()=>installedHere||installed();
 const enabled=window.isSecureContext&&'serviceWorker' in navigator&&location.protocol!=='file:';
 let state=enabled?'saving':'unsupported',message='',timer,version=0;
 const titles={saving:'Saving…',ready:'Ready offline',error:'Tap to retry',unsupported:'Online only'};
 function draw(){
  const added=inApp();
  button.hidden=false;
  button.dataset.state=state;
  $('installLabel').textContent=added?(state==='ready'?'Installed':'Offline play'):'Install';
  $('installStatus').textContent=titles[state];
  const panel=$('offlineInfo');
  if(!panel||$('overlay').hidden)return;
  $('dialogTitle').textContent=added?'Offline play':'Install Mayhem';
  panel.dataset.state=state;
  panel.textContent=message;
  const how=$('installHow'),act=$('installAction');
  act.textContent='Got it';
  if(added){
   how.textContent=state==='ready'?'You can close Mayhem and play from your home screen without internet.':'Open Mayhem from its icon while online to finish saving.'
  }else if(promptEvent){
   how.innerHTML='Add Mayhem to your <b>home screen</b>. Open the icon once while online.';
   act.textContent='Install'
  }else if(apple){
   how.innerHTML='In Safari, tap <b>Share</b> → <b>Add to Home Screen</b>.<br>Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.'
  }else if(android){
   how.innerHTML='In Chrome, tap <b>⋮</b> → <b>Install</b> or <b>Add to Home screen</b>. Confirm the install.'
  }else{
   how.innerHTML='Use <b>Install</b> in your browser’s address bar or menu. On a phone, open this game in Chrome or Safari.'
  }
  if(!added&&!promptEvent)how.innerHTML+='<p>Open the new icon once online and wait for <b>Ready offline</b>.</p>';
  if(state==='error')act.textContent='Try again'
 }
 refresh=draw;
 function status(next,text){
  state=next;message=text;draw()
 }
 function show(){
  dialog(inApp()?'Offline play':'Install Mayhem',
   '<div id="installHow"></div><p id="offlineInfo" role="status"></p><button class="cta" id="installAction" type="button">Got it</button>');
  $('installAction').onclick=()=>{if(state==='error')start();else if(!inApp()&&promptEvent)ask();else close()};
  draw()
 }
 async function ask(){
  const request=promptEvent;
  promptEvent=null;
  try{
   await request.prompt();
   const choice=await request.userChoice;
   if(choice.outcome==='accepted')installedHere=true;
   else if(!$('overlay').hidden)close();
   draw()
  }catch(e){show()}
 }
 button.onclick=()=>{
  if(state==='error'){show();start()}
  else if(!inApp()&&promptEvent)ask();
  else show()
 };
 if(!enabled){
  status('unsupported','Offline saving needs a supported browser. Open the published game in Safari or Chrome.');
  return
 }
 const sw=navigator.serviceWorker;
 const script=new URL('sw.js',location.href).href;
 function ours(worker){return worker&&worker.scriptURL===script}
 async function start(){
  const attempt=++version;
  clearTimeout(timer);
  status('saving','Saving the game and sounds (9 MB)… Stay online for now.');
  const fail=()=>{
   if(version!==attempt)return;
   clearTimeout(timer);
   status('error','Not saved yet. Check your connection and free space, then try again.')
  };
  timer=setTimeout(fail,90000);
  try{
   let worker=sw.controller;
   if(!ours(worker)){
    const reg=await sw.register(script,{scope:'./',updateViaCache:'none'});
    const pending=reg.installing;
    if(pending)pending.addEventListener('statechange',()=>{
     if(pending.state==='redundant'&&!reg.active)fail()
    });
    worker=(await sw.ready).active
   }
   if(version!==attempt||!ours(worker))return;
   const channel=new MessageChannel();
   channel.port1.onmessage=e=>{
    channel.port1.close();
    if(version!==attempt)return;
    if(!e.data.ready){fail();return}
    clearTimeout(timer);
    status('ready','Ready offline • Game, music and sounds saved.')
   };
   worker.postMessage('check-offline',[channel.port2])
  }catch(e){console.warn('Mayhem offline:',e);fail()}
 }
 window.addEventListener('online',()=>{if(state==='error')start()});
 window.addEventListener('pageshow',e=>{if(e.persisted)start()});
 start()
}
})();
