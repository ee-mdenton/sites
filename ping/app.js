import {BellLink,random} from './link.js';

const $ = id=>document.getElementById(id);
const native = location.origin==='https://ping.localhost' ? window.chrome?.webview : null;
const host = native ? 'https://ee-mdenton.github.io/sites/ping/' : new URL('./',location.href).href;
const params = new URLSearchParams(location.hash.slice(1));
const sender = params.has('ring');
const keyOK = k=>typeof k==='string' && /^[a-f0-9]{64}$/.test(k);
const idOK = id=>typeof id==='string' && /^[a-f0-9]{32}$/.test(id);
const clean = s=>(s||'').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,24);
const get = k=>{try{return JSON.parse(localStorage.getItem('bell.v1.'+k))}catch{return null}};
const save = (k,v)=>{try{localStorage.setItem('bell.v1.'+k,JSON.stringify(v));return true}catch{return false}};
const replies={got:'Got it',five:'Give me 5',call:'Call me'};
const replyOK = r=>typeof r==='string' && Object.hasOwn(replies,r);
const pingLife=300000;
const soundsOK=()=>native || audio?.state==='running';
const canNotify=()=>!native && 'Notification' in window;
let profile,link,state='connecting',current,last;
let audio,notification,timeout,beatTimer,helperTimer,deliveryTimer;
let delivered=false,unconfirmed=false,issue='';

