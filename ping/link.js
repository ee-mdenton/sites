// PeerJS only handles rendezvous. The invitation key stays on the two devices.
// Authenticate each ordered channel with fresh challenges before showing it as live.
const encode = s => new TextEncoder().encode(s);
const hex = bytes => [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2,'0')).join('');
const unhex = s => Uint8Array.from(s.match(/../g), x => parseInt(x,16));
export const random = (n=16) => hex(crypto.getRandomValues(new Uint8Array(n)));
const validNonce = s => typeof s === 'string' && /^[0-9a-f]{32}$/.test(s);

export class BellLink {
  constructor(key, sender, onState, onData) {
    this.sender = sender;
    this.onState = onState;
    this.onData = onData;
    this.channels = new Map();
    this.start(key).catch(()=>onState('failed'));
  }
  async start(secret) {
    this.key = await crypto.subtle.importKey('raw',unhex(secret),{name:'HMAC',hash:'SHA-256'},false,['sign','verify']);
    this.target = 'bp-' + (await this.sign('bell/v1/address')).slice(0,40);
    if (this.stopped) return;
    this.tick = setInterval(()=>this.check(),4000);
    this.connect();
  }
  async sign(text) {
    return hex(await crypto.subtle.sign('HMAC',this.key,encode(text)));
  }
  get connected() {
    return [...this.channels.values()].some(c=>c.ready && c.dc.open);
  }
  state(message) {
    if (this.stopped) return;
    if (this.connected) message='paired';
    if (this.stateName!==message) {
      this.stateName=message;
      this.onState(message);
    }
  }
  connect() {
    if (!this.target || this.stopped || this.peer || this.retryTimer) return;
    const p = this.peer = new Peer(this.sender ? 'pc-'+random() : this.target, {
      host:'0.peerjs.com', port:443, secure:true, path:'/', debug:0
    });
    if (!this.stateName) this.state('connecting');
    this.deadline = Date.now()+18000;
    p.on('open',()=>{
      if (this.peer!==p) return;
      this.deadline=0;
      if (!this.sender) this.state('listening');
      else this.dial();
    });
    p.on('connection',dc=>{
      if (this.peer!==p || this.sender || this.channels.size>=6) return dc.close();
      this.attach(dc);
    });
    p.on('call',c=>c.close());
    p.on('error',e=>{
      if (this.peer!==p) return;
      if (e.type==='peer-unavailable' && this.sender) {
        for(const c of this.channels.values()) if(!c.ready) this.drop(c);
        this.state('away');
        this.nextDial=Date.now()+6000;
      } else if (e.type==='unavailable-id') this.reset('occupied');
      else if (e.type!=='webrtc' || !this.connected) this.reset('offline');
    });
    p.on('disconnected',()=>{
      if(this.peer!==p) return;
      if (!this.connected) return this.reset('offline');
      this.deadline=Date.now()+15000;
      try { p.reconnect(); } catch { this.reset('offline'); }
    });
    p.on('close',()=>{if(this.peer===p) this.reset('offline');});
  }
  dial(){
    if(!this.peer?.open || this.channels.size) return;
    this.attach(this.peer.connect(this.target,{serialization:'json',reliable:true}));
  }
  reset(status,delay=5000) {
    const p=this.peer;
    this.peer=null;
    this.deadline=0;
    this.nextDial=0;
    for(const c of [...this.channels.values()]) this.drop(c);
    p?.destroy();
    clearTimeout(this.retryTimer);
    if(this.stopped) return;
    this.state(status);
    this.retryTimer=setTimeout(()=>{this.retryTimer=null;this.connect();},delay);
  }
  retry() {
    if(this.connected || !this.target) return;
    this.reset('connecting',100);
  }
  close(){
    this.stopped=true;
    clearInterval(this.tick);
    this.reset();
  }
  check(){
    const now=Date.now();
    if(this.deadline && now>this.deadline) return this.reset('offline');
    for(const c of this.channels.values()){
      if(now-c.last>(c.ready?75000:16000)){this.drop(c);continue;}
      if(c.ready && now-c.wrote>15000) this.write(c,{t:'beat'});
    }
    if(this.sender && !this.channels.size && now>=(this.nextDial||0)) this.dial();
  }
  drop(c){
    if(!this.channels.delete(c.dc)) return;
    c.dc.close();
    this.nextDial=Date.now()+3000;
    this.state(this.sender?'away':this.peer?.open?'listening':'offline');
  }
  attach(dc){
    const c={dc,ready:false,nonce:random(),last:Date.now(),queue:Promise.resolve()};
    this.channels.set(dc,c);
    dc.on('open',()=>this.write(c,{t:'hello',nonce:c.nonce}));
    dc.on('data',m=>{
      c.queue=c.queue.then(()=>this.read(c,m)).catch(()=>this.drop(c));
    });
    dc.on('error',()=>this.drop(c));
    dc.on('close',()=>this.drop(c));
  }
  async read(c,m){
    if(!this.channels.has(c.dc) || !m || typeof m.t!=='string') return;
    const role=this.sender?'sender':'bell';
    const other=this.sender?'bell':'sender';
    if(!c.remote && m.t==='hello' && validNonce(m.nonce)){
      c.remote=m.nonce;
      const proof=await this.sign([role,c.nonce,c.remote].join('/'));
      return this.write(c,{t:'auth',proof});
    }
    if(!c.ready){
      if(!c.remote || m.t!=='auth' || typeof m.proof!=='string' || !/^[0-9a-f]{64}$/.test(m.proof)) return this.drop(c);
      const ok=await crypto.subtle.verify('HMAC',this.key,unhex(m.proof),encode([other,c.remote,c.nonce].join('/')));
      if(!ok || !this.channels.has(c.dc)) return this.drop(c);
      c.ready=true;
      this.state('paired');
      this.onData({t:'joined'},c);
      return;
    }
    c.last=Date.now();
    if(m.t==='beat') return this.write(c,{t:'pong'});
    if(m.t==='pong' || m.t==='joined') return;
    this.onData(m,c);
  }
  write(c,data){
    if(c.dc.open){
      try{c.dc.send(data);c.wrote=Date.now();}catch{this.drop(c);}
    }
  }
  send(data,only){
    for(const c of this.channels.values()) if(c.ready && (!only || only===c)) this.write(c,data);
  }
}
