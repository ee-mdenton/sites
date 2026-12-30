// The browser owns installation. Offline readiness is checked separately in
// the current browsing context, including a newly opened Home Screen app.
(()=>{
  'use strict';
  const byId=id=>document.getElementById(id);
  const panel=byId('installPanel');
  const display=matchMedia('(display-mode: standalone)');
  const standalone=()=>display.matches||navigator.standalone===true;
  const ua=navigator.userAgent;
  const apple=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1);
  const android=/Android/i.test(ua);
  const share='<svg aria-hidden="true" class="icon" viewBox="0 0 24 24"><path d="M8 6l4-4 4 4M12 2v13M7 9H4v12h16V9h-3"/></svg>';
  const guidance=apple?[
    'In <b>Safari</b>, tap '+share+' <b>Share</b>. It may be inside the <b>…</b> menu.',
    'Choose <b>Add to Home Screen</b>. If it’s missing, look in <b>Edit Actions</b>.',
    'Turn on <b>Open as Web App</b> if offered, then tap <b>Add</b>.'
  ]:android?[
    'Open this game in <b>Chrome</b> and tap <b>⋮</b>.',
    'Choose <b>Install and create shortcut</b> or <b>Add to Home screen</b>.',
    'Tap <b>Install</b> or <b>Add</b> and confirm.'
  ]:[
    'In Chrome or Edge, choose the <b>install icon</b> in the address bar or <b>Install Earth Invader</b> in the browser menu.',
    'On a phone, open this page in Safari or Chrome and tap <b>Install game</b>.'
  ];
  const states={
    saving:['Saving offline…','Keep this page open while the game saves about 3 MB. You can play while it downloads.'],
    ready:['Ready offline','All 19 waves, the flagship battle and music are saved on this device.'],
    failed:['Setup incomplete','The download didn’t finish. Check your connection and available storage, then retry.'],
    unsupported:['Online only','This browser can’t save the game offline. Open the web link in Safari or Chrome outside a private tab.']
  };
  let installEvent=null,installed=false,stage='saving';
  function render(){
    const launched=standalone(),added=launched||installed;
    document.documentElement.dataset.offline=stage;
    for(const label of document.querySelectorAll('.installLabel')){
      label.textContent=launched?'Offline play':added?'Game installed':'Install game';
    }
    for(const label of document.querySelectorAll('.offlineLabel'))label.textContent=states[stage][0];
    byId('offlineNote').textContent=states[stage][1];
    byId('installTitle').textContent=launched?'Offline play':added?'Game installed':'Install game';
    byId('firstLaunch').hidden=launched||stage==='unsupported';
    byId('installSteps').innerHTML=added||installEvent?'':'<ol>'+guidance.map(step=>'<li>'+step+'</li>').join('')+'</ol>';
    byId('retryOffline').hidden=stage!=='failed';
    byId('promptInstall').hidden=!installEvent||added;
    byId('installGame').hidden=byId('menuInstall').hidden=false;
  }
  function inform(){
    render();
    if(!panel.open)panel.showModal();
    panel.scrollTop=0;
  }
  async function install(){
    if(installed||standalone()||!installEvent){inform();return;}
    const current=installEvent;
    installEvent=null;
    if(panel.open)panel.close();
    try{
      // This call must stay in the original tap gesture. Each event is single-use.
      await current.prompt();
      const choice=await current.userChoice;
      if(choice?.outcome==='accepted')installed=true;
      render();
    }catch{inform();}
  }
  window.addEventListener('beforeinstallprompt',e=>{
    e.preventDefault();installEvent=e;render();
  });
  window.addEventListener('appinstalled',()=>{
    installed=true;installEvent=null;render();
    if(panel.open)panel.close();
  });
  display.addEventListener?.('change',render);
  byId('installGame').onclick=byId('menuInstall').onclick=byId('promptInstall').onclick=install;
  byId('closeInstall').onclick=()=>panel.close();

  const scope=new URL('./',location.href).href;
  const script=new URL('sw.js',scope).href;
  let service;
  try{service=navigator.serviceWorker;}catch{/* The browser has blocked local storage. */}
  const own=()=>service.controller?.scriptURL===script;
  let serial=0;
  function setState(next){stage=next;render();}
  function verify(worker){
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timer=setTimeout(()=>{channel.port1.close();reject();},60000);
      channel.port1.onmessage=event=>{
        clearTimeout(timer);channel.port1.close();resolve(event.data?.complete===true);
      };
      worker.postMessage({type:'EARTH_CHECK'},[channel.port2]);
    });
  }
  async function prepare(){
    if(!service||!window.isSecureContext){setState('unsupported');return;}
    const ticket=++serial;
    if(stage!=='ready')setState('saving');
    try{
      if(!own()){
        const reg=await service.register(script,{scope,updateViaCache:'none'});
        if(ticket!==serial)return;
        if(!own()){
          // The worker claims this tab after the entire edition is in cache.
          const worker=reg.installing||reg.waiting||reg.active;
          if(!worker||worker.state==='redundant')throw Error('No active download');
          worker.addEventListener('statechange',()=>{
            if(ticket===serial&&worker.state==='redundant')setState('failed');
          });
          setTimeout(()=>{if(ticket===serial&&!own())setState('failed');},60000);
          return;
        }
      }
      const worker=service.controller;
      const ok=await verify(worker);
      if(ticket===serial)setState(ok&&worker===service.controller?'ready':'failed');
    }catch{if(ticket===serial)setState('failed');}
  }
  byId('retryOffline').onclick=prepare;
  service?.addEventListener('controllerchange',prepare);
  window.addEventListener('online',()=>{if(stage==='failed')prepare();});
  window.addEventListener('pageshow',e=>{if(e.persisted)prepare();});
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden&&(stage==='ready'||stage==='failed'))prepare();
  });
  render();prepare();
})();