function action(label,icon,fn,style='',parent=$('actions')){
  const b=document.createElement('button');
  b.type='button';
  b.className=style;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const path=document.createElementNS(svg.namespaceURI,'use');
  path.setAttribute('href','#'+icon);
  svg.setAttribute('aria-hidden','true');
  svg.append(path);
  b.append(svg,document.createTextNode(label));
  b.onclick=fn;
  parent.append(b);
  return b;
}
function hint(text){
  clearTimeout(helperTimer);
  $('helper').hidden=false;
  $('helper').textContent=text;
  helperTimer=setTimeout(()=>$('helper').hidden=true,5500);
}
function animate(){
  document.body.dataset.beat='true';
  clearTimeout(beatTimer);
  beatTimer=setTimeout(()=>document.body.dataset.beat='false',1600);
}
function unlock(){
  if(native) return;
  try{
    audio ||= new AudioContext();
    audio.onstatechange=()=>{if(!sender && profile && !current)render()};
    if(audio.state!=='running') audio.resume().catch(()=>{});
  }catch{}
}
function chime(test=false){
  animate();
  if(native) return native.postMessage(test?'test':'ring:'+current.id);
  if(!audio) return;
  audio.resume().then(()=>{
    for(const [i,hz] of [659.25,880,1108.73,1318.51].entries()){
      const osc=audio.createOscillator(), gain=audio.createGain();
      osc.frequency.value=hz;
      const t=audio.currentTime+i*.155;
      gain.gain.setValueAtTime(.001,t);
      gain.gain.exponentialRampToValueAtTime(.20,t+.015);
      gain.gain.exponentialRampToValueAtTime(.0001,t+.95);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);osc.stop(t+1);
    }
  }).catch(()=>{});
}
function trySound(){
  unlock();chime(true);
}
async function notifications(){
  if(canNotify() && Notification.permission==='default'){
    try{await Notification.requestPermission()}catch{}
  }
  $('settingsBox').close();
  render();
  if(canNotify() && Notification.permission!=='granted') hint('Allow notifications in site settings to show desktop pop-ups.');
}
function invite(){
  return host+'#'+new URLSearchParams({ring:profile.key,to:profile.me,from:profile.them});
}
async function copy(){
  $('settingsBox').close();
  const url=invite();
  try{
    await navigator.clipboard.writeText(url);
    hint('Copied! Send this link privately to '+profile.them+'.');
  }catch{
    const input=document.createElement('input');
    input.readOnly=true;
    input.value=url;
    input.setAttribute('aria-label','Private link');
    $('helper').replaceChildren('Copy the private link below.',input);
    $('helper').hidden=false;
    clearTimeout(helperTimer);
    input.select();
  }
}
function showSettings(){
  const item=(label,icon,fn,style)=>action(label,icon,fn,style,$('options'));
  $('options').replaceChildren();
  item('Copy private link','copy',copy);
  item('Test chime','sound',trySound);
  if(native) item('Android alerts','phone',()=>{$('settingsBox').close();native.postMessage('phone')});
  if(canNotify() && Notification.permission!=='granted') item('Enable desktop alerts','bell',notifications);
  item('Replace private link','next',()=>{
    if(!confirm('The old link will stop working. You’ll need to share a new link. Continue?')) return;
    const updated={...profile,key:random(32)};
    if(!save('profile',updated)) return alert('Could not save. Allow local storage and try again.');
    link?.close();location.reload();
  },'link');
  item('Remove this bell','close',()=>{
    if(!confirm('Disconnect this bell and remove its private link from this device?')) return;
    link?.close();save('profile',null);save('received',null);location.reload();
  },'link danger');
  $('info').textContent='Anyone with your link can ring this bell. The link stays valid until you replace it or remove the bell. Ping never reads your Slack messages.';
  $('settingsBox').showModal();
}
function status(text,good=false){
  $('badge').hidden=false;
  $('badge').textContent=text;
  $('badge').className=good?'good':'';
}
function display(title,detail,mode='normal'){
  document.body.dataset.mode=mode;
  document.title=mode==='ring'?'🔔 '+title:'Ping';
  $('title').textContent=title;
  $('detail').textContent=detail;
}
function render(){
  $('welcome').hidden=true;$('panel').hidden=false;
  $('prefs').hidden=sender || !!current;
  $('actions').replaceChildren();
  const {me,them}=profile;
  const live=state==='paired';
  const open=live || (!sender && state==='listening');
  const busy=state==='connecting';
  const ready=open && !busy;
  status(ready?(sender?'Connected':'Listening'):busy?'Connecting…':'Offline',ready);
  if(sender){
    $('foot').textContent='Keep this link private. Bookmark it for next time.';
    if(current){
      if(delivered) display('Bell rung!',live?'Waiting for '+me+' to reply. Keep this page open.':'The bell rang. Reconnecting to check for a reply…');
      else if(unconfirmed) display('No confirmation','We couldn’t confirm delivery. Try again or contact '+me+' directly.','away');
      else display('Sending…','Waiting for the bell to confirm delivery.');
      if(unconfirmed && live) action('Try again','bell',sendPing,'primary');
      if(!live) action('Reconnect','next',()=>link.retry(),'link');
      return;
    }
    if(last?.reply && replyOK(last.reply)){
      display(me+' replied','“'+replies[last.reply]+'”','answer');
      status('Answered',true);
      action('Done','got',()=>{last=null;save(outKey(),null);render()},'primary');
    } else if(!live){
      display(busy?'Finding '+me+'…':me+' is offline',busy?'Checking the connection to the bell.':'Keep this page open to reconnect. No new ping will go out automatically.','away');
      if(!busy) action('Try again','next',()=>link.retry(),'primary');
    }else{
      display(me+'’s bell',issue || 'Give '+me+' a nudge to check Slack.');
      action('Ping '+me,'bell',sendPing,'primary ping');
    }
    return;
  }
  $('foot').textContent=native?'Minimize to keep listening in the system tray.':'Keep this tab open to receive pings.';
  if(current){
    $('helper').hidden=true;
    $('settingsBox').close();
    status('Ringing',true);
    display(them+' needs you','Check Slack when you can. Tap a reply to stop the chime.','ring');
    for(const [code,label] of Object.entries(replies)) action(label,code,()=>answer(code),code==='got'?'primary':'');
    return;
  }
  if(!ready){
    const occupied=state==='occupied';
    display(busy?'Connecting…':occupied?'Bell already open':'Reconnecting…',occupied?'Close the other copy of this bell. We’ll try again automatically.':'Waiting for a connection. You can still copy your private link.','away');
    if(!busy) action('Reconnect','next',()=>link.retry(),'primary');
    action('Copy private link','copy',copy,'link');
    return;
  }
  const answered=last?.reply && Date.now()-last.time<60000;
  const help=native?'Your PC will chime and show a pop-up.':'You’ll hear a chime when the bell rings.';
  if(answered) display(last.confirmed?'Reply received':'Reply saved',last.confirmed?them+' got your reply “'+replies[last.reply]+'”.':'“'+replies[last.reply]+'” will be available if '+them+' reconnects soon.');
  else display('Ready for '+them,live?them+' has the button open. '+help:'Send '+them+' the private link once. '+help);
  if(!soundsOK()) action('Enable sound','sound',trySound,'primary');
  action('Copy private link','copy',copy,soundsOK()?'primary':'');
  if(native) action('Set up Android alerts','phone',()=>native.postMessage('phone'));
  else if(canNotify() && Notification.permission==='default') action('Allow pop-ups','bell',notifications);
  action('Test chime','sound',trySound,'link');
}
function outKey(){return 'out.'+profile.key.slice(0,18)}
function sendPing(){
  if(!link.connected) return;
  if(!current) current={id:random(),time:Date.now()};
  save(outKey(),current);
  unconfirmed=false;issue='';
  link.send({t:'ring',id:current.id});
  animate();render();
  clearTimeout(deliveryTimer);
  deliveryTimer=setTimeout(()=>{if(current && !delivered){unconfirmed=true;render()}},8000);
}
function endRequest(next=null,text=''){
  clearTimeout(deliveryTimer);
  current=null;
  last=next;issue=text;
  delivered=unconfirmed=false;
  save(outKey(),next);
  render();
}
function senderData(m){
  if(m.t==='joined'){
    if(current) link.send({t:'check',id:current.id});
    return;
  }
  if(!current || m.id!==current.id) return;
  if(m.t==='answer' && replyOK(m.reply)){
    link.send({t:'seen',id:m.id});
    endRequest({id:m.id,time:Date.now(),reply:m.reply});
    animate();
    document.title=profile.me+' replied · Ping';
  }else if(m.t==='delivered'){
    delivered=true;unconfirmed=false;save(outKey(),{...current,delivered:true});render();
  }else if(m.t==='busy') endRequest(null,'Please wait a moment before ringing again.');
  else if(m.t==='expired') endRequest(null,'The last ping timed out without a reply.');
  else if(m.t==='unknown') {unconfirmed=true;delivered=false;render()}
}
function stopRing(){
  clearTimeout(timeout);
  if(native && current) native.postMessage('quiet:'+current.id);
  notification?.close();
  notification=null;
  current=null;
}
function persist(){
  save('received',{tag:profile.key.slice(0,18),current,last});
}
function answer(reply){
  if(!current || !replyOK(reply)) return;
  if(Date.now()-current.time>=pingLife) return endRing();
  last={id:current.id,reply,time:Date.now(),confirmed:false};
  stopRing();persist();
  link.send({t:'answer',id:last.id,reply});
  render();
  setTimeout(()=>{if(!current)render()},61000);
}
function endRing(){
  last={id:current.id,time:Date.now(),expired:true};
  stopRing();persist();
  link.send({t:'expired',id:last.id});
  render();
}
function ringTick(){
  clearTimeout(timeout);
  if(!current) return;
  const elapsed=Date.now()-current.time;
  if(elapsed>=pingLife) return endRing();
  const n=Math.max(0,Math.floor(elapsed/60000));
  if(n>current.beat){
    current.beat=n;persist();
    chime();
    if(canNotify() && Notification.permission==='granted'){
      try {
        notification=new Notification(profile.them+' needs you',{tag:'ping-bell',body:'Check Slack. Click here to reply.',requireInteraction:true,silent:true,icon:'mark.svg'});
        notification.onclick=()=>{window.focus();notification?.close()};
      }catch{}
    }
  }
  timeout=setTimeout(ringTick,Math.min(60000,Math.max(50,(n+1)*60000-elapsed+10)));
}
function receiverData(m,channel){
  if(!idOK(m.id)) return;
  if(m.t==='seen' && last?.reply && last.id===m.id){
    last.confirmed=true;persist();render();return;
  }
  if(!['ring','check'].includes(m.t)) return;
  const reply=(t,extra={})=>link.send({t,id:m.id,...extra},channel);
  if(m.id===last?.id) return last.reply ? reply('answer',{reply:last.reply}) : reply('expired');
  if(m.id===current?.id) return reply('delivered');
  if(m.t==='check') return reply('unknown');
  if(current || (last && Date.now()-last.time<3000)) return reply('busy');
  current={id:m.id,time:Date.now(),beat:-1};
  persist();render();ringTick();
  reply('delivered');
}
function begin(p){
  profile=p;
  if(sender){
    const v=get(outKey());
    if(idOK(v?.id) && Date.now()-v.time<pingLife+600000){
      if(replyOK(v.reply)) last=v;
      else {current=v;delivered=!!v.delivered;unconfirmed=!delivered}
    }
  }else{
    const v=get('received');
    if(v?.tag===p.key.slice(0,18)){
      if(idOK(v.last?.id) && Date.now()-v.last.time<900000) last=v.last;
      if(idOK(v.current?.id)) current=v.current;
    }
  }
  render();
  link=new BellLink(p.key,sender,s=>{state=s;render()},sender?senderData:receiverData);
  if(!sender && current) ringTick();
  if(sender) setInterval(()=>{
    if(current && Date.now()-current.time>pingLife+12000) endRequest(null,'The last ping timed out without a confirmed reply.');
  },3000);
}
function boot(){
  if(window.self!==window.top){
    $('panel').hidden=false;
    display('Open Ping directly','Use your link in its own tab.','away');
    return;
  }
  $('prefs').onclick=showSettings;
  $('closeSettings').onclick=()=>$('settingsBox').close();
  if(sender){
    const p={key:params.get('ring'),me:clean(params.get('to')),them:clean(params.get('from'))};
    if(!keyOK(p.key)||!p.me||!p.them){
      $('panel').hidden=false;
      display('Incomplete link','Ask for a fresh copy of the full private link.','away');
      return;
    }
    return begin(p);
  }
  const p=get('profile');
  if(params.has('setup'))history.replaceState(null,'',location.pathname);
  if(keyOK(p?.key) && p.me && p.them) return begin(p);
  $('welcome').hidden=false;
  $('me').value=clean(params.get('setup'));
  $('them').value=clean(params.get('from'));
  $('setup').onsubmit=e=>{
    e.preventDefault();
    const me=clean($('me').value),them=clean($('them').value);
    if(!me||!them) return alert('Please enter both names.');
    const next={me,them,key:random(32)};
    if(!save('profile',next)) return alert('Allow storage on this device so the link can be saved.');
    unlock();begin(next);
  };
}
native?.addEventListener('message',e=>{
  if(current && current.id===e.data?.id && replyOK(e.data.reply)) answer(e.data.reply);
});
window.addEventListener('online',()=>link?.retry());
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.addEventListener('pagehide',()=>link?.close());
window.addEventListener('hashchange',()=>location.reload());
document.addEventListener('visibilitychange',()=>{
  if(document.hidden||!link) return;
  link.check();
  if(!sender && current) ringTick();
  if(sender && current && link.connected)link.send({t:'check',id:current.id});
});
window.addEventListener('storage',e=>{
  if(!sender && e.key==='bell.v1.profile')location.reload();
});
boot();
