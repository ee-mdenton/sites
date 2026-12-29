(()=>{var Be=(s,t)=>()=>(s&&(t=s(s=0)),t);var Lf=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);function ji(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Df(s,t){return(s%t+t)%t}function fl(s,t,e){return(1-e)*s+e*t}function Ii(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function lc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function du(){let s=_s("canvas");return s.style.display="block",s}function vs(s){s in nh||(nh[s]=!0,console.warn(s))}function pu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Uf(){let s={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(n.r=ms(n.r),n.g=ms(n.g),n.b=ms(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===en?er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ji]:{primaries:t,whitePoint:i,transfer:er,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),s}function Zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?wa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function xl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Cn.fromArray(s,r);let o=n.x*Math.abs(Cn.x)+n.y*Math.abs(Cn.y)+n.z*Math.abs(Cn.z),c=t.dot(Cn),l=e.dot(Cn),h=i.dot(Cn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function Il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Yf(s,t,e,i,n,r,a,o){let c;if(t.side===ke?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===wi,o),c===null)return null;aa.copy(o),aa.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(aa);return l<e.near||l>e.far?null:{distance:l,point:aa.clone(),object:s}}function oa(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,ia),s.getVertexPosition(c,na),s.getVertexPosition(l,sa);let h=Yf(s,t,e,i,ia,na,sa,gh);if(h){let u=new L;qi.getBarycoord(gh,ia,na,sa,u),n&&(h.uv=qi.getInterpolatedAttribute(n,o,c,l,u,new mt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,c,l,u,new mt)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};qi.getNormal(ia,na,sa,f.normal),h.face=f,h.barycoord=u}return h}function zn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ge(s){let t={};for(let e=0;e<s.length;e++){let i=zn(s[e]);for(let n in i)t[n]=i[n]}return t}function jf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function cc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}function ha(s,t,e,i,n,r){ds.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Zs.x=r*ds.x-n*ds.y,Zs.y=n*ds.x+r*ds.y):Zs.copy(ds),s.copy(t),s.x+=Zs.x,s.y+=Zs.y,s.applyMatrix4(xu)}function hc(){let s=0,t=0,e=0,i=0;function n(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function bh(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*s+e}function ed(s,t){let e=1-s;return e*e*t}function id(s,t){return 2*(1-s)*s*t}function nd(s,t){return s*s*t}function Ks(s,t,e,i){return ed(s,t)+id(s,e)+nd(s,i)}function sd(s,t){let e=1-s;return e*e*e*t}function rd(s,t){let e=1-s;return 3*e*e*s*t}function ad(s,t){return 3*(1-s)*s*s*t}function od(s,t){return s*s*s*t}function Qs(s,t,e,i,n){return sd(s,t)+rd(s,e)+ad(s,i)+od(s,n)}function ld(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=_u(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=dd(s,t,r,e)),s.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<n;f+=e){let d=s[f],g=s[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Mr(r,a,e,o,c,l,0),a}function _u(s,t,e,i,n){let r;if(n===wd(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Mh(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Mh(a/i|0,s[a],s[a+1],r);return r&&Cs(r,r.next)&&(wr(r),r=r.next),r}function Fn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Cs(e,e.next)||Se(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Mr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&_d(s,i,n,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?hd(s,i,n,r):cd(s)){t.push(c.i,s.i,l.i),wr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=ud(Fn(s),t),Mr(s,t,e,i,n,r,2)):a===2&&fd(s,t,e,i,n,r):Mr(Fn(s),t,e,i,n,r,1);break}}}function cd(s){let t=s.prev,e=s,i=s.next;if(Se(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,r,a),u=Math.min(o,c,l),f=Math.max(n,r,a),d=Math.max(o,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&$s(n,o,r,c,a,l,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hd(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Se(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),x=Math.max(o,c,l),m=Math.max(h,u,f),p=Hl(d,g,t,e,i),y=Hl(x,m,t,e,i),b=s.prevZ,v=s.nextZ;for(;b&&b.z>=p&&v&&v.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==n&&b!==a&&$s(o,h,c,u,l,f,b.x,b.y)&&Se(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&$s(o,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=g&&b.y<=m&&b!==n&&b!==a&&$s(o,h,c,u,l,f,b.x,b.y)&&Se(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&$s(o,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ud(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Cs(i,n)&&yu(i,e,e.next,n)&&Sr(i,n)&&Sr(n,i)&&(t.push(i.i,e.i,n.i),wr(e),wr(e.next),e=s=n),e=e.next}while(e!==s);return Fn(e)}function fd(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bd(a,o)){let c=bu(a,o);a=Fn(a,a.next),c=Fn(c,c.next),Mr(a,t,e,i,n,r,0),Mr(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function dd(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=_u(s,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(yd(l))}n.sort(pd);for(let r=0;r<n.length;r++)e=md(n[r],e);return e}function pd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function md(s,t){let e=gd(s,t);if(!e)return t;let i=bu(e,s);return Fn(i,i.next),Fn(e,e.next)}function gd(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Cs(s,e))return e;do{if(Cs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&vu(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Sr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&xd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function xd(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function _d(s,t,e,i){let n=s;do n.z===0&&(n.z=Hl(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,vd(n)}function vd(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Hl(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function yd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function vu(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function $s(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&vu(s,t,e,i,n,r,a,o)}function bd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Md(s,t)&&(Sr(s,t)&&Sr(t,s)&&Sd(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Cs(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Cs(s,t){return s.x===t.x&&s.y===t.y}function yu(s,t,e,i){let n=pa(Se(s,t,e)),r=pa(Se(s,t,i)),a=pa(Se(e,i,s)),o=pa(Se(e,i,t));return!!(n!==r&&a!==o||n===0&&da(s,e,t)||r===0&&da(s,i,t)||a===0&&da(e,s,i)||o===0&&da(e,t,i))}function da(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function pa(s){return s>0?1:s<0?-1:0}function Md(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Sr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function Sd(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function bu(s,t){let e=Gl(s.i,s.x,s.y),i=Gl(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Mh(s,t,e,i){let n=Gl(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function wr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Gl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wd(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function Sh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function wh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function Ed(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ma(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ad(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dc(s,t,e,i){let n=Fd(i);switch(e){case ic:return s*t;case sc:return s*t/n.components*n.byteLength;case oo:return s*t/n.components*n.byteLength;case rc:return s*t*2/n.components*n.byteLength;case lo:return s*t*2/n.components*n.byteLength;case nc:return s*t*3/n.components*n.byteLength;case gi:return s*t*4/n.components*n.byteLength;case co:return s*t*4/n.components*n.byteLength;case Dr:case Ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uo:case po:return Math.max(s,16)*Math.max(t,8)/4;case ho:case fo:return Math.max(s,8)*Math.max(t,8)/2;case mo:case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Co:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Do:case Uo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case No:case Fo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Oo:case Bo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fd(s){switch(s){case Di:case Kl:return{byteLength:1,components:1};case Ps:case Ql:case Ls:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case vn:case so:case Ui:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Th,ql,Eh,Yl,Ah,Li,wi,ke,ei,Ki,Dn,Qi,jl,Zl,Ch,dn,Rh,Ih,Ph,Lh,Dh,Uh,Nh,Fh,_a,va,Oh,Bh,kh,zh,Vh,Hh,Gh,Wh,Xh,ja,Za,Ja,Un,$a,Ka,Qa,to,Jl,qh,Yh,tn,jh,Zh,Jh,$h,Kh,Qh,tu,$l,Bn,kn,eo,io,Pr,gs,fn,ya,fi,eu,Lr,Ti,no,_n,Di,Kl,Ql,Ps,so,vn,Ui,Ls,ro,ao,Ds,tc,ec,ic,nc,gi,xs,Us,sc,oo,rc,lo,co,Dr,Ur,Nr,Fr,ho,uo,fo,po,mo,go,xo,_o,vo,yo,bo,Mo,So,wo,To,Eo,Ao,Co,Ro,Io,Po,Lo,Do,Uo,No,Fo,Oo,Bo,tr,ba,ga,Bl,kl,zl,iu,nu,su,ru,en,je,Ji,er,fe,Pn,Vl,au,ou,lu,ac,cu,hu,uu,fu,Ma,oc,Si,ir,$i,ze,ul,Sa,mt,ti,L,dl,ih,jt,pl,nh,sh,rh,oe,Kn,wa,Nf,ys,Ff,gl,Ze,Ce,Ta,di,nr,Ea,pn,Vi,yi,qr,Qn,ts,es,an,on,An,Ws,Yr,jr,Cn,Of,Xs,_l,bs,Hi,vl,Zr,ln,yl,Jr,bl,Aa,ye,is,bi,Bf,kf,cn,$r,ri,ah,oh,pi,sr,zf,lh,ns,Gi,Kr,qs,Vf,Hf,ch,hh,uh,fh,Gf,ss,Ml,Je,Mi,Wi,Sl,Xi,rs,as,dh,wl,Tl,El,Al,Cl,Rl,qi,mu,hn,Qr,re,Ve,Wf,mn,Nn,Ie,ta,Xf,Qe,rr,ar,ce,qf,ui,Pl,os,ai,Ys,Ue,Re,ph,Rn,ea,mh,ia,na,sa,Ll,ra,gh,aa,Pe,Pi,gu,Zf,Jf,Ne,or,un,xh,_h,He,ls,cs,Ca,lr,Ra,Yi,$f,Ms,Ss,Ia,Ye,cr,ws,hs,js,us,fs,ds,Zs,xu,la,Js,ca,vh,Dl,yh,hr,Ul,Kf,Qf,Ri,In,td,ua,ur,fr,dr,pr,mr,oi,Ts,Pa,fa,Nl,Fl,Ol,Es,gr,La,xr,Da,_r,vr,yr,Ua,Na,br,As,Wl,Ln,Tr,Td,mi,Er,Ar,Cr,Fa,Oa,On,Ba,ka,za,li,gn,Va,Ha,Ga,Rr,xn,Wa,xa,Xa,Mu,Rs,ps,qa,Ir,Is,Ya,uc,Cd,fc,Rd,Id,Pd,Ld,Dd,Ud,Nd,Xl,ve,Gx,pc=Be(()=>{Th=0,ql=1,Eh=2,Yl=1,Ah=2,Li=3,wi=0,ke=1,ei=2,Ki=0,Dn=1,Qi=2,jl=3,Zl=4,Ch=5,dn=100,Rh=101,Ih=102,Ph=103,Lh=104,Dh=200,Uh=201,Nh=202,Fh=203,_a=204,va=205,Oh=206,Bh=207,kh=208,zh=209,Vh=210,Hh=211,Gh=212,Wh=213,Xh=214,ja=0,Za=1,Ja=2,Un=3,$a=4,Ka=5,Qa=6,to=7,Jl=0,qh=1,Yh=2,tn=0,jh=1,Zh=2,Jh=3,$h=4,Kh=5,Qh=6,tu=7,$l=300,Bn=301,kn=302,eo=303,io=304,Pr=306,gs=1e3,fn=1001,ya=1002,fi=1003,eu=1004,Lr=1005,Ti=1006,no=1007,_n=1008,Di=1009,Kl=1010,Ql=1011,Ps=1012,so=1013,vn=1014,Ui=1015,Ls=1016,ro=1017,ao=1018,Ds=1020,tc=35902,ec=35899,ic=1021,nc=1022,gi=1023,xs=1026,Us=1027,sc=1028,oo=1029,rc=1030,lo=1031,co=1033,Dr=33776,Ur=33777,Nr=33778,Fr=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,xo=37496,_o=37808,vo=37809,yo=37810,bo=37811,Mo=37812,So=37813,wo=37814,To=37815,Eo=37816,Ao=37817,Co=37818,Ro=37819,Io=37820,Po=37821,Lo=36492,Do=36494,Uo=36495,No=36283,Fo=36284,Oo=36285,Bo=36286,tr=2300,ba=2301,ga=2302,Bl=2400,kl=2401,zl=2402,iu=3200,nu=3201,su=0,ru=1,en="",je="srgb",Ji="srgb-linear",er="linear",fe="srgb",Pn=7680,Vl=519,au=512,ou=513,lu=514,ac=515,cu=516,hu=517,uu=518,fu=519,Ma=35044,oc="300 es",Si=2e3,ir=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ul=Math.PI/180,Sa=180/Math.PI;mt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-o,p=c*f+l*d+h*g+u*x,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),E=Math.atan2(A,p*y);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}let v=o*y;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),f=c(i/2),d=c(n/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new L,ih=new ti,jt=class s{constructor(t,e,i,n,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],y=n[1],b=n[4],v=n[7],A=n[2],E=n[5],R=n[8];return r[0]=a*x+o*y+c*A,r[3]=a*m+o*b+c*E,r[6]=a*p+o*v+c*R,r[1]=l*x+h*y+u*A,r[4]=l*m+h*b+u*E,r[7]=l*p+h*v+u*R,r[2]=f*x+d*y+g*A,r[5]=f*m+d*b+g*E,r[8]=f*p+d*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pl.makeScale(t,e)),this}rotate(t){return this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pl=new jt;nh={};sh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe=Uf();wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Kn===void 0&&(Kn=_s("canvas")),Kn.width=t.width,Kn.height=t.height;let n=Kn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Kn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Zi(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nf=0,ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ml(n[a].image)):r.push(ml(n[a]))}else r=ml(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Ff=0,gl=new L,Ze=class s extends $i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=fn,n=fn,r=Ti,a=_n,o=gi,c=Di,l=s.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=ji(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=$l;Ze.DEFAULT_ANISOTROPY=1;Ce=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(d+1)/2,A=(p+1)/2,E=(h+f)/4,R=(u+x)/4,P=(g+m)/4;return b>v&&b>A?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=E/i,r=R/i):v>A?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=E/n,r=P/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=R/r,n=P/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends $i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new Ze(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nr=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fi,this.minFilter=fi,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ea=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fi,this.minFilter=fi,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Yr.subVectors(this.max,Ws),Qn.subVectors(t.a,Ws),ts.subVectors(t.b,Ws),es.subVectors(t.c,Ws),an.subVectors(ts,Qn),on.subVectors(es,ts),An.subVectors(Qn,es);let e=[0,-an.z,an.y,0,-on.z,on.y,0,-An.z,An.y,an.z,0,-an.x,on.z,0,-on.x,An.z,0,-An.x,-an.y,an.x,0,-on.y,on.x,0,-An.y,An.x,0];return!xl(e,Qn,ts,es,Yr)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,Qn,ts,es,Yr))?!1:(jr.crossVectors(an,on),e=[jr.x,jr.y,jr.z],xl(e,Qn,ts,es,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new L,new L,new L,new L,new L,new L,new L,new L],yi=new L,qr=new pn,Qn=new L,ts=new L,es=new L,an=new L,on=new L,An=new L,Ws=new L,Yr=new L,jr=new L,Cn=new L;Of=new pn,Xs=new L,_l=new L,bs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Of.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Xs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(_l)),this.expandByPoint(Xs.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hi=new L,vl=new L,Zr=new L,ln=new L,yl=new L,Jr=new L,bl=new L,Aa=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){vl.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),ln.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),o=ln.dot(this.direction),c=-ln.dot(Zr),l=ln.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(vl).addScaledVector(Zr,f),d}intersectSphere(t,e){Hi.subVectors(t.center,this.origin);let i=Hi.dot(this.direction),n=Hi.dot(Hi)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,i,n,r){yl.subVectors(e,t),Jr.subVectors(i,t),bl.crossVectors(yl,Jr);let a=this.direction.dot(bl),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ln.subVectors(this.origin,t);let c=o*this.direction.dot(Jr.crossVectors(ln,Jr));if(c<0)return null;let l=o*this.direction.dot(yl.cross(ln));if(l<0||c+l>a)return null;let h=-o*ln.dot(bl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class s{constructor(t,e,i,n,r,a,o,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,f,d,g,x,m)}set(t,e,i,n,r,a,o,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bf,t,kf)}lookAt(t,e,i){let n=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),cn.crossVectors(i,ri),cn.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),cn.crossVectors(i,ri)),cn.normalize(),$r.crossVectors(ri,cn),n[0]=cn.x,n[4]=$r.x,n[8]=ri.x,n[1]=cn.y,n[5]=$r.y,n[9]=ri.y,n[2]=cn.z,n[6]=$r.z,n[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],b=i[7],v=i[11],A=i[15],E=n[0],R=n[4],P=n[8],w=n[12],S=n[1],I=n[5],N=n[9],B=n[13],k=n[2],j=n[6],X=n[10],st=n[14],q=n[3],ct=n[7],rt=n[11],vt=n[15];return r[0]=a*E+o*S+c*k+l*q,r[4]=a*R+o*I+c*j+l*ct,r[8]=a*P+o*N+c*X+l*rt,r[12]=a*w+o*B+c*st+l*vt,r[1]=h*E+u*S+f*k+d*q,r[5]=h*R+u*I+f*j+d*ct,r[9]=h*P+u*N+f*X+d*rt,r[13]=h*w+u*B+f*st+d*vt,r[2]=g*E+x*S+m*k+p*q,r[6]=g*R+x*I+m*j+p*ct,r[10]=g*P+x*N+m*X+p*rt,r[14]=g*w+x*B+m*st+p*vt,r[3]=y*E+b*S+v*k+A*q,r[7]=y*R+b*I+v*j+A*ct,r[11]=y*P+b*N+v*X+A*rt,r[15]=y*w+b*B+v*st+A*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-n*l*u-r*o*f+i*l*f+n*o*d-i*c*d)+x*(+e*c*d-e*l*f+r*a*f-n*a*d+n*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+p*(-n*o*h-e*c*u+e*o*f+n*a*u-i*a*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*l-x*f*l+x*c*d-o*m*d-u*c*p+o*f*p,b=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,v=h*x*l-g*u*l+g*o*d-a*x*d-h*o*p+a*u*p,A=g*u*c-h*x*c-g*o*f+a*x*f+h*o*m-a*u*m,E=e*y+i*b+n*v+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=y*R,t[1]=(x*f*r-u*m*r-x*n*d+i*m*d+u*n*p-i*f*p)*R,t[2]=(o*m*r-x*c*r+x*n*l-i*m*l-o*n*p+i*c*p)*R,t[3]=(u*c*r-o*f*r-u*n*l+i*f*l+o*n*d-i*c*d)*R,t[4]=b*R,t[5]=(h*m*r-g*f*r+g*n*d-e*m*d-h*n*p+e*f*p)*R,t[6]=(g*c*r-a*m*r-g*n*l+e*m*l+a*n*p-e*c*p)*R,t[7]=(a*f*r-h*c*r+h*n*l-e*f*l-a*n*d+e*c*d)*R,t[8]=v*R,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*R,t[10]=(a*x*r-g*o*r+g*i*l-e*x*l-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*d-e*o*d)*R,t[12]=A*R,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*R,t[14]=(g*o*n-a*x*n-g*i*c+e*x*c+a*i*m-e*o*m)*R,t[15]=(a*u*n-h*o*n+h*i*c-e*u*c-a*i*f+e*o*f)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=c*l,b=c*h,v=c*u,A=i.x,E=i.y,R=i.z;return n[0]=(1-(x+p))*A,n[1]=(d+v)*A,n[2]=(g-b)*A,n[3]=0,n[4]=(d-v)*E,n[5]=(1-(f+p))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(g+b)*R,n[9]=(m-y)*R,n[10]=(1-(f+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=is.set(n[0],n[1],n[2]).length(),a=is.set(n[4],n[5],n[6]).length(),o=is.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],bi.copy(this);let l=1/r,h=1/a,u=1/o;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Si,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Si)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ir)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Si,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Si)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ir)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},is=new L,bi=new ye,Bf=new L(0,0,0),kf=new L(1,1,1),cn=new L,$r=new L,ri=new L,ah=new ye,oh=new ti,pi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zf=0,lh=new L,ns=new ti,Gi=new ye,Kr=new L,qs=new L,Vf=new L,Hf=new ti,ch=new L(1,0,0),hh=new L(0,1,0),uh=new L(0,0,1),fh={type:"added"},Gf={type:"removed"},ss={type:"childadded",child:null},Ml={type:"childremoved",child:null},Je=class s extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new pi,i=new ti,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ye},normalMatrix:{value:new jt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kr.copy(t):Kr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(qs,Kr,this.up):Gi.lookAt(Kr,qs,this.up),this.quaternion.setFromRotationMatrix(Gi),n&&(Gi.extractRotation(n.matrixWorld),ns.setFromRotationMatrix(Gi),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gf),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Je.DEFAULT_UP=new L(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Mi=new L,Wi=new L,Sl=new L,Xi=new L,rs=new L,as=new L,dh=new L,wl=new L,Tl=new L,El=new L,Al=new Ce,Cl=new Ce,Rl=new Ce,qi=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Mi.subVectors(t,e),n.cross(Mi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Mi.subVectors(n,e),Wi.subVectors(i,e),Sl.subVectors(t,e);let a=Mi.dot(Mi),o=Mi.dot(Wi),c=Mi.dot(Sl),l=Wi.dot(Wi),h=Wi.dot(Sl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(a,Xi.y),c.addScaledVector(o,Xi.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Al.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,i),Rl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,i,n){return Mi.subVectors(i,e),Wi.subVectors(t,e),Mi.cross(Wi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),Mi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;rs.subVectors(n,i),as.subVectors(r,i),wl.subVectors(t,i);let c=rs.dot(wl),l=as.dot(wl);if(c<=0&&l<=0)return e.copy(i);Tl.subVectors(t,n);let h=rs.dot(Tl),u=as.dot(Tl);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(rs,a);El.subVectors(t,r);let d=rs.dot(El),g=as.dot(El);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(as,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return dh.subVectors(r,n),o=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(dh,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},Qr={h:0,s:0,l:0};re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=oe.workingColorSpace){if(t=Df(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return oe.colorSpaceToWorking(this,n),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=mu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return oe.workingToColorSpace(Ve.copy(this),t),Math.round(ie(Ve.r*255,0,255))*65536+Math.round(ie(Ve.g*255,0,255))*256+Math.round(ie(Ve.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,n=Ve.g,r=Ve.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=je){oe.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,n=Ve.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hn),t.getHSL(Qr);let i=fl(hn.h,Qr.h,e),n=fl(hn.s,Qr.s,e),r=fl(hn.l,Qr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new re;re.NAMES=mu;Wf=0,mn=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Dn,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=va,this.blendEquation=dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Un,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pn,this.stencilZFail=Pn,this.stencilZPass=Pn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Dn&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_a&&(i.blendSrc=this.blendSrc),this.blendDst!==va&&(i.blendDst=this.blendDst),this.blendEquation!==dn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Un&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Nn=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ie=new L,ta=new mt,Xf=0,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ma,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ma&&(t.usage=this.usage),t}},rr=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}},ar=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ce=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},qf=0,ui=new ye,Pl=new Je,os=new L,ai=new pn,Ys=new pn,Ue=new L,Re=class s extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lc(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(ai.min,Ys.min),ai.expandByPoint(Ue),Ue.addVectors(ai.max,Ys.max),ai.expandByPoint(Ue)):(ai.expandByPoint(Ys.min),ai.expandByPoint(Ys.max))}ai.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ue.fromBufferAttribute(o,l),c&&(os.fromBufferAttribute(t,l),Ue.add(os)),n=Math.max(n,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,f=new mt,d=new mt,g=new mt,x=new L,m=new L;function p(P,w,S){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),o[P].add(x),o[w].add(x),o[S].add(x),c[P].add(m),c[w].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){let S=y[P],I=S.start,N=S.count;for(let B=I,k=I+N;B<k;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new L,v=new L,A=new L,E=new L;function R(P){A.fromBufferAttribute(n,P),E.copy(A);let w=o[P];b.copy(w),b.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(E,w);let I=v.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,I)}for(let P=0,w=y.length;P<w;++P){let S=y[P],I=S.start,N=S.count;for(let B=I,k=I+N;B<k;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Qe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new ye,Rn=new Aa,ea=new bs,mh=new L,ia=new L,na=new L,sa=new L,Ll=new L,ra=new L,gh=new L,aa=new L,Pe=class extends Je{constructor(t=new Re,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Ll.fromBufferAttribute(u,t),a?ra.addScaledVector(Ll,h):ra.addScaledVector(Ll.sub(e),h))}e.add(ra)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(r),Rn.copy(t.ray).recast(t.near),!(ea.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(ea,mh)===null||Rn.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(r).invert(),Rn.copy(t.ray).applyMatrix4(ph),!(i.boundingBox!==null&&Rn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=b;v<A;v+=3){let E=o.getX(v),R=o.getX(v+1),P=o.getX(v+2);n=oa(this,p,t,i,l,h,u,E,R,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);n=oa(this,a,t,i,l,h,u,y,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,A=b;v<A;v+=3){let E=v,R=v+1,P=v+2;n=oa(this,p,t,i,l,h,u,E,R,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,b=m+1,v=m+2;n=oa(this,a,t,i,l,h,u,y,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};Pi=class s extends Re{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(x,m,p,y,b,v,A,E,R,P,w){let S=v/R,I=A/P,N=v/2,B=A/2,k=E/2,j=R+1,X=P+1,st=0,q=0,ct=new L;for(let rt=0;rt<X;rt++){let vt=rt*I-B;for(let Gt=0;Gt<j;Gt++){let Qt=Gt*S-N;ct[x]=Qt*y,ct[m]=vt*b,ct[p]=k,l.push(ct.x,ct.y,ct.z),ct[x]=0,ct[m]=0,ct[p]=E>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Gt/R),u.push(1-rt/P),st+=1}}for(let rt=0;rt<P;rt++)for(let vt=0;vt<R;vt++){let Gt=f+vt+j*rt,Qt=f+vt+j*(rt+1),dt=f+(vt+1)+j*(rt+1),ee=f+(vt+1)+j*rt;c.push(Gt,Qt,ee),c.push(Qt,dt,ee),q+=6}o.addGroup(d,q,w),d+=q,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};gu={clone:zn,merge:Ge},Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zn(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},or=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},un=new L,xh=new mt,_h=new mt,He=class extends or{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(un.x,un.y).multiplyScalar(-t/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(un.x,un.y).multiplyScalar(-t/un.z)}getViewSize(t,e){return this.getViewBounds(t,xh,_h),e.subVectors(_h,xh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ls=-90,cs=1,Ca=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new He(ls,cs,t,e);n.layers=this.layers,this.add(n);let r=new He(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new He(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new He(ls,cs,t,e);o.layers=this.layers,this.add(o);let c=new He(ls,cs,t,e);c.layers=this.layers,this.add(c);let l=new He(ls,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},lr=class extends Ze{constructor(t=[],e=Bn,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ra=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new lr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Pi(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:Ki});r.uniforms.tEquirect.value=e;let a=new Pe(n,r),o=e.minFilter;return e.minFilter===_n&&(e.minFilter=Ti),new Ca(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Yi=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},$f={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($f)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Yi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ss=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ia=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new L,cr=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ii(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),n=pe(n,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ws=class extends mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js=new L,us=new L,fs=new L,ds=new mt,Zs=new mt,xu=new ye,la=new L,Js=new L,ca=new L,vh=new mt,Dl=new mt,yh=new mt,hr=class extends Je{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ia(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new cr(i,3,0,!1)),hs.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=hs,this.material=t,this.center=new mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),xu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;ha(la.set(-.5,-.5,0),fs,a,us,n,r),ha(Js.set(.5,-.5,0),fs,a,us,n,r),ha(ca.set(.5,.5,0),fs,a,us,n,r),vh.set(0,0),Dl.set(1,0),yh.set(1,1);let o=t.ray.intersectTriangle(la,Js,ca,!1,js);if(o===null&&(ha(Js.set(-.5,.5,0),fs,a,us,n,r),Dl.set(0,1),o=t.ray.intersectTriangle(la,ca,Js,!1,js),o===null))return;let c=t.ray.origin.distanceTo(js);c<t.near||c>t.far||e.push({distance:c,point:js.clone(),uv:qi.getInterpolation(js,la,Js,ca,vh,Dl,yh,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Ul=new L,Kf=new L,Qf=new jt,Ri=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ul.subVectors(i,e).cross(Kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ul),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qf.getNormalMatrix(t),n=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},In=new bs,td=new mt(.5,.5),ua=new L,ur=class{constructor(t=new Ri,e=new Ri,i=new Ri,n=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],b=r[13],v=r[14],A=r[15];if(n[0].setComponents(l-a,d-h,p-g,A-y).normalize(),n[1].setComponents(l+a,d+h,p+g,A+y).normalize(),n[2].setComponents(l+o,d+u,p+x,A+b).normalize(),n[3].setComponents(l-o,d-u,p-x,A-b).normalize(),i)n[4].setComponents(c,f,m,v).normalize(),n[5].setComponents(l-c,d-f,p-m,A-v).normalize();else if(n[4].setComponents(l-c,d-f,p-m,A-v).normalize(),e===Si)n[5].setComponents(l+c,d+f,p+m,A+v).normalize();else if(e===ir)n[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),In.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),In.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(In)}intersectsSprite(t){In.center.set(0,0,0);let e=td.distanceTo(t.center);return In.radius=.7071067811865476+e,In.applyMatrix4(t.matrixWorld),this.intersectsSphere(In)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ua.x=n.normal.x>0?t.max.x:t.min.x,ua.y=n.normal.y>0?t.max.y:t.min.y,ua.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fr=class extends Ze{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends Ze{constructor(t,e,i=vn,n,r,a,o=fi,c=fi,l,h=xs,u=1){if(h!==xs&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pr=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mr=class s extends Re{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function y(){let v=new L,A=new L,E=0,R=(e-t)/i;for(let P=0;P<=r;P++){let w=[],S=P/r,I=S*(e-t)+t;for(let N=0;N<=n;N++){let B=N/n,k=B*c+o,j=Math.sin(k),X=Math.cos(k);A.x=I*j,A.y=-S*i+m,A.z=I*X,u.push(A.x,A.y,A.z),v.set(j,R,X).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-S),w.push(g++)}x.push(w)}for(let P=0;P<n;P++)for(let w=0;w<r;w++){let S=x[w][P],I=x[w+1][P],N=x[w+1][P+1],B=x[w][P+1];(t>0||w!==0)&&(h.push(S,I,B),E+=3),(e>0||w!==r-1)&&(h.push(I,N,B),E+=3)}l.addGroup(p,E,0),p+=E}function b(v){let A=g,E=new mt,R=new L,P=0,w=v===!0?t:e,S=v===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let I=g;for(let N=0;N<=n;N++){let k=N/n*c+o,j=Math.cos(k),X=Math.sin(k);R.x=w*X,R.y=m*S,R.z=w*j,u.push(R.x,R.y,R.z),f.push(0,S,0),E.x=j*.5+.5,E.y=X*.5*S+.5,d.push(E.x,E.y),g++}for(let N=0;N<n;N++){let B=A+N,k=I+N;v===!0?h.push(k,k+1,B):h.push(k+1,k,B),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),c=e||(a.isVector2?new mt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,n=[],r=[],a=[],o=new L,c=new ye;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ie(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(n[g],d*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ts=class extends oi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends Ts{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};fa=new L,Nl=new hc,Fl=new hc,Ol=new hc,Es=class extends oi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%r]:(fa.subVectors(n[0],n[1]).add(n[0]),l=fa);let u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(fa.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Nl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Fl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Ol.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Fl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ol.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Nl.calc(c),Fl.calc(c),Ol.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};gr=class extends oi{constructor(t=new mt,e=new mt,i=new mt,n=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new mt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qs(t,n.x,r.x,a.x,o.x),Qs(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends oi{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qs(t,n.x,r.x,a.x,o.x),Qs(t,n.y,r.y,a.y,o.y),Qs(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xr=class extends oi{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends oi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_r=class extends oi{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ks(t,n.x,r.x,a.x),Ks(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends oi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ks(t,n.x,r.x,a.x),Ks(t,n.y,r.y,a.y),Ks(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(bh(o,c.x,l.x,h.x,u.x),bh(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new mt().fromArray(n))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:Es,CubicBezierCurve:gr,CubicBezierCurve3:La,EllipseCurve:Ts,LineCurve:xr,LineCurve3:Da,QuadraticBezierCurve:_r,QuadraticBezierCurve3:vr,SplineCurve:yr}),Na=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ua[n.type]().fromJSON(n))}return this}},br=class extends Na{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xr(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new _r(this.currentPoint.clone(),new mt(t,e),new mt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new gr(this.currentPoint.clone(),new mt(t,e),new mt(i,n),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new yr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,a,o,c),this}absellipse(t,e,i,n,r,a,o,c){let l=new Ts(t,e,i,n,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},As=class extends br{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new br().fromJSON(n))}return this}};Wl=class{static triangulate(t,e,i=2){return ld(t,e,i)}},Ln=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Sh(t),wh(i,t);let a=t.length;e.forEach(Sh);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,wh(i,e[c]);let o=Wl.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};Tr=class s extends Re{constructor(t=new As([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ce(n,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Td,b,v=!1,A,E,R,P;p&&(b=p.getSpacedPoints(h),v=!0,f=!1,A=p.computeFrenetFrames(h,!1),E=new L,R=new L,P=new L),f||(m=0,d=0,g=0,x=0);let w=o.extractPoints(l),S=w.shape,I=w.holes;if(!Ln.isClockWise(S)){S=S.reverse();for(let tt=0,K=I.length;tt<K;tt++){let H=I[tt];Ln.isClockWise(H)&&(I[tt]=H.reverse())}}function B(tt){let H=10000000000000001e-36,G=tt[0];for(let et=1;et<=tt.length;et++){let $=et%tt.length,pt=tt[$],Bt=pt.x-G.x,Wt=pt.y-G.y,T=Bt*Bt+Wt*Wt,_=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(G.x),Math.abs(G.y)),F=H*_*_;if(T<=F){tt.splice($,1),et--;continue}G=pt}}B(S),I.forEach(B);let k=I.length,j=S;for(let tt=0;tt<k;tt++){let K=I[tt];S=S.concat(K)}function X(tt,K,H){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(K,H)}let st=S.length;function q(tt,K,H){let G,et,$,pt=tt.x-K.x,Bt=tt.y-K.y,Wt=H.x-tt.x,T=H.y-tt.y,_=pt*pt+Bt*Bt,F=pt*T-Bt*Wt;if(Math.abs(F)>Number.EPSILON){let z=Math.sqrt(_),it=Math.sqrt(Wt*Wt+T*T),Y=K.x-Bt/z,Tt=K.y+pt/z,ht=H.x-T/it,It=H.y+Wt/it,Et=((ht-Y)*T-(It-Tt)*Wt)/(pt*T-Bt*Wt);G=Y+pt*Et-tt.x,et=Tt+Bt*Et-tt.y;let at=G*G+et*et;if(at<=2)return new mt(G,et);$=Math.sqrt(at/2)}else{let z=!1;pt>Number.EPSILON?Wt>Number.EPSILON&&(z=!0):pt<-Number.EPSILON?Wt<-Number.EPSILON&&(z=!0):Math.sign(Bt)===Math.sign(T)&&(z=!0),z?(G=-Bt,et=pt,$=Math.sqrt(_)):(G=pt,et=Bt,$=Math.sqrt(_/2))}return new mt(G/$,et/$)}let ct=[];for(let tt=0,K=j.length,H=K-1,G=tt+1;tt<K;tt++,H++,G++)H===K&&(H=0),G===K&&(G=0),ct[tt]=q(j[tt],j[H],j[G]);let rt=[],vt,Gt=ct.concat();for(let tt=0,K=k;tt<K;tt++){let H=I[tt];vt=[];for(let G=0,et=H.length,$=et-1,pt=G+1;G<et;G++,$++,pt++)$===et&&($=0),pt===et&&(pt=0),vt[G]=q(H[G],H[$],H[pt]);rt.push(vt),Gt=Gt.concat(vt)}let Qt;if(m===0)Qt=Ln.triangulateShape(j,I);else{let tt=[],K=[];for(let H=0;H<m;H++){let G=H/m,et=d*Math.cos(G*Math.PI/2),$=g*Math.sin(G*Math.PI/2)+x;for(let pt=0,Bt=j.length;pt<Bt;pt++){let Wt=X(j[pt],ct[pt],$);Dt(Wt.x,Wt.y,-et),G===0&&tt.push(Wt)}for(let pt=0,Bt=k;pt<Bt;pt++){let Wt=I[pt];vt=rt[pt];let T=[];for(let _=0,F=Wt.length;_<F;_++){let z=X(Wt[_],vt[_],$);Dt(z.x,z.y,-et),G===0&&T.push(z)}G===0&&K.push(T)}}Qt=Ln.triangulateShape(tt,K)}let dt=Qt.length,ee=g+x;for(let tt=0;tt<st;tt++){let K=f?X(S[tt],Gt[tt],ee):S[tt];v?(R.copy(A.normals[0]).multiplyScalar(K.x),E.copy(A.binormals[0]).multiplyScalar(K.y),P.copy(b[0]).add(R).add(E),Dt(P.x,P.y,P.z)):Dt(K.x,K.y,0)}for(let tt=1;tt<=h;tt++)for(let K=0;K<st;K++){let H=f?X(S[K],Gt[K],ee):S[K];v?(R.copy(A.normals[tt]).multiplyScalar(H.x),E.copy(A.binormals[tt]).multiplyScalar(H.y),P.copy(b[tt]).add(R).add(E),Dt(P.x,P.y,P.z)):Dt(H.x,H.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let K=tt/m,H=d*Math.cos(K*Math.PI/2),G=g*Math.sin(K*Math.PI/2)+x;for(let et=0,$=j.length;et<$;et++){let pt=X(j[et],ct[et],G);Dt(pt.x,pt.y,u+H)}for(let et=0,$=I.length;et<$;et++){let pt=I[et];vt=rt[et];for(let Bt=0,Wt=pt.length;Bt<Wt;Bt++){let T=X(pt[Bt],vt[Bt],G);v?Dt(T.x,T.y+b[h-1].y,b[h-1].x+H):Dt(T.x,T.y,u+H)}}}J(),nt();function J(){let tt=n.length/3;if(f){let K=0,H=st*K;for(let G=0;G<dt;G++){let et=Qt[G];wt(et[2]+H,et[1]+H,et[0]+H)}K=h+m*2,H=st*K;for(let G=0;G<dt;G++){let et=Qt[G];wt(et[0]+H,et[1]+H,et[2]+H)}}else{for(let K=0;K<dt;K++){let H=Qt[K];wt(H[2],H[1],H[0])}for(let K=0;K<dt;K++){let H=Qt[K];wt(H[0]+st*h,H[1]+st*h,H[2]+st*h)}}i.addGroup(tt,n.length/3-tt,0)}function nt(){let tt=n.length/3,K=0;St(j,K),K+=j.length;for(let H=0,G=I.length;H<G;H++){let et=I[H];St(et,K),K+=et.length}i.addGroup(tt,n.length/3-tt,1)}function St(tt,K){let H=tt.length;for(;--H>=0;){let G=H,et=H-1;et<0&&(et=tt.length-1);for(let $=0,pt=h+m*2;$<pt;$++){let Bt=st*$,Wt=st*($+1),T=K+G+Bt,_=K+et+Bt,F=K+et+Wt,z=K+G+Wt;kt(T,_,F,z)}}}function Dt(tt,K,H){c.push(tt),c.push(K),c.push(H)}function wt(tt,K,H){se(tt),se(K),se(H);let G=n.length/3,et=y.generateTopUV(i,n,G-3,G-2,G-1);C(et[0]),C(et[1]),C(et[2])}function kt(tt,K,H,G){se(tt),se(K),se(G),se(K),se(H),se(G);let et=n.length/3,$=y.generateSideWallUV(i,n,et-6,et-3,et-2,et-1);C($[0]),C($[1]),C($[3]),C($[1]),C($[2]),C($[3])}function se(tt){n.push(c[tt*3+0]),n.push(c[tt*3+1]),n.push(c[tt*3+2])}function C(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ed(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ua[n.type]().fromJSON(n)),new s(i,t.options)}},Td={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new mt(r,a),new mt(o,c),new mt(l,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new mt(a,1-c),new mt(l,1-u),new mt(f,1-g),new mt(x,1-p)]:[new mt(o,1-c),new mt(h,1-u),new mt(d,1-g),new mt(m,1-p)]}};mi=class s extends Re{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let b=0;b<l;b++){let v=b*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let b=y+l*p,v=y+l*(p+1),A=y+1+l*(p+1),E=y+1+l*p;d.push(b,v,E),d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Er=class s extends Re{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],b=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(n+E*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(n+E*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-b),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let b=h[p][y+1],v=h[p][y],A=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&d.push(b,v,E),(p!==i-1||c<Math.PI)&&d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ar=class s extends Re{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let x=g/n*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/n),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let x=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,y=(n+1)*d+g;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Cr=class s extends Re{constructor(t=new vr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new mt,h=new L,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),y(),p()}function m(b){h=t.getPointAt(b/e,h);let v=a.normals[b],A=a.binormals[b];for(let E=0;E<=n;E++){let R=E/n*Math.PI*2,P=Math.sin(R),w=-Math.cos(R);c.x=w*v.x+P*A.x,c.y=w*v.y+P*A.y,c.z=w*v.z+P*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let v=1;v<=n;v++){let A=(n+1)*(b-1)+(v-1),E=(n+1)*b+(v-1),R=(n+1)*b+v,P=(n+1)*(b-1)+v;g.push(A,E,P),g.push(E,R,P)}}function y(){for(let b=0;b<=e;b++)for(let v=0;v<=n;v++)l.x=b/e,l.y=v/n,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Fa=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};On=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends On{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=t,o=2*e-i;break;case zl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=t,c=2*i-e;break;case zl:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[l+A]+b*a[c+A]+v*a[u+A];return r}},ka=class extends On{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},za=class extends On{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ma(e,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ma(t.times,Array),values:ma(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Ad(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=ba;gn=class extends li{constructor(t,e,i){super(t,e,i)}};gn.prototype.ValueTypeName="bool";gn.prototype.ValueBufferType=Array;gn.prototype.DefaultInterpolation=tr;gn.prototype.InterpolantFactoryMethodLinear=void 0;gn.prototype.InterpolantFactoryMethodSmooth=void 0;Va=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};Va.prototype.ValueTypeName="color";Ha=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};Ha.prototype.ValueTypeName="number";Ga=class extends On{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)ti.slerpFlat(r,0,a,l-o,a,l,c);return r}},Rr=class extends li{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;xn=class extends li{constructor(t,e,i){super(t,e,i)}};xn.prototype.ValueTypeName="string";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=tr;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;Wa=class extends li{constructor(t,e,i,n){super(t,e,i,n)}};Wa.prototype.ValueTypeName="vector";xa={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Xa=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Mu=new Xa,Rs=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";ps=new WeakMap,qa=class extends Rs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=xa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ps.get(a);u===void 0&&(u=[],ps.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=_s("img");function c(){h(),e&&e(this);let u=ps.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ps.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),xa.remove(`image:${t}`);let f=ps.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),xa.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}},Ir=class extends Rs{constructor(t){super(t)}load(t,e,i,n){let r=new Ze,a=new qa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Is=class extends or{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ya=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},uc="\\[\\]\\.:\\/",Cd=new RegExp("["+uc+"]","g"),fc="[^"+uc+"]",Rd="[^"+uc.replace("\\.","")+"]",Id=/((?:WC+[\/:])*)/.source.replace("WC",fc),Pd=/(WCOD+)?/.source.replace("WCOD",Rd),Ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),Ud=new RegExp("^"+Id+Pd+Ld+Dd+"$"),Nd=["material","materials","bones","map"],Xl=class{constructor(t,e,i){let n=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){let e=Ud.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Nd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Xl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Gx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function qu(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Bd(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}function v0(s,t,e,i,n,r,a){let o=new re(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function x(b){let v=!1,A=g(b);A===null?p(o,c):A&&A.isColor&&(p(A,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===Pr)?(h===void 0&&(h=new Pe(new Pi(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:zn(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Vn.copy(v.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(Vn)),h.material.toneMapped=oe.getTransfer(A.colorSpace)!==fe,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Pe(new mi(2,2),new Ne({name:"BackgroundMaterial",uniforms:zn(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=oe.getTransfer(A.colorSpace)!==fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(ko,cc(s)),i.buffers.color.setClear(ko.r,ko.g,ko.b,v,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:m,dispose:y}}function y0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(S,I,N,B,k){let j=!1,X=u(B,N,I);r!==X&&(r=X,l(r.object)),j=d(S,B,N,k),j&&g(S,B,N,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,v(S,I,N,B),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,I,N){let B=N.wireframe===!0,k=i[S.id];k===void 0&&(k={},i[S.id]=k);let j=k[I.id];j===void 0&&(j={},k[I.id]=j);let X=j[B];return X===void 0&&(X=f(c()),j[B]=X),X}function f(S){let I=[],N=[],B=[];for(let k=0;k<e;k++)I[k]=0,N[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,I,N,B){let k=r.attributes,j=I.attributes,X=0,st=N.getAttributes();for(let q in st)if(st[q].location>=0){let rt=k[q],vt=j[q];if(vt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),rt===void 0||rt.attribute!==vt||vt&&rt.data!==vt.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(S,I,N,B){let k={},j=I.attributes,X=0,st=N.getAttributes();for(let q in st)if(st[q].location>=0){let rt=j[q];rt===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));let vt={};vt.attribute=rt,rt&&rt.data&&(vt.data=rt.data),k[q]=vt,X++}r.attributes=k,r.attributesNum=X,r.index=B}function x(){let S=r.newAttributes;for(let I=0,N=S.length;I<N;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let N=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;N[S]=1,B[S]===0&&(s.enableVertexAttribArray(S),B[S]=1),k[S]!==I&&(s.vertexAttribDivisor(S,I),k[S]=I)}function y(){let S=r.newAttributes,I=r.enabledAttributes;for(let N=0,B=I.length;N<B;N++)I[N]!==S[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function b(S,I,N,B,k,j,X){X===!0?s.vertexAttribIPointer(S,I,N,k,j):s.vertexAttribPointer(S,I,N,B,k,j)}function v(S,I,N,B){x();let k=B.attributes,j=N.getAttributes(),X=I.defaultAttributeValues;for(let st in j){let q=j[st];if(q.location>=0){let ct=k[st];if(ct===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),ct!==void 0){let rt=ct.normalized,vt=ct.itemSize,Gt=t.get(ct);if(Gt===void 0)continue;let Qt=Gt.buffer,dt=Gt.type,ee=Gt.bytesPerElement,J=dt===s.INT||dt===s.UNSIGNED_INT||ct.gpuType===so;if(ct.isInterleavedBufferAttribute){let nt=ct.data,St=nt.stride,Dt=ct.offset;if(nt.isInstancedInterleavedBuffer){for(let wt=0;wt<q.locationSize;wt++)p(q.location+wt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<q.locationSize;wt++)m(q.location+wt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let wt=0;wt<q.locationSize;wt++)b(q.location+wt,vt/q.locationSize,dt,rt,St*ee,(Dt+vt/q.locationSize*wt)*ee,J)}else{if(ct.isInstancedBufferAttribute){for(let nt=0;nt<q.locationSize;nt++)p(q.location+nt,ct.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let nt=0;nt<q.locationSize;nt++)m(q.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let nt=0;nt<q.locationSize;nt++)b(q.location+nt,vt/q.locationSize,dt,rt,vt*ee,vt/q.locationSize*nt*ee,J)}}else if(X!==void 0){let rt=X[st];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(q.location,rt);break;case 3:s.vertexAttrib3fv(q.location,rt);break;case 4:s.vertexAttrib4fv(q.location,rt);break;default:s.vertexAttrib1fv(q.location,rt)}}}}y()}function A(){P();for(let S in i){let I=i[S];for(let N in I){let B=I[N];for(let k in B)h(B[k].object),delete B[k];delete I[N]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let I=i[S.id];for(let N in I){let B=I[N];for(let k in B)h(B[k].object),delete B[k];delete I[N]}delete i[S.id]}function R(S){for(let I in i){let N=i[I];if(N[S.id]===void 0)continue;let B=N[S.id];for(let k in B)h(B[k].object),delete B[k];delete N[S.id]}}function P(){w(),a=!0,r!==n&&(r=n,l(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function b0(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function M0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(R){return!(R!==gi&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Di&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ui&&!P)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function S0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ri,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,b=y*4,v=p.clippingState||null;c.value=v,v=h(g,f,b,d);for(let A=0;A!==b;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function w0(s){let t=new WeakMap;function e(a,o){return o===eo?a.mapping=Bn:o===io&&(a.mapping=kn),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===eo||o===io)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ra(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",n),e(l.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function E0(s){let t=[],e=[],i=[],n=s,r=s-Fs+1+Su.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let c=1/o;a>s-Fs?c=Su[a-s+Fs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),b=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,P=E>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(w,x*g*E),b.set(f,m*g*E);let S=[E,E,E,E,E,E];v.set(S,p*g*E)}let A=new Re;A.setAttribute("position",new Qe(y,x)),A.setAttribute("uv",new Qe(b,m)),A.setAttribute("faceIndex",new Qe(v,p)),t.push(A),n>Fs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Eu(s,t,e){let i=new di(s,t,e);return i.texture.mapping=Pr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zo(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function A0(s,t,e){let i=new Float32Array(Wn),n=new L(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:Wn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Au(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Cu(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Rc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function C0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===eo||c===io,h=c===Bn||c===kn;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ho(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new Ho(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function R0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function I0(s,t,e,i){let n={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let b=0,v=y.length;b<v;b+=3){let A=y[b+0],E=y[b+1],R=y[b+2];f.push(A,E,E,R,R,A)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let A=b+0,E=b+1,R=b+2;f.push(A,E,E,R,R,A)}}else return;let m=new(lc(f)?ar:rr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function P0(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(i,d,r,f*a),e.update(d,i,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function L0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function D0(s,t,e){let i=new WeakMap,n=new Ce;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*A*4*u),R=new nr(E,v,A,u);R.type=Ui,R.needsUpdate=!0;let P=b*4;for(let S=0;S<u;S++){let I=m[S],N=p[S],B=y[S],k=v*A*4*S;for(let j=0;j<I.count;j++){let X=j*P;d===!0&&(n.fromBufferAttribute(I,j),E[k+X+0]=n.x,E[k+X+1]=n.y,E[k+X+2]=n.z,E[k+X+3]=0),g===!0&&(n.fromBufferAttribute(N,j),E[k+X+4]=n.x,E[k+X+5]=n.y,E[k+X+6]=n.z,E[k+X+7]=0),x===!0&&(n.fromBufferAttribute(B,j),E[k+X+8]=n.x,E[k+X+9]=n.y,E[k+X+10]=n.z,E[k+X+11]=B.itemSize===4?n.w:1)}}f={count:u,texture:R,size:new mt(v,A)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function U0(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function a(){n=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}function Bs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Iu[n];if(r===void 0&&(r=new Float32Array(n),Iu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Wo(s,t){let e=Pu[t];e===void 0&&(e=new Int32Array(t),Pu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function N0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function B0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function k0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Uu.set(i),s.uniformMatrix2fv(this.addr,!1,Uu),De(e,i)}}function z0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Du.set(i),s.uniformMatrix3fv(this.addr,!1,Du),De(e,i)}}function V0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,i))return;Lu.set(i),s.uniformMatrix4fv(this.addr,!1,Lu),De(e,i)}}function H0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function W0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function Z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function J0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Ru.compareFunction=ac,r=Ru):r=Yu,e.setTexture2D(t||r,n)}function $0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Zu,n)}function K0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ju,n)}function Q0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ju,n)}function tg(s){switch(s){case 5126:return N0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return k0;case 35675:return z0;case 35676:return V0;case 5124:case 35670:return H0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return j0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return Q0}}function eg(s,t){s.uniform1fv(this.addr,t)}function ig(s,t){let e=Bs(t,this.size,2);s.uniform2fv(this.addr,e)}function ng(s,t){let e=Bs(t,this.size,3);s.uniform3fv(this.addr,e)}function sg(s,t){let e=Bs(t,this.size,4);s.uniform4fv(this.addr,e)}function rg(s,t){let e=Bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ag(s,t){let e=Bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function og(s,t){let e=Bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function lg(s,t){s.uniform1iv(this.addr,t)}function cg(s,t){s.uniform2iv(this.addr,t)}function hg(s,t){s.uniform3iv(this.addr,t)}function ug(s,t){s.uniform4iv(this.addr,t)}function fg(s,t){s.uniform1uiv(this.addr,t)}function dg(s,t){s.uniform2uiv(this.addr,t)}function pg(s,t){s.uniform3uiv(this.addr,t)}function mg(s,t){s.uniform4uiv(this.addr,t)}function gg(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||Yu,r[a])}function xg(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Zu,r[a])}function _g(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Ju,r[a])}function vg(s,t,e){let i=this.cache,n=t.length,r=Wo(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),De(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ju,r[a])}function yg(s){switch(s){case 5126:return eg;case 35664:return ig;case 35665:return ng;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return fg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function Nu(s,t){s.seq.push(t),s.map[t.id]=t}function bg(s,t,e){let i=s.name,n=i.length;for(yc.lastIndex=0;;){let r=yc.exec(i),a=yc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Nu(e,l===void 0?new bc(o,s,t):new Mc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Sc(o),Nu(e,u)),e=u}}}function Fu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function wg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Tg(s){oe._getMatrix(Ou,oe.workingColorSpace,s);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case er:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wg(s.getShaderSource(t),o)}else return r}function Eg(s,t){let e=Tg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ag(s,t){let e;switch(t){case jh:e="Linear";break;case Zh:e="Reinhard";break;case Jh:e="Cineon";break;case $h:e="ACESFilmic";break;case Qh:e="AgX";break;case tu:e="Neutral";break;case Kh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Cg(){oe.getLuminanceCoefficients(Vo);let s=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Ig(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Or(s){return s!==""}function ku(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function wc(s){return s.replace(Lg,Ug)}function Ug(s,t){let e=$t[t];if(e===void 0){let i=Dg.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}function Vu(s){return s.replace(Ng,Fg)}function Fg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Hu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Og(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ah?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bn:case kn:t="ENVMAP_TYPE_CUBE";break;case Pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case kn:t="ENVMAP_MODE_REFRACTION";break}return t}function zg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jl:t="ENVMAP_BLENDING_MULTIPLY";break;case qh:t="ENVMAP_BLENDING_MIX";break;case Yh:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Og(e),l=Bg(e),h=kg(e),u=zg(e),f=Vg(e),d=Rg(e),g=Ig(r),x=n.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(m=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==tn?"#define TONE_MAPPING":"",e.toneMapping!==tn?$t.tonemapping_pars_fragment:"",e.toneMapping!==tn?Ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Eg("linearToOutputTexel",e.outputColorSpace),Cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Or).join(`
`)),a=wc(a),a=ku(a,e),a=zu(a,e),o=wc(o),o=ku(o,e),o=zu(o,e),a=Vu(a),o=Vu(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+m+a,v=y+p+o,A=Fu(n,n.VERTEX_SHADER,b),E=Fu(n,n.FRAGMENT_SHADER,v);n.attachShader(x,A),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(I){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(x)||"",B=n.getShaderInfoLog(A)||"",k=n.getShaderInfoLog(E)||"",j=N.trim(),X=B.trim(),st=k.trim(),q=!0,ct=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,A,E);else{let rt=Bu(n,A,"vertex"),vt=Bu(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+rt+`
`+vt)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(X===""||st==="")&&(ct=!1);ct&&(I.diagnostics={runnable:q,programLog:j,vertexShader:{log:X,prefix:m},fragmentShader:{log:st,prefix:p}})}n.deleteShader(A),n.deleteShader(E),P=new Os(n,x),w=Pg(n,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(x,Mg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}function Wg(s,t,e,i,n,r,a){let o=new sr,c=new Tc,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,I,N,B){let k=N.fog,j=B.geometry,X=w.isMeshStandardMaterial?N.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),q=st&&st.mapping===Pr?st.image.height:null,ct=g[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=rt!==void 0?rt.length:0,Gt=0;j.morphAttributes.position!==void 0&&(Gt=1),j.morphAttributes.normal!==void 0&&(Gt=2),j.morphAttributes.color!==void 0&&(Gt=3);let Qt,dt,ee,J;if(ct){let ue=Ni[ct];Qt=ue.vertexShader,dt=ue.fragmentShader}else Qt=w.vertexShader,dt=w.fragmentShader,c.update(w),ee=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);let nt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Dt=B.isInstancedMesh===!0,wt=B.isBatchedMesh===!0,kt=!!w.map,se=!!w.matcap,C=!!st,tt=!!w.aoMap,K=!!w.lightMap,H=!!w.bumpMap,G=!!w.normalMap,et=!!w.displacementMap,$=!!w.emissiveMap,pt=!!w.metalnessMap,Bt=!!w.roughnessMap,Wt=w.anisotropy>0,T=w.clearcoat>0,_=w.dispersion>0,F=w.iridescence>0,z=w.sheen>0,it=w.transmission>0,Y=Wt&&!!w.anisotropyMap,Tt=T&&!!w.clearcoatMap,ht=T&&!!w.clearcoatNormalMap,It=T&&!!w.clearcoatRoughnessMap,Et=F&&!!w.iridescenceMap,at=F&&!!w.iridescenceThicknessMap,Mt=z&&!!w.sheenColorMap,Xt=z&&!!w.sheenRoughnessMap,Nt=!!w.specularMap,yt=!!w.specularColorMap,Jt=!!w.specularIntensityMap,D=it&&!!w.transmissionMap,ut=it&&!!w.thicknessMap,xt=!!w.gradientMap,Ct=!!w.alphaMap,ot=w.alphaTest>0,Q=!!w.alphaHash,Ut=!!w.extensions,Zt=tn;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Zt=s.toneMapping);let ge={shaderID:ct,shaderType:w.type,shaderName:w.name,vertexShader:Qt,fragmentShader:dt,defines:w.defines,customVertexShaderID:ee,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:wt,batchingColor:wt&&B._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&B.instanceColor!==null,instancingMorph:Dt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ji,alphaToCoverage:!!w.alphaToCoverage,map:kt,matcap:se,envMap:C,envMapMode:C&&st.mapping,envMapCubeUVHeight:q,aoMap:tt,lightMap:K,bumpMap:H,normalMap:G,displacementMap:f&&et,emissiveMap:$,normalMapObjectSpace:G&&w.normalMapType===ru,normalMapTangentSpace:G&&w.normalMapType===su,metalnessMap:pt,roughnessMap:Bt,anisotropy:Wt,anisotropyMap:Y,clearcoat:T,clearcoatMap:Tt,clearcoatNormalMap:ht,clearcoatRoughnessMap:It,dispersion:_,iridescence:F,iridescenceMap:Et,iridescenceThicknessMap:at,sheen:z,sheenColorMap:Mt,sheenRoughnessMap:Xt,specularMap:Nt,specularColorMap:yt,specularIntensityMap:Jt,transmission:it,transmissionMap:D,thicknessMap:ut,gradientMap:xt,opaque:w.transparent===!1&&w.blending===Dn&&w.alphaToCoverage===!1,alphaMap:Ct,alphaTest:ot,alphaHash:Q,combine:w.combine,mapUv:kt&&x(w.map.channel),aoMapUv:tt&&x(w.aoMap.channel),lightMapUv:K&&x(w.lightMap.channel),bumpMapUv:H&&x(w.bumpMap.channel),normalMapUv:G&&x(w.normalMap.channel),displacementMapUv:et&&x(w.displacementMap.channel),emissiveMapUv:$&&x(w.emissiveMap.channel),metalnessMapUv:pt&&x(w.metalnessMap.channel),roughnessMapUv:Bt&&x(w.roughnessMap.channel),anisotropyMapUv:Y&&x(w.anisotropyMap.channel),clearcoatMapUv:Tt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(w.sheenRoughnessMap.channel),specularMapUv:Nt&&x(w.specularMap.channel),specularColorMapUv:yt&&x(w.specularColorMap.channel),specularIntensityMapUv:Jt&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:ut&&x(w.thicknessMap.channel),alphaMapUv:Ct&&x(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(G||Wt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(kt||Ct),fog:!!k,useFog:w.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Zt,decodeVideoTexture:kt&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ei,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ut&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&w.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(y(S,w),b(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function y(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function b(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let S=g[w.type],I;if(S){let N=Ni[S];I=gu.clone(N.uniforms)}else I=w.uniforms;return I}function A(w,S){let I;for(let N=0,B=h.length;N<B;N++){let k=h[N];if(k.cacheKey===S){I=k,++I.usedTimes;break}}return I===void 0&&(I=new Hg(s,S,w,r),h.push(I)),I}function E(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:P}}function Xg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function qg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Gu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Wu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||qg),i.length>1&&i.sort(f||Gu),n.length>1&&n.sort(f||Gu)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:c,finish:h,sort:l}}function Yg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Wu,s.set(i,[a])):n>=r.length?(a=new Wu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function jg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new re};break;case"SpotLight":e={position:new L,direction:new L,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Zg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function $g(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kg(s){let t=new jg,e=Zg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let n=new L,r=new ye,a=new ye;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,b=0,v=0,A=0,E=0,R=0;l.sort($g);for(let w=0,S=l.length;w<S;w++){let I=l[w],N=I.color,B=I.intensity,k=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*B,u+=N.g*B,f+=N.b*B;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],B);R++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let st=I.shadow,q=e.get(I);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=X,d++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=k,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[x]=X;let st=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,st.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=st.matrix,I.castShadow){let q=e.get(I);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=j,v++}x++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=X,m++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let st=I.shadow,q=e.get(I);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,q.shadowCameraNear=st.camera.near,q.shadowCameraFar=st.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(B),X.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[p]=X,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=R,i.version=Jg++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Xu(s){let t=new Kg(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Qg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Xu(s),t.set(n,[o])):r>=a.length?(o=new Xu(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function ix(s,t,e){let i=new ur,n=new mt,r=new mt,a=new Ce,o=new Fa({depthPacking:nu}),c=new Oa,l={},h=e.maxTextureSize,u={[wi]:ke,[ke]:wi,[ei]:ei},f=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(E,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),S=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Ki),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==Li&&this.type===Li,k=p===Li&&this.type!==Li;for(let j=0,X=E.length;j<X;j++){let st=E[j],q=st.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let ct=q.getFrameExtents();if(n.multiply(ct),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ct.x),n.x=r.x*ct.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ct.y),n.y=r.y*ct.y,q.mapSize.y=r.y)),q.map===null||B===!0||k===!0){let vt=this.type!==Li?{minFilter:fi,magFilter:fi}:{};q.map!==null&&q.map.dispose(),q.map=new di(n.x,n.y,vt),q.map.texture.name=st.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let rt=q.getViewportCount();for(let vt=0;vt<rt;vt++){let Gt=q.getViewport(vt);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),N.viewport(a),q.updateMatrices(st,vt),i=q.getFrustum(),v(R,P,q.camera,st,this.type)}q.isPointLightShadow!==!0&&this.type===Li&&y(q,P),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,S,I)};function y(E,R){let P=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new di(n.x,n.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,P,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,P,d,x,null)}function b(E,R,P,w){let S=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)S=I;else if(S=P.isPointLight===!0?c:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=S.uuid,B=R.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let j=k[B];j===void 0&&(j=S.clone(),k[B]=j,R.addEventListener("dispose",A)),S=j}if(S.visible=R.visible,S.wireframe=R.wireframe,w===Li?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let N=s.properties.get(S);N.light=P}return S}function v(E,R,P,w,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Li)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let B=t.update(E),k=E.material;if(Array.isArray(k)){let j=B.groups;for(let X=0,st=j.length;X<st;X++){let q=j[X],ct=k[q.materialIndex];if(ct&&ct.visible){let rt=b(E,ct,w,S);E.onBeforeShadow(s,E,R,P,B,rt,q),s.renderBufferDirect(P,null,B,rt,E,q),E.onAfterShadow(s,E,R,P,B,rt,q)}}}else if(k.visible){let j=b(E,k,w,S);E.onBeforeShadow(s,E,R,P,B,j,null),s.renderBufferDirect(P,null,B,j,E,null),E.onAfterShadow(s,E,R,P,B,j,null)}}let N=E.children;for(let B=0,k=N.length;B<k;B++)v(N[B],R,P,w,S)}function A(E){E.target.removeEventListener("dispose",A);for(let P in l){let w=l[P],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function sx(s,t){function e(){let D=!1,ut=new Ce,xt=null,Ct=new Ce(0,0,0,0);return{setMask:function(ot){xt!==ot&&!D&&(s.colorMask(ot,ot,ot,ot),xt=ot)},setLocked:function(ot){D=ot},setClear:function(ot,Q,Ut,Zt,ge){ge===!0&&(ot*=Zt,Q*=Zt,Ut*=Zt),ut.set(ot,Q,Ut,Zt),Ct.equals(ut)===!1&&(s.clearColor(ot,Q,Ut,Zt),Ct.copy(ut))},reset:function(){D=!1,xt=null,Ct.set(-1,0,0,0)}}}function i(){let D=!1,ut=!1,xt=null,Ct=null,ot=null;return{setReversed:function(Q){if(ut!==Q){let Ut=t.get("EXT_clip_control");Q?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ut=Q;let Zt=ot;ot=null,this.setClear(Zt)}},getReversed:function(){return ut},setTest:function(Q){Q?nt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(Q){xt!==Q&&!D&&(s.depthMask(Q),xt=Q)},setFunc:function(Q){if(ut&&(Q=nx[Q]),Ct!==Q){switch(Q){case ja:s.depthFunc(s.NEVER);break;case Za:s.depthFunc(s.ALWAYS);break;case Ja:s.depthFunc(s.LESS);break;case Un:s.depthFunc(s.LEQUAL);break;case $a:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case Qa:s.depthFunc(s.GREATER);break;case to:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ct=Q}},setLocked:function(Q){D=Q},setClear:function(Q){ot!==Q&&(ut&&(Q=1-Q),s.clearDepth(Q),ot=Q)},reset:function(){D=!1,xt=null,Ct=null,ot=null,ut=!1}}}function n(){let D=!1,ut=null,xt=null,Ct=null,ot=null,Q=null,Ut=null,Zt=null,ge=null;return{setTest:function(ue){D||(ue?nt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(ue){ut!==ue&&!D&&(s.stencilMask(ue),ut=ue)},setFunc:function(ue,zi,Ci){(xt!==ue||Ct!==zi||ot!==Ci)&&(s.stencilFunc(ue,zi,Ci),xt=ue,Ct=zi,ot=Ci)},setOp:function(ue,zi,Ci){(Q!==ue||Ut!==zi||Zt!==Ci)&&(s.stencilOp(ue,zi,Ci),Q=ue,Ut=zi,Zt=Ci)},setLocked:function(ue){D=ue},setClear:function(ue){ge!==ue&&(s.clearStencil(ue),ge=ue)},reset:function(){D=!1,ut=null,xt=null,Ct=null,ot=null,Q=null,Ut=null,Zt=null,ge=null}}}let r=new e,a=new i,o=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,b=null,v=null,A=null,E=null,R=new re(0,0,0),P=0,w=!1,S=null,I=null,N=null,B=null,k=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,st=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=st>=2);let ct=null,rt={},vt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),Qt=new Ce().fromArray(vt),dt=new Ce().fromArray(Gt);function ee(D,ut,xt,Ct){let ot=new Uint8Array(4),Q=s.createTexture();s.bindTexture(D,Q),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<xt;Ut++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Ct,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(ut+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return Q}let J={};J[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),a.setFunc(Un),H(!1),G(ql),nt(s.CULL_FACE),tt(Ki);function nt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Dt(D,ut){return u[D]!==ut?(s.bindFramebuffer(D,ut),u[D]=ut,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function wt(D,ut){let xt=d,Ct=!1;if(D){xt=f.get(ut),xt===void 0&&(xt=[],f.set(ut,xt));let ot=D.textures;if(xt.length!==ot.length||xt[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,Ut=ot.length;Q<Ut;Q++)xt[Q]=s.COLOR_ATTACHMENT0+Q;xt.length=ot.length,Ct=!0}}else xt[0]!==s.BACK&&(xt[0]=s.BACK,Ct=!0);Ct&&s.drawBuffers(xt)}function kt(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let se={[dn]:s.FUNC_ADD,[Rh]:s.FUNC_SUBTRACT,[Ih]:s.FUNC_REVERSE_SUBTRACT};se[Ph]=s.MIN,se[Lh]=s.MAX;let C={[Dh]:s.ZERO,[Uh]:s.ONE,[Nh]:s.SRC_COLOR,[_a]:s.SRC_ALPHA,[Vh]:s.SRC_ALPHA_SATURATE,[kh]:s.DST_COLOR,[Oh]:s.DST_ALPHA,[Fh]:s.ONE_MINUS_SRC_COLOR,[va]:s.ONE_MINUS_SRC_ALPHA,[zh]:s.ONE_MINUS_DST_COLOR,[Bh]:s.ONE_MINUS_DST_ALPHA,[Hh]:s.CONSTANT_COLOR,[Gh]:s.ONE_MINUS_CONSTANT_COLOR,[Wh]:s.CONSTANT_ALPHA,[Xh]:s.ONE_MINUS_CONSTANT_ALPHA};function tt(D,ut,xt,Ct,ot,Q,Ut,Zt,ge,ue){if(D===Ki){x===!0&&(St(s.BLEND),x=!1);return}if(x===!1&&(nt(s.BLEND),x=!0),D!==Ch){if(D!==m||ue!==w){if((p!==dn||v!==dn)&&(s.blendEquation(s.FUNC_ADD),p=dn,v=dn),ue)switch(D){case Dn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qi:s.blendFunc(s.ONE,s.ONE);break;case jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Dn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,b=null,A=null,E=null,R.set(0,0,0),P=0,m=D,w=ue}return}ot=ot||ut,Q=Q||xt,Ut=Ut||Ct,(ut!==p||ot!==v)&&(s.blendEquationSeparate(se[ut],se[ot]),p=ut,v=ot),(xt!==y||Ct!==b||Q!==A||Ut!==E)&&(s.blendFuncSeparate(C[xt],C[Ct],C[Q],C[Ut]),y=xt,b=Ct,A=Q,E=Ut),(Zt.equals(R)===!1||ge!==P)&&(s.blendColor(Zt.r,Zt.g,Zt.b,ge),R.copy(Zt),P=ge),m=D,w=!1}function K(D,ut){D.side===ei?St(s.CULL_FACE):nt(s.CULL_FACE);let xt=D.side===ke;ut&&(xt=!xt),H(xt),D.blending===Dn&&D.transparent===!1?tt(Ki):tt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ct=D.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),$(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function H(D){S!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),S=D)}function G(D){D!==Th?(nt(s.CULL_FACE),D!==I&&(D===ql?s.cullFace(s.BACK):D===Eh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),I=D}function et(D){D!==N&&(X&&s.lineWidth(D),N=D)}function $(D,ut,xt){D?(nt(s.POLYGON_OFFSET_FILL),(B!==ut||k!==xt)&&(s.polygonOffset(ut,xt),B=ut,k=xt)):St(s.POLYGON_OFFSET_FILL)}function pt(D){D?nt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function Bt(D){D===void 0&&(D=s.TEXTURE0+j-1),ct!==D&&(s.activeTexture(D),ct=D)}function Wt(D,ut,xt){xt===void 0&&(ct===null?xt=s.TEXTURE0+j-1:xt=ct);let Ct=rt[xt];Ct===void 0&&(Ct={type:void 0,texture:void 0},rt[xt]=Ct),(Ct.type!==D||Ct.texture!==ut)&&(ct!==xt&&(s.activeTexture(xt),ct=xt),s.bindTexture(D,ut||J[D]),Ct.type=D,Ct.texture=ut)}function T(){let D=rt[ct];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function z(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(D){Qt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Qt.copy(D))}function Xt(D){dt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),dt.copy(D))}function Nt(D,ut){let xt=l.get(ut);xt===void 0&&(xt=new WeakMap,l.set(ut,xt));let Ct=xt.get(D);Ct===void 0&&(Ct=s.getUniformBlockIndex(ut,D.name),xt.set(D,Ct))}function yt(D,ut){let Ct=l.get(ut).get(D);c.get(ut)!==Ct&&(s.uniformBlockBinding(ut,Ct,D.__bindingPointIndex),c.set(ut,Ct))}function Jt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,rt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,b=null,v=null,A=null,E=null,R=new re(0,0,0),P=0,w=!1,S=null,I=null,N=null,B=null,k=null,Qt.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:St,bindFramebuffer:Dt,drawBuffers:wt,useProgram:kt,setBlending:tt,setMaterial:K,setFlipSided:H,setCullFace:G,setLineWidth:et,setPolygonOffset:$,setScissorTest:pt,activeTexture:Bt,bindTexture:Wt,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Et,texImage3D:at,updateUBOMapping:Nt,uniformBlockBinding:yt,texStorage2D:ht,texStorage3D:It,texSubImage2D:z,texSubImage3D:it,compressedTexSubImage2D:Y,compressedTexSubImage3D:Tt,scissor:Mt,viewport:Xt,reset:Jt}}function rx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return d?new OffscreenCanvas(T,_):_s("canvas")}function x(T,_,F){let z=1,it=Wt(T);if((it.width>F||it.height>F)&&(z=F/Math.max(it.width,it.height)),z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(z*it.width),Tt=Math.floor(z*it.height);u===void 0&&(u=g(Y,Tt));let ht=_?g(Y,Tt):u;return ht.width=Y,ht.height=Tt,ht.getContext("2d").drawImage(T,0,0,Y,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Y+"x"+Tt+")."),ht}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(T,_,F,z,it=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=_;if(_===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8)),_===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),_===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8)),_===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),_===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),_===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),_===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),_===s.RGBA){let Tt=it?er:oe.getTransfer(z);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=Tt===fe?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(T,_){let F;return T?_===null||_===vn||_===Ds?F=s.DEPTH24_STENCIL8:_===Ui?F=s.DEPTH32F_STENCIL8:_===Ps&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===vn||_===Ds?F=s.DEPTH_COMPONENT24:_===Ui?F=s.DEPTH_COMPONENT32F:_===Ps&&(F=s.DEPTH_COMPONENT16),F}function A(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==fi&&T.minFilter!==Ti?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),P(_),_.isVideoTexture&&h.delete(_)}function R(T){let _=T.target;_.removeEventListener("dispose",R),S(_)}function P(T){let _=i.get(T);if(_.__webglInit===void 0)return;let F=T.source,z=f.get(F);if(z){let it=z[_.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(T),Object.keys(z).length===0&&f.delete(F)}i.remove(T)}function w(T){let _=i.get(T);s.deleteTexture(_.__webglTexture);let F=T.source,z=f.get(F);delete z[_.__cacheKey],a.memory.textures--}function S(T){let _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(_.__webglFramebuffer[z]))for(let it=0;it<_.__webglFramebuffer[z].length;it++)s.deleteFramebuffer(_.__webglFramebuffer[z][it]);else s.deleteFramebuffer(_.__webglFramebuffer[z]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[z])}else{if(Array.isArray(_.__webglFramebuffer))for(let z=0;z<_.__webglFramebuffer.length;z++)s.deleteFramebuffer(_.__webglFramebuffer[z]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let z=0;z<_.__webglColorRenderbuffer.length;z++)_.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[z]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=T.textures;for(let z=0,it=F.length;z<it;z++){let Y=i.get(F[z]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(F[z])}i.remove(T)}let I=0;function N(){I=0}function B(){let T=I;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),I+=1,T}function k(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function j(T,_){let F=i.get(T);if(T.isVideoTexture&&pt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let z=T.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,T,_);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+_)}function X(T,_){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){J(F,T,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+_)}function st(T,_){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){J(F,T,_);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+_)}function q(T,_){let F=i.get(T);if(T.version>0&&F.__version!==T.version){nt(F,T,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+_)}let ct={[gs]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[ya]:s.MIRRORED_REPEAT},rt={[fi]:s.NEAREST,[eu]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[Ti]:s.LINEAR,[no]:s.LINEAR_MIPMAP_NEAREST,[_n]:s.LINEAR_MIPMAP_LINEAR},vt={[au]:s.NEVER,[fu]:s.ALWAYS,[ou]:s.LESS,[ac]:s.LEQUAL,[lu]:s.EQUAL,[uu]:s.GEQUAL,[cu]:s.GREATER,[hu]:s.NOTEQUAL};function Gt(T,_){if(_.type===Ui&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ti||_.magFilter===no||_.magFilter===Lr||_.magFilter===_n||_.minFilter===Ti||_.minFilter===no||_.minFilter===Lr||_.minFilter===_n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ct[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ct[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ct[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,rt[_.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,rt[_.minFilter]),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,vt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===fi||_.minFilter!==Lr&&_.minFilter!==_n||_.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Qt(T,_){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let z=_.source,it=f.get(z);it===void 0&&(it={},f.set(z,it));let Y=k(_);if(Y!==T.__cacheKey){it[Y]===void 0&&(it[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),it[Y].usedTimes++;let Tt=it[T.__cacheKey];Tt!==void 0&&(it[T.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(_)),T.__cacheKey=Y,T.__webglTexture=it[Y].texture}return F}function dt(T,_,F){return Math.floor(Math.floor(T/F)/_)}function ee(T,_,F,z){let Y=T.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,F,z,_.data);else{Y.sort((at,Mt)=>at.start-Mt.start);let Tt=0;for(let at=1;at<Y.length;at++){let Mt=Y[Tt],Xt=Y[at],Nt=Mt.start+Mt.count,yt=dt(Xt.start,_.width,4),Jt=dt(Mt.start,_.width,4);Xt.start<=Nt+1&&yt===Jt&&dt(Xt.start+Xt.count-1,_.width,4)===yt?Mt.count=Math.max(Mt.count,Xt.start+Xt.count-Mt.start):(++Tt,Y[Tt]=Xt)}Y.length=Tt+1;let ht=s.getParameter(s.UNPACK_ROW_LENGTH),It=s.getParameter(s.UNPACK_SKIP_PIXELS),Et=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let at=0,Mt=Y.length;at<Mt;at++){let Xt=Y[at],Nt=Math.floor(Xt.start/4),yt=Math.ceil(Xt.count/4),Jt=Nt%_.width,D=Math.floor(Nt/_.width),ut=yt,xt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Jt),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),e.texSubImage2D(s.TEXTURE_2D,0,Jt,D,ut,xt,F,z,_.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ht),s.pixelStorei(s.UNPACK_SKIP_PIXELS,It),s.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function J(T,_,F){let z=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(z=s.TEXTURE_3D);let it=Qt(T,_),Y=_.source;e.bindTexture(z,T.__webglTexture,s.TEXTURE0+F);let Tt=i.get(Y);if(Y.version!==Tt.__version||it===!0){e.activeTexture(s.TEXTURE0+F);let ht=oe.getPrimaries(oe.workingColorSpace),It=_.colorSpace===en?null:oe.getPrimaries(_.colorSpace),Et=_.colorSpace===en||ht===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=x(_.image,!1,n.maxTextureSize);at=Bt(_,at);let Mt=r.convert(_.format,_.colorSpace),Xt=r.convert(_.type),Nt=b(_.internalFormat,Mt,Xt,_.colorSpace,_.isVideoTexture);Gt(z,_);let yt,Jt=_.mipmaps,D=_.isVideoTexture!==!0,ut=Tt.__version===void 0||it===!0,xt=Y.dataReady,Ct=A(_,at);if(_.isDepthTexture)Nt=v(_.format===Us,_.type),ut&&(D?e.texStorage2D(s.TEXTURE_2D,1,Nt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,Nt,at.width,at.height,0,Mt,Xt,null));else if(_.isDataTexture)if(Jt.length>0){D&&ut&&e.texStorage2D(s.TEXTURE_2D,Ct,Nt,Jt[0].width,Jt[0].height);for(let ot=0,Q=Jt.length;ot<Q;ot++)yt=Jt[ot],D?xt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,yt.width,yt.height,Mt,Xt,yt.data):e.texImage2D(s.TEXTURE_2D,ot,Nt,yt.width,yt.height,0,Mt,Xt,yt.data);_.generateMipmaps=!1}else D?(ut&&e.texStorage2D(s.TEXTURE_2D,Ct,Nt,at.width,at.height),xt&&ee(_,at,Mt,Xt)):e.texImage2D(s.TEXTURE_2D,0,Nt,at.width,at.height,0,Mt,Xt,at.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Nt,Jt[0].width,Jt[0].height,at.depth);for(let ot=0,Q=Jt.length;ot<Q;ot++)if(yt=Jt[ot],_.format!==gi)if(Mt!==null)if(D){if(xt)if(_.layerUpdates.size>0){let Ut=dc(yt.width,yt.height,_.format,_.type);for(let Zt of _.layerUpdates){let ge=yt.data.subarray(Zt*Ut/yt.data.BYTES_PER_ELEMENT,(Zt+1)*Ut/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,Zt,yt.width,yt.height,1,Mt,ge)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,yt.width,yt.height,at.depth,Mt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,Nt,yt.width,yt.height,at.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?xt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,yt.width,yt.height,at.depth,Mt,Xt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,Nt,yt.width,yt.height,at.depth,0,Mt,Xt,yt.data)}else{D&&ut&&e.texStorage2D(s.TEXTURE_2D,Ct,Nt,Jt[0].width,Jt[0].height);for(let ot=0,Q=Jt.length;ot<Q;ot++)yt=Jt[ot],_.format!==gi?Mt!==null?D?xt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,yt.width,yt.height,Mt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,Nt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?xt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,yt.width,yt.height,Mt,Xt,yt.data):e.texImage2D(s.TEXTURE_2D,ot,Nt,yt.width,yt.height,0,Mt,Xt,yt.data)}else if(_.isDataArrayTexture)if(D){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ct,Nt,at.width,at.height,at.depth),xt)if(_.layerUpdates.size>0){let ot=dc(at.width,at.height,_.format,_.type);for(let Q of _.layerUpdates){let Ut=at.data.subarray(Q*ot/at.data.BYTES_PER_ELEMENT,(Q+1)*ot/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,Mt,Xt,Ut)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Xt,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,at.width,at.height,at.depth,0,Mt,Xt,at.data);else if(_.isData3DTexture)D?(ut&&e.texStorage3D(s.TEXTURE_3D,Ct,Nt,at.width,at.height,at.depth),xt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Xt,at.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,at.width,at.height,at.depth,0,Mt,Xt,at.data);else if(_.isFramebufferTexture){if(ut)if(D)e.texStorage2D(s.TEXTURE_2D,Ct,Nt,at.width,at.height);else{let ot=at.width,Q=at.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(s.TEXTURE_2D,Ut,Nt,ot,Q,0,Mt,Xt,null),ot>>=1,Q>>=1}}else if(Jt.length>0){if(D&&ut){let ot=Wt(Jt[0]);e.texStorage2D(s.TEXTURE_2D,Ct,Nt,ot.width,ot.height)}for(let ot=0,Q=Jt.length;ot<Q;ot++)yt=Jt[ot],D?xt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Mt,Xt,yt):e.texImage2D(s.TEXTURE_2D,ot,Nt,Mt,Xt,yt);_.generateMipmaps=!1}else if(D){if(ut){let ot=Wt(at);e.texStorage2D(s.TEXTURE_2D,Ct,Nt,ot.width,ot.height)}xt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Xt,at)}else e.texImage2D(s.TEXTURE_2D,0,Nt,Mt,Xt,at);m(_)&&p(z),Tt.__version=Y.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function nt(T,_,F){if(_.image.length!==6)return;let z=Qt(T,_),it=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+F);let Y=i.get(it);if(it.version!==Y.__version||z===!0){e.activeTexture(s.TEXTURE0+F);let Tt=oe.getPrimaries(oe.workingColorSpace),ht=_.colorSpace===en?null:oe.getPrimaries(_.colorSpace),It=_.colorSpace===en||Tt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Et=_.isCompressedTexture||_.image[0].isCompressedTexture,at=_.image[0]&&_.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!Et&&!at?Mt[Q]=x(_.image[Q],!0,n.maxCubemapSize):Mt[Q]=at?_.image[Q].image:_.image[Q],Mt[Q]=Bt(_,Mt[Q]);let Xt=Mt[0],Nt=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),Jt=b(_.internalFormat,Nt,yt,_.colorSpace),D=_.isVideoTexture!==!0,ut=Y.__version===void 0||z===!0,xt=it.dataReady,Ct=A(_,Xt);Gt(s.TEXTURE_CUBE_MAP,_);let ot;if(Et){D&&ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Jt,Xt.width,Xt.height);for(let Q=0;Q<6;Q++){ot=Mt[Q].mipmaps;for(let Ut=0;Ut<ot.length;Ut++){let Zt=ot[Ut];_.format!==gi?Nt!==null?D?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut,0,0,Zt.width,Zt.height,Nt,Zt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut,Jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut,0,0,Zt.width,Zt.height,Nt,yt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut,Jt,Zt.width,Zt.height,0,Nt,yt,Zt.data)}}}else{if(ot=_.mipmaps,D&&ut){ot.length>0&&Ct++;let Q=Wt(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,Jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){D?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Nt,yt,Mt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,Mt[Q].width,Mt[Q].height,0,Nt,yt,Mt[Q].data);for(let Ut=0;Ut<ot.length;Ut++){let ge=ot[Ut].image[Q].image;D?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut+1,0,0,ge.width,ge.height,Nt,yt,ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut+1,Jt,ge.width,ge.height,0,Nt,yt,ge.data)}}else{D?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Nt,yt,Mt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,Nt,yt,Mt[Q]);for(let Ut=0;Ut<ot.length;Ut++){let Zt=ot[Ut];D?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut+1,0,0,Nt,yt,Zt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ut+1,Jt,Nt,yt,Zt.image[Q])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),Y.__version=it.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function St(T,_,F,z,it,Y){let Tt=r.convert(F.format,F.colorSpace),ht=r.convert(F.type),It=b(F.internalFormat,Tt,ht,F.colorSpace),Et=i.get(_),at=i.get(F);if(at.__renderTarget=_,!Et.__hasExternalTextures){let Mt=Math.max(1,_.width>>Y),Xt=Math.max(1,_.height>>Y);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Y,It,Mt,Xt,_.depth,0,Tt,ht,null):e.texImage2D(it,Y,It,Mt,Xt,0,Tt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),$(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,it,at.__webglTexture,0,et(_)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,it,at.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(T,_,F){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer){let z=_.depthTexture,it=z&&z.isDepthTexture?z.type:null,Y=v(_.stencilBuffer,it),Tt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=et(_);$(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Y,_.width,_.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Y,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Y,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,T)}else{let z=_.textures;for(let it=0;it<z.length;it++){let Y=z[it],Tt=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),It=b(Y.internalFormat,Tt,ht,Y.colorSpace),Et=et(_);F&&$(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,It,_.width,_.height):$(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,It,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,It,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(_.depthTexture);z.__renderTarget=_,(!z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);let it=z.__webglTexture,Y=et(_);if(_.depthTexture.format===xs)$(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(_.depthTexture.format===Us)$(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function kt(T){let _=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let z=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),z){let it=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,z.removeEventListener("dispose",it)};z.addEventListener("dispose",it),_.__depthDisposeCallback=it}_.__boundDepthTexture=z}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let z=T.texture.mipmaps;z&&z.length>0?wt(_.__webglFramebuffer[0],T):wt(_.__webglFramebuffer,T)}else if(F){_.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[z]),_.__webglDepthbuffer[z]===void 0)_.__webglDepthbuffer[z]=s.createRenderbuffer(),Dt(_.__webglDepthbuffer[z],T,!1);else{let it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Y)}}else{let z=T.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Dt(_.__webglDepthbuffer,T,!1);else{let it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function se(T,_,F){let z=i.get(T);_!==void 0&&St(z.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&kt(T)}function C(T){let _=T.texture,F=i.get(T),z=i.get(_);T.addEventListener("dispose",R);let it=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Tt=it.length>1;if(Tt||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=_.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ht]=[];for(let It=0;It<_.mipmaps.length;It++)F.__webglFramebuffer[ht][It]=s.createFramebuffer()}else F.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ht=0;ht<_.mipmaps.length;ht++)F.__webglFramebuffer[ht]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let ht=0,It=it.length;ht<It;ht++){let Et=i.get(it[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&$(T)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){let It=it[ht];F.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ht]);let Et=r.convert(It.format,It.colorSpace),at=r.convert(It.type),Mt=b(It.internalFormat,Et,at,It.colorSpace,T.isXRRenderTarget===!0),Xt=et(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,F.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Dt(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),Gt(s.TEXTURE_CUBE_MAP,_);for(let ht=0;ht<6;ht++)if(_.mipmaps&&_.mipmaps.length>0)for(let It=0;It<_.mipmaps.length;It++)St(F.__webglFramebuffer[ht][It],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,It);else St(F.__webglFramebuffer[ht],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(_)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ht=0,It=it.length;ht<It;ht++){let Et=it[ht],at=i.get(Et),Mt=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Mt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),Gt(Mt,Et),St(F.__webglFramebuffer,T,Et,s.COLOR_ATTACHMENT0+ht,Mt,0),m(Et)&&p(Mt)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ht=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,z.__webglTexture),Gt(ht,_),_.mipmaps&&_.mipmaps.length>0)for(let It=0;It<_.mipmaps.length;It++)St(F.__webglFramebuffer[It],T,_,s.COLOR_ATTACHMENT0,ht,It);else St(F.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,ht,0);m(_)&&p(ht),e.unbindTexture()}T.depthBuffer&&kt(T)}function tt(T){let _=T.textures;for(let F=0,z=_.length;F<z;F++){let it=_[F];if(m(it)){let Y=y(T),Tt=i.get(it).__webglTexture;e.bindTexture(Y,Tt),p(Y),e.unbindTexture()}}}let K=[],H=[];function G(T){if(T.samples>0){if($(T)===!1){let _=T.textures,F=T.width,z=T.height,it=s.COLOR_BUFFER_BIT,Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=i.get(T),ht=_.length>1;if(ht)for(let Et=0;Et<_.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let It=T.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<_.length;Et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let at=i.get(_[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,F,z,0,0,F,z,it,s.NEAREST),c===!0&&(K.length=0,H.length=0,K.push(s.COLOR_ATTACHMENT0+Et),T.depthBuffer&&T.resolveDepthBuffer===!1&&(K.push(Y),H.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<_.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let at=i.get(_[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,at,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let _=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function et(T){return Math.min(n.maxSamples,T.samples)}function $(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function pt(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Bt(T,_){let F=T.colorSpace,z=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Ji&&F!==en&&(oe.getTransfer(F)===fe?(z!==gi||it!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function Wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=st,this.setTextureCube=q,this.rebindTextures=se,this.setupRenderTarget=C,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=$}function ax(s,t){function e(i,n=en){let r,a=oe.getTransfer(n);if(i===Di)return s.UNSIGNED_BYTE;if(i===ro)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ao)return s.UNSIGNED_SHORT_5_5_5_1;if(i===tc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ec)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kl)return s.BYTE;if(i===Ql)return s.SHORT;if(i===Ps)return s.UNSIGNED_SHORT;if(i===so)return s.INT;if(i===vn)return s.UNSIGNED_INT;if(i===Ui)return s.FLOAT;if(i===Ls)return s.HALF_FLOAT;if(i===ic)return s.ALPHA;if(i===nc)return s.RGB;if(i===gi)return s.RGBA;if(i===xs)return s.DEPTH_COMPONENT;if(i===Us)return s.DEPTH_STENCIL;if(i===sc)return s.RED;if(i===oo)return s.RED_INTEGER;if(i===rc)return s.RG;if(i===lo)return s.RG_INTEGER;if(i===co)return s.RGBA_INTEGER;if(i===Dr||i===Ur||i===Nr||i===Fr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ho||i===uo||i===fo||i===po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mo||i===go||i===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mo||i===go)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_o||i===vo||i===yo||i===bo||i===Mo||i===So||i===wo||i===To||i===Eo||i===Ao||i===Co||i===Ro||i===Io||i===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===So)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===To)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lo||i===Do||i===Uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Lo)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===No||i===Fo||i===Oo||i===Bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===No)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function hx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,cc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,Hn.copy(v),Hn.x*=-1,Hn.y*=-1,Hn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hn.y*=-1,Hn.z*=-1),m.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Hn)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ux(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let v=b.program;i.uniformBlockBinding(y,v)}function l(y,b){let v=n[y.id];v===void 0&&(g(y),v=h(y),n[y.id]=v,y.addEventListener("dispose",m));let A=b.program;i.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let b=u();y.__bindingPointIndex=b;let v=s.createBuffer(),A=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=n[y.id],v=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,R=v.length;E<R;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,S=P.length;w<S;w++){let I=P[w];if(d(I,E,w,A)===!0){let N=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],k=0;for(let j=0;j<B.length;j++){let X=B[j],st=x(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+k,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,k),k+=st.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,b,v,A){let E=y.value,R=b+"_"+v;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let P=A[R];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[R]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(y){let b=y.uniforms,v=0,A=16;for(let R=0,P=b.length;R<P;R++){let w=Array.isArray(b[R])?b[R]:[b[R]];for(let S=0,I=w.length;S<I;S++){let N=w[S],B=Array.isArray(N.value)?N.value:[N.value];for(let k=0,j=B.length;k<j;k++){let X=B[k],st=x(X),q=v%A,ct=q%st.boundary,rt=q+ct;v+=ct,rt!==0&&A-rt<st.storage&&(v+=A-rt),N.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=st.storage}}}let E=v%A;return E>0&&(v+=A-E),y.__size=v,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let v=a.indexOf(b.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:c,update:l,dispose:p}}var kd,zd,Vd,Hd,Gd,Wd,Xd,qd,Yd,jd,Zd,Jd,$d,Kd,Qd,tp,ep,ip,np,sp,rp,ap,op,lp,cp,hp,up,fp,dp,pp,mp,gp,xp,_p,vp,yp,bp,Mp,Sp,wp,Tp,Ep,Ap,Cp,Rp,Ip,Pp,Lp,Dp,Up,Np,Fp,Op,Bp,kp,zp,Vp,Hp,Gp,Wp,Xp,qp,Yp,jp,Zp,Jp,$p,Kp,Qp,tm,em,im,nm,sm,rm,am,om,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,_m,vm,ym,bm,Mm,Sm,wm,Tm,Em,Am,Cm,Rm,Im,Pm,Lm,Dm,Um,Nm,Fm,Om,Bm,km,zm,Vm,Hm,Gm,Wm,Xm,qm,Ym,jm,Zm,Jm,$m,Km,Qm,t0,e0,i0,n0,s0,r0,a0,o0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,$t,_t,Ni,ko,Vn,_0,Fs,Su,Wn,mc,wu,gc,xc,_c,vc,Gn,Ns,Tu,T0,Ho,Yu,Ru,ju,Zu,Ju,Iu,Pu,Lu,Du,Uu,bc,Mc,Sc,yc,Os,Mg,Sg,Ou,Vo,Lg,Dg,Ng,Gg,Tc,Ec,Jg,tx,ex,nx,ox,lx,Ac,Cc,Hn,cx,Go,Fi=Be(()=>{pc();pc();kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,lp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,hp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Pp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Lp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Op=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Xm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ym=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Km=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,n0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,r0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,a0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,c0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,d0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,g0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$t={alphahash_fragment:kd,alphahash_pars_fragment:zd,alphamap_fragment:Vd,alphamap_pars_fragment:Hd,alphatest_fragment:Gd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:qd,batching_pars_vertex:Yd,batching_vertex:jd,begin_vertex:Zd,beginnormal_vertex:Jd,bsdfs:$d,iridescence_fragment:Kd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:ip,clipping_planes_vertex:np,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,cube_uv_reflection_fragment:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:fp,emissivemap_fragment:dp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:xp,envmap_common_pars_fragment:_p,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:bp,fog_vertex:Mp,fog_pars_vertex:Sp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Ap,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Ip,lights_toon_fragment:Lp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Up,lights_phong_pars_fragment:Np,lights_physical_fragment:Fp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:kp,lights_fragment_end:zp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:jp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:$p,morphcolor_vertex:Kp,morphnormal_vertex:Qp,morphtarget_pars_vertex:tm,morphtarget_vertex:em,normal_fragment_begin:im,normal_fragment_maps:nm,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:fm,packing:dm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:xm,roughnessmap_fragment:_m,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:bm,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:wm,skinning_pars_vertex:Tm,skinning_vertex:Em,skinnormal_vertex:Am,specularmap_fragment:Cm,specularmap_pars_fragment:Rm,tonemapping_fragment:Im,tonemapping_pars_fragment:Pm,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Um,uv_pars_vertex:Nm,uv_vertex:Fm,worldpos_vertex:Om,background_vert:Bm,background_frag:km,backgroundCube_vert:zm,backgroundCube_frag:Vm,cube_vert:Hm,cube_frag:Gm,depth_vert:Wm,depth_frag:Xm,distanceRGBA_vert:qm,distanceRGBA_frag:Ym,equirect_vert:jm,equirect_frag:Zm,linedashed_vert:Jm,linedashed_frag:$m,meshbasic_vert:Km,meshbasic_frag:Qm,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:i0,meshmatcap_frag:n0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:f0,points_frag:d0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:x0},_t={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ni={basic:{uniforms:Ge([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ge([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new re(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ge([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ge([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ge([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new re(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ge([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ge([_t.points,_t.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ge([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ge([_t.common,_t.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ge([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ge([_t.sprite,_t.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ge([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ge([_t.lights,_t.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Ni.physical={uniforms:Ge([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};ko={r:0,b:0,g:0},Vn=new pi,_0=new ye;Fs=4,Su=[.125,.215,.35,.446,.526,.582],Wn=20,mc=new Is,wu=new re,gc=null,xc=0,_c=0,vc=!1,Gn=(1+Math.sqrt(5))/2,Ns=1/Gn,Tu=[new L(-Gn,Ns,0),new L(Gn,Ns,0),new L(-Ns,0,Gn),new L(Ns,0,Gn),new L(0,Gn,-Ns),new L(0,Gn,Ns),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],T0=new L,Ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=T0}=r;gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,xc,_c),this._renderer.xr.enabled=vc,t.scissorTest=!1,zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bn||t.mapping===kn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:Ls,format:gi,colorSpace:Ji,depthBuffer:!1},n=Eu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E0(r)),this._blurMaterial=A0(r,t,e)}return n}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,mc)}_sceneToCubeUV(t,e,i,n,r){let c=new He(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(wu),u.toneMapping=tn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new Nn({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new Pe(new Pi,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(wu),p=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let A=this._cubeSize;zo(n,v*A,b>2?A:0,A,A),u.setRenderTarget(n),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Bn||t.mapping===kn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Au());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;zo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,mc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tu[(n-r-1)%Tu.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Pe(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Wn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Wn;m>Wn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wn}`);let p=[],y=0;for(let R=0;R<Wn;++R){let P=R/x,w=Math.exp(-P*P/2);p.push(w),R===0?y+=w:R<m&&(y+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let v=this._sizeLods[n],A=3*v*(n>b-Fs?n-b+Fs:0),E=4*(this._cubeSize-v);zo(e,A,E,3*v,2*v),c.setRenderTarget(e),c.render(u,mc)}};Yu=new Ze,Ru=new dr(1,1),ju=new nr,Zu=new Ea,Ju=new lr,Iu=[],Pu=[],Lu=new Float32Array(16),Du=new Float32Array(9),Uu=new Float32Array(4);bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}},Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yg(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},yc=/(\w+)(\])?(\[|\.)?/g;Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);bg(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};Mg=37297,Sg=0;Ou=new jt;Vo=new L;Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;Dg=new Map;Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Gg=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ec(t),e.set(t,i)),i}},Ec=class{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}};Jg=0;tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;nx={[ja]:Za,[Ja]:Qa,[$a]:to,[Un]:Ka,[Za]:ja,[Qa]:Ja,[to]:$a,[Ka]:Un};ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ne({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends $i{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ac,p={},y=e.getContextAttributes(),b=null,v=null,A=[],E=[],R=new mt,P=null,w=new He;w.viewport=new Ce;let S=new He;S.viewport=new Ce;let I=[w,S],N=new Ya,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=A[J];return nt===void 0&&(nt=new Ms,A[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=A[J];return nt===void 0&&(nt=new Ms,A[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=A[J];return nt===void 0&&(nt=new Ms,A[J]=nt),nt.getHandSpace()};function j(J){let nt=E.indexOf(J.inputSource);if(nt===-1)return;let St=A[nt];St!==void 0&&(St.update(J.inputSource,J.frame,l||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",st);for(let J=0;J<A.length;J++){let nt=E[J];nt!==null&&(E[J]=null,A[J].disconnect(nt))}B=null,k=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(b),d=null,f=null,u=null,n=null,v=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",X),n.addEventListener("inputsourceschange",st),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Dt=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=y.stencil?Us:xs,Dt=y.stencil?Ds:vn);let kt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new di(f.textureWidth,f.textureHeight,{format:gi,type:Di,depthTexture:new dr(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new di(d.framebufferWidth,d.framebufferHeight,{format:gi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),ee.setContext(n),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(J){for(let nt=0;nt<J.removed.length;nt++){let St=J.removed[nt],Dt=E.indexOf(St);Dt>=0&&(E[Dt]=null,A[Dt].disconnect(St))}for(let nt=0;nt<J.added.length;nt++){let St=J.added[nt],Dt=E.indexOf(St);if(Dt===-1){for(let kt=0;kt<A.length;kt++)if(kt>=E.length){E.push(St),Dt=kt;break}else if(E[kt]===null){E[kt]=St,Dt=kt;break}if(Dt===-1)break}let wt=A[Dt];wt&&wt.connect(St)}}let q=new L,ct=new L;function rt(J,nt,St){q.setFromMatrixPosition(nt.matrixWorld),ct.setFromMatrixPosition(St.matrixWorld);let Dt=q.distanceTo(ct),wt=nt.projectionMatrix.elements,kt=St.projectionMatrix.elements,se=wt[14]/(wt[10]-1),C=wt[14]/(wt[10]+1),tt=(wt[9]+1)/wt[5],K=(wt[9]-1)/wt[5],H=(wt[8]-1)/wt[0],G=(kt[8]+1)/kt[0],et=se*H,$=se*G,pt=Dt/(-H+G),Bt=pt*-H;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Bt),J.translateZ(pt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),wt[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Wt=se+pt,T=C+pt,_=et-Bt,F=$+(Dt-Bt),z=tt*C/T*Wt,it=K*C/T*Wt;J.projectionMatrix.makePerspective(_,F,z,it,Wt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function vt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let nt=J.near,St=J.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),N.near=S.near=w.near=nt,N.far=S.far=w.far=St,(B!==N.near||k!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,k=N.far),N.layers.mask=J.layers.mask|6,w.layers.mask=N.layers.mask&3,S.layers.mask=N.layers.mask&5;let Dt=J.parent,wt=N.cameras;vt(N,Dt);for(let kt=0;kt<wt.length;kt++)vt(wt[kt],Dt);wt.length===2?rt(N,w,S):N.projectionMatrix.copy(w.projectionMatrix),Gt(J,N,Dt)};function Gt(J,nt,St){St===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let Qt=null;function dt(J,nt){if(h=nt.getViewerPose(l||a),g=nt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Dt=!1;St.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let C=0;C<St.length;C++){let tt=St[C],K=null;if(d!==null)K=d.getViewport(tt);else{let G=u.getViewSubImage(f,tt);K=G.viewport,C===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let H=I[C];H===void 0&&(H=new He,H.layers.enable(C),H.viewport=new Ce,I[C]=H),H.matrix.fromArray(tt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(tt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(K.x,K.y,K.width,K.height),C===0&&(N.matrix.copy(H.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(H)}let wt=n.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let C=u.getDepthInformation(St[0]);C&&C.isValid&&C.texture&&m.init(C,n.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<St.length;C++){let tt=St[C].camera;if(tt){let K=p[tt];K||(K=new pr,p[tt]=K);let H=u.getCameraImage(tt);K.sourceTexture=H}}}}for(let St=0;St<A.length;St++){let Dt=E[St],wt=A[St];Dt!==null&&wt!==void 0&&wt.update(Dt,nt,l||a)}Qt&&Qt(J,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ee=new qu;ee.setAnimationLoop(dt),this.setAnimationLoop=function(J){Qt=J},this.dispose=function(){}}},Hn=new pi,cx=new ye;Go=class{constructor(t={}){let{canvas:e=du(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=je;let E=0,R=0,P=null,w=-1,S=null,I=new Ce,N=new Ce,B=null,k=new re(0),j=0,X=e.width,st=e.height,q=1,ct=null,rt=null,vt=new Ce(0,0,X,st),Gt=new Ce(0,0,X,st),Qt=!1,dt=new ur,ee=!1,J=!1,nt=new ye,St=new L,Dt=new Ce,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function se(){return P===null?q:1}let C=i;function tt(M,U){return e.getContext(M,U)}try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",ot,!1),C===null){let U="webgl2";if(C=tt(U,M),C===null)throw tt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let K,H,G,et,$,pt,Bt,Wt,T,_,F,z,it,Y,Tt,ht,It,Et,at,Mt,Xt,Nt,yt,Jt;function D(){K=new R0(C),K.init(),Nt=new ax(C,K),H=new M0(C,K,t,Nt),G=new sx(C,K),H.reversedDepthBuffer&&f&&G.buffers.depth.setReversed(!0),et=new L0(C),$=new Xg,pt=new rx(C,K,G,$,H,Nt,et),Bt=new w0(v),Wt=new C0(v),T=new Bd(C),yt=new y0(C,T),_=new I0(C,T,et,yt),F=new U0(C,_,T,et),at=new D0(C,H,pt),ht=new S0($),z=new Wg(v,Bt,Wt,K,H,yt,ht),it=new hx(v,$),Y=new Yg,Tt=new Qg(K),Et=new v0(v,Bt,Wt,G,F,d,c),It=new ix(v,F,H),Jt=new ux(C,et,H,G),Mt=new b0(C,K,et),Xt=new P0(C,K,et),et.programs=z.programs,v.capabilities=H,v.extensions=K,v.properties=$,v.renderLists=Y,v.shadowMap=It,v.state=G,v.info=et}D();let ut=new Cc(v,C);this.xr=ut,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let M=K.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=K.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M!==void 0&&(q=M,this.setSize(X,st,!1))},this.getSize=function(M){return M.set(X,st)},this.setSize=function(M,U,V=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,st=U,e.width=Math.floor(M*q),e.height=Math.floor(U*q),V===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(X*q,st*q).floor()},this.setDrawingBufferSize=function(M,U,V){X=M,st=U,q=V,e.width=Math.floor(M*V),e.height=Math.floor(U*V),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(vt)},this.setViewport=function(M,U,V,W){M.isVector4?vt.set(M.x,M.y,M.z,M.w):vt.set(M,U,V,W),G.viewport(I.copy(vt).multiplyScalar(q).round())},this.getScissor=function(M){return M.copy(Gt)},this.setScissor=function(M,U,V,W){M.isVector4?Gt.set(M.x,M.y,M.z,M.w):Gt.set(M,U,V,W),G.scissor(N.copy(Gt).multiplyScalar(q).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(M){G.setScissorTest(Qt=M)},this.setOpaqueSort=function(M){ct=M},this.setTransparentSort=function(M){rt=M},this.getClearColor=function(M){return M.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,V=!0){let W=0;if(M){let O=!1;if(P!==null){let lt=P.texture.format;O=lt===co||lt===lo||lt===oo}if(O){let lt=P.texture.type,bt=lt===Di||lt===vn||lt===Ps||lt===Ds||lt===ro||lt===ao,Pt=Et.getClearColor(),At=Et.getClearAlpha(),Vt=Pt.r,qt=Pt.g,Ot=Pt.b;bt?(g[0]=Vt,g[1]=qt,g[2]=Ot,g[3]=At,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Vt,x[1]=qt,x[2]=Ot,x[3]=At,C.clearBufferiv(C.COLOR,0,x))}else W|=C.COLOR_BUFFER_BIT}U&&(W|=C.DEPTH_BUFFER_BIT),V&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Et.dispose(),Y.dispose(),Tt.dispose(),$.dispose(),Bt.dispose(),Wt.dispose(),F.dispose(),yt.dispose(),Jt.dispose(),z.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ci),ut.removeEventListener("sessionend",Jc),Tn.stop()};function xt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=et.autoReset,U=It.enabled,V=It.autoUpdate,W=It.needsUpdate,O=It.type;D(),et.autoReset=M,It.enabled=U,It.autoUpdate=V,It.needsUpdate=W,It.type=O}function ot(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Q(M){let U=M.target;U.removeEventListener("dispose",Q),Ut(U)}function Ut(M){Zt(M),$.remove(M)}function Zt(M){let U=$.get(M).programs;U!==void 0&&(U.forEach(function(V){z.releaseProgram(V)}),M.isShaderMaterial&&z.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,V,W,O,lt){U===null&&(U=wt);let bt=O.isMesh&&O.matrixWorld.determinant()<0,Pt=Ef(M,U,V,W,O);G.setMaterial(W,bt);let At=V.index,Vt=1;if(W.wireframe===!0){if(At=_.getWireframeAttribute(V),At===void 0)return;Vt=2}let qt=V.drawRange,Ot=V.attributes.position,ne=qt.start*Vt,de=(qt.start+qt.count)*Vt;lt!==null&&(ne=Math.max(ne,lt.start*Vt),de=Math.min(de,(lt.start+lt.count)*Vt)),At!==null?(ne=Math.max(ne,0),de=Math.min(de,At.count)):Ot!=null&&(ne=Math.max(ne,0),de=Math.min(de,Ot.count));let Ae=de-ne;if(Ae<0||Ae===1/0)return;yt.setup(O,W,Pt,V,At);let _e,me=Mt;if(At!==null&&(_e=T.get(At),me=Xt,me.setIndex(_e)),O.isMesh)W.wireframe===!0?(G.setLineWidth(W.wireframeLinewidth*se()),me.setMode(C.LINES)):me.setMode(C.TRIANGLES);else if(O.isLine){let zt=W.linewidth;zt===void 0&&(zt=1),G.setLineWidth(zt*se()),O.isLineSegments?me.setMode(C.LINES):O.isLineLoop?me.setMode(C.LINE_LOOP):me.setMode(C.LINE_STRIP)}else O.isPoints?me.setMode(C.POINTS):O.isSprite&&me.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))me.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let zt=O._multiDrawStarts,be=O._multiDrawCounts,le=O._multiDrawCount,ni=At?T.get(At).bytesPerElement:1,$n=$.get(W).currentProgram.getUniforms();for(let si=0;si<le;si++)$n.setValue(C,"_gl_DrawID",si),me.render(zt[si]/ni,be[si])}else if(O.isInstancedMesh)me.renderInstances(ne,Ae,O.count);else if(V.isInstancedBufferGeometry){let zt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,be=Math.min(V.instanceCount,zt);me.renderInstances(ne,Ae,be)}else me.render(ne,Ae)};function ge(M,U,V){M.transparent===!0&&M.side===ei&&M.forceSinglePass===!1?(M.side=ke,M.needsUpdate=!0,Xr(M,U,V),M.side=wi,M.needsUpdate=!0,Xr(M,U,V),M.side=ei):Xr(M,U,V)}this.compile=function(M,U,V=null){V===null&&(V=M),p=Tt.get(V),p.init(U),b.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),M!==V&&M.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let bt=0;bt<lt.length;bt++){let Pt=lt[bt];ge(Pt,V,O),W.add(Pt)}else ge(lt,V,O),W.add(lt)}),p=b.pop(),W},this.compileAsync=function(M,U,V=null){let W=this.compile(M,U,V);return new Promise(O=>{function lt(){if(W.forEach(function(bt){$.get(bt).currentProgram.isReady()&&W.delete(bt)}),W.size===0){O(M);return}setTimeout(lt,10)}K.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ue=null;function zi(M){ue&&ue(M)}function Ci(){Tn.stop()}function Jc(){Tn.start()}let Tn=new qu;Tn.setAnimationLoop(zi),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(M){ue=M,ut.setAnimationLoop(M),M===null?Tn.stop():Tn.start()},ut.addEventListener("sessionstart",Ci),ut.addEventListener("sessionend",Jc),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(U),U=ut.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,U,P),p=Tt.get(M,b.length),p.init(U),b.push(p),nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),dt.setFromProjectionMatrix(nt,Si,U.reversedDepth),J=this.localClippingEnabled,ee=ht.init(this.clippingPlanes,J),m=Y.get(M,y.length),m.init(),y.push(m),ut.enabled===!0&&ut.isPresenting===!0){let lt=v.xr.getDepthSensingMesh();lt!==null&&cl(lt,U,-1/0,v.sortObjects)}cl(M,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,rt),kt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,kt&&Et.addToRenderList(m,M),this.info.render.frame++,ee===!0&&ht.beginShadows();let V=p.state.shadowsArray;It.render(V,M,U),ee===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,O=m.transmissive;if(p.setupLights(),U.isArrayCamera){let lt=U.cameras;if(O.length>0)for(let bt=0,Pt=lt.length;bt<Pt;bt++){let At=lt[bt];Kc(W,O,M,At)}kt&&Et.render(M);for(let bt=0,Pt=lt.length;bt<Pt;bt++){let At=lt[bt];$c(m,M,At,At.viewport)}}else O.length>0&&Kc(W,O,M,U),kt&&Et.render(M),$c(m,M,U);P!==null&&R===0&&(pt.updateMultisampleRenderTarget(P),pt.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(v,M,U),yt.resetDefaultState(),w=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],ee===!0&&ht.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function cl(M,U,V,W){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||dt.intersectsSprite(M)){W&&Dt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(nt);let bt=F.update(M),Pt=M.material;Pt.visible&&m.push(M,bt,Pt,V,Dt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||dt.intersectsObject(M))){let bt=F.update(M),Pt=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Dt.copy(M.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Dt.copy(bt.boundingSphere.center)),Dt.applyMatrix4(M.matrixWorld).applyMatrix4(nt)),Array.isArray(Pt)){let At=bt.groups;for(let Vt=0,qt=At.length;Vt<qt;Vt++){let Ot=At[Vt],ne=Pt[Ot.materialIndex];ne&&ne.visible&&m.push(M,bt,ne,V,Dt.z,Ot)}}else Pt.visible&&m.push(M,bt,Pt,V,Dt.z,null)}}let lt=M.children;for(let bt=0,Pt=lt.length;bt<Pt;bt++)cl(lt[bt],U,V,W)}function $c(M,U,V,W){let O=M.opaque,lt=M.transmissive,bt=M.transparent;p.setupLightsView(V),ee===!0&&ht.setGlobalState(v.clippingPlanes,V),W&&G.viewport(I.copy(W)),O.length>0&&Wr(O,U,V),lt.length>0&&Wr(lt,U,V),bt.length>0&&Wr(bt,U,V),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Kc(M,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new di(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Ls:Di,minFilter:_n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],bt=W.viewport||I;lt.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);let Pt=v.getRenderTarget(),At=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(k),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),kt&&Et.render(V);let qt=v.toneMapping;v.toneMapping=tn;let Ot=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ee===!0&&ht.setGlobalState(v.clippingPlanes,W),Wr(M,V,W),pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt),K.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let de=0,Ae=U.length;de<Ae;de++){let _e=U[de],me=_e.object,zt=_e.geometry,be=_e.material,le=_e.group;if(be.side===ei&&me.layers.test(W.layers)){let ni=be.side;be.side=ke,be.needsUpdate=!0,Qc(me,V,W,zt,be,le),be.side=ni,be.needsUpdate=!0,ne=!0}}ne===!0&&(pt.updateMultisampleRenderTarget(lt),pt.updateRenderTargetMipmap(lt))}v.setRenderTarget(Pt,At,Vt),v.setClearColor(k,j),Ot!==void 0&&(W.viewport=Ot),v.toneMapping=qt}function Wr(M,U,V){let W=U.isScene===!0?U.overrideMaterial:null;for(let O=0,lt=M.length;O<lt;O++){let bt=M[O],Pt=bt.object,At=bt.geometry,Vt=bt.group,qt=bt.material;qt.allowOverride===!0&&W!==null&&(qt=W),Pt.layers.test(V.layers)&&Qc(Pt,U,V,At,qt,Vt)}}function Qc(M,U,V,W,O,lt){M.onBeforeRender(v,U,V,W,O,lt),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(v,U,V,W,M,lt),O.transparent===!0&&O.side===ei&&O.forceSinglePass===!1?(O.side=ke,O.needsUpdate=!0,v.renderBufferDirect(V,U,W,O,M,lt),O.side=wi,O.needsUpdate=!0,v.renderBufferDirect(V,U,W,O,M,lt),O.side=ei):v.renderBufferDirect(V,U,W,O,M,lt),M.onAfterRender(v,U,V,W,O,lt)}function Xr(M,U,V){U.isScene!==!0&&(U=wt);let W=$.get(M),O=p.state.lights,lt=p.state.shadowsArray,bt=O.state.version,Pt=z.getParameters(M,O.state,lt,U,V),At=z.getProgramCacheKey(Pt),Vt=W.programs;W.environment=M.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(M.isMeshStandardMaterial?Wt:Bt).get(M.envMap||W.environment),W.envMapRotation=W.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Vt===void 0&&(M.addEventListener("dispose",Q),Vt=new Map,W.programs=Vt);let qt=Vt.get(At);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===bt)return eh(M,Pt),qt}else Pt.uniforms=z.getUniforms(M),M.onBeforeCompile(Pt,v),qt=z.acquireProgram(Pt,At),Vt.set(At,qt),W.uniforms=Pt.uniforms;let Ot=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ot.clippingPlanes=ht.uniform),eh(M,Pt),W.needsLights=Cf(M),W.lightsStateVersion=bt,W.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=qt,W.uniformsList=null,qt}function th(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=Os.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function eh(M,U){let V=$.get(M);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Ef(M,U,V,W,O){U.isScene!==!0&&(U=wt),pt.resetTextureUnits();let lt=U.fog,bt=W.isMeshStandardMaterial?U.environment:null,Pt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ji,At=(W.isMeshStandardMaterial?Wt:Bt).get(W.envMap||bt),Vt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!V.morphAttributes.position,ne=!!V.morphAttributes.normal,de=!!V.morphAttributes.color,Ae=tn;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ae=v.toneMapping);let _e=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,me=_e!==void 0?_e.length:0,zt=$.get(W),be=p.state.lights;if(ee===!0&&(J===!0||M!==S)){let qe=M===S&&W.id===w;ht.setState(W,M,qe)}let le=!1;W.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==be.state.version||zt.outputColorSpace!==Pt||O.isBatchedMesh&&zt.batching===!1||!O.isBatchedMesh&&zt.batching===!0||O.isBatchedMesh&&zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&zt.instancing===!1||!O.isInstancedMesh&&zt.instancing===!0||O.isSkinnedMesh&&zt.skinning===!1||!O.isSkinnedMesh&&zt.skinning===!0||O.isInstancedMesh&&zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&zt.instancingMorph===!1&&O.morphTexture!==null||zt.envMap!==At||W.fog===!0&&zt.fog!==lt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==qt||zt.morphTargets!==Ot||zt.morphNormals!==ne||zt.morphColors!==de||zt.toneMapping!==Ae||zt.morphTargetsCount!==me)&&(le=!0):(le=!0,zt.__version=W.version);let ni=zt.currentProgram;le===!0&&(ni=Xr(W,U,O));let $n=!1,si=!1,Gs=!1,Me=ni.getUniforms(),ci=zt.uniforms;if(G.useProgram(ni.program)&&($n=!0,si=!0,Gs=!0),W.id!==w&&(w=W.id,si=!0),$n||S!==M){G.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Me.setValue(C,"projectionMatrix",M.projectionMatrix),Me.setValue(C,"viewMatrix",M.matrixWorldInverse);let Ke=Me.map.cameraPosition;Ke!==void 0&&Ke.setValue(C,St.setFromMatrixPosition(M.matrixWorld)),H.logarithmicDepthBuffer&&Me.setValue(C,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Me.setValue(C,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,si=!0,Gs=!0)}if(O.isSkinnedMesh){Me.setOptional(C,O,"bindMatrix"),Me.setOptional(C,O,"bindMatrixInverse");let qe=O.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Me.setValue(C,"boneTexture",qe.boneTexture,pt))}O.isBatchedMesh&&(Me.setOptional(C,O,"batchingTexture"),Me.setValue(C,"batchingTexture",O._matricesTexture,pt),Me.setOptional(C,O,"batchingIdTexture"),Me.setValue(C,"batchingIdTexture",O._indirectTexture,pt),Me.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Me.setValue(C,"batchingColorTexture",O._colorsTexture,pt));let hi=V.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&at.update(O,V,ni),(si||zt.receiveShadow!==O.receiveShadow)&&(zt.receiveShadow=O.receiveShadow,Me.setValue(C,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ci.envMap.value=At,ci.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&U.environment!==null&&(ci.envMapIntensity.value=U.environmentIntensity),si&&(Me.setValue(C,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&Af(ci,Gs),lt&&W.fog===!0&&it.refreshFogUniforms(ci,lt),it.refreshMaterialUniforms(ci,W,q,st,p.state.transmissionRenderTarget[M.id]),Os.upload(C,th(zt),ci,pt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Os.upload(C,th(zt),ci,pt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Me.setValue(C,"center",O.center),Me.setValue(C,"modelViewMatrix",O.modelViewMatrix),Me.setValue(C,"normalMatrix",O.normalMatrix),Me.setValue(C,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let qe=W.uniformsGroups;for(let Ke=0,hl=qe.length;Ke<hl;Ke++){let En=qe[Ke];Jt.update(En,ni),Jt.bind(En,ni)}}return ni}function Af(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Cf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,U,V){let W=$.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$.get(M.texture).__webglTexture=U,$.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let V=$.get(M);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Rf=C.createFramebuffer();this.setRenderTarget=function(M,U=0,V=0){P=M,E=U,R=V;let W=!0,O=null,lt=!1,bt=!1;if(M){let At=$.get(M);if(At.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(C.FRAMEBUFFER,null),W=!1;else if(At.__webglFramebuffer===void 0)pt.setupRenderTarget(M);else if(At.__hasExternalTextures)pt.rebindTextures(M,$.get(M.texture).__webglTexture,$.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ot=M.depthTexture;if(At.__boundDepthTexture!==Ot){if(Ot!==null&&$.has(Ot)&&(M.width!==Ot.image.width||M.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(M)}}let Vt=M.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(bt=!0);let qt=$.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qt[U])?O=qt[U][V]:O=qt[U],lt=!0):M.samples>0&&pt.useMultisampledRTT(M)===!1?O=$.get(M).__webglMultisampledFramebuffer:Array.isArray(qt)?O=qt[V]:O=qt,I.copy(M.viewport),N.copy(M.scissor),B=M.scissorTest}else I.copy(vt).multiplyScalar(q).floor(),N.copy(Gt).multiplyScalar(q).floor(),B=Qt;if(V!==0&&(O=Rf),G.bindFramebuffer(C.FRAMEBUFFER,O)&&W&&G.drawBuffers(M,O),G.viewport(I),G.scissor(N),G.setScissorTest(B),lt){let At=$.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,At.__webglTexture,V)}else if(bt){let At=U;for(let Vt=0;Vt<M.textures.length;Vt++){let qt=$.get(M.textures[Vt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Vt,qt.__webglTexture,V,At)}}else if(M!==null&&V!==0){let At=$.get(M.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,At.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(M,U,V,W,O,lt,bt,Pt=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=$.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At){G.bindFramebuffer(C.FRAMEBUFFER,At);try{let Vt=M.textures[Pt],qt=Vt.format,Ot=Vt.type;if(!H.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-W&&V>=0&&V<=M.height-O&&(M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pt),C.readPixels(U,V,W,O,Nt.convert(qt),Nt.convert(Ot),lt))}finally{let Vt=P!==null?$.get(P).__webglFramebuffer:null;G.bindFramebuffer(C.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(M,U,V,W,O,lt,bt,Pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=$.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At)if(U>=0&&U<=M.width-W&&V>=0&&V<=M.height-O){G.bindFramebuffer(C.FRAMEBUFFER,At);let Vt=M.textures[Pt],qt=Vt.format,Ot=Vt.type;if(!H.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ne),C.bufferData(C.PIXEL_PACK_BUFFER,lt.byteLength,C.STREAM_READ),M.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Pt),C.readPixels(U,V,W,O,Nt.convert(qt),Nt.convert(Ot),0);let de=P!==null?$.get(P).__webglFramebuffer:null;G.bindFramebuffer(C.FRAMEBUFFER,de);let Ae=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await pu(C,Ae,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ne),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,lt),C.deleteBuffer(ne),C.deleteSync(Ae),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,V=0){let W=Math.pow(2,-V),O=Math.floor(M.image.width*W),lt=Math.floor(M.image.height*W),bt=U!==null?U.x:0,Pt=U!==null?U.y:0;pt.setTexture2D(M,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,bt,Pt,O,lt),G.unbindTexture()};let If=C.createFramebuffer(),Pf=C.createFramebuffer();this.copyTextureToTexture=function(M,U,V=null,W=null,O=0,lt=null){lt===null&&(O!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let bt,Pt,At,Vt,qt,Ot,ne,de,Ae,_e=M.isCompressedTexture?M.mipmaps[lt]:M.image;if(V!==null)bt=V.max.x-V.min.x,Pt=V.max.y-V.min.y,At=V.isBox3?V.max.z-V.min.z:1,Vt=V.min.x,qt=V.min.y,Ot=V.isBox3?V.min.z:0;else{let hi=Math.pow(2,-O);bt=Math.floor(_e.width*hi),Pt=Math.floor(_e.height*hi),M.isDataArrayTexture?At=_e.depth:M.isData3DTexture?At=Math.floor(_e.depth*hi):At=1,Vt=0,qt=0,Ot=0}W!==null?(ne=W.x,de=W.y,Ae=W.z):(ne=0,de=0,Ae=0);let me=Nt.convert(U.format),zt=Nt.convert(U.type),be;U.isData3DTexture?(pt.setTexture3D(U,0),be=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(pt.setTexture2DArray(U,0),be=C.TEXTURE_2D_ARRAY):(pt.setTexture2D(U,0),be=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let le=C.getParameter(C.UNPACK_ROW_LENGTH),ni=C.getParameter(C.UNPACK_IMAGE_HEIGHT),$n=C.getParameter(C.UNPACK_SKIP_PIXELS),si=C.getParameter(C.UNPACK_SKIP_ROWS),Gs=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,_e.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,_e.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Vt),C.pixelStorei(C.UNPACK_SKIP_ROWS,qt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ot);let Me=M.isDataArrayTexture||M.isData3DTexture,ci=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let hi=$.get(M),qe=$.get(U),Ke=$.get(hi.__renderTarget),hl=$.get(qe.__renderTarget);G.bindFramebuffer(C.READ_FRAMEBUFFER,Ke.__webglFramebuffer),G.bindFramebuffer(C.DRAW_FRAMEBUFFER,hl.__webglFramebuffer);for(let En=0;En<At;En++)Me&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$.get(M).__webglTexture,O,Ot+En),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$.get(U).__webglTexture,lt,Ae+En)),C.blitFramebuffer(Vt,qt,bt,Pt,ne,de,bt,Pt,C.DEPTH_BUFFER_BIT,C.NEAREST);G.bindFramebuffer(C.READ_FRAMEBUFFER,null),G.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||$.has(M)){let hi=$.get(M),qe=$.get(U);G.bindFramebuffer(C.READ_FRAMEBUFFER,If),G.bindFramebuffer(C.DRAW_FRAMEBUFFER,Pf);for(let Ke=0;Ke<At;Ke++)Me?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,hi.__webglTexture,O,Ot+Ke):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,hi.__webglTexture,O),ci?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,qe.__webglTexture,lt,Ae+Ke):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,qe.__webglTexture,lt),O!==0?C.blitFramebuffer(Vt,qt,bt,Pt,ne,de,bt,Pt,C.COLOR_BUFFER_BIT,C.NEAREST):ci?C.copyTexSubImage3D(be,lt,ne,de,Ae+Ke,Vt,qt,bt,Pt):C.copyTexSubImage2D(be,lt,ne,de,Vt,qt,bt,Pt);G.bindFramebuffer(C.READ_FRAMEBUFFER,null),G.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ci?M.isDataTexture||M.isData3DTexture?C.texSubImage3D(be,lt,ne,de,Ae,bt,Pt,At,me,zt,_e.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(be,lt,ne,de,Ae,bt,Pt,At,me,_e.data):C.texSubImage3D(be,lt,ne,de,Ae,bt,Pt,At,me,zt,_e):M.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,lt,ne,de,bt,Pt,me,zt,_e.data):M.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,lt,ne,de,_e.width,_e.height,me,_e.data):C.texSubImage2D(C.TEXTURE_2D,lt,ne,de,bt,Pt,me,zt,_e);C.pixelStorei(C.UNPACK_ROW_LENGTH,le),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ni),C.pixelStorei(C.UNPACK_SKIP_PIXELS,$n),C.pixelStorei(C.UNPACK_SKIP_ROWS,si),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Gs),lt===0&&U.generateMipmaps&&C.generateMipmap(be),G.unbindTexture()},this.initRenderTarget=function(M){$.get(M).__webglFramebuffer===void 0&&pt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?pt.setTextureCube(M,0):M.isData3DTexture?pt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?pt.setTexture2DArray(M,0):pt.setTexture2D(M,0),G.unbindTexture()},this.resetState=function(){E=0,R=0,P=null,G.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}});function xi(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;Br.copy(t),Br[i]=0,Br.normalize();let l=.5*a/(a+o),h=1-Br.angleTo(s)/c;return Math.sign(Br[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Br,Xo,$u=Be(()=>{Fi();Br=new L;Xo=class s extends Pi{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/a;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[y+0]=xi(x,l,"z","y",r,i),d[y+1]=1-xi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-xi(x,l,"z","y",r,i),d[y+1]=1-xi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-xi(x,l,"x","z",r,t),d[y+1]=xi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-xi(x,l,"x","z",r,t),d[y+1]=1-xi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-xi(x,l,"x","y",r,t),d[y+1]=1-xi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=xi(x,l,"x","y",r,t),d[y+1]=1-xi(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}}});function Te(s,t=0,e=0,i=0){let n=new Yi;return n.position.set(t,e,i),s&&s.add(n),n}function ii(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d");return e(n,s,t),i}function zr(s,t=!1){let e=new fr(s);return t&&(e.wrapS=e.wrapT=gs),e.anisotropy=4,e}function vi(s,t,e,i,n,r,a,o=1,c={}){let l=new Nn({map:t,transparent:!0,opacity:o,depthWrite:!1,...c}),h=new Pe(new mi(e,i),l);return h.position.set(n,r,a),s.add(h),h}function Ee(s,t,e,i,n,r,a,o=16777215,c=1){let l=new hr(new ws({map:t,color:o,opacity:c,transparent:!0,blending:Qi,depthWrite:!1,fog:!1}));return l.scale.set(r,a,1),l.position.set(e,i,n),s.add(l),l}function kr(s,t){return Ic.has(s)||Ic.set(s,t()),Ic.get(s)}function ks(s,t=null,e=!1){let i={...bn,joints:{value:t},flash:{value:0},tint:{value:0},solid:{value:jo(8519912)}};function n(a){let o=new Ne({vertexShader:dx,fragmentShader:px,uniforms:i,side:a?ke:wi,defines:{...t?{RIG:1}:{},...a?{OUTLINE:1}:{}}}),c=new Pe(s,o);return c.frustumCulled=!t,c}let r=n(!1);return e&&r.add(n(!0)),r.params=i,r}function Dc(s){let t=new Set;s.traverse(e=>{e.geometry&&!e.userData.keep&&!e.isSprite&&e.geometry.dispose(),e.material?.map&&!e.material.map.userData.keep&&e.material.map!==xe&&t.add(e.material.map),e.material?.uniforms?.road?.value&&t.add(e.material.uniforms.road.value),e.material?.dispose()});for(let e of t)e.dispose();s.clear()}var gt,Z,Ft,Oi,ty,Yt,Ht,Bi,Xn,ey,ae,Kt,te,_i,Fe,ft,We,Rt,jo,bn,Ic,Ku,Qu,Pc,tf,qo,Yo,Lc,fx,dx,px,we,Ei,mx,xe,$e=Be(()=>{Fi();$u();({PI:gt,sin:Z,cos:Ft,sqrt:Oi,pow:ty,abs:Yt,max:Ht,min:Bi,sign:Xn,atan2:ey}=Math),ae=gt*2,Kt=(s,t=0,e=1)=>Math.max(t,Math.min(s,e)),te=(s,t,e)=>s+(t-s)*e,_i=s=>(s=Kt(s),s*s*(3-2*s)),Fe=(s,t,e)=>Kt((e-s)/(t-s)),ft=(s,t,e)=>_i((e-s)/(t-s)),We=s=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296,Rt=(s=0,t=0,e=0)=>new L(s,t,e),jo=s=>new re().setHex(s,Ji),bn={tim:{value:0},neon:{value:0},party:{value:0}};Ic=new Map;Ku=Rt(1,1,1),Qu=Rt(0,1,0),Pc=new ye,tf=new jt,qo=Rt(),Yo=Rt(),Lc=new ti,fx=new pi,dx=`
attribute vec3 inkColor;
attribute vec3 spec;
varying vec3 c,n,fx,world;
#ifdef RIG
uniform mat4 joints[36];
#endif
void main(){
 vec3 p=position;
 vec3 N=normal;
 #ifdef RIG
    mat4 j=joints[int(spec.x+.5)];
    p=(j*vec4(p,1.0)).xyz;N=normalize(mat3(j)*N);
 #endif
 #ifdef OUTLINE
    p+=N*spec.z;
 #endif
 vec4 ws=modelMatrix*vec4(p,1.0);
 world=ws.xyz;
 c=inkColor;fx=spec;
 n=normalize(normalMatrix*N);
 gl_Position=projectionMatrix*viewMatrix*ws;
}`,px=`
varying vec3 c,n,fx,world;
uniform float flash,tim,neon,party,tint;
uniform vec3 solid;
void main(){
 #ifdef OUTLINE
 gl_FragColor=vec4(mix(vec3(.036,.016,.084),solid,max(step(.01,tint),step(.75,flash))),1.);
 #else
 vec3 N=normalize(n);
 float up=N.y*.5+.5;
 vec3 L=normalize(vec3(-.42,.78,.62));
 float mainLight=dot(N,L);
 float level=smoothstep(-.155,-.08,mainLight);
 float top=smoothstep(.75,.88,mainLight);
 float rim=1.-max(0.,N.z);
 vec3 shadow=vec3(.42,.39,.63)+up*vec3(.15,.19,.16);
 vec3 base=c*mix(shadow,vec3(1.05,.987,.982),level)*(.91+.18*mainLight);
 base+=top*(vec3(.053,.04,.023)+c*.035);
 float shine=dot(N,normalize(vec3(-.38,.53,1.0)));
 base+=smoothstep(.945,.977,shine)*(.02+.23*max(0.,-fx.y));
 vec3 cool=mix(vec3(.16,.57,1.),vec3(.15,1.,1.),neon);
 vec3 hot=mix(vec3(1.,.51,.25),vec3(1.,.09,.68),neon);
 hot=mix(hot,vec3(1.,.36,.09),party);
 float rimMask=smoothstep(.46,.65,rim)*.31+smoothstep(.71,.78,rim)*.37;
 vec3 edge=mix(cool,hot,smoothstep(-.25,.45,N.x));
 #ifdef RIG
  base+=rimMask*edge*(.62+up*.56);
  base+=pow(max(0.,dot(N,normalize(vec3(-.95,.21,-.12)))),5.)*cool*.28;
  base+=pow(max(0.,dot(N,normalize(vec3(.84,.56,-.18)))),5.)*hot*.31;
  base+=c*vec3(.03,.05,.1)*(1.-up);
 #else
  base+=edge*rimMask*.15;
  base*=mix(vec3(.69,.76,.96),vec3(.91,.91,1.),neon);
 #endif
 base=mix(base,c,clamp(fx.y,0.,1.));
 base=mix(base,vec3(1.,.984,.87),clamp(flash,0.,1.));
 base=mix(base,solid,tint);
 gl_FragColor=vec4(base,1.);
 #endif
}`,we=class{constructor(t=0){this.pos=[],this.norm=[],this.idx=[],this.colors=[],this.info=[],this.id=0,this.ink=t,this.gloss=0}coat(t=0,e=this.ink){return this.gloss=t,this.ink=e,this}joint(t){return this.id=t,this}put(t,e,i,n=Ku,r=null){let{position:a,normal:o}=t.attributes,c=this.pos.length/3,l=jo(e),h=r?.isQuaternion?r:Lc.setFromEuler(fx.set(...r||[0,0,0]));Pc.compose(i,h,n),tf.getNormalMatrix(Pc);for(let u=0;u<a.count;u++)qo.fromBufferAttribute(a,u).applyMatrix4(Pc),Yo.fromBufferAttribute(o,u).applyMatrix3(tf).normalize(),this.pos.push(qo.x,qo.y,qo.z),this.norm.push(Yo.x,Yo.y,Yo.z),this.colors.push(l.r,l.g,l.b),this.info.push(this.id,this.gloss,this.ink);if(t.index){let u=t.index.array;for(let f=0;f<u.length;f++)this.idx.push(u[f]+c)}else for(let u=0;u<a.count;u++)this.idx.push(c+u);return this}ball(t,e,i,n,r,a=r,o=r,c=null,l=12,h=Math.max(4,Math.floor(l*.67))){return this.put(kr("s"+l+","+h,()=>new Er(1,l,h)),t,Rt(e,i,n),Rt(r,a,o),c)}box(t,e,i,n,r,a,o,c=null,l=0){return l>0?this.put(kr([r,a,o,l].join(","),()=>new Xo(r,a,o,1,l)),t,Rt(e,i,n),Ku,c):this.put(kr("box",()=>new Pi),t,Rt(e,i,n),Rt(r,a,o),c)}cyl(t,e,i,n,r,a,o=r,c=null,l=16,h=1){return this.put(kr("c"+[l,o/r].join(),()=>new mr(1,o/r,1,l)),t,Rt(e,i,n),Rt(r,a,r*h),c)}span(t,e,i,n,r=n,a=10){let o=Rt(...e),c=Rt(...i),l=c.clone().sub(o);return this.cyl(t,...o.lerp(c,.5).toArray(),r,l.length(),n,Lc.setFromUnitVectors(Qu,l.normalize()),a)}beam(t,e,i,n,r){let a=Rt(...e),o=Rt(...i),c=o.clone().sub(a);return this.box(t,...a.lerp(o,.5).toArray(),n,c.length(),r,Lc.setFromUnitVectors(Qu,c.normalize()))}tube(t,e,i,n=6,r=0){let a=new Es(e.map(o=>Rt(...o)));return this.put(new Cr(a,r||Math.max(5,e.length*2),i,n,!1),t,Rt())}ring(t,e,i,n,r,a,o=null,c=[1,1,1],l=24){return this.put(kr("t"+[r,a,l].join(),()=>new Ar(r,a,6,l)),t,Rt(e,i,n),Rt(...c),o)}loft(t,e,i=16,n=1){let r=new Re,a=[],o=[],c=h=>Math.sign(h)*Math.pow(Math.abs(h),n);for(let h=0;h<e.length;h++){let[u,f,d=f,g=0,x=0]=e[h];for(let m=0;m<i;m++){let p=m*ae/i;if(a.push(x+f*c(Z(p)),u,g+d*c(Ft(p))),h){let y=(h-1)*i+m,b=(h-1)*i+(m+1)%i;o.push(y,b,y+i,b,b+i,y+i)}}}let l=(e.length-1)*i;for(let h=1;h<i-1;h++)o.push(0,h+1,h,l,l+h,l+h+1);return r.setAttribute("position",new ce(a,3)),r.setIndex(o),r.computeVertexNormals(),this.put(r,t,Rt())}flat(t,e,i=.01,n=0){let r=new As(e.map(([a,o])=>new mt(a,o)));return r.closePath(),this.put(new Tr(r,{depth:i,bevelEnabled:!1}),t,Rt(0,0,n))}bake(){let t=new Re;for(let[e,i]of[["position",this.pos],["normal",this.norm],["inkColor",this.colors],["spec",this.info]])t.setAttribute(e,new ce(i,3));return t.setIndex(this.idx),t.computeBoundingSphere(),t}finish(t,e=0,i=0,n=0){let r=ks(this.bake());return r.position.set(e,i,n),t.add(r),r}};Ei=s=>{let t=zr(s);return t.colorSpace=je,t},mx=(s,t,e,i,n)=>{let r=s.createRadialGradient(t,e,0,t,e,i);for(let a=0;a<n.length;a++)r.addColorStop(a/(n.length-1),n[a]);s.fillStyle=r,s.fillRect(t-i,e-i,i*2,i*2)},xe=Ei(ii(128,128,s=>mx(s,64,64,64,["#fff","#ffffff99","#ffffff39","#ffffff17","#ffffff05","#ffffff00"])))});function ef(s){return Uc.has(s)||Uc.set(s,new Nc(s)),Uc.get(s)}function nf(s,t,e,i){let n=s.at("jaw").coat(.32,0),r=t?.243:.155,a=t?.235:i?.093:.032;function o(c,l,h,u,f){let d=new Re,g=[],x=[];for(let m=0;m<=20;m++){let p=l*(m/10-1),y=p*p,b=1-y,v=(t?-.018:-.004)+y*(t?.062:.041)+p*.008,A=(t?.083:.093)*Math.pow(Ht(0,b),.698);for(let R=0;R<2;R++){let P=R?h:u;g.push(p*r,v-P*A,a+f-(t?.045:i?.028:.032)*y-(t?.048:.007)*P*P*b)}let E=m*2;m>0&&x.push(E-2,E,E-1,E-1,E,E+1)}d.setAttribute("position",new ce(g,3)),d.setIndex(x),d.computeVertexNormals(),n.put(d,c,new L)}o(e?8728387:2625828,1,0,1,0),o(16776160,.91,.168,t?.78:.615,.008),t||o(16220019,.51,.746,.874,.011)}function vx(s){let{p:t,kind:e,girl:i}=s,n=e==="jordan",r=t.skin,a=n?2301228:i?4137008:e==="guest"?14710567:3020856,o=n?4473682:i?7550786:8533045,c=s.at("hip");if(c.loft(t.pants,[[-.195,.3,.202],[-.123,.35,.239],[.15,.32,.211]],14,.85),i||c.coat(0,Xe).cyl(1511968,0,.06,0,.347,.108,.35,null,16,.68).box(Yn,0,.061,.237,.13,.077,.023),c=s.at("body"),i){c.loft(16767687,[[-.68,.5,.368],[-.53,.475,.355],[-.27,.355,.281]],24,.85),c.loft(t.shirt,[[-.579,.478,.366],[-.55,.505,.359],[-.09,.376,.291],[.16,.304,.233],[.55,.355,.255],[.76,.342,.214],[.86,.25,.2]],20,.93),c.coat(0,.006).loft(16308426,[[.62,.322,.256],[.723,.413,.288],[.938,.302,.23],[.948,.238,.19]]),c.flat(16769741,[[-.341,.792],[-.28,.586],[.05,.303],[.289,.842],[.23,.79],[-.042,.677]],.043,.266),c.tube(11764095,[[.263,.87,.297],[-.13,.46,.324],[-.17,.145,.258],[-.251,-.549,.34]],.014),c.cyl(14196636,0,.117,0,.343,.103,.351,null,22,.785),c.ball(16768714,-.135,.107,.272,.097,.079,.05);for(let h of[-1,1])c.box(16042942,-.111+h*.106,-.103,.325,.092,h>0?.535:.41,.06,[.11,0,.32*h],.015)}else{c.loft(n?qn:16765029,[[.075,.324,.228],[.58,.395,.246],[.805,.338,.2],[.88,.195,.17]]),c.loft(t.shirt,[[-.125,.397,.265,-.005],[.28,.356,.249,-.01],[.63,.435,.254,-.017],[.76,.419,.24,-.01],[.86,.306,.211],[.906,.212,.174]],16,.88),c.coat(0,.005),c.flat(n?qn:16765029,[[-.216,.81],[-.103,.312],[-.118,.05],[.118,.05],[.095,.32],[.209,.81],[0,.863]],.023,.244);for(let h of[-1,1])n?(c.flat(t.trim,[[h*.225,.867],[h*.335,.69],[h*.249,.673],[h*.3,.61],[h*.054,.251],[h*.161,.803]],.025,.262),c.tube(1381927,[[h*.213,.83,.292],[h*.106,.52,.282],[h*.063,.285,.277],[h*.155,-.12,.257]],.012),c.box(1841193,h*.277,.109,.226,.17,.042,.032,[0,h*.44,h*.12])):c.box(t.trim,.24*h,.44,.23,.072,.71,.058,[0,h*.26,-h*.07]);c.coat(-.75,Xe).ball(Yn,.25,.717,.309,.048,.052,.016),c.coat(0,.002).ball(15245341,.087,.174,.269,.026,.026,.01),c.tube(13089974,[[-.144,.822,.267],[0,.761,.283],[.144,.822,.267]],.017)}if(c.coat(0,Xe).cyl(r,0,.934,0,.159,.25,.18),c=s.at("head"),i){c.loft(a,[[-.48,.454,.205,-.19],[-.292,.498,.238,-.197],[.21,.47,.338,-.108],[.6,.452,.406,-.05],[.788,.376,.302,-.02],[.924,.185,.185],[.956,.062,.065]],22);for(let h of[-1,1])c.tube(a,[[.375*h,.48,-.055],[.396*h,.127,-.033],[.411*h,-.116,-.021],[.467*h,-.346,-.09],[.409*h,-.474,-.13]],.098,8),c.coat(0,.001).tube(o,[[.426*h,.56,.021],[.405*h,.233,.075],[.436*h,.019,.04],[.476*h,-.29,.019]],.013)}c.coat(0,nn).loft(r,[[.017,.116,.156,.051],[.083,.231,.252,.041],[.173,.323,.321,.029],[.326,.407,.36,.011],[.483,.399,.371],[.658,.37,.32],[.796,.256,.198],[.825,.126,.116]],24,.915);for(let h of[-1,1])c.coat(0,Xe).ball(r,h*.382,.349,-.015,.102,.124,.087),c.coat(0,0).ball(t.ear,h*.419,.348,.05,.042,.062,.021),i&&c.coat(-.91,.004).ball(16764517,h*.412,.248,.052,.041);let l=We(904);if(n){c.coat(0,Xe).loft(a,[[.417,.391,.27,-.08],[.579,.432,.386,-.038],[.743,.377,.349,-.038],[.864,.263,.22,-.041],[.915,.116,.096,-.042]],20),c.coat(0,nn).ball(a,-.022,.955,-.132,.305,.249,.281,null,16),c.coat(0,.004);for(let h=0;h<31;h++){let u=h*2.399,f=.72+l()*.4,d=.245*Oi(Ht(.02,1-((f-.935)/.232)**2)),g=.052+l()*.052;c.ball(h%7===0?3681596:a,Z(u)*d,f,Ft(u)*d-.137,g,g,g,null,7,5)}for(let h=0;h<37;h++){let u=h*ae/37;c.ball(h%5?a:o,Z(u)*.364,.609+.102*Ft(u)+.057*l(),Ft(u)*.315-.012,.046+.034*l(),.072,.049,null,7,5)}c.coat(0,.009).loft(a,[[-.081,.136,.147,.101],[-.01,.264,.304,.076],[.138,.349,.351,.047],[.24,.369,.318,.031],[.307,.38,.211,-.002]],22,.91);for(let h of[-1,1]){c.ball(a,.337*h,.218,.109,.064,.193,.135,[.375,0,-h*.178]),c.ball(a,.225*h,.204,.295,.134,.076,.07,[0,h*.699,h*.48]);for(let u=0;u<6;u++)c.coat(0,0).ball(u%2?o:7366259,h*(.357-u*.012),.46-u*.052,.138+u*.016,.015,.051,.016,[0,0,-h*.2],6,4);c.coat(0,.004).ball(a,.075*h,.244,.389,.114,.042,.036,[0,.24*h,-h*.22])}for(let h=0;h<19;h++){let u=(l()-.5)*2.75;c.coat(0,.001).ball(h%6?a:o,Z(u)*.245,.005+.067*Yt(u),Ft(u)*.308+.024,.054,.068,.043,null,7,5)}}else if(i)for(let h of[-1,1]){let u=h>0?.095:-.028;c.coat(0,.009).tube(a,[[.01,.816,.106],[.066*h,.783,.239],[h*.235,.715,.257],[h*.378,.538+u,.148],[h*.409,.237,.065]],.095,10),c.coat(0,0).tube(o,[[.081*h,.841,.232],[h*.242,.746,.32],[h*.379,.548+u,.229],[h*.435,.33,.123]],.011)}else c.coat(0,nn).ball(a,0,.687,-.044,.453,.223,.409),c.ball(t.shirt,0,.772,-.001,.442,.245,.441).ball(t.trim,0,.697,.309,.46,.046,.343,[-.1,0,0]);c.coat(0,.003).ball(r,0,.338,.362,i?.048:.084,i?.046:.061,i?.056:.082,null,12);for(let h of[-1,1])c.coat(0,0).ball(t.ear,.039*h,.308,.402,.024,.012,.014);nf(s,!1,i,n),c=s.at("eyes");for(let h of[-1,1]){let u=.16*h,f=i?.011:0;c.coat(0,Xe).ball(i?3481643:gx,u,f,.338,.104,.062,.041,[0,.31*h,h*.1]),c.coat(.75,0).ball(qn,u,f-.012,.343,.093,.051,.041,[0,.31*h,h*.1]),c.coat(-.2,0).ball(i?4531245:2626851,u,f-.004,.367,.049,.056,.026,[0,.31*h,0]),c.coat(1,0).ball(qn,u-.012,f+.017,.393,.015,.014,.008,null,7,5),c.coat(0,.002).tube(a,[[h*.065,f+.106,.368],[h*.151,f+.123,.35],[h*.228,f+.115,.314],[h*.279,f+.078,.277]],i?.017:.025),i&&c.tube(a,[[h*.192,.046,.345],[h*.253,.038,.329],[h*.294,.071,.31]],.014)}}function yx(s){let{skin:t,deep:e,band:i,id:n}=s.p,r=s.at("hip");r.ball(e,0,-.008,-.013,.407,.248,.335),r=s.at("body"),r.coat(0,.023).ball(7754795,0,.486,-.267,.631,.736,.333,null,22,16),r.coat(0,.012).ball(5469494,0,.49,-.308,.603,.681,.351,null,22,14),r.coat(0,Xe).ring(15711057,0,.474,-.202,.63,.045,null,[.977,1.121,1],32);let a=[];for(let l=0;l<7;l++){let h=l*gt/3,u=[Z(h)*.304,.498+Ft(h)*.356,-.619];l&&r.tube(2111778,[a,[(a[0]+u[0])/2,(a[1]+u[1])/2,-.628],u],.018),l<6&&r.tube(2111778,[u,[Z(h)*.506,.498+Ft(h)*.56,-.493],[Z(h)*.602,.49+Ft(h)*.68,-.278]],.018),a=u}r.coat(0,.013).loft(t,[[-.028,.36,.25],[.251,.416,.296],[.61,.517,.328],[.764,.528,.277],[.916,.286,.216]],18),r.cyl(t,0,.937,.05,.222,.233,.253),r.coat(0,.011).loft(16362790,[[-.09,.193,.176,.134],[.086,.345,.143,.221],[.221,.415,.18,.233],[.351,.448,.209,.236],[.522,.48,.214,.246],[.662,.489,.207,.228],[.811,.418,.191,.193],[.891,.275,.144,.169]],24,.862),r.coat(0,.003).tube(8665363,[[0,.151,.398],[.008,.326,.446],[0,.549,.466],[-.006,.702,.432],[0,.881,.327]],.013);for(let l of[-1,1])r.coat(0,.002).tube(9388058,[[0,.363,.45],[l*.142,.348,.441],[l*.283,.358,.41],[l*.407,.396,.355],[l*.453,.428,.273]],.014),r.tube(9388058,[[0,.593,.456],[l*.151,.583,.449],[l*.303,.6,.416],[l*.412,.642,.353],[l*.475,.688,.273]],.014),r.coat(.32,.001).tube(16767576,[[l*.049,.808,.378],[l*.224,.794,.361],[l*.348,.76,.336]],.014);r.coat(0,nn).cyl(xx,0,.087,.031,.495,.153,.485,null,22,.904),r.coat(-.3,.009).cyl(Yn,0,.096,.477,.129,.061,.132,[gt/2,0,0]),r.coat(0,.003).cyl(6629661,0,.096,.512,.099,.02,.101,[gt/2,0,0]);let c={D:[[-3,-4],[-3,4],[1,4],[3,2],[3,-2],[1,-4],[-3,-4]],L:[[-3,4],[-3,-4],[3,-4]],M:[[-4,-4],[-4,4],[0,0],[4,4],[4,-4]],R:[[-3,-4],[-3,4],[3,4],[3,0],[-3,0],[3,-4]]}[n];for(let l=1;l<c.length;l++)r.coat(.6,0).span(16772494,...[c[l-1],c[l]].map(([h,u])=>[h*.014,u*.014+.095,.529]),.012);r=s.at("head"),r.loft(t,[[.001,.147,.164,.094],[.057,.289,.279,.084],[.16,.408,.372,.086],[.287,.447,.416,.041],[.452,.407,.408,-.021],[.611,.389,.384,-.029],[.737,.316,.293,-.048],[.81,.194,.201,-.04],[.842,.068,.077,-.034]],24),r.coat(0,.01).loft(i,[[.328,.427,.427,-.015],[.405,.444,.433,-.014],[.546,.422,.421,-.023],[.61,.41,.396,-.031]],24),r.coat(0,nn).loft(t,[[.087,.274,.238,.217],[.134,.355,.304,.207],[.187,.429,.322,.227],[.274,.479,.341,.202],[.34,.425,.306,.201],[.394,.246,.202,.243],[.4,.09,.146,.252]],24,.87);for(let l of[-1,1])r.coat(0,0).ball(2053414,.077*l,.326,.532,.014,.017,.008,null,7);r=s.at("eyes");for(let l of[-1,1]){let h=.184*l;r.coat(0,.005).ball(2429751,h,.024,.361,.161,.105,.053,[0,l*.438,.235*l],16),r.coat(.7,.002).ball(16776163,h,.016,.372,.146,.096,.055,[0,l*.438,.268*l],16),r.coat(0,.004).ball(Fc,l*.139,.021,.433,.046,.067,.026,[0,.371*l,.126*l]),r.coat(1,0).ball(qn,l*.141-.011,.048,.46,.015,.018,.006,null,6,4),r.coat(0,Xe).tube(i,[[.031*l,.064,.427],[.152*l,.128,.406],[.275*l,.164,.33],[.361*l,.134,.219]],.039,8)}nf(s,!0,!1,!1),r=s.at("tails"),r.ball(i,0,.008,-.088,.126,.103,.122);for(let l of[-1,1])r.coat(0,.011).tube(i,[[0,0,-.099],[.116*l,.075*l,-.25],[.317*l,.041+l*.143,-.443],[.453*l,.157*l,-.64],[.523*l,.095*l,-.82]],.058,7),r.ball(i,.446*l,.13*l,-.665,.105,.054,.29,[.195*l,-l*.529,-l*.212]);if(r=s.at("gear"),n==="D"){r.cyl(6566933,0,0,0,.055,3.14,.055,null,10),r.coat(0,.005).cyl(12679986,0,0,0,.059,3.05,.059,null,10);for(let l of[-1,1])for(let h=0;h<5;h++)r.cyl(h%2?15720135:16775397,0,l*(.544+h*.083),0,.066,.079,.066,null,10)}else for(let l of[-1,1])r.span(4464920,[l*.46,.739,0],[l*-.4,-.64,0],.071),r.span(i,[l*.635,1.01,0],[l*.438,.7,0],.065),r.span(Yn,[l*.405,.723,0],[l*.531,.632,0],.074)}function bx(s){let t=s.kind==="ninja",{hood:e,sash:i}=s.p,n=s.at("hip");n.loft(1905703,[[-.219,.324,.21],[-.087,.372,.231],[.13,.344,.222]],14),n.coat(0,.008).loft(3682373,[[-.197,.29,.232,-.001],[-.135,.412,.252],[.114,.348,.221]],14),n=s.at("body"),n.loft(2367540,[[0,.323,.219],[.29,.318,.213],[.691,.446,.277],[.799,.424,.267],[.91,.184,.141]],16),n.coat(0,nn).loft(e,[[.465,.36,.252],[.652,.47,.29],[.761,.504,.281],[.851,.391,.244],[.916,.22,.212]],16,.77);for(let r of[-1,1]){n.ball(e,r*.425,.769,0,.174,.148,.267,[0,0,r*.06]);for(let a=0;a<3;a++)n.coat(0,.003).box(i,r*(.137+.078*a),.477+.067*a,.259-.019*a,.086,.081,.033,[0,r*.39,0])}n.cyl(i,0,.139,.002,.36,.152,.378,null,16,.711),n.coat(0,.007).ring(i,0,.113,0,.365,.031,[gt/2,0,0],[1,.73,1]),n.ball(i,-.332,.095,.141,.082,.085,.083).box(i,-.396,-.06,.145,.128,.328,.079,[0,.128,-.362]),n.coat(0,nn).cyl(e,0,.924,0,.193,.241,.239),n.coat(0,Xe).ring(i,0,.925,0,.222,.052,[1.32,0,.226],[1,.922,1]),n=s.at("head"),n.loft(e,[[.024,.138,.193,.041],[.113,.236,.242,.053],[.289,.313,.329,.029],[.493,.35,.36,-.01],[.657,.318,.31,-.017],[.777,.238,.229,-.027],[.833,.111,.105,-.018],[.842,.04,.036]],20,.93),n.coat(0,Xe).loft(e,[[.054,.188,.189,.094],[.232,.313,.277,.08],[.335,.285,.251,.099],[.37,.119,.146,.196]],18),n.coat(0,.002).tube(i,[[-.265,.272,.215],[-.117,.313,.334],[0,.325,.346],[.181,.288,.297],[.259,.27,.226]],.012),t&&n.coat(.3,.006).flat(Yn,[[-.083,.676],[.068,.676],[.068,.57],[.015,.523],[-.063,.547],[-.071,.599],[-.02,.574],[.012,.588],[.012,.63],[-.071,.63]],.012,.325),n=s.at("eyes");for(let r of[-1,1])n.coat(0,.006).ball(Fc,r*.157,-.006,.308,.148,.109,.058,[0,.442*r,r*.29],13),n.coat(1,0).box(16768546,r*.156,-.007,.361,.135,.105,.028,[0,r*.482,r*.24],.013),n.coat(0,Xe).tube(e,[[.021*r,.026,.36],[.145*r,.088,.349],[.258*r,.154,.249],[.311*r,.141,.159]],.032,7)}function Mx(s){let{p:t,girl:e,mutant:i,foot:n,kind:r}=s,a=t.skin,o=i?t.band:n?t.hood:t.trim,c=n?2497587:i?a:t.shoe;for(let l of[-1,1]){let h=s.at("thigh"+l),u=i?a:n?o:e?15904659:t.pants,f=i?.205:e?.123:.158;if(h.loft(u,[[-.567,f*.73,f*.81],[-.441,f*.899,f,-.005],[-.281,f*1.06,f*1.139,.027],[-.126,f*1.02,f*1.15],[0,f*.85,f]],12),n)for(let y=0;y<3;y++)h.coat(0,.002).box(t.sash,.086*l,-.179-y*.057,.155+y*.005,.065,.064,.025,[0,l*.48,0]);h=s.at("shin"+l);let d=i?o:n?t.sash:u;if(h.ball(d,0,-.009,.017,f*.883,f*.84,f*.99),h.loft(n?3485764:u,[[-.55,f*.71,f*.76],[-.398,f*.721,f*.849],[-.178,f,f*1.14,-.024],[-.068,f*.88,f*.867]],12),i||n){if(h.coat(0,Xe).cyl(d,0,-.015,.015,f*.958,.133,f*.946),h.ball(i?o:4469328,0,0,f*.818,f*.86,f*.79,f*.37),h.coat(0,Xe).cyl(i?o:1972266,0,-.48,0,.155,.103,.132),n)for(let y=0;y<3;y++)h.cyl(1906987,0,-.17-y*.043,0,.176-y*.005,.037,.175-y*.006)}else h.coat(0,Xe).cyl(e?c:t.shirt,0,-.48,0,f*.94,.132,f);if(h=s.at("foot"+l),i){h.ball(a,0,-.046,.06,.172,.115,.236);for(let y of[-1,1])h.coat(0,.007).ball(a,.087*y,-.074,.231,.107,.084,.148,[0,.111*y,0])}else if(h.loft(c,[[-.113,.15,.254,.096],[-.065,.155,.262,.103],[.006,.147,.232,.079],[.089,.133,.133,-.017]],12,.73),h.coat(0,.007).loft(n||e?Fc:16774354,[[-.148,.155,.272,.105],[-.138,.16,.275,.105],[-.098,.153,.268,.105]],12,.74),!n&&!e){h.coat(0,.004).box(3156540,.136*l,-.033,.089,.046,.074,.21,[.249,0,0]),h.box(Yn,.144*l,-.036,.011,.04,.066,.059);for(let y=0;y<3;y++)h.box(qn,0,.037-y*.022,.134+y*.044,.135,.024,.024,[0,0,.077*l])}else n&&h.coat(0,Xe).box(5260118,0,.022,.159,.219,.038,.164,[.35,0,0],.016);h=s.at("arm"+l);let g=i?a:n?2433591:t.shirt,x=i?.19:e?.103:.136;h.ball(g,0,-.028,0,x*1.18,x*1.167,x*1.2),h.loft(g,[[-.464,x*.799,x*.83],[-.355,x,x*1.033],[-.199,x,x*1.179,.017],[-.068,x*.951,x]],12),i&&h.coat(0,.007).ball(a,0,-.233,.088,.162,.219,.155,[-.128,0,0]),h=s.at("fore"+l),h.ball(i?o:g,0,-.001,0,x*.949,x*.91,x*.961),h.loft(g,[[-.411,x*.698,x*.757],[-.253,x*.911,x],[-.145,x*1.034,x*1.086],[-.046,x*.853,x*.911]],12),n&&h.coat(-.5,.008).ball(13355994,.099*l,-.218,-.031,.074,.198,.131),i&&h.coat(0,.007).cyl(o,0,-.032,0,.188,.119,.177),h.coat(0,.007).cyl(i?o:n?1314849:e?t.trim:qn,0,-.381,0,x*.894,.093,x*.88),r==="jordan"&&l<0&&h.coat(-.8,Xe).cyl(Yn,0,-.368,0,.129,.054,.129),h=s.at("hand"+l);let m=i?.163:e?.097:.121;h.ball(a,0,-.064,.01,m,m*1.108,m*.99),h.coat(0,.005);let p=i?2:4;for(let y=0;y<p;y++)h.ball(a,l*.027,-.137,(y-(p-1)/2)*m*(i?.82:.403),m*.715,m*(i?.64:.446),m*(i?.549:.29),null,8,5);h.ball(a,-l*m*.611,-.068,m*.534,m*.62,m*.587,m*.601)}}var gx,Fc,qn,xx,Yn,nn,Xe,_x,Uc,Nc,sf=Be(()=>{Fi();$e();gx=1839144,Fc=1051674,qn=16775137,xx=8141600,Yn=16760099,nn=.014,Xe=.006,_x={jordan:{type:"man",skin:9653301,ear:7876903,shirt:2434361,trim:4606045,pants:2631480,shoe:15328219},jasmine:{type:"woman",skin:16760221,ear:14516594,shirt:15320511,trim:16771540,pants:5846604,shoe:5713470},don:{type:"turtle",skin:6537008,deep:2654269,band:10171135,id:"D"},leo:{type:"turtle",skin:5425243,deep:2650441,band:1667583,id:"L"},mike:{type:"turtle",skin:9229610,deep:4295465,band:16742411,id:"M"},raph:{type:"turtle",skin:3714632,deep:1074497,band:15936562,id:"R"},foot:{type:"foot",skin:16760181,hood:12338136,sash:9443696},ace:{type:"foot",skin:16761475,hood:14696621,sash:7805305},ninja:{type:"foot",skin:11033148,hood:11420667,sash:16760608},guest:{type:"man",skin:16757378,ear:11879986,shirt:1607051,trim:4900014,pants:2700379,shoe:15394760},skater:{type:"man",skin:12347728,ear:8594740,shirt:12793927,trim:16149813,pants:3616865,shoe:16771538}},Uc=new Map,Nc=class{constructor(t){this.kind=t,this.p=_x[t],this.b=new we(nn),this.bones=[],this.add("hip",null,0,1.28,0),this.add("body","hip",0,0,0),this.add("head","body",0,.99,.02),this.add("eyes","head",0,.435,0),this.add("jaw","head",0,.205,.33),this.add("tails","head",0,.47,-.32),this.add("gear","body",0,.55,-.515),this.mutant=this.p.type==="turtle",this.foot=this.p.type==="foot",this.girl=this.p.type==="woman";let e=this.mutant?.254:this.girl?.184:.213;this.shoulder=this.mutant?.485:this.girl?.335:.401;for(let i of[-1,1])this.add("thigh"+i,"hip",e*i,-.06,0),this.add("shin"+i,"thigh"+i,0,-.55,0),this.add("foot"+i,"shin"+i,0,-.535,0),this.add("arm"+i,"body",this.shoulder*i,.738,0),this.add("fore"+i,"arm"+i,0,-.47,0),this.add("hand"+i,"fore"+i,0,-.415,0);this.mutant?yx(this):this.foot?bx(this):vx(this),Mx(this),this.geo=this.b.bake(),this.b=null}add(t,e,i,n,r){this.bones.push({name:t,parent:e,x:i,y:n,z:r})}at(t){let e=this.bones.findIndex(i=>i.name===t);if(e<0)throw Error(t);return this.b.joint(e).coat(0,nn)}}});function Mn(s,t=2.08,e=1.01){let i=vi(s,rf,t,e,0,.022,0,.83);return i.rotation.x=-gt/2,i.renderOrder=1,i}function Vr(s,t){return Math.atan2(s,t)}var rf,Oe,Sn=Be(()=>{Fi();$e();sf();rf=Ei(ii(128,128,s=>{let t=s.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0b031eff"),t.addColorStop(.61,"#060416c0"),t.addColorStop(.85,"#08031350"),t.addColorStop(1,"#0d062000"),s.fillStyle=t,s.fillRect(0,0,128,128)}));rf.userData.keep=!0;Oe=class{constructor(t,e,i=1,n=!0){let r=this.def=ef(e);this.kind=e,this.group=Te(t),this.anchor=Te(this.group),this.turn=Te(this.anchor),this.group.name=e,this.turn.scale.setScalar(i),this.rig=new Je,this.bones={},this.palette=Array.from({length:36},()=>new ye),this.nodes=r.bones.map(({name:a,parent:o,x:c,y:l,z:h},u)=>{let f=Te(o?this.bones[o]:this.rig,c,l,h);return this.bones[a]=f,this.palette[u]=f.matrixWorld,f}),this.mesh=ks(r.geo,this.palette,n),this.mesh.userData.keep=!0,this.mesh.children.forEach(a=>a.userData.keep=!0),this.turn.add(this.mesh),this.shadow=Mn(this.group),this.tilt=0,this.offset=0,this.flash=0,this.face=1,this.dir=1,this.pose("idle",0),this.at(0,0,0,1)}get x(){return this.group.position.x}get y(){return this.anchor.position.y}get z(){return this.group.position.z}get visible(){return this.group.visible}set visible(t){this.group.visible=t}at(t=0,e=0,i=0,n=this.dir,r=0){return this.group.position.set(t,r,i),this.anchor.position.set(0,e,0),this.dir=n,this.turn.rotation.y=n,this.face=Xn(n)||1,this.shadow.material.opacity=.81/(1+Ht(0,e)*.65),this.shadow.scale.setScalar(.85+.16/(1+Ht(0,e))),this}ghost(t=1){return this.mesh.params.tint.value=t,this.shadow.visible=!t,this}color(t){return this.mesh.params.solid.value.copy(jo(t)),this}point(t,e=0,i=0,n=0){return this.turn.updateWorldMatrix(!0,!1),Rt(e,i,n).applyMatrix4(this.bones[t].matrixWorld).applyMatrix4(this.turn.matrixWorld)}reach(t,e,i=1){if(i<=0)return;let n=this.bones["arm"+t],r=this.bones["fore"+t];this.turn.updateWorldMatrix(!0,!1);let a=this.bones.body.worldToLocal(this.turn.worldToLocal(e.clone())).sub(n.position),o=Kt(a.length(),.046,.948);a.normalize();let c=Rt(t*.213,-1,-.443);c.addScaledVector(a,-c.dot(a)).normalize();let l=(.47**2+o*o-.48**2)/(2*o),h=a.clone().multiplyScalar(l).addScaledVector(c,Oi(Ht(0,.47**2-l*l))),u=new ti().setFromUnitVectors(Rt(0,-1,0),h.clone().normalize()),f=new ti().setFromUnitVectors(Rt(0,-1,0),a.multiplyScalar(o).sub(h).normalize());n.quaternion.slerp(u,Kt(i)),r.quaternion.slerp(u.clone().invert().multiply(f),Kt(i)),n.updateMatrixWorld(!0)}pose(t,e,i=0,n=0,r=!1){let a=this.bones,{def:o}=this,c=o.mutant,l=o.foot,h=Z(e*3.8+this.offset),u=Kt(i);this.mesh.params.flash.value=this.flash;let f=(c?1.159:l?1.19:1.265)+.014*h,d=c?.17:l?.124:.046,g=(c?.172:l?.123:.045)+.018*h,x=-.057,m=0,p=n,y=-.055,b=0,v=0,A=0,E=0,R=0,P=0,w=0,S=0,I=0,N=0,B=0,k=0,j=0,X=0,st=!1,q=t==="walk"||t==="run",ct=["ride","punch","punch2","kick","staff","guard","air","boardHit","trick","tuck","skate"].includes(t),rt=t==="run",vt=Z(e*ae*(rt?1.675:1.02)),Gt=r||t==="talk"||t==="point";if(q)S=rt?.701:.423,N=rt?.574:.224,f=(rt?1.144:1.202)+(rt?.084:.042)*Ft(e*ae*2*(rt?1.675:1.02)),g=rt?c?.498:.362:.082,x=-vt*(rt?.328:.214),m=.043*vt,A=.044*vt,p+=vt*.056,y=rt?-.109:0,d=rt?.022:.028,l&&!rt&&(f-=.172,g=.589,y=-.239,S=.561,N=.295);else if(ct){if(k=t==="tuck"||t==="trick"?.66:t==="air"?.53:.135,t==="boardHit"&&(k+=Z(u*gt)*.55),t==="skate"&&(k=.101),t==="guard"&&(k+=.37),j=Z(e*4.4)*.041,f=1.074-.395*k+.022*h,g=.218+k*.49+j,x=.207,m=-.128+j,p+=.336,y=-.12-k*.24,d=.277,w=.176,t==="punch"||t==="punch2"||t==="staff"||t==="kick"){let dt=t==="punch2"?1:-1;B=ft(.036,.35,u)*(1-ft(.48,.99,u)),I=t==="kick"?B:0,x+=dt*(.245-.993*B),m-=B*.182,g+=B*.118,E=.172*B,t==="staff"&&(st=!0)}t==="trick"&&(x+=.71*Z(u*gt),p+=.2,m-=.23*Z(u*gt))}else switch(t){case"duck":case"lift":k=t==="lift"?1-_i(u):u,f-=.47*k,g+=.586*k,y=.156,d=.153;break;case"leap":case"jump":f=1.122,g=.266,x=.321*Z(gt*u),y=-.084,X=Z(gt*u),d=.061;break;case"fall":case"down":case"rise":{v=t==="fall"?_i(u):t==="rise"?1-_i(u):1;let dt=t==="rise"?Z(gt*u):0;f=te(1.256,.377,v)-dt*.246,R=-1.48*v+.61*dt,g=.037+.334*v+.39*dt,y=.253*v+.109*dt,p+=.21*v,E=.147*v,d=.064;break}case"show":y=-.167,p=-.272,x=.121;break;case"point":x=.215,y=-.142;break;case"talk":p+=.064*Z(e*3),y=.062*h,x=-.081;break;case"catch":case"hold":g=.108,y=.301,p=0,x=0;break;case"throw":B=ft(0,.5,u),x=te(-.52,.607,B),g+=.319*B;break;case"dance":case"cheer":case"pump":f-=.079+.064*h,A=.062*h,m=.091*h,x=.158*h,y=-.226;break;case"win":g=.05,y=-.301,f+=.055*Z(u*gt),x=.14;break;case"surprise":g=-.103,y=-.051,f-=.065,x=.114;break;case"drink":y=-.35;break;case"flail":R=-.31,y=.16,f=1.24;break;case"idle":l&&(x=.246,d=.181,g=.162);break}o.girl&&(f=1.284+.009*h,d=.072,m*=.476,g*=.362),a.hip.position.set(A,f,E),a.hip.rotation.set(R,P,0,"YXZ"),a.body.rotation.set(g,x,m,"ZXY"),a.head.rotation.set(y-g*.418-.018*h,p-.649*x,b-m*.65,"YXZ");let Qt=(e+this.offset+10)%3.815;a.eyes.scale.y=l?1:1-.95*ft(0,.039,Qt)*(1-ft(.051,.109,Qt)),a.jaw.scale.y=Gt?1+Yt(Z(e*12))*.312:1,a.jaw.position.y=.205+(Gt?.006*Yt(Z(e*12)):0),a.tails.rotation.set(.219*Z(e*8)+.19,ct?.492:Z(e*4)*.216,.166*Ft(e*6));for(let dt of[-1,1]){let ee=a["arm"+dt],J=a["fore"+dt],nt=a["hand"+dt],St=a["thigh"+dt],Dt=a["shin"+dt],wt=a["foot"+dt],kt=dt*d-A,se=dt*(c||l?.12:.069),C=.141,tt=0,K=dt*.12,H=.159+.017*h,G=.185,et=-.413,$=-.108,pt=0;if((c||l)&&(H=.45,G=-.126,et=-.877,$=-.403),q){let z=vt*dt,it=e*ae*(rt?1.675:1.02),Y=Ht(0,Ft(it)*dt);se+=S*z,C+=N*Y**1.4,tt=(rt?.808:.374)*Y-.158*z,G=(rt?1.15:.584)*z+(rt?.425:.136),et=rt?-1.358:-.467,H=rt?.304:.146,$=-.152,l&&!rt&&(G=.421+.891*z,H=.59,et=-1.571+.306*z,$=.06)}else if(ct)se=dt*w-E,K=dt*.238+.489,G=dt<0?.581:-.355,H=(dt<0?1.102:1.025)+.081*h,et=-.637,$=.079,t==="skate"&&(G=dt*.51,H=.681,et=-.324),t==="guard"&&(G=-.337,H=.47,et=-1.64,$=-.31),t==="boardHit"&&(G=.671,et=-.869,H=1.356,$=.2),(t==="trick"||t==="tuck")&&(G=dt>0?-.461:.508,H=dt>0?.52:1.531,et=dt>0?-.735:-1.33,$=0),(t==="punch"||t==="punch2"||t==="staff"||t==="kick")&&(dt===(t==="punch2"?1:-1)?(G=te(.427,-1.2,B),H=te(.537,.87,B),pt=.434,et=-1.236+1.128*B,$=te(.163,.217,B),t==="staff"&&(H=.786+.678*B)):(G=.26,et=-1.608,H=.36,$=-.296)),dt>0&&I>0&&(se+=.944*I,kt+=.422*I,C+=1*I,tt=-.26*I);else switch(t){case"talk":dt<0&&(H=.732+.181*h,G=-.247,et=-1.19-.293*Z(e*4.8),$=-.3);break;case"point":dt<0&&(G=-1.58,H=.19,et=-.129,$=.068);break;case"catch":case"hold":G=-.597,H=.126,et=-1.16,$=-.431;break;case"throw":dt<0&&(G=te(-3.12,-1.133,B),H=.318,et=te(-1.233,-.04,B),$=0);break;case"show":dt<0&&(G=-.622,H=.732,et=-1.59,$=-.026);break;case"duck":case"lift":dt>0&&(G=-.423,H=.05,et=-.354-.622*(1-k),$=-.043);break;case"jump":case"leap":se=dt<0?.585:-.624,C+=(dt<0?.663:.54)*X,tt=dt>0?.882:.13,G=dt>0?-1.62:1.24,H=.49,et=dt>0?-.885:-.39,$=0;break;case"flail":H=2.314,G=-.33,et=-.688,C+=dt<0?.47:.22,se=dt*.465;break;case"down":case"fall":case"rise":dt<0&&t==="rise"?(G=-1.23+1.03*v,H=.148,et=-.285):(H=1.573*v+.167,G=.736*v,et=-.263);break;case"pump":case"win":case"cheer":case"dance":H=t==="pump"&&dt>0?.514:2.087+.341*Z(e*8+this.offset+dt*.6),G=dt*.237,et=-.68+.289*h,$=.672+.285*h;break;case"drink":case"smoke":dt<0&&(G=-.938,H=.129,et=-1.92,$=-.58);break;case"surprise":H=.549,et=-1.3,G=-.14;break}let Bt=Ht(.01,f-.06-C),Wt=Oi(kt*kt+Bt*Bt+se*se),T=Vr(-se,Oi(kt*kt+Bt*Bt)),_=Math.acos(Kt((Wt*Wt-.55**2-.535**2)/(2*.55*.535),-1,1)),F=T-Vr(.535*Z(_),.55+.535*Ft(_));if(v&&(F=te(F,dt<0?-.3:-.789,v),_=te(_,dt<0?.516:1.223,v),Bt=.66),t==="rise"){let z=ft(.72,.074,u),it=ft(.935,.006,u),Y=dt*.069+z*(dt>0?.924:.817),Tt=Ht(.038,f-.06-.146),ht=Math.acos(Kt((kt*kt+Tt*Tt+Y*Y-.55**2-.535**2)/(2*.55*.535),-1,1)),It=Vr(-Y,Oi(kt*kt+Tt*Tt))-Vr(.535*Z(ht),.55+.535*Ft(ht))-R,Et=ft(.001,.159,u);F=te(F,It,Et),_=te(_,ht,Et),Bt=te(Bt,Ht(.542,Tt),Et),tt=-R*Et-.041*z}St.rotation.set(F,0,Vr(kt,Bt),"ZXY"),Dt.rotation.x=_,wt.rotation.set(-F-_+tt,K,-St.rotation.z,"XYZ"),ee.rotation.set(G,pt,dt*H,"ZXY"),J.rotation.set(et,0,dt*$,"ZXY"),nt.rotation.set(0,.16*dt,0)}return a.gear.position.set(0,.556,-.688),a.gear.rotation.set(0,0,this.kind==="don"?-.807:0),st&&(a.gear.position.set(-.493,.672,.821),a.gear.rotation.set(gt*.5,-.659+B*2.694,-.127,"YXZ")),this.rig.updateMatrixWorld(!0),this}}});function Sx(){let s=We(89734);return zr(ii(2048,1024,(t,e,i)=>{function n(r,a,o){t.save(),t.translate(0,r);let c=[];for(let l=0;l<e;l++){let h=l*ae/e;c.push(123+33*Z(3*h+.7)+27*Ft(6*h+.1)+18*Z(9*h)+14*Ft(14*h)+5*Z(38*h)+s()*4)}t.fillStyle=a,t.beginPath(),t.moveTo(0,256);for(let l=0;l<e;l++)t.lineTo(l,c[l]);t.lineTo(e,256),t.fill();for(let l=0;l<1550;l++){let h=Math.floor(s()*e),u=c[h]+s()**.8*97+5;t.fillStyle=s()<.72?"#ffb46c":"#a4bbff",t.globalAlpha=.26+s()*.55,t.fillRect(h,u,1+o*s(),.75+s()*1.2)}t.restore()}n(0,"#4f4181",1),n(256,"#252555",2),t.save(),t.translate(0,512);for(let r=0;r<43;r++){let a=s()*e,o=46+s()*388,c=52+198*s(),l=8+26*s();for(let h=-1;h<=1;h++)for(let u=0;u<26;u++){let f=a+h*e+c*Z(31.41*r+u*32.173),d=o+l*.43*Z(u*58.253);t.fillStyle=u<9?"rgba(81,80,166,.115)":"rgba(102,92,171,.105)",t.beginPath(),t.ellipse(f,d,c*(.16+.37*Math.abs(Ft(u*2.6))),l*(.19+.612*Math.abs(Z(u*7.8))),-.036,0,ae),t.fill()}}t.restore()}),!0)}var wx,Tx,Zo,af=Be(()=>{Fi();$e();wx=`
 varying vec2 v;
 void main(){
  v=uv;gl_Position=vec4(position.xy,1.,1.);
 }`,Tx=`
uniform sampler2D city,atlas;
uniform float tim,aspect,mode,shift,horizon,span,offset,rush,zoom,pulse,tilt,night;
varying vec2 v;
float hsh(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(hsh(i),hsh(i+vec2(1,0)),u.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),u.x),u.y);
}
vec3 sky(vec2 p){
  float hh=max(p.y,0.);
  vec3 c=mix(mix(vec3(.75,.262,.491),vec3(.29,.21,.563),smoothstep(0.,.23,hh)),vec3(.017,.019,.115),smoothstep(.07,.54,hh));
  c+=vec3(.026,.039,.104)*sin(7.*p.x+shift*.21+1.);
  vec2 st=vec2(p.x*114.+shift*1.2,p.y*114.);
  float rt=hsh(floor(st));float pix=length(fract(st)-.5);
  c+=vec3(.67,.813,1.)*(1.-smoothstep(.026,.141,pix))*step(.968,rt)*(.6+.4*sin(4.*tim+rt*2600.));
  float md=length(p-vec2((mode<.5?.337:-.22)*aspect-.031*shift,.798-horizon));
  c+=vec3(.224,.447,.659)*exp(-11.*md)+vec3(.047,.192,.318)*exp(-3.8*md);
  c=mix(c,vec3(1.,.968,.833)+noise(p*104.)*.065,1.-smoothstep(.055,.058,md));
  vec4 clouds=texture2D(atlas,vec2(p.x*.409+shift*.032+tim*.001,.018+clamp(p.y*.824,0.,.468)));
  c=mix(c,clouds.rgb+(1.-smoothstep(0.,.39,hh))*vec3(.203,.014,.012),clouds.a*.58*(1.-smoothstep(.48,.561,hh)));
  float y=clamp(hh/.49,0.,.995)*.249;
  vec4 h1=texture2D(atlas,vec2(p.x*.359+shift*.135,.753+min(y,.242)));
  vec4 h2=texture2D(atlas,vec2(p.x*.387+shift*.274+.1,.506+clamp(hh/.386,0.,.993)*.237));
  c=mix(c,h1.rgb,h1.a*.92*(1.-smoothstep(.38,.464,hh)));c=mix(c,h2.rgb,h2.a*.98*(1.-smoothstep(.26,.372,hh)));
  return c;
}
vec4 cityTex(float x,float y){
 vec2 q=vec2(fract(x)*.962,clamp(y,.001,.998));
 // Use the unwrapped gradients across the seam so the skyline never
 // jumps to a blurred mip level when it repeats.
 vec2 rate=vec2(x*.962,q.y);
 vec2 gx=dFdx(rate),gy=dFdy(rate);
 vec4 b=textureGrad(city,q,gx,gy);
 if(q.x<.037){vec4 k=textureGrad(city,vec2(.962+q.x,q.y),gx,gy); b=mix(k,b,smoothstep(0.,.037,q.x));}
 b.a*=1.-step(.999,y);
 return b;
}
void main(){
 if(mode>3.5){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec2 center=vec2((v.x-.5)*aspect,v.y-.5);
 vec2 p=vec2(center.x, v.y-horizon+center.x*tilt);
 vec3 col;
 if(mode>1.5){
    vec2 uv=vec2(.5+center.x/2.3/zoom+shift,.5+center.y/zoom+offset);
    col=texture2D(city,clamp(uv,vec2(.001),vec2(.999))).rgb;
    if(mode>2.5){
      float st=.5+.5*sin(tim*3.);
      col=mix(col,vec3(.048,.012,.159),.1);
      col+=vec3(.057,.059,.104)*smoothstep(.62,1.,v.y);
      col+=vec3(.194,.013,.082)*st*max(0.,1.-8.*distance(uv,vec2(.51,.445)));
      col+=vec3(.23,.065,.164)*pulse;
    }else{
      float g=length((uv-vec2(.72,.415))*vec2(2.3,1.));
      col+=vec3(.42,.095,.6)*(.35+.21*sin(tim*4.))*exp(-6.*g);
    }
 }else{
    float x=p.x/span+.5+shift+offset;
    float h=3./span;
    if(p.y<0.){
      float dist=-p.y/max(horizon,.1);
      float y=dist*(mode>.5?.753:.54);
      float f=3.3/(.095+dist);
      vec2 uv=vec2(p.x*f+shift*8.+5.,f*.585-tim*.31);
      float ripple=noise(uv*vec2(.57,8.))-.5;
      float small=noise(uv*vec2(1.24,17.))-.5;
      float big=noise(uv*vec2(.32,2.7))-.5;
      float wave=.61*ripple+.33*small+.076*big;
      float sx=x+wave*(.005+.082*dist)+big*.011;
      float sy=abs(y*h+(.023+.21*dist)*wave);
      vec3 c1=cityTex(sx,sy).rgb;
      vec3 c2=cityTex(sx+.001,sy*.71).rgb;
      vec3 c3=cityTex(sx-.004,sy*.47).rgb;
      vec3 ref=(c1*.47+c2*.375+c3*.245);
      vec3 base=mix(vec3(.078,.216,.371),vec3(.011,.05,.174),dist);
      float k=clamp((wave+.38)*2.1,0.,1.);
      col=base*.51+ref*vec3(.88,.866,1.)*(.35+1.1*k)*(.97-.49*dist);
      col+=pow(ref,vec3(2.4))*(.65+rush*.57);
      float lines=smoothstep(.233,.423,wave);
      col+=vec3(.174,.346,.48)*lines*(.591+dist);
      col+=vec3(.06,.143,.18)*pow(max(0.,.98-dist),12.);
      float line=sin((dist+.272)*437.);
      col+=rush*vec3(.095,.109,.239)*lines*(.26+.74*line);
      if(mode>.5){
        float depth=smoothstep(-.05,.64,dist);
        col=mix(col,vec3(.028,.065,.243)+vec3(.059,.104,.232)*(.41+.62*k),.196+.477*depth);
        col+=vec3(.09,.182,.25)*lines;
      }
    }else{
      col=sky(p);
      vec4 bg=cityTex(x,p.y*h);
      vec3 b=bg.rgb;
      if(mode>.5){
        b*=vec3(.95,.919,1.047);
        b+=b*max(b.r,max(b.g,b.b))*vec3(.29,.129,.398);
        b+=vec3(.006,.019,.108)*(.37+.26*sin(tim*3.));
      }else{b=mix(b,vec3(.136,.176,.416),.127);b+=b*vec3(.147,.142,.025);}
      col=mix(col,b,bg.a);
      col+=vec3(.211,.154,.322)*exp(-15.*p.y)*(.53+.28*sin(9.*x+tim));
      col+=vec3(.046,.121,.232)*exp(-8.*p.y)*rush;
      if(mode>.5)col=mix(col,vec3(.065,.056,.204),.09+.25*(1.-smoothstep(.01,.265,p.y)));
    }
 }
 col*=1.-(.11+.51*night)*smoothstep(.15,.73,length(v-.5));
 gl_FragColor=vec4(col,1.);
}`,Zo=class{constructor(t){let e=new Ir;this.tex={},this.ready=Promise.all(["steel","neon","hideout","club"].map(i=>new Promise((n,r)=>{let a=e.load("./art/"+i+".webp",n,void 0,r);a.anisotropy=4,this.tex[i]=a}))),this.u={...bn,atlas:{value:Sx()},city:{value:this.tex.steel}};for(let i of["aspect","mode","shift","horizon","span","offset","rush","zoom","pulse","tilt","night"])this.u[i]={value:0};this.plane=new Pe(new mi(2,2),new Ne({uniforms:this.u,vertexShader:wx,fragmentShader:Tx,depthTest:!1,depthWrite:!1})),this.plane.frustumCulled=!1,this.plane.renderOrder=-1e3,t.add(this.plane)}set(t,e,{shift:i=0,horizon:n=.425,span:r=1.65,offset:a=0,rush:o=0,zoom:c=1,pulse:l=0,tilt:h=0,night:u=0}={}){let f=["steel","neon","hideout","club","black"].indexOf(t);for(let[d,g]of Object.entries({mode:f,shift:i,horizon:n,span:r,offset:a,rush:o,zoom:c,pulse:l,tilt:h,night:u,aspect:e}))this.u[d].value=g;this.u.city.value=this.tex[t]||this.tex.steel,this.u.neon.value=f===1||f===3?1:0,this.u.party.value=f===3?1:0}}});var Oc,of,Jo,lf=Be(()=>{$e();Oc=["card","city","help","go","ride","chase","gift","win","cheer","skate"],of={city:.43,chase:.44,skate:.43},Jo=class{constructor(){this.mediaMode=!(window.AudioContext||window.webkitAudioContext),this.media={},this.waiting=new Set,this.raw={},this.buffers={},this.playing=null,this.muted=!1,this.generation=0,this.mediaMode||(this.fetches=Oc.map(t=>this.raw[t]=fetch("./sound/"+t+".mp3").then(e=>{if(!e.ok)throw Error(t);return e.arrayBuffer()}).catch(()=>null)))}playFile(t,e,i=!1,n=1){let r=this.media[t];if(!r)return null;r.loop=i,r.muted=this.muted;try{r.volume=Kt(e*.84),r.currentTime=0,r.playbackRate=n}catch{}return r.play()?.catch(()=>{}),r}async unlock(){if(this.mediaMode){if(!window.Audio||this.media.card)return;for(let t of Oc){let e=this.media[t]=new Audio("./sound/"+t+".mp3");e.preload="auto",e.load()}return}if(this.ac){this.ac.state!=="running"&&this.ac.resume().catch(()=>{});return}try{let t=this.ac=new(window.AudioContext||window.webkitAudioContext);this.out=t.createGain(),this.out.gain.value=.83;let e=t.createDynamicsCompressor();e.threshold.value=-6,e.knee.value=7,e.ratio.value=4,this.out.connect(e),e.connect(t.destination),this.musicGain=t.createGain(),this.musicGain.connect(this.out);let i=t.createBufferSource();i.buffer=t.createBuffer(1,32,t.sampleRate),i.connect(this.out),i.start(0),t.resume().catch(()=>{}),this.noiseBuf=t.createBuffer(1,t.sampleRate,t.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.decoded=Promise.all(Oc.map(async r=>{try{let a=await this.raw[r];a&&(this.buffers[r]=await t.decodeAudioData(a))}catch{}}))}catch{}}pause(t){if(this.mediaMode)for(let e of Object.values(this.media))t&&!e.paused?(this.waiting.add(e),e.pause()):!t&&this.waiting.delete(e)&&e.play()?.catch(()=>{});else this.ac&&(t?this.ac.suspend().catch(()=>{}):this.ac.resume().catch(()=>{}))}mute(){this.muted=!this.muted;for(let t of Object.values(this.media))t.muted=this.muted;return this.ac&&this.out.gain.setTargetAtTime(this.muted?0:.83,this.ac.currentTime,.03),this.muted||this.unlock(),this.muted}async sample(t,e=1,i=1){if(this.testing)return;if(this.mediaMode){this.playFile(t,e,!1,i);return}let n=this.ac;if(!n)return;let r=this.generation,a=0;for(;!this.buffers[t]&&a++<31;)await new Promise(l=>setTimeout(l,27));if(r!==this.generation||!this.buffers[t])return;let o=n.createBufferSource(),c=n.createGain();if(o.buffer=this.buffers[t],o.playbackRate.value=i,c.gain.value=e,o.connect(c),c.connect(this.out),o.start(),t!=="cheer"){let l=this.musicGain.gain,h=n.currentTime;l.cancelScheduledValues(h),l.setTargetAtTime(.34,h,.066),l.setTargetAtTime(1,h+o.buffer.duration/i-.18,.21)}}music(t,e=.62){if(this.testing||this.current===t)return;if(this.mediaMode){this.playing?.pause(),this.current=t,this.playing=t?this.playFile(t,of[t]*.77,!0):null;return}if(!this.ac)return;this.current=t,this.generation++;let i=this.ac,n=i.currentTime;if(this.playing){let{s:o,g:c}=this.playing;c.gain.cancelScheduledValues(n),c.gain.setTargetAtTime(0,n,e/4+.004),o.stop(n+e+.01),this.playing=null}if(!t)return;if(!this.buffers[t]){let o=this.generation;this.decoded?.then(()=>{o===this.generation&&this.buffers[t]&&(this.current=null,this.music(t,e))});return}let r=i.createGain(),a=i.createBufferSource();a.buffer=this.buffers[t],a.loop=!0,a.connect(r),r.connect(this.musicGain),r.gain.value=.001,r.gain.setTargetAtTime(of[t],n,e*.28+.001),a.start(),this.playing={s:a,g:r}}tone(t,e,i,n,r="triangle",a=0,o=.006){let c=this.ac;if(!c||this.muted||this.testing)return;let l=c.currentTime+a,h=r==="noise",u=h?c.createBufferSource():c.createOscillator(),f=c.createGain(),d;if(h){u.buffer=this.noiseBuf,u.loop=!0;let g=c.createBiquadFilter();g.type="bandpass",g.Q.value=.88,d=g.frequency,u.connect(g),g.connect(f)}else u.type=r,d=u.frequency,u.connect(f);d.setValueAtTime(t,l),d.exponentialRampToValueAtTime(e,l+i),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(n,l+o),f.gain.exponentialRampToValueAtTime(1e-4,l+i),f.connect(this.out),u.start(l),u.stop(l+i+.012)}fx(t,e=1){let i=(n,r,a,o,c,l,h)=>this.tone(n,r,a,o*e,c,l,h);switch(t){case"start":i(502,1024,.145,.159,"square"),i(1194,2298,.285,.116,"square",.093);break;case"step":i(610,193,.11,.105,"noise"),i(133,61,.083,.099);break;case"go":i(824,828,.078,.11,"square"),i(1278,1282,.145,.105,"square",.089);break;case"hit":i(947,113,.192,.325,"noise"),i(255,47,.226,.523,"sine"),i(182,80,.152,.136,"sawtooth");break;case"strike":i(470,4730,.225,.291,"noise",0,.051),i(251,81,.14,.166,"sawtooth");break;case"jump":i(229,622,.34,.22,"triangle"),i(290,3210,.275,.138,"noise");break;case"splash":i(3500,492,.54,.359,"noise"),i(160,90,.161,.23);break;case"bot":i(1431,525,.21,.119,"square"),i(2824,431,.33,.215,"noise"),i(916,247,.294,.128,"square",.082);break;case"rift":i(180,2150,1.3,.18,"sawtooth",0,.282),i(86,571,.86,.369,"sine",0,.336),i(240,6712,1.22,.348,"noise",0,.32);break;case"warp":i(79,48,.632,.522,"sine"),i(4117,326,.77,.626,"noise"),i(1328,129,.672,.139,"square");break;case"engine":i(85,425,.749,.199,"sawtooth",0,.108),i(216,3442,.755,.384,"noise",0,.121);break;case"spark":i(1574,1591,.26,.126,"sine"),i(2593,2784,.36,.098,"sine",.101);break;case"skate":i(264,323,.14,.173,"noise"),i(429,160,.096,.103);break;case"land":i(234,72,.204,.421,"triangle"),i(2231,221,.216,.332,"noise");break;case"spin":for(let n=0;n<4;n++)i(210+n*160,678+n*208,.174,.158,"triangle",n*.093);break;case"warn":i(356,156,.24,.138,"square"),i(356,156,.24,.1,"square",.214);break}}}});var Lt,$o,zs=Be(()=>{$e();Lt=s=>document.getElementById(s),$o=class{constructor(t){this.game=t,this.stick=Lt("stick"),this.keys=new Set,this.active={},this.joy=null,this.reset();for(let[e,i]of[["pointerdown",n=>this.down(n)],["pointermove",n=>this.move(n)],["pointerup",n=>this.up(n)],["pointercancel",n=>this.up(n)],["lostpointercapture",n=>this.up(n)]])Lt("stage").addEventListener(e,i,{passive:!1});window.addEventListener("blur",()=>this.reset()),window.addEventListener("keydown",e=>this.keydown(e)),window.addEventListener("keyup",e=>{this.keys.delete(e.code),this.buttons()}),window.addEventListener("contextmenu",e=>e.preventDefault());for(let e of["sound","reset"])Lt(e).addEventListener("click",i=>{if(i.stopPropagation(),!t.paused)if(e==="sound"){let n=t.audio.mute();Lt(e).classList.toggle("onmute",n),Lt(e).setAttribute("aria-label",n?"Unmute sound":"Mute sound")}else t.resetGame()})}get x(){return Kt(this.dx+(this.keys.has("ArrowRight")||this.keys.has("KeyD")?1:0)-(this.keys.has("ArrowLeft")||this.keys.has("KeyA")?1:0),-1,1)}get z(){return Kt(this.dy+(this.keys.has("ArrowDown")||this.keys.has("KeyS")?1:0)-(this.keys.has("ArrowUp")||this.keys.has("KeyW")?1:0),-1,1)}get attacking(){return this.keys.has("KeyX")||this.keys.has("KeyJ")||Object.values(this.active).includes("attack")}reset(){this.keys.clear(),this.active={},this.jump=this.attack=this.trick=!1,this.dx=this.dy=0,this.joy=null,this.clearStick(),this.buttons()}clearStick(){this.stick.style.transform="",Lt("knob").style.transform="",this.dx=this.dy=0}buttons(){Lt("attack").classList.toggle("pressed",this.attacking),Lt("jump").classList.toggle("pressed",Object.values(this.active).includes("jump")||this.keys.has("Space")||this.keys.has("KeyZ")||this.keys.has("KeyK"))}keydown(t){if(!(this.game.paused||t.ctrlKey||t.altKey||t.metaKey)&&["Enter","Space","KeyZ","KeyX","KeyJ","KeyK","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyA","KeyS","KeyD","KeyW","KeyR"].includes(t.code)&&(t.preventDefault(),!(t.repeat||this.keys.has(t.code)))){if(this.game.audio.unlock(),this.game.part==="title"){this.game.start();return}if(this.game.part==="end"){t.code==="KeyR"?this.game.resetGame():this.trick=!0;return}this.keys.add(t.code),["Space","KeyZ","KeyK"].includes(t.code)&&(this.jump=!0),["KeyX","KeyJ"].includes(t.code)&&(this.attack=!0),this.buttons()}}down(t){let e=this.game;if(e.paused||t.button>0||t.target.closest("#reset,#sound,#failure"))return;if(t.preventDefault(),e.audio.unlock(),e.part==="title"){e.start();return}if(e.part==="end"){this.trick=!0;return}if(!e.pads)return;let i=t.target.closest("button");if(i&&e.pads===2)this[i.id]=!0,this.active[t.pointerId]=i.id,this.buttons();else if(t.clientX<=innerWidth*.54&&this.joy===null){this.joy=t.pointerId,this.active[this.joy]="joystick";let n=this.stick.getBoundingClientRect();if(this.ox=n.x+n.width*.5,this.oy=n.y+n.height*.5,this.range=n.width*.307,Math.hypot(t.clientX-this.ox,t.clientY-this.oy)>n.width*.64){let a=t.clientX-this.ox,o=t.clientY-this.oy;this.ox=t.clientX,this.oy=t.clientY,this.stick.style.transform="translate("+a+"px,"+o+"px)"}this.move(t)}else e.pads===1&&t.clientX>innerWidth*.54?(this.active[t.pointerId]="right",this.keys.add("ArrowRight")):e.pads===2&&t.clientX>innerWidth*.54&&(this.attack=!0,this.active[t.pointerId]="attack",this.buttons());try{Lt("stage").setPointerCapture(t.pointerId)}catch{}}move(t){if(this.joy!==t.pointerId)return;t.preventDefault();let e=t.clientX-this.ox,i=t.clientY-this.oy,n=Math.hypot(e,i),r=Math.min(n,this.range),a=n>.128*this.range?Math.min(1,n/this.range*1.5):0;this.dx=a*e/(n||1),this.dy=a*i/(n||1),Lt("knob").style.transform="translate("+e*r/(n||1)+"px,"+i*r/(n||1)+"px)"}up(t){if(!this.active[t.pointerId])return;let e=this.active[t.pointerId];delete this.active[t.pointerId],this.buttons(),e==="joystick"&&(this.joy=null,this.clearStick()),e==="right"&&!Object.values(this.active).includes("right")&&this.keys.delete("ArrowRight")}drain(){this.jump=this.attack=this.trick=!1}}});function Ex(s,t){let e=We(84598),i=ii(1024,768,(a,o,c)=>{a.fillStyle="#343854",a.fillRect(0,0,o,c);for(let l=0;l<7e4;l++)a.fillStyle=e()>.62?"#8b98bb3e":"#1315354c",a.fillRect(e()*o,e()*c,1+2*e(),1+1.7*e());for(let l=0;l<70;l++){let h=e()*o,u=e()*c;a.beginPath(),a.moveTo(h,u);for(let f=0;f<15;f++)h+=e()*13,u+=e()*13-6,a.lineTo(h,u);a.strokeStyle="#1e203876",a.lineWidth=1.2,a.stroke()}for(let l=0;l<3;l++)a.fillStyle="#dbcfaf",a.fillRect(341*l+40,595,181,8),a.fillStyle="#181829",a.fillRect(341*l,0,3,c),a.fillStyle="#4c5272",a.fillRect(341*l+3,0,3,c);a.fillStyle="#f2a11c",a.fillRect(0,134,o,6),a.fillRect(0,147,o,6),a.fillStyle="#8d9dc8",a.fillRect(0,86,o,6),a.fillStyle="#111634",a.fillRect(0,74,o,4);for(let l=0;l<2300;l++)a.fillStyle="#34334999",a.fillRect(e()*o,e()*c,2+e()*6,2+e()*4);a.fillStyle="#3f4862",a.fillRect(0,0,o,73);for(let l=0;l<11;l++)a.fillStyle="#22273b",a.fillRect(l*93,0,3,72),a.fillStyle="#7a8195",a.fillRect(l*93+3,0,2,72);a.save(),a.translate(635,482),a.scale(1,.94);for(let[l,h]of[[48,"#11162a"],[45,"#74789a"],[41,"#27283b"],[36,"#535678"],[31,"#222646"]])a.beginPath(),a.arc(0,0,l,0,ae),a.fillStyle=h,a.fill();a.rotate(.72);for(let l=-2;l<=2;l++){a.fillStyle="#505663";let h=Math.sqrt(27**2-(l*10)**2);a.fillRect(l*10-2,-h,4,h*2)}a.restore()}),n=new Ne({uniforms:{...bn,road:{value:zr(i,!0)}},vertexShader:"varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:`
 varying vec3 wp;uniform sampler2D road;uniform float tim;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.00584))));}
 void main(){
   vec2 uv=vec2(wp.x/14.,1.-(wp.z+3.55)/10.5);
   vec3 albedo=texture2D(road,uv).rgb;
   float x=wp.x;float z=wp.z+3.5;
   float nearLamp=(fract((x-2.)/10.)-.5)*10.;
   float d=length(vec2(nearLamp,z-.65));
   float gloss=hash(floor(vec2(x*34.,z*134.)));
   float wav=gloss-.5+.28*sin(17.*x+z*14.)+.2*sin(z*82.);
   float hot=abs(nearLamp+wav*z*.084);
   vec3 c=albedo*vec3(.545,.658,.862);
   c+=vec3(.135,.164,.28)*pow(max(.02,1.-z/8.),2.);
   c+=albedo*vec3(1.11,.493,.14)*exp(-.54*d);
   c+=vec3(1.,.544,.159)*exp(-hot*6.)*.62*(.56+gloss)*exp(-.22*z);
   c+=vec3(.11,.289,.471)*exp(-3.9*abs(abs(nearLamp+wav*.326)-2.47))*(.53+gloss)*exp(-.192*z);
   c+=vec3(.092,.104,.256)*exp(-1.17*abs(abs(nearLamp)-3.29))*.37;
   c*=1.-.26*smoothstep(4.4,7.7,z);
   gl_FragColor=vec4(c,1.);
 }`}),r=new Pe(new mi(t,11),n);r.rotation.x=-gt/2,r.position.set(t*.5-16,0,1.95),s.add(r)}function cf(s){let t=new we,e=1848667,i=3564698,n=6915759,r=1320772;Ex(s,98);for(let o=-1;o<3;o++){let c=o*32-7,l=f=>3.01+3.23*4*f*(1-f),h=f=>2.912-2.81*4*f*(1-f);for(let f=0;f<16;f++){let d=c+f*2,g=l(f/16),x=l((f+1)/16),m=h(f/16),p=h((f+1)/16);for(let[y,b,v]of[[g,x,.327],[m,p,.232]]){t.beam(e,[d,y,-3.544],[d+2,b,-3.544],v,.27).beam(i,[d,y+.073,-3.38],[d+2,b+.073,-3.38],v*.52,.082).beam(n,[d,y+v*.5,-3.32],[d+2,b+v*.5,-3.32],.026,.078).beam(r,[d,y-v*.45,-3.334],[d+2,b-v*.45,-3.334],.065,.084),t.box(1520985,d,y,-3.301,.213,v+.06,.068);for(let A of[-1,1])t.ball(n,d+.059*A,y+.056*A,-3.251,.031,.032,.032,null,6,4)}f%2===0&&(t.box(e,d,(m+g)/2,-3.58,.098,g-m,.23),t.box(n,d-.041,(m+g)/2,-3.441,.016,g-m,.017),f!==14&&(t.beam(2639213,[d,m,-3.7],[d+4,l((f+2)/16),-3.7],.065,.071),t.beam(2637159,[d,g,-3.699],[d+4,h((f+2)/16),-3.699],.065,.071)))}let u=16760925;t.box(5716305,c,2.17,-3.384,1.09,4.34,.708),t.box(11826486,c,2.553,-3.072,.991,5.106,.288);for(let f of[-1,1])t.box(u,c+.353*f,2.38,-2.864,.114,4.38,.249),t.box(6373456,c+.18*f,2.158,-2.919,.106,3.907,.045);for(let[f,d]of[[.378,1.4],[3.54,1.154],[4.1,1.24],[4.41,1.36],[4.61,1.126]])t.box(u,c,f,-3.139,d,.148,.868);t.cyl(14589765,c,4.936,-3.104,.145,.527,.623,null,6),t.ball(5680307,c,5.221,-3.104,.202,.256,.202)}t.box(2105911,26,.094,-3.163,92,.191,.531),t.box(11644860,26,.198,-3.136,92,.041,.562);for(let o=0;o<2;o++)t.box(3753579,26,.33+.58*o,-3.12,92,.082,.153),t.box(11648981,26,.374+.58*o,-3.112,92,.026,.16);for(let o=-36;o<144;o++)t.box(o%6?4543606:8555951,o*.5,.581,-3.123,o%6?.038:.09,.713,.129);for(let o=-1;o<7;o++){let c=7+10*o,l=-2.884;t.cyl(r,c,2.24,l,.052,4.38,.092),t.cyl(4743308,c,.652,l,.142,1.1,.18);for(let h of[.16,1.1,1.24,3.75,4.04])t.cyl(10713161,c,h,l,.176,.091,.178,null,10);t.cyl(4078933,c,4.141,l,.236,.174,.153),t.coat(1).cyl(16774844,c,4.47,l,.221,.55,.193,null,8),t.coat(0).cyl(3748680,c,4.83,l,.129,.201,.336,null,8),t.ball(8939080,c,4.997,l,.079);for(let h of[-1,1])t.span(r,[c+.16*h,4.164,l+.19],[c+.213*h,4.734,l+.19],.023);Ee(s,xe,c,4.489,l+.32,2.72,2.72,16750144,.57),Ee(s,xe,c,4.47,l+.35,1.23,1.49,16766055,.52)}t.finish(s);let a=Ei(ii(800,164,(o,c,l)=>{o.fillStyle="#081425",o.fillRect(0,0,c,l),o.strokeStyle="#fff4c7",o.fillStyle="#144950",o.lineWidth=7,o.beginPath(),o.roundRect(7,7,c-14,l-14,14),o.fill(),o.stroke(),o.fillStyle="#ffcd40",o.fillRect(15,15,111,134),o.fillStyle="#191832",o.textAlign="center",o.font="italic 800 65px Barlow",o.fillText("PGH",66,104),o.fillStyle="#fffdf1",o.font="italic 800 81px Barlow",o.fillText("SMITHFIELD ST BRIDGE",459,111)}));for(let o of[5.672,27.13])vi(s,a,3.064,.632,o,1.32,-2.96)}var Ax,Vs,Bc=Be(()=>{Fi();$e();Ax=`
 varying vec2 v;uniform float tim;
 float hash(float x){return fract(sin(x*127.1)*3912.125);}
 void main(){
   vec2 p=(v-.5)*2.;float r=length(p);
   float a=atan(p.y,p.x);
   float b=a*.95+tim*2.3-r*3.6;
   float th=.688+.009*sin(a*11.-tim*3.)+.006*cos(23.*a+3.*tim);
   float arc=abs(r-th);
   float wave=sin(7.*a+22.*r+tim*5.)*.5+.5;
   float z=(.5+.5*sin(a*4.+26.*r+tim*6.8));
   float spiral=pow(z,9.)*(1.-smoothstep(.467,.68,r));
   float band=exp(-arc*14.);
   float edge=exp(-arc*72.);
   float ticks=step(.87,fract((a+tim*.27)*9.55))*smoothstep(.77,.778,r)*(1.-smoothstep(.8,.813,r));
   float rays=hash(floor(80.*a+tim*5.));
   vec3 c=vec3(.044,.012,.264)+vec3(.119,.113,.464)*(sin(3.*b)*.42+.66);
   c+=vec3(.065,.172,.324)*wave+vec3(.19,.38,.59)*spiral;
   c+=vec3(.021,.613,.962)*band*1.45+vec3(.83,1.,1.)*edge;
   c+=vec3(.16,.7,1.)*(ticks+step(.36,sin(6.*a+tim*6.))*exp(-abs(.751-r)*162.)+exp(-abs(.637-r)*112.));
   c+=vec3(.072,.22,.41)*rays*exp(-abs(r-.706)*7.);
   c+=vec3(.67,.93,1.)*exp(-r*12.);
   float alpha=1.-smoothstep(.726,.984,r)+ticks;
   gl_FragColor=vec4(c,clamp(alpha,0.,1.));
 }`,Vs=class{constructor(t){this.group=Te(t),this.disc=new Pe(new mi(6.32,6.32),new Ne({uniforms:{...bn},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Ax,transparent:!0,depthWrite:!1,side:ei})),this.group.add(this.disc),this.disc.position.y=2.247,this.disc.rotation.y=-.328,this.disc.renderOrder=1,this.light=Ee(this.group,xe,0,2.3,.29,7,7,49151,.335),this.base=vi(this.group,xe,6.9,4.4,0,.042,0,.834,{color:1958655,blending:Qi}),this.base.rotation.x=-gt/2}at(t,e,i,n,r=1){this.group.position.set(t,e+(1-r)*2,i),this.group.scale.setScalar(Math.max(1e-4,r)),this.group.visible=r>.005,this.disc.position.y=2.247+.056*Z(n*3),this.light.material.opacity=.323+.072*Z(n*8)}}});function Rx(s){let t=s==="jordan",e=s==="don",i=!t&&!e,n=t?59647:e?12616959:16726381,r=t?16754702:e?8863731:2651379,a=new we(.009);a.box(Cx,0,-.153,0,2.39,.226,.836,null,.086).box(Hc,0,-.083,0,2.566,.11,.931,null,.045);for(let o of[-1,1])a.box(r,o*.834,-.036,0,1.074,.145,1.014,[0,0,o*.043],.071),a.box(1909317,0,.006,o*.426,.711,.108,.081,null,.029),a.coat(1,.002).box(n,.062,-.17,o*.477,2.012,.069,.036,null,.015),a.coat(0,.006).box(Ko,-1.049,.022,o*.443,.437,.147,.138,[0,0,-.177],.04),a.box(r,-1.19,-.039,o*.405,.351,.35,.202,[0,.16*o,-.29],.062),a.cyl(Hc,-1.214,-.142,o*.282,.159,.211,.157,[0,0,gt/2],12),a.coat(1,.001).cyl(n,-1.339,-.142,o*.282,.127,.054,.131,[0,0,gt/2],12),a.coat(0,.011);a.box(5658997,0,-.022,0,.667,.094,.769,null,.03);for(let o=-3;o<4;o++)a.box(3093845,o*.078,.029,0,.026,.013,.737);if(a.box(r,1.325,.009,0,.253,.16,.934,[0,0,.263],.076),a.coat(.62,.004).box(n,1.446,.034,0,.052,.048,.755,[0,0,.236]),i){a.cyl(kc,1.026,.081,0,.157,.025,.16,[0,0,.041],15,.698),a.cyl(kc,.924,.08,.022,.113,.025,.11,null,12,.693);for(let o=0;o<5;o++)a.cyl(kc,1.216-.018*Yt(o-2),.093,(o-2)*.084,.048-o*.003,.018,.049-o*.003,null,7)}else for(let o=0;o<3;o++)for(let c of[-1,1])a.box(16777171,.822+.169*o,.109,c*.161,.075,.017,.37,[0,.551*c,.05]);return a.bake()}function tl(s){let t=new we,e=Te(s);t.box(1774642,0,-.038,0,2.247,.095,.646,null,.043),t.box(16438117,0,-.098,0,2.286,.061,.638,null,.026),t.box(9317616,0,-.144,0,2.22,.065,.659,null,.029);for(let i of[-1,1]){t.box(16762920,i*1.18,.006,0,.455,.109,.664,[0,0,.251*i],.054),t.box(1774642,i*1.197,.052,0,.447,.059,.67,[0,0,.251*i],.025),t.box(10266312,i*.793,-.19,0,.173,.146,.337),t.cyl(6383223,i*.784,-.265,0,.048,.746,.046,[gt/2,0,0]);for(let n of[-1,1])t.cyl(16769932,i*.784,-.266,n*.331,.147,.142,.147,[gt/2,0,0]),t.cyl(2629687,i*.784,-.266,n*.416,.081,.042,.081,[gt/2,0,0]),t.cyl(14937593,i*.784,-.266,n*.441,.028,.021,.028,[gt/2,0,0])}for(let i=-2;i<=2;i++)t.box(16576548,i*.178,-.175,0,.082,.012,.574,[0,-.29,0]);return t.finish(e),e}function hf(s){let t=[];for(let e=0;e<4;e++){let i=Te(s.stage),n=new we,r=[3730431,16731029,16761393,2555891][e];if(e%2===0){for(let l of[-.78,.78])n.box(1120568,l,2.17,0,.447,5.848,1.19),n.box(5659766,l,2.598,.478,.18,5.278,.281),n.coat(1).box(r,l,2.591,.643,.066,5.248,.069),n.coat(0);n.box(2699599,0,.152,.02,2.608,1.083,1.39),n.box(1123159,0,5.754,-.44,3.649,1.132,2.23),n.box(1585238,0,7.208,-.73,11.628,2.169,2.899),n.coat(1).box(r,0,6.368,.741,11.624,.061,.08).box(r,0,.539,.742,2.614,.071,.054).coat(0);for(let l=0;l<4;l++)n.beam(6181472,[-.678,1+l,.366],[.678,2+l,.361],.14,.149)}else n.box(Ko,0,1.338,0,.2,3.612,.24),n.box(13901135,0,.109,0,.563,.433,.579),n.coat(1).box(r,0,.721,0,.128,.777,.317),n.coat(0);n.finish(i);let a=Ei(ii(384,176,(l,h,u)=>{let f="#"+r.toString(16).padStart(6,"0");l.fillStyle="#0e0b2a",l.fillRect(0,0,h,u),l.strokeStyle=f,l.lineWidth=7,l.strokeRect(8,8,h-16,u-16),l.fillStyle=f,l.textAlign="center",l.font="134px Bang",l.shadowColor=f,l.shadowBlur=14,l.fillText(["412","\u203A\u203A\u203A","PGH","\u203A\u203A\u203A"][e],186,137)})),o=e%2?1.99:3.731;vi(i,a,2.994,1.373,0,o,.721),Ee(i,xe,0,o,.854,4.048,2.584,r,.283);let c=Ee(i,xe,0,-.377,1.564,1.397,2.76,r,.618);t.push([i,c])}return(e,i)=>{for(let n=0;n<t.length;n++){let[r,a]=t[n],o=(n*14.616+69-e%58.464)%58.464;r.position.set(o-27.1,.1,n%2?-5.34:-8.215),r.visible=Yt(r.position.x)<19,a.scale.y=3+.22*Z(i*17+n)}}}var Hc,Cx,Ko,kc,zc,Gc,sn,Vc,Qo,el=Be(()=>{Fi();$e();Sn();Hc=10726848,Cx=1644851,Ko=1053475,kc=16765232,zc=new Map;Gc=class{constructor(t,e,i=1){this.obj=Te(t),zc.has(e)||zc.set(e,Rx(e)),this.core=ks(zc.get(e)),this.core.userData.keep=!0,this.obj.add(this.core),this.obj.scale.setScalar(i),this.jet=e==="jordan"?64255:e==="don"?11492351:16723560,this.trail=Ee(this.obj,xe,-1.49,-.139,0,2.59,.548,this.jet,1.34),this.fire=Ee(this.obj,xe,-1.55,-.132,-.036,2.813,.165,16055807,.947),this.splash=vi(t,xe,3.65,1.685,0,.01,0,.774,{color:this.jet,blending:Qi}),this.splash.rotation.x=-gt/2,this.mirror=Ee(t,xe,0,-.288,0,1.41,1.51,this.jet,.39),this.shadow=Mn(t,2.88,.98),this.scale=i}visible(t){this.obj.visible=this.splash.visible=this.shadow.visible=this.mirror.visible=t}at(t,e,i,n,r,a=.048,o=!0,c=1){this.obj.position.set(t,e,i),this.obj.rotation.set(.019*Z(r*7.84),n<0?gt-.078:-.084,a,"YXZ"),this.trail.scale.x=c*(3.41+.558*Z(r*47)),this.fire.scale.x=c*(2.746+.39*Ft(r*34)),this.trail.scale.y=.696,this.splash.position.set(t-.153*n,.023,i),this.splash.material.opacity=1.08*c,this.shadow.position.set(t,.01,i),this.shadow.material.opacity=.91/Ht(1,e+.44),this.mirror.visible=o&&this.obj.visible,this.mirror.position.set(t,-.23,i+.219),this.mirror.scale.x=1.896+.663*Z(r*22)}wake(t,e,i=1){let n=this.obj.position;if(!this.obj.visible)return;let r=t.effects.rng,a=Rt(n.x-1.26*e,n.y-.155,n.z+.155);t.effects.trace(a,"#ebfcff",.683,e),a.y-=.054,t.effects.trace(a,"#6af2ff",1,e),n.y<1.33&&t.effects.burst(Rt(n.x-.859*e,.104,n.z+.161),i,["#adfaff","#ffffff","#75dfff"],2.47,"jet",{x:-8.22*e,y:1.068,g:15.1,size:.077,life:.313})}},sn=class{constructor(t,e,i=1){this.g=t,this.actor=new Oe(t.stage,e,i),this.b=new Gc(t.stage,e,i),this.actor.shadow.visible=!1,this.phase=0,this.dir=1,this.kind=e,this.scale=i,this.alive=!0}visible(t){this.actor.visible=t,this.b.visible(t)}at(t,e,i,n,r,a,o=0,c=0,l=0){let h=this.actor;this.x=t,this.y=i,this.z=e,this.dir=n;let u=i+.612+.053*Z(5.45*a+this.phase);return this.b.at(t,u,e,n,a,c+.041+.018*Z(a*5.92)),h.at(t,u+.03,e,n*(.439+(r==="punch"||r==="punch2"?.119:0)),0).pose(r,a,o,l),h.anchor.rotation.z=n*c*.52,this}},Vc=null,Qo=class{constructor(t){this.g=t;let e=this.obj=Te(t.stage);if(!Vc){let i=new we(.011);i.coat(-.7,.012).ball(5132648,0,0,0,.559,.422,.41),i.coat(0,.009).ball(12306897,0,.174,0,.533,.297,.426),i.coat(-.7,.01).ball(Ko,0,.031,.209,.497,.272,.251),i.coat(.96,.003).ball(16720719,0,.045,.419,.247,.119,.069),i.coat(1,0).ball(16775829,0,.047,.466,.089,.071,.061),i.coat(0,.015).cyl(3158866,0,-.388,0,.326,.228,.231),i.coat(1,.002).cyl(16737032,0,-.526,0,.194,.071,.21);for(let n of[-1,1])i.coat(-.23,.011).box(16751641,n*.519,.018,-.008,.262,.409,.415,[0,0,-n*.143],.056),i.span(Ko,[n*.61,.181,0],[n*.831,.489,-.077],.083,.034),i.coat(1,0).ball(16733501,n*.831,.492,-.077,.057),i.coat(-.25,.008).span(Hc,[n*.4,-.102,.114],[n*.61,-.387,.191],.068,.082),i.cyl(4341855,n*.603,-.457,.201,.112,.24,.089,[.165,0,-n*.276],8),i.cyl(15463167,n*.543,-.641,.229,.098,.277,.009,[0,0,-n*.541],8);Vc=i.bake()}this.m=ks(Vc),this.m.userData.keep=!0,e.add(this.m),this.iris=Ee(e,xe,0,.05,.486,1.219,.621,16724273,.79),Ee(e,xe,0,-.61,.01,.656,.746,16750909,.849),this.shadow=Mn(t.stage,1.56,.759)}at(t,e,i,n,r,a){this.obj.position.set(t,e,i),this.obj.rotation.set(.056+.146*Z(r*4.8),n*.592,-n*(.088+.143*Z(r*9.2))),this.iris.scale.x=a==="wind"?2.28:1.226,this.shadow.position.set(t,.03,i),this.shadow.material.opacity=.587}visible(t){this.obj.visible=this.shadow.visible=t}}});function Lx(s){let t=Te(s),e=new we;e.box(3684181,-6,-.292,0,16.374,.611,5.043),e.box(5526390,-6,.035,0,16.374,.075,5.104);for(let i=0;i<12;i++){let n=2.153-1.36*i;e.box(1315629,n,.079,0,.031,.016,5.051),e.box(1315629,n-.259,-.328,2.454,.093,.62,.288)}e.coat(1).box(2086143,-6,-.195,2.544,16.374,.098,.045),e.box(2415871,2.201,-.198,0,.055,.097,5.186),e.coat(0).box(857394,-6,.102,2.52,16.374,.057,.135);for(let i=0;i<13;i++)e.box(16761150,2.076-i*.58,.116,2.53,.262,.039,.162,[0,.52,0]);return e.box(1381163,-6,.126,-2.42,16.31,.21,.235),e.coat(1).box(16068709,-6,.189,-2.28,16.317,.043,.064),e.finish(t),t}var Ix,Px,jn,Ai,uf,ff,il,df=Be(()=>{$e();Sn();Bc();el();zs();Ix=[[[0,1,0,1],[1,1,-1.8,3.6],[0,-1,1.22,6.3],[0,1,-1.13,8.4]],[[1,1,.51,.81],[1,-1,-1.87,2.74],[0,1,1.31,4.16],[0,-1,-.22,6.41],[1,1,-1.01,8.78],[0,1,1.88,10.45]],[[0,1,-1.31,.74],[1,1,1.63,1.98],[0,-1,.38,3.62],[1,-1,-1.71,5.8],[0,1,1.24,7.4],[1,1,-.21,9.688],[0,-1,.876,11.41]]],Px=.541,jn=(s,t,e)=>s+Kt(t-s,-e,e),Ai=s=>s<0?-1:1,uf=s=>s*s,ff=["BAM!","POW!","SMACK!","CRACK!","WHACK!"];il=class{constructor(t,e){this.g=t,this.story=e,t.newSet("river"),t.chapter("arrival"),this.J=new sn(t,"jordan",.965),this.D=new sn(t,"don",.93),this.F=new sn(t,"ace",.916),this.F.phase=1.23,this.D.phase=3.57,this.portal=new Vs(t.stage),this.pier=Lx(t.stage),this.pylons=hf(t),this.distance=0,this.units=[],this.pool=[],this.r=We(31240),this.combo=0,this.comboTimer=0,this.vx=0,this.vz=0,this.wave=-1,this.kills=0,this.swings=0,this.off=0,this.stop=0,this.allyOff=.33,this.alternate=0,this.recovery=0,this.allySafe=0,this.hurt=0,this.rescue=0,this.jump=0,this.rx=0,this.rz=0,this.cd=0,this.surge=0,this.jx=-2.66,this.jz=.73,this.dx=-4.326,this.dz=-1.322,this.J.phase=.361,this.D.phase=2.71,this.facing=1,this.hitOnce=!1,this.allyAt=0,this.slow=0,this.allyDir=1,this.angle=0;for(let[i,n]of[this.J,this.D,this.F].entries())n.actor.offset=i*1.44,n.actor.shadow.visible=!0;this.F.actor.visible=!0,this.g.audio.music("chase",1.372)}view(t,e=0,i=0,n=1.938,r=.242){let a=this.g;a.shot(i,n,t,r,0,-.031,e,14.75),a.backdrop("neon",{span:2.007+Z(this.distance*.018)*.054,shift:.064+this.distance*.00672+i*.012,horizon:Px+.01*Ft(this.distance*.0246),rush:a.effects.speed,tilt:e}),this.pylons(this.distance*.829,a.time)}update(t){let e=this.g;e.part==="arrival"?this.arrival(e.t,t):e.part==="dock"?this.exit(e.t,t):this.combat(t)}arrival(t,e){let{g:i,J:n,D:r,F:a}=this,o=i.audio,c=Fe(1.523,2.328,t),l=1.093+1.97*c+9*Ht(0,t-2.328),h=ft(7.828,9.616,t);this.distance+=e*16.2*h,i.effects.speed=h;let u=ft(2.68,3.597,t)*(1-ft(6.1,6.695,t));this.view(Ht(8.632,13.91/i.aspect)-u*2.299+h*1.221,h*(1-h)*-.095,-.271-1.175*u+.69*h,1.95-.334*u,.166+h*.109);let f=1-ft(1.437,2.375,t);this.portal.at(-4.662,.083,-.624,t,f),this.pier.position.x=-this.distance,this.pier.visible=this.distance<16,i.shade(1-ft(.01,.621,t),"#b8fcff"),a.b.at(l+1.97*(1-c),.55,-.19,1,t,.029),a.actor.at(Bi(t/1.523,1)*2.66-1.567+c*1.97,.091+1.335*Z(gt*c)+c*.505,-.193,1.264).pose(c?"jump":"run",t,c),c>=1&&a.at(l,-.19,.048,1,"ride",t,0,.118),a.actor.shadow.visible=c<1,t>3.876&&a.visible(!1),t<3.28&&c>=1&&i.at(t-t%.033)&&a.b.wake(i,1,2),i.at(1.54)&&o.fx("jump"),i.at(2.288)&&o.fx("engine");let d=t>3.209&&t<6.584;d?i.talk("don","Let's Hang 10! Radical!","ride"):i.talk(null,null);let g=t;for(let x=0;x<2;x++){let m=x?n:r,p=x?.876:.071,y=Fe(p,p+.988,g),b=x?-2.703:-.606,v=x?.72:-.687,A=x?7.3:6.638,E=Fe(A,A+.819,g),R=x?1.22:3.165,P=x?-.71:1.63,w=te(P,x?this.jx:this.dx,h),S=x?this.jz:this.dz,I=ft(A-.877,A-.13,g);if(m.b.visible(g>A-.897),m.b.at(w+4.935*(1-I),.578+Z(6*g+x)*.045,S,1,t,.024),m.actor.visible=g>=p,m.actor.shadow.visible=E<1,!m.actor.visible)continue;m.actor.turn.scale.setScalar(m.scale*(.106+.894*ft(0,.508,y)));let N=te(te(-4.692,b,y),P,E),B=.091+(1-y)*.82+Z(gt*y)*.891+E*.535+Z(gt*E)*1.271,k=x?1.02:1.141;x||(k-=1.995*ft(2.823,3.29,t)*(1-ft(6.252,6.672,t)));let j=E?"jump":y<1?"leap":!x&&d?"talk":"idle";if(m.actor.at(N,B,te(-.539,te(v,S,E),y),k).pose(j,g,E||y,x?-.276:-.13,d&&!x),i.at(p+.986)&&o.fx("land",.514),i.at(A)&&o.fx("jump"),i.at(A+.791)&&o.fx("engine"),E>=1){let X=x?0:2.05*Z(h*gt);m.at(w+X,S,0,1,"ride",t,0,.147*(1-h)),i.at(t-t%.033)&&m.b.wake(i,1,2)}}t>9.79&&(this.portal.group.visible=this.pier.visible=!1,a.visible(!1),i.chapter("river"),i.controls(2),i.hp=[16,16],this.waveStart())}waveStart(){this.wave++,this.wt=0,this.done=0,this.index=0,this.cleared=!1,this.g.audio.fx("go"),this.g.banner(["RIVER RUSH","BOT SWARM","LAST WAVE"][this.wave],"WAVE "+(this.wave+1)+" / 3"),this.wave>0&&(this.g.hp=this.g.hp.map(t=>Math.min(16,t+4)),this.g.audio.fx("spark",.54))}spawn([t,e,i],n){let r=this.pool.find(a=>a.bot===t&&!a.used);r||(r={bot:t,unit:t?new Qo(this.g):new sn(this.g,"foot",.877)},this.pool.push(r)),Object.assign(r,{used:!0,dead:!1,phase:this.r()*ae,x:e*(n*.583+2),z:i,dir:-e,hp:t?this.wave===2?2:1:this.wave?3:2,state:"in",dt:0,hurt:0,cool:.33+this.r()*.57,v:0,side:e,target:this.units.filter(a=>!a.dead).length>=1&&this.r()>.46?1:0}),r.unit.visible(!0),this.units.push(r)}strike(t,e,i,n){if(t.dead||t.hurt>.054)return!1;let r=this.g;t.hp-=i,t.hurt=.322,t.v=n*(t.bot?5.873:4.505),t.dt=0,t.state="stun",t.cool=.702,t.hp<=0&&(t.dead=!0,t.state="out",t.hurt=0,this.kills++,t.v=n*5.9);let a=Rt(t.x,1.988,t.z+.391);r.effects.val(a,t.bot?"bot":"hit"),r.score[e]+=t.dead?t.bot?150:200:40,e||(this.combo=this.comboTimer?this.combo+1:1,this.comboTimer=2.348,r.score[0]+=Math.min(10,this.combo)*5,this.stop=t.dead?.074:.043);let o=!e&&this.combo>1?this.combo+" HIT!":t.bot?"ZAP!":ff[this.kills%ff.length];return r.effects.pop(a.clone().add(Rt(0,1.034,0)),o,e?"#c997ff":"#ffdf34",.614,.88),t.dead&&r.effects.burst(a,12,["#72eeff","#ef51ff","#feff8f"],4.734,"spark",{g:9}),!0}hurtHero(t,e){let i=this.g;if(t?this.allySafe>0:this.recovery>0||this.jump>.112&&this.jump<.694)return;let n=t?this.dx:this.jx,r=t?this.dz:this.jz;i.hp[t]=Ht(0,i.hp[t]-(e.bot?1:2)),i.effects.val(Rt(n,1.75,r)),i.shake=.125,t?this.allySafe=1.64:(this.hurt=.416,this.recovery=1.443,this.vx=e.dir*6.5,this.comboTimer=0,this.off=0),i.hp[t]===0&&(this.rescue=1.605,i.audio.fx("spark"),i.hp[t]=16,i.banner("PIZZA POWER!",t?"DON IS BACK":"BACK IN ACTION"),i.effects.burst(Rt(n,1.78,r),29,["#ffb419","#e93d44","#fff3d1"],4,"star",{size:.135}),t||(this.hurt=0,this.recovery=3.048))}nearest(t,e){let i=1/0,n=null;for(let r of this.units){if(r.dead)continue;let a=uf(t-r.x)+uf(e-r.z)*1.27;a<i&&(i=a,n=r)}return n}enemy(t,e){let{g:i}=this,n=t.unit;t.dt+=e,t.hurt=Ht(0,t.hurt-e);let r=t.dt,a=i.t+t.phase,o=t.bot,c=i.effects,l=t.target?this.dx:this.jx,h=t.target?this.dz:this.jz,u=l-t.x,f=h-t.z,d=0,g="ride",x=0,m=0;if(t.dead){if(d=.626*Z(r*gt/.669)-r*1.015,t.x+=t.v*e,g="flail",x=-t.v*.171*r,o||(n.actor.anchor.rotation.z=-t.v*.147*r,n.actor.turn.scale.setScalar(n.scale*Ht(1e-4,1-ft(.411,.568,r)))),r>.557){c.burst(Rt(t.x,.246,t.z),17,["#fff","#6df5ff","#0ba9ff"],4.57,"jet",{y:2.33,g:12}),i.audio.fx("splash",.721),n.visible(!1),t.used=!1;return}}else if(t.hurt>0||t.state==="stun")t.x+=t.v*e,t.v*=Math.exp(-6.436*e),g="boardHit",m=r/.362,r>.382&&(t.state="in",t.dt=0);else if(t.state==="in"){t.dir=Ai(u);let p=(t.bot?4.99:3.75)+this.wave*.327,y=Yt(u)>2.457?p*1.447:p;t.x=jn(t.x,l-t.dir*(o?1.959:1.721),e*y),t.z=jn(t.z,h+Z(a*2)*.278,e*(o?2.347:1.718)),x=Kt((u-t.dir*2)*.034,-.121,.121),t.cool-=e;for(let b of this.units)b===t||b.dead||Yt(b.z-t.z)>1.06||Yt(b.x-t.x)<1.426&&(t.z=Kt(t.z+Ai(t.z-b.z)*e*2.13,-2.845,2.147));Yt(u)<(o?2.87:2.113)&&Yt(f)<.82&&t.cool<0&&(t.state="wind",t.dt=0,t.tx=l,t.tz=h,c.pop(Rt(t.x,3.629,t.z),"!","#ff4746",.69,1.16),i.audio.fx("warn",.36))}else if(t.state==="wind")g="guard",x=-.147,r>(o?.853:.761)&&(t.state="rush",t.dt=0,t.hit=!1);else if(t.state==="rush"){g="punch",m=Kt(r/.395),t.x+=t.dir*(o?8.143:3.186)*e;let p=o?.915:1.68;!t.hit&&Yt(t.x-l)<p&&Yt(t.z-h)<.795&&(this.hurtHero(t.target,t),t.hit=!0),r>.437&&(t.dir=Ai(l-t.x),t.state="reset",t.dt=0)}else t.state==="reset"&&(t.x-=t.dir*1.128*e,x=.093,r>.788&&(t.state="in",t.dt=0,t.cool=.449));o?(n.m.params.flash.value=t.hurt>.19?.888:0,n.at(t.x,1.922+.336*Z(a*4.552)+d,t.z,t.dir,a,t.state),t.dead&&(n.obj.rotation.z=r*7)):(n.actor.flash=t.hurt>.184?.885:0,t.dead||n.actor.turn.scale.setScalar(n.scale),n.at(t.x,t.z,d,t.dir,g,a,m,x),t.dead&&(n.actor.anchor.rotation.z=t.v*-.274*r),this.spray&&!t.dead&&n.b.wake(i,t.dir))}player(t,e){let i=this.g,n=i.input,r=i.audio,a=n.x,o=n.z,c=Ht(1,Math.hypot(a,o));this.recovery=Ht(0,this.recovery-t),this.hurt=Ht(0,this.hurt-t),this.cd=Ht(0,this.cd-t),this.vx=jn(this.vx,a*6.76/c,t*39.2),this.vz=jn(this.vz,o*5.094/c,t*28.8);let l=this.nearest(this.jx,this.jz);n.jump&&this.jump===0&&!this.hurt&&(this.jump=.01,r.fx("jump")),this.jump&&(this.jump+=t,this.jump>=.807&&(this.jump=0,r.fx("splash",.69),i.effects.burst(Rt(this.jx,.32,this.jz),14,["#ffffff","#41dfea"],3.5,"jet",{life:.34}))),this.attackBuffer=n.attack?.204:Ht(0,(this.attackBuffer||0)-t),(this.attackBuffer||n.attacking)&&this.cd<=0&&!this.off&&!this.hurt&&(this.attackBuffer=0,this.alternate=this.comboTimer?(this.alternate+1)%3:0,this.swings++,this.move=this.jump>0||this.alternate===2?"kick":this.alternate?"punch2":"punch",l&&Yt(l.x-this.jx)<3.954?this.facing=Ai(l.x-this.jx):Yt(a)>.118&&(this.facing=Ai(a)),this.off=.001,this.cd=this.move==="kick"?.474:.386,this.hitOnce=!1,r.fx("strike",.715),l&&Yt(l.x-this.jx)<3.6&&Yt(l.z-this.jz)<1.923&&(this.jz+=Kt(l.z-this.jz,-.365,.365),this.jx+=this.facing*Kt(Yt(l.x-this.jx)-1.85,0,.487))),this.jx=Kt(this.jx+this.vx*t,-e*.382,e*.379),this.jz=Kt(this.jz+this.vz*t,-2.792,2.062);let h=this.jump?1.734*4*(this.jump/.807)*(1-this.jump/.807):0;if(this.off){this.off+=t;let d=this.move==="kick";if(!this.hitOnce&&this.off>.105){this.hitOnce=!0;let g=!1;for(let x of this.units){let m=(x.x-this.jx)*this.facing;m<(d?2.92:2.561)&&m>(d?-1.765:-.904)&&Yt(x.z-this.jz)<(d?1.52:1.244)&&(g=this.strike(x,0,d?2:1,this.facing)||g)}g&&i.effects.trace(Rt(this.jx+1.172*this.facing,h+2.341,this.jz+.647),"#ffed83",2.33,this.facing)}this.cd<.072&&(this.off=0)}else Yt(a)>.245?this.facing=Ai(a):l&&Yt(l.x-this.jx)<3.093&&(this.facing=Ai(l.x-this.jx));this.J.actor.flash=this.recovery&&Z(i.t*26)>0?.413:0;let u=this.hurt?"boardHit":this.off?this.move:this.jump?"air":"ride",f=this.hurt?1-this.hurt/.416:this.off/(this.move==="kick"?.417:.329);this.J.at(this.jx,this.jz,h,this.facing,u,i.t,f,this.jump?.173*Ft(gt*this.jump/.807):.017*this.vx,.069),this.J.b.obj.rotation.x+=this.vz*.049,this.jump&&this.move==="kick"&&this.off&&(this.J.actor.turn.rotation.y+=ae*_i(f)*this.facing),this.spray&&this.J.b.wake(i,this.facing,2)}ally(t,e){let i=this.g,n=this.D;this.allySafe=Ht(0,this.allySafe-t),this.allyOff=Ht(0,this.allyOff-t);let r=this.units.filter(h=>!h.dead),a=r.find(h=>h.target===1)||r.find(h=>Yt(h.x-this.jx)>4.01)||r[0],o=a&&this.wt>3.51&&Yt(a.x)<e*.45,c=this.jx-2.13,l=this.jz>-.593?-1.46:1.19;if(o){let h=Ai(a.x-this.jx),u=a.x+h*2.166;Yt(u)>e*.375&&(u=a.x-h*2.458),c=u,l=a.z-.359,Yt(c-this.jx)<1.69&&(c=this.jx+1.815*Ai(c-this.jx))}if((Yt(c-this.jx)<1.87||Yt(this.dx-this.jx)<1.469)&&(l=this.jz>-.31?this.jz-2.269:this.jz+2.173),this.dx=jn(this.dx,Kt(c,-e*.412,e*.384),t*4.425),this.dz=jn(this.dz,Kt(l,-2.526,1.771),t*3.041),this.allyDir=o?Ai(a.x-this.dx):1,o&&!this.allyAt&&!this.allyOff&&Yt(a.x-this.dx)<3.068&&Yt(a.z-this.dz)<1.77&&(this.allyAt=.001,this.allyOff=this.wt>21?1.166:2.018,i.audio.fx("strike",.623)),this.allyAt){if(this.allyAt<.171&&this.allyAt+t>=.171)for(let h of r)Yt(h.x-this.dx)<3.432&&Yt(h.z-this.dz)<1.9&&this.strike(h,1,this.wt>24?2:1,Ai(h.x-this.dx));this.allyAt+=t,this.allyAt>.517&&(this.allyAt=0)}n.actor.flash=this.allySafe>1.33&&Z(i.t*28)>0?.653:0,n.at(this.dx,this.dz,0,this.allyDir,this.allyAt?"staff":"ride",i.t+.776,this.allyAt/.52,.033),this.spray&&n.b.wake(i,this.allyDir)}combat(t){let e=this.g,i=e.effects,n=e.t;if(this.stop>0){this.stop-=t;return}this.wt+=t,this.comboTimer=Ht(0,this.comboTimer-t),this.rescue=Ht(0,this.rescue-t),this.spray=Math.floor(n*32)!==Math.floor(e.old*32);let r=Math.max(9.85,15.562/e.aspect),a=r*e.aspect,o=Ix[this.wave];for(;this.index<o.length&&this.wt>=o[this.index][3];)this.spawn(o[this.index++],a);this.surge=jn(this.surge,this.done?.59:.11,t*1.429),this.distance+=t*(15.36+this.surge*8),i.speed=.677+this.surge*.568,this.view(te(Ht(9.85,13.91/e.aspect+1.22),r,ft(0,1,n)),-this.vz*.00256+.009*Z(n*.804),this.jx*.057,2.011,.283),this.wt>1.626&&!this.rescue&&!this.done&&e.banner(),Lt("meter").hidden=this.wt<1.46||!!this.done;let c="WAVE  "+(this.wave+1)+" / 3";Lt("meter").textContent!==c&&(Lt("meter").textContent=c),e.hint(this.wave===0&&this.wt>1.55&&this.wt<7.5&&this.swings<2?"Hold attack to combo":""),this.player(t,a),this.ally(t,a);for(let l of this.units)this.enemy(l,t);this.units=this.units.filter(l=>l.used),this.index>=o.length&&!this.units.length&&(this.done||(e.audio.fx("spark"),e.banner(this.wave<2?"WAVE CLEAR!":"ALL CLEAR!"),this.done=.001),this.done+=t,this.done>1.771&&(this.wave<2?this.waveStart():(e.chapter("dock"),this.finalJ=[this.jx,this.jz],this.finalD=[this.dx,this.dz],this.F.visible(!0),this.F.actor.shadow.visible=!1,e.audio.fx("engine",.462))))}exit(t,e){let i=this.g;this.distance+=e*19,i.effects.speed=1;let n=ft(0,1.269,t),r=ft(1.002,3.235,t),a=Ht(9.362,14.924/i.aspect);this.view(a,-.033*Z(n*gt),0,1.867,.221);let o=(c,l,h)=>{c.at(l,h,0,1,"ride",t,0,.039+.064*r),i.at(t-t%.033)&&c.b.wake(i,1,2)};o(this.F,te(a*i.aspect*.67,3.174,n)+r*12,-.628),o(this.J,te(this.finalJ[0],-.684,n)+r*8.36,te(this.finalJ[1],.917,n)),o(this.D,te(this.finalD[0],-3.497,n)+r*8.266,te(this.finalD[1],-1.437,n)),t>1.027&&t<2.03?Lt("go").hidden=!1:Lt("go").hidden=!0,i.at(2.3)&&i.audio.music(null,.546),i.shade(ft(2.552,3.268,t)),t>3.29&&this.story.arrive()}}});function gf(s){let t=Te(s),e=new we;e.box(9585402,0,0,0,.688,.556,.634,null,.053),e.box(4395378,0,.183,0,.699,.066,.638),e.box(11492843,0,.26,0,.747,.139,.709,null,.029),e.coat(-.5).box(Zn,0,.026,0,.132,.627,.718).box(Zn,0,.026,0,.767,.627,.132);for(let i of[-1,1])e.ring(Zn,i*.133,.422,.005,.115,.036,[.292,.05,i*.485],[1.182,.692,1],16),e.box(16754715,i*.168,.346,.143,.124,.042,.244,[0,-i*.536,.072]);return e.ball(16772432,0,.383,0,.096,.077,.076),e.finish(t),Ee(t,xe,0,.238,.301,1.641,1.81,16755250,.337),t}function mf(s,t,e,i){for(let n=0;n<i;n++){let r=ae*n/i,a=e*Z(r),o=e*Ft(r);s.ball(nl,a,t,o,.092,.069,.068,[0,r,.285],7,4)}}function Ux(s,t){s.coat(-.756),s.cyl(15901208,0,t,0,.368,.169,.321,null,20),s.ring(16772469,0,t-.078,0,.329,.034,[gt/2,0,0]),s.ring(Zn,0,t+.079,0,.366,.044,[gt/2,0,0]);for(let e=0;e<8;e++){let i=e*ae/8,n=Z(i),r=Ft(i);s.cyl(Zn,.389*n,t+.168,r*.389,.035,.242,.151,[.238*Ft(i),i,0],5),s.ball(16770942,n*.41,t+.293,r*.41,.049,.049,.049,null,8),s.ball(Wc[e%4],n*.371,t+.005,r*.371,.061,.084,.056,[0,i,0],6)}s.coat(0)}function xf(s,t,e){let i=Te(s,t,0,e),n=new we,r=We(8413);Mn(i,3.978,3.417),n.cyl(2629703,0,.116,0,.707,.232,.861,null,32),n.cyl(Zn,0,.211,0,.724,.044,.75,null,32),n.cyl(9647800,0,.504,0,.29,.645,.385,null,20),n.cyl(3743830,0,.745,0,.981,.288,.266,null,32),n.cyl(Zn,0,.93,0,1.303,.149,1.201,null,36),n.cyl(nl,0,1.015,0,1.27,.071,1.261,null,36);for(let l=0;l<2;l++){let h=1.433+.705*l,u=l?.807:1.146;n.cyl(Dx,0,h,0,u,.754,u,null,40);for(let f=0;f<2;f++){let d=h-.169+f*.21;n.cyl(Wc[l*2+f],0,d,0,u+.019,.137,u+.021,null,40),n.ring(nl,0,d+.062,0,u+.013,.014,[gt/2,0,0],[1,1,1],40)}n.cyl(pf,0,h+.298,0,u+.024,.163,u+.046,null,40),mf(n,h-.345,u+.034,l?30:42),mf(n,h+.36,u,l?28:40);for(let f=0;f<22;f++){let d=ae*f/22;n.ball(pf,u*Z(d),h+.244,u*Ft(d),.055,.064+.086*r(),.071,[0,d,.12],7,4)}}let a=[];for(let l=0;l<4;l++){let h=[-.627,-.536,.534,.614][l],u=l%2?.204:-.252,f=2.543+l%2*-.023;n.cyl(nl,h,f+.17,u,.049,.423,.048,null,9);for(let d=0;d<4;d++)n.cyl(Wc[l],h,f+d*.092,u,.053,.047,.054,[0,0,.37],8);n.cyl(3283002,h,f+.39,u,.011,.093,.01,null,5),n.coat(1).ball(16759315,h,f+.492,u,.066,.123,.064,null,9),n.ball(16775900,h,f+.477,u+.031,.046,.081,.051,null,8),a.push(Ee(i,xe,h,f+.487,u+.067,.89,.99,16751145,.927))}Ux(n,2.617),n.finish(i);let o=Ee(i,xe,0,2.828,.37,.797,.817,16771953,.905),c=Nx(i);return{obj:i,update(l,h){c(l,h);for(let u=0;u<4;u++){let f=a[u];f.visible=h>.08,f.scale.set(.647+.194*Z(u*23.6+l*17),.987+.201*Z(u*28.6+l*27),1)}o.visible=h>.2,o.material.opacity=.495+.337*Z(l*6.11)}}}function Nx(s){let t=[[.134,1.594],[.262,1.556],[.989,1.426],[1.593,1.346],[2.397,1.139],[2.921,.91],[3.179,.813],[3.247,.621],[3.25,.016]],e=new Re,i=80,n=[],r=[],a=[];for(let h=0;h<t.length;h++){let[u,f]=t[h];for(let d=0;d<i;d++){let g=d*ae/i,x=h/(t.length-1),m=f+(1-x)*(.078*Z(g*13)+.081*Ft(g*7)),p=u+(1-x)*(.055*Ft(g*8)+.035*Z(g*13));if(r.push(m*Z(g),p,m*Ft(g)),a.push([m*Z(g),p,m*Ft(g),x,g]),h){let y=(h-1)*i+d,b=(h-1)*i+(d+1)%i;n.push(y,b,y+i,b,b+i,y+i)}}}e.setAttribute("position",new ce(r,3)),e.setIndex(n),e.computeVertexNormals();let o=new we;o.put(e,14891361,Rt());let c=o.finish(s);c.frustumCulled=!1,c.material.side=ei;let l=c.geometry.attributes.inkColor;for(let h=0;h<i*2;h++)l.setXYZ(h,1,.684,.097);return(h,u)=>{if(c.visible=u<1,u>=1)return;let f=c.geometry.attributes.position;for(let d=0;d<a.length;d++){let[g,x,m,p,y]=a[d],b=ft(.04,.96,u),v=Z(u*gt);f.setXYZ(d,g*(1+v*.15-b*.84)+u*u*(3.357+1.934*p),x+v*(2.865+p*.64)+b*1.49+.26*v*Z(9*y+u*11)+.023*Z(y*4+h*3),m*(1+v*.31-b*.859)-u*u*1.51)}f.needsUpdate=!0,u>0&&c.geometry.computeVertexNormals()}}function _f(s){let t=Ei(ii(1536,504,(e,i,n)=>{e.lineJoin="round",e.translate(i/2,14);function r(o,c,l=18,h="#190d33"){e.beginPath();for(let u of o)e.lineTo(...u);e.closePath(),e.lineWidth=l,e.strokeStyle=h,e.stroke(),e.fillStyle=c,e.fill()}for(let o of[-1,1])e.save(),e.scale(o,1),r([[438,122],[744,77],[699,183],[739,298],[428,258]],"#a11955"),r([[494,211],[634,232],[533,294]],"#651343",12),e.restore();r([[-632,75],[-252,36],[0,25],[245,32],[634,66],[604,264],[215,206],[0,212],[-610,266]],"#ef2644",32),r([[-617,82],[-233,47],[0,37],[241,44],[619,75],[594,253],[0,206],[-597,253]],"#ee3040",7,"#ffb940");for(let o of[-1,1])for(let c=0;c<5;c++)e.beginPath(),e.fillStyle="#fffccc",e.arc(o*(543+c*10),123+18*c,8,0,ae),e.fill();e.font="164px Bang",e.textAlign="center",e.lineJoin="round",e.textBaseline="middle";function a(o,c,l,h,u){e.font=l+"px Bang",e.letterSpacing="7px";let f=e.createLinearGradient(0,c-l*.37,0,c+l*.37);f.addColorStop(0,h),f.addColorStop(1,u),e.lineWidth=l*.125,e.strokeStyle="#220b33",e.strokeText(o,0,c+9),e.lineWidth=l*.054,e.strokeStyle="#110925",e.strokeText(o,0,c),e.fillStyle=f,e.fillText(o,0,c)}a("HAPPY BIRTHDAY",151,165,"#fffdef","#ffed87"),a("JORDAN!",335,287,"#eeff4b","#80ef21");for(let o of[-1,1])for(let c=0;c<2;c++){let l=[],h=c?27:55;for(let u=0;u<8;u++){let f=u*ae/8,d=u%2?h*.35:h;l.push([o*(512+c*74)+Ft(f)*d,335+c*48+Z(f)*d])}r(l,"#ffdf27",11)}}));return t.userData.stage=!0,vi(s,t,10.221,3.353,0,5.265,-1.81)}var Zn,nl,pf,Dx,Wc,Hs,Xc=Be(()=>{Fi();$e();Sn();Zn=16764704,nl=16774085,pf=9436228,Dx=3786806,Wc=[16720706,1138941,16744986,9056511],Hs=["#39ffff","#ffd735","#f74739","#acff44","#9663ff","#ffffff","#ff459d"]});function Gr(s){let t=Xn(s)*Ht(0,(Yt(s)-rn)/he);return[Kt(s,-rn,rn)+he*Z(t),he*(1-Ft(t)),t]}function Fx(s){let t=new we,e=[14190400,15112276,13927491,14716997,13530939,14914634,14718026,15113054],i=We(17),n=26,r=Yc/n;for(let o=-n;o<n;o++){let c=Gr(o*r),l=Gr((o+1)*r),[h,u,f]=Gr((o+.5)*r),d=(c[0]+l[0])*.5,g=(c[1]+l[1])*.5,x=Math.hypot(c[0]-l[0],c[1]-l[1])+.018,m=(y,b,v,A,E,R=0,P=x)=>{t.box(y,d+b*Z(f)+R*Ft(f),g-b*Ft(f)+R*Z(f),A,P,v,E,[0,0,f])},p=Math.floor(i()*e.length);m(e[p],.136,.264,0,Jn),m(9650981,.019,.053,0,Jn,-x*.49,.015);for(let y of[-1,1]){m(7549752,.051,.126,y*2.561,.195),m(16764785,.037,.117,y*2.384,.054),m(3742513,.193,.294,y*2.662,.081,0,x+.028),m(16759101,.054,.071,y*2.702,.047,0,x+.029);let b=Math.floor((o+n)/2)%2;for(let v=0;v<2;v++)m(v===b?1380393:16763715,.16,.34,y*(2.065+v*.194),.194);o%2===0&&m(4736596,.188,.066,y*2.713,.047,0,.048)}for(let y=0;y<3;y++){let b=(i()-.5)*3.08;m(y?15575895:12281399,-.003,.011,b,i()*1.8+.293,i()*.224-.112,.009+i()*.008)}(o===-n||o===n-1)&&m(14103894,.017,.107,0,3.949)}for(let o of[-1,1]){let c=o*Hr;t.box(3022657,c+o*3.079,he-1.322,0,6.12,2.583,Jn),t.box(1380646,c+o*3.079,he-.15,0,6.33,.29,Jn+.112),t.box(4797524,c+o*3.079,he-.054,0,6.08,.099,Jn+.132);for(let u=0;u<9;u++){let f=c+o*(.51+u*.72);t.box(2300212,f,he+.001,0,.032,.018,Jn),t.box(2628668,f,he-.522,2.68,.691,.425,.031);for(let d of[-1,1])t.ball(7955305,f+.216*d,he-.526,2.71,.041,.041,.03,null,6)}for(let u=0;u<6;u++){let f=c+o*(.692+u*1.13);for(let d of[-1,1]){let g=.011+d*.573;t.box(2628162,f,he+.003,g,.536,.015,1.529,[0,-d*o*.6,0]),t.box(u%2===0?9194638:7422582,f,he+.015,g,.307,.018,1.49,[0,-d*o*.6,0])}}for(let u=0;u<3;u++){let f=o>0?[12727404,16737636,16763207][u]:[3426962,3768017,3657950][u],d=[[1.54,.843],[3.193,.843],[2.318,1.498],[4.34,1.328],[2.184,2.469],[2.847,1.76],[1.104,1.898]];t.flat(f,d.map(([g,x])=>[c+o*(g+u*1.756-.636),he-x]),.025,2.712+.031*u)}t.coat(1).box(o===1?15941524:5106175,c+o*3.111,he-.183,2.721,6.209,.074,.061).coat(-.87),t.cyl(11845077,c,he,.023,.118,Jn+.32,.118,[gt/2,0,0],18),t.cyl(2826559,c,he,2.871,.084,.053,.079,[gt/2,0,0],14),t.coat(0);let l=[[o*(Hr+6.2),he-.232],[o*(Hr+.15),he-.232]];for(let u=0;u<=18;u++){let f=(1-u/18)*gt*.5;l.push([o*(rn+(he+.193)*Z(f)),he-(he+.193)*Ft(f)])}l.push([o*rn,-3.779],[o*(Hr+6.2),-3.779]),t.flat(3481656,l,.057,2.561);for(let u=0;u<7;u++){let f=(.531+u*.208)*o,d=rn*o+(he+.323)*Z(f),g=he-(he+.323)*Ft(f);t.beam(2496822,[d,g,2.579],[d+o,.78*g-1.299,2.579],.084,.12)}for(let u=0;u<5;u++){let f=c+o*(.262+u*1.319);t.cyl(2236986,f,he+.723,-2.361,.064,1.54),t.cyl(16762155,f,he+.398,-2.361,.069,.342)}for(let u=0;u<2;u++)t.span(2234678,[c,he+.827+u*.609,-2.361],[c+o*8.593,he+.827+u*.609,-2.361],.086);let h=o===1?16733337:3390207;for(let u=0;u<3;u++){let f=(8.115+u*.581)*o;t.box(2693949,f,4.628,-3.036,.621,.723,.672),t.coat(1).cyl(h,f,4.641,-2.692,.219,.158,.232,[gt/2,0,0],12).coat(0),Ee(s,xe,f,4.647,-2.458,2.246,2.168,h,.92)}}t.box(2628664,0,-1.526,.025,7.69,2.592,5.173),t.box(1381674,0,.79,-4.049,13.694,1.87,2.653),t.box(3680067,0,1.739,-4.051,13.75,.134,2.706),t.coat(1).box(10504948,0,1.648,-2.693,13.7,.043,.031).coat(0);for(let o=-4;o<=4;o++){if(!o)continue;let c=o*1.23;t.box(3025733,c,.842,-2.67,1.156,1.236,.068),t.cyl(920611,c,.833,-2.601,.474,.095,.474,[gt/2,0,0],16),t.cyl(3090241,c,.833,-2.547,.341,.059,.342,[gt/2,0,0],16),t.cyl(1184547,c,.833,-2.509,.164,.065,.165,[gt/2,0,0],16)}t.finish(s);let a=Ei(ii(266,179,(o,c,l)=>{o.fillStyle="#150e27",o.fillRect(0,0,c,l),o.textAlign="center",o.font="152px Bang",o.fillStyle="#ffdc27",o.fillText("412",126,148)}));a.userData.stage=!0,vi(s,a,1.364,.919,0,.918,-2.64)}var he,rn,Hr,Yc,qc,vf,Jn,yf,wn,sl,bf=Be(()=>{$e();Sn();el();Xc();zs();he=3.314,rn=2.84,Hr=he+rn,Yc=rn+he*gt*.5,qc=1.339,vf=13.07,Jn=5.31,yf=["KICKFLIP!","FRONTSIDE 360!","BACKFLIP!","HEELFLIP 360!","RODEO FLIP!","STEEL CITY 720!"],wn=(s,t)=>{Lt(s).textContent!==t&&(Lt(s).textContent=t)};sl=class{constructor(t){this.g=t,t.newSet("pipe"),t.chapter("end"),Lt("end").hidden=!1,Fx(t.stage),this.cast=["foot","leo","mike","jasmine","don","raph","ace"].map((e,i)=>{let n=new Oe(t.stage,e,.914);n.offset=i*3.471;let r=(i-3)*1.697;return n.at(r,0,-3.097,-.068*r,1.813),n}),this.heroPivot=Te(t.stage),this.turn=Te(this.heroPivot,0,-qc+.376,0),this.board=tl(this.turn),this.board.scale.setScalar(.937),this.hero=new Oe(this.turn,"ninja",.988),this.hero.shadow.visible=!1,this.floor=Te(t.stage),this.shadow=Mn(this.floor,3.18,1.158),this.q=-1.516,this.dir=1,this.air=!1,this.p=0,this.height=3.063,this.buffer=0,this.count=this.chain=this.total=this.notice=0,this.rotate=0,this.kind=0,this.done=!1,wn("points","0 PTS"),wn("trick",""),wn("combo",""),t.audio.fx("skate",.76)}startTrick(){let{g:t}=this;this.kind=this.count%yf.length,this.done=!0,this.chain++,this.count++;let e=Yt(this.p-.5)<.139,i=(e?300:100)*Bi(this.chain,10);this.total+=i,wn("points",this.total.toLocaleString("en-US")+" PTS"),wn("trick",yf[this.kind]),wn("combo",(e?"PERFECT!  ":"")+"+"+i+"   \xD7"+this.chain),this.notice=1.43,this.rotate=this.p,t.audio.fx("spin",.78),e&&t.audio.fx("spark");let n=this.heroPivot.position;if(t.effects.burst(n,19,Hs,3.59,"star",{g:5,y:.362,life:.62,size:.126}),e||this.chain%4===0){t.audio.sample("cheer",.286);for(let r of[-1,1])t.effects.burst(Rt(r*6,3.489,0),23,Hs,3.393,"confetti",{life:1.84,y:4.312,g:6.815,size:.106,x:-r*1.331})}}update(t,e){let{g:i,hero:n,board:r}=this,a=Ht(12.017,16.353/i.aspect);i.shot(0,3.806,a,.164,0,0,0,24.928),i.backdrop("club",{zoom:1,offset:0,pulse:.142+.091*Z(t*7.653),night:.54}),i.shade(1-ft(.001,.68,t)),this.notice=Ht(0,this.notice-e),this.notice||(wn("trick",this.count===0||this.chain===0?"TAP IN THE AIR!":""),wn("combo","")),i.input.trick?this.buffer=.198:this.buffer=Ht(0,this.buffer-e);let[o,c,l]=Gr(this.q);if(!this.air){let p=Oi(2*vf*(he+this.height-c));this.q+=e*p*this.dir,Yt(this.q)>=Yc&&(this.air=!0,this.q=Yc*this.dir,this.p=0,this.done=!1,this.flight=Oi(8*this.height/vf),i.audio.fx("skate",.79),i.audio.fx("jump",.339),i.effects.burst(Rt(this.dir*Hr,he,0),9,["#ffd554","#fffeae"],3.679,"spark",{life:.464,y:1.42})),[o,c,l]=Gr(this.q)}let h=o-Z(l)*qc,u=c+Ft(l)*qc,f=l,d=0,g=0,x=this.dir*.326,m=0;if(this.floor.position.set(o,c,.252),this.floor.rotation.z=l,this.shadow.material.opacity=.686,this.air){this.p=Kt(this.p+e/this.flight);let p=this.p,y=4*p*(1-p);if(this.buffer&&!this.done&&p<.948&&(this.buffer=0,this.startTrick()),this.shadow.material.opacity=.64*(1-y),u+=this.height*y,h-=.317*y*this.dir,f=l*(1-y*.978),x*=Ft(gt*p),this.done){m=ft(this.rotate,1,p);let b=ae*m*this.dir;switch(this.kind){case 0:g=b;break;case 1:d=b;break;case 2:f+=b;break;case 3:d=b,g=-b;break;case 4:f-=b,d=b;break;case 5:d=b*2,g=b;break}i.at(t-t%.055)&&m<.9&&i.effects.burst(this.heroPivot.position,2,["#fff7ad","#ffca20","#d264ff"],.945,"star",{life:.452,size:.095,g:2})}this.p>=1&&(this.air=!1,this.dir=-this.dir,this.done||(this.chain=0,this.notice=0),this.height=3.063+.164*Bi(1,this.chain/4),i.audio.fx("land",.62),i.effects.burst(Rt(o,c,.321),8,["#ffb744","#fff681"],2.56,"spark",{life:.308}))}this.heroPivot.position.set(h,u,.214),this.heroPivot.rotation.set(0,d,f,"ZXY"),r.rotation.x=g,r.position.y=-.246*Yt(Z(g*.5)),n.at(0,.039,0,x).pose(this.air?this.done?"trick":"tuck":Yt(this.q)>rn+.682?"tuck":"skate",t,m,-.288+this.dir*.142);for(let[p,y]of this.cast.entries()){let b=.088*Ht(0,Z(p*4.909+t*6.874))**1.64;y.at(y.x,b,y.z,-.038*y.x+.043*h,1.813).pose((p+Math.floor(t*.566))%3?"cheer":"pump",t+p*1.148,0,.024*(h-y.x))}}}});function Mf(s){return s.point("hand-1",0,-.025,.069).lerp(s.point("hand1",0,-.025,.069),.5)}function Ox(s){let t=[],e=new we;for(let r of[-1,1]){let a=r*3.562,o=-3.661;e.box(3090763,a,.645,o,2.269,1.29,1.866),e.box(1183522,a,1.314,o,2.331,.154,1.936);for(let c=0;c<2;c++){let l=a-.535+c*1.07;e.cyl(1118245,l,.69,o+.945,.474,.077,.474,[gt/2,0,0],18),e.cyl(2696260,l,.69,o+1,.363,.059,.363,[gt/2,0,0],18),e.cyl(1184039,l,.69,o+1.025,.209,.077,.209,[gt/2,0,0],18)}e.coat(1).box(r===1?2347007:16725385,a,1.315,o+.989,2.28,.031,.044).coat(0)}e.finish(s.stage);let i=[["guest",-7.43,-3.16,"drink"],["foot",7.477,-4.74,"pump"],["skater",6.433,-5.361,"smoke"],["foot",-6.277,-4.534,"cheer"],["guest",8.002,-.298,"dance"],["foot",-9.525,-.805,"dance"]];for(let[r,a,o,c]of i){let l=new Oe(s.stage,r,.771,!1);if(l.offset=a*3,l.at(a,0,o,-Xn(a)*.924),Math.abs(a)>6){let u=new we;u.box(2300982,a,-.541,o,1.59,1.082,1.346),u.box(3551821,a,-.057,o,1.613,.115,1.388),u.box(591395,a,-.506,o+.698,1.409,.712,.012);for(let f=-1;f<2;f++)u.box(3748949,a+f*.402,-.51,o+.711,.261,.467,.039);u.coat(1).box(a>0?15545991:3759560,a,-.075,o+.702,1.602,.041,.021),u.finish(s.stage)}let h=null;if(c==="drink"||c==="smoke"){let u=new we;c==="drink"?(u.cyl(15940931,0,-.023,0,.115,.357,.096),u.cyl(16709073,0,.144,0,.119,.064,.115)):(u.cyl(16773070,0,.01,.101,.018,.34,.02,[gt/2,0,0],6),u.coat(1).ball(16729124,0,.01,.27,.031)),h=u.finish(s.stage)}t.push({a:l,action:c,prop:h,x:a})}let n=["skater","foot"].map((r,a)=>{let o=new Oe(s.stage,r,.67,!1),c=tl(s.stage);return c.scale.setScalar(.689),{a:o,b:c}});return r=>{for(let{a,action:o,prop:c,x:l}of t){let h=r+l*13.15;a.pose(c&&Z(h*1.37)<0?"idle":o,h),c&&(c.position.copy(a.point("hand-1",0,.064,.143)),c.rotation.y=a.dir,o==="smoke"&&Math.floor(r*8)!==Math.floor(s.old*8)&&s.effects.burst(a.point("hand-1",0,.073,.4),1,["#b9d2ff"],.267,"smoke",{y:.82,g:-.01,size:.069,life:1.46}))}for(let[a,{a:o,b:c}]of n.entries()){let l=r*(a?.758:.904)+4.14*a,h=Z(l)*9.12,u=-7.05-a*.785,f=.27+ft(6.01,9.124,Yt(h))*1.25;c.position.set(h,f,u),c.rotation.z=.802*Xn(h)*ft(6.005,9.124,Yt(h)),o.at(h,f+.009,u,Ft(l)>.005?.427:-.479).pose("skate",l),o.anchor.rotation.z=c.rotation.z}}}var rl,Sf=Be(()=>{$e();Sn();el();Xc();bf();rl=class{constructor(t,e){this.g=t,this.story=e,this.air=!1,t.newSet("denEntry"),t.chapter("door"),t.hud(0),this.visitors=["ace","don","jordan"].map((i,n)=>new sn(t,i,1)),this.light=Ee(t.stage,xe,0,1,-1.5,5.53,4.25,15626751,.815),t.audio.fx("engine",.46)}update(t){let e=this.g.t;this.g.part==="door"?this.outside(e):this.g.part==="party"?this.surprise(e):(this.pipe.update(e,t),this.air=this.pipe.air)}outside(t){let{g:e,visitors:i}=this,n=ft(.599,5.937,t),r=1.044+.519*n,a=Bi(.5-e.aspect/4.6/r,.22-(.272-.163*n)*e.aspect/2.3/r),o=10.773/r,c=o*e.aspect/2,l=(.22-a)*2.3*r*o;e.shot(0,o*.186,o,0,0,0,0,25),e.backdrop("hideout",{zoom:r,shift:a,offset:-.201+.186/r}),this.light.position.x=l*1.06,this.light.material.opacity=.512+.123*Z(7*t),e.shade(1-ft(0,.576,t)+ft(5.477,6.127,t),t<2?"#06051d":"#ffcbff");for(let[h,u]of i.entries()){let f=[.048,1.089,1.641][h],d=t-f,g=Fe(0,1.019,d),x=Fe(1.019,1.843,d),m=Fe(1.843,3.839,d),p=1.225+1.783*ft(.162,.937,m),y=l-6.789,b=te(-c-2.55,y-2.486,g),v=b+2.486*x+6.789*m,A=-.965-h*.353,E=te(A,0,m),R=te(1,.609,m);u.visible(d>0&&m<1),u.actor.visible&&(u.actor.turn.scale.setScalar(R*(1-ft(.938,1,m))),u.actor.flash=ft(.903,.995,m),x<=0?(u.at(v,0,A,1,"ride",d,0,.031),u.actor.shadow.visible=!1):(u.b.at(b-.824*x-5.429*m,A+.618-.493*x,0,1,t,.034,!1,.42),u.b.visible(m<.42),u.actor.shadow.visible=!0,u.actor.at(v,(1-x)*.614+1.565*Z(x*gt),0,p,E).pose(x<1?"leap":"run",d,x)),e.at(f+1.028)&&e.audio.fx("jump",.67),e.at(f+1.833)&&e.audio.fx("land",.61),e.at(f+3.719)&&(this.light.material.opacity=1,e.effects.burst(Rt(l,.642,.344),16,["#ff9efe","#fff6b1","#854eff"],2.57,"star",{life:.581,size:.139,g:3.36})))}t>6.161&&this.inside()}inside(){let t=this.g;t.newSet("club"),t.chapter("party"),t.hud(0),t.audio.music("skate",.857),this.cake=xf(t.stage,.541,.431),this.sign=_f(t.stage),this.gift=gf(t.stage),this.chorus=Ox(t),this.cast={};for(let[e,i]of Object.entries({J:"jordan",N:"ninja",A:"jasmine",D:"don",L:"leo",R:"raph",M:"mike",F:"ace"})){let n=new Oe(t.stage,i,i==="jasmine"?1:i==="ninja"?1.073:.948);n.offset=Object.keys(this.cast).length*1.733,this.cast[e]=n}this.gift.visible=this.cast.N.visible=!1,this.random=We(267),this.charm=Ee(t.stage,xe,0,0,0,.965,.925,16768591,.91),this.sign.visible=!1}surprise(t){let{g:e,cast:i,sign:n,gift:r}=this,{J:a,N:o,A:c,D:l,F:h,L:u,M:f,R:d}=i,g=e.audio,x=e.effects,m=Fe(.134,3.176,t),p=Fe(.548,3.752,t),y=Fe(4.348,5.507,t),b=ft(4.615,5.292,t),v=ft(4.846,5.408,t),A=t>9.212&&t<10.993,E=Fe(10.461,11.229,t),R=Fe(10.834,11.956,t),P=ft(13.882,15.345,t),w=t>=14.616,S=t>15.427&&t<17.907,I=ft(8.279,9.393,t)*(1-ft(10.362,11.132,t)),N=ft(11.241,12.706,t),B=ft(2.669,4.549,t),k=Ht(8.652,14.085/e.aspect),j=-1.286*(1-B)+I*2.63-N*(2.675+.259*Z(gt*P)),X=te(k+1.609*(1-B),6.328,I);X=te(X,5.973+.432*Z(P*gt),N);let st=te(te(2.454,3.146,B),1.69,Ht(N,I));e.shot(j,st,X,.142-.051*N,0,.082*I-.117*N,-.035*Z(gt*P),19-I*4-N*6),e.backdrop("club",{zoom:1+.125*B+.314*Ht(N,I),shift:.034*j*B,offset:-.048*B-.078*Ht(N,I),pulse:.145+.111*Z(9*t)+.23*Z(P*gt),night:.164}),e.shade(1-ft(.002,.689,t)+ft(17.932,18.677,t),t<2?"#ffcbff":"#07031f"),this.chorus(t),this.cake.obj.scale.setScalar(1+.064*Z(v*gt)),this.cake.update(t,y),n.visible=v>.002,n.scale.setScalar(v*(1+.15*Z(v*gt))),n.rotation.z=.052*Z(2.78*t);let q=ft(8.109,8.973,t);n.position.y=5.527+.35*Z(v*gt)+.053*Ft(t*3)+q*4.75,q>=1&&(n.visible=!1);let ct=t>4.712,rt=-3.884-(1-m)*(e.aspect*k*.67+1.616)+.517*N,vt=.911,Gt=m<1,Qt=t>=11.737&&P<.395,dt=Gt?"run":Qt?"hold":P>.01&&P<.95?"cheer":S?"win":t>4.866&&t<6.836?"surprise":"idle",ee=w?o:a,J=1.105-.67*ft(4.128,5.528,t)+.42*ft(8.847,11.726,t)-.785*N+P*gt*6;a.visible=!w,o.visible=w;let nt=.463*Z(gt*P);ee.at(rt,nt,vt,J).pose(dt,t,P,Gt?-.108:N?.051:.241,S),l.at(-5.534-(1-p)*k*e.aspect*.601,0,-.373,1.097-.721*ft(4.188,5.185,t)).pose(p<1?"run":ct?"pump":"idle",t+.462,0,.316);let St=ft(3.343,4.011,t)*(1-ft(4.581,5.039,t));c.at(-1.754+St*.196,.019,.151,-.468+1.276*ft(3.243,4.076,t)*(1-b)).pose(t<3.59?"idle":t<4.768?"show":N>.1?"pump":"cheer",t-.363,y),u.at(5.068,0,-.191,-.624).pose(ct?"cheer":"idle",t+.674,0,-.269),f.at(-3.561,0,-3.788,.39,1.379).pose(ct?"pump":"idle",t+.453),d.at(3.571,0,-3.731,-.43,1.376).pose(ct?"cheer":"idle",t+1.282),h.at(2.904-St*.237,0,.373,-.807+.427*I).pose(E>0&&E<1?"throw":t<3.65?"idle":t<4.8?"show":t>8.49&&t<10.45?"hold":"pump",t,E,-.136,A);let Dt=ft(3.713,4.227,t)*(1-ft(4.362,4.692,t));if(c.reach(1,Rt(-.802,1.851+y*3.311,.905),Dt),h.reach(-1,Rt(1.823,1.764+y*3.524,.911),Dt),this.charm.visible=t<4.459,this.charm.visible&&this.charm.position.copy(h.point("hand-1",0,0,.145)),e.at(4.396)&&g.fx("strike"),e.at(4.863)){g.sample("cheer",.693),g.fx("spark"),x.flash=.334,x.burst(Rt(.549,3.01,1.292),15,["#ffe58a","#fffac2"],4.313,"star",{g:6,life:1.322,size:.136});for(let wt of[-1,1])x.burst(Rt(wt*5.416,1.419,.963),54,Hs,4.14,"confetti",{life:3.59,size:.109,y:6.39,g:6.47,x:-wt*2.196})}if(t>4.953&&t<9.066&&e.at(t-t%.103)&&x.burst(Rt(.54,2.811,.898),1,["#ffed4e","#fff1bf"],1.144,"star",{y:.43,g:.55,life:.753,size:.128}),A?e.talk("ace","Take this!","gift"):S?e.talk("ninja","Cowabunga!","win"):e.talk(null,null),r.visible=t>=8.514&&P<.501,r.visible){let wt=h.point("hand-1",0,.112,.185),kt=Mf(a);kt.y+=.073,E<=0&&(wt=Mf(h)),!this.from&&R>0&&(this.from=wt.clone()),R>0&&R<1?(r.position.copy(this.from).lerp(Rt(-3.045,1.78,1.608).lerp(kt,ft(.857,1,R)),R),r.position.y+=2.091*Z(gt*R),e.at(t-t%.033)&&x.burst(r.position,1,["#fbc520","#ff9fff"],1.159,"star",{g:3,size:.088})):r.position.copy(R>0?kt:wt),r.rotation.y=R*ae+P*gt*6,r.rotation.z=R*ae,r.scale.setScalar(ft(8.514,8.871,t)*(1-ft(.083,.46,P)))}e.at(10.834)&&g.fx("strike"),e.at(11.968)&&(g.fx("land"),x.ring(r.position,"#ffec53",.946,.297)),e.at(13.864)&&g.fx("spin"),P>0&&P<1&&e.at(t-t%.064)&&x.burst(Rt(rt+1.243*Z(P*ae*2),.65+2.527*P,vt+.406),4,["#bb83ff","#fee242","#ffe6ff"],1.623,"star",{life:.489,g:2.9,size:.139}),e.at(14.618)&&(g.fx("spark"),x.flash=.608,x.ring(Rt(rt,1.536,vt),"#ffef72",3,.669),x.burst(Rt(rt,1.535,vt),43,Hs,6.548,"confetti",{size:.143,g:6.382,life:1.548})),e.at(15.821)&&g.sample("cheer",.335),t>18.727&&(this.pipe=new sl(e))}}});var al,Bx,wf=Be(()=>{$e();Sn();Bc();df();Sf();zs();al=class{constructor(t){this.g=t}title(){let t=this.g;t.newSet("title"),t.chapter("title"),t.hp=[16,16],t.score=[0,0],t.audio.music(null,.26),Lt("title").hidden=!1,this.river=this.party=null,t.shot(0,1.7,8),this.run=0,this.jump=0,this.atk=0}begin(){let t=this.g;t.newSet("card"),t.chapter("card"),t.input.reset(),t.audio.fx("start"),Lt("card").hidden=!1,this.sil=new Oe(t.stage,"foot",1.013).color(8063187).ghost()}enterBridge(){let t=this.g;t.newSet("bridge"),t.chapter("bridge"),cf(t.stage),this.portal=new Vs(t.stage),this.J=new Oe(t.stage,"jordan"),this.D=new Oe(t.stage,"don",.97),this.F=new Oe(t.stage,"ace",.97),this.D.offset=2,this.F.offset=.452,this.glint=Ee(t.stage,xe,0,0,0,1.4,1.4,16767798,1),this.glint.visible=!1,this.portal.group.visible=!1,this.D.visible=this.F.visible=!1,t.audio.music("city",.865),this.jx=0,this.jz=0,this.dx=0,this.dy=0,this.cx=0,this.followTime=0}enterRiver(){this.river=new il(this.g,this),this.portal=this.J=this.D=this.F=this.sil=this.glint=null}arrive(){this.party=new rl(this.g,this)}update(t){let e=this.g,i=e.t;switch(e.part){case"title":e.backdrop("steel",{shift:.035*Z(i*.123),span:2.145,horizon:.243,offset:.017,night:.362}),e.shade(1-ft(0,.526,i));break;case"card":{e.shot(0,3.782,8.316,0),e.backdrop("black"),e.shade(1-ft(0,.169,i)+ft(3.94,4.36,i),"#000000");let r=-.452+.234*i;this.sil.at(r,0,-.74,1.49).pose("walk",i+.131),Lt("card").style.setProperty("--on",i>1.04?1:0),e.at(.354)&&e.audio.sample("card",.88),i>4.36&&this.enterBridge();break}case"bridge":this.walk(i,t);break;case"follow":this.follow(i,t);break;case"rift":this.rift(i,t);break;case"through":this.through(i,t);break;case"arrival":case"river":case"dock":this.river.update(t);break;case"door":case"party":case"end":this.party.update(t);break}}city(t,e=1.68,i=7.85,n=.154,r=0,a=0){let o=this.g;o.shot(t,e,i,n,r,a),o.backdrop("steel",{shift:t*.0123+a*.095,span:1.493+Ht(0,8-i)*.094,horizon:.434+Bi(0,(e-1.7)*.051),offset:-.126})}walk(t){let e=this.g,i=e.audio,n=this.J,r=this.D,a=this.F,o=7.04,c=13.72,l=Kt(t/o),h=t-o,u=Kt(h/.53),f=Fe(9.662,10.93,t),d=c*l,g=.049+.125*Z(t*.958);this.jx=d-te(0,.334,_i(u)),this.jz=t>o?.091:g,this.dx=this.jx+1.63;let x=ft(7.443,9.873,t),m=1-ft(.001,4.54,t);if(this.cx=d+.666+.9*Z(l*gt)-.626*Z(u*gt),this.city(this.cx,1.528+.876*m-.159*x,7.828+1.469*m-1.824*x,.113+.092*m+.038*x,0,-.11*m-.054*x),e.shade(1-ft(0,.789,t),"#010114"),n.at(this.jx,h>0?.49*Z(u*gt):0,this.jz,te(1.002,.636,x)+.149*Z(l*gt)),t<o?(n.pose("walk",t*.909,0,.774*ft(1.42,2.9,t)*(1-ft(4.04,5.63,t))-.299),Math.floor(t*1.854)!==Math.floor(e.old*1.854)&&i.fx("step",.63)):(n.flash=h<1.75&&h>.195&&Z(h*20)>0?.714:0,n.pose(h<.53?"fall":t<9.662?"down":f<1?"rise":"idle",t,h<.53?u:f,.159)),t>5.82&&h<1.16?(a.visible=!0,a.at(c+h*10.66,.033,.38,1.242).pose("run",t*1.473),e.at(6.14)&&i.fx("strike",.58)):a.visible=!1,e.at(o)&&(e.hp[0]=13,e.effects.val(Rt(c-.13,1.62,.3)),e.effects.pop(Rt(c-.388,2.45,.56),"WHAM!","#ffde34",.821,1.414),e.shake=.185),e.at(7.521)&&i.fx("land"),t>7.723){let p=1-ft(7.72,9.172,t),y=ft(9.1,9.726,t);if(r.visible=!0,r.at(this.dx-p*12.6-.583*y*(1-_i(f)),.01,-.299-.315*p,p>.014?1.213:-.793),p>.014?r.pose("run",t*1.43):t<10.94?r.pose("lift",t,1-y+f,-.143):r.pose(t>11.353?"talk":"idle",t,0,-.146,t>11.366&&t<15.259),t>9.193&&t<10.845){let b=ft(9.255,9.672,t)*(1-ft(10.553,10.814,t)),v=n.point("arm-1").lerp(r.point("arm1"),.504).add(Rt(0,-.142,.132));n.reach(-1,v,b),r.reach(1,v,b)}e.at(10.73)&&(i.fx("spark"),e.hp[0]=16,e.effects.burst(Rt(this.jx,1.41,.097),9,["#fff1ad","#ffbf16"],1.81,"star",{g:1,y:1.98,size:.086}))}t>11.24&&e.hud(2),t>11.368&&e.talk("don","Hey dude! The Clan stole the CROWN JEWELS. We need your help!","help"),t>15.942&&(e.chapter("follow"),e.controls(2),i.fx("go"),this.dx=this.jx+1.63,this.camX=this.cx,this.facing=1.065,this.jump=0,this.atk=0,this.walktime=0)}follow(t,e){let i=this.g,n=i.input,r=i.audio,a=n.x,o=n.z,c=Ht(1,Math.hypot(a,o));this.dx=Math.min(31.567,this.dx+5.958*e),this.jx=Kt(this.jx+a*5.85*e/c,12.5,29.82),this.jz=Kt(this.jz+o*3.414*e/c,-1.22,1.19);let l=ft(26.8,29.81,this.jx);this.jz=te(this.jz,.12,l);let h=ft(0,.674,t);this.camX=te(14.361,this.jx+1.641+2.012*l,h),this.city(this.camX,1.421+.33*h,6.02+1.983*h+l*(Ht(8.25,12.3/i.aspect)-8),.161),this.D.at(this.dx,0,-.48,1.142).pose(this.dx<31.55?"run":"idle",t,0,-.2),this.portal.at(36.924,0,-.4,i.time,1),this.F.visible=!0,this.F.at(35.68,0,.113,-1.015).pose("idle",t),this.playerMotion(a,o,e),Lt("go").hidden=a>.16||l>.67,i.hint(t>2.9&&this.jx<14.6?"Move right to follow Don":""),this.jx>=29.819&&(i.chapter("rift"),this.J.at(29.82,0,.12,1.12),this.jump=this.atk=0,r.fx("rift",.353))}playerMotion(t,e,i){let n=this.g,r=n.t,a=n.input,o=n.audio,c=this.J,l=Yt(t)+Yt(e)>.116;a.jump&&!this.jump&&(this.jump=.001,o.fx("jump")),a.attack&&!this.atk&&(this.atk=.001,o.fx("strike")),this.jump=this.jump>0&&this.jump<=.704?this.jump+i:0,this.atk=this.atk>0&&this.atk<=.347?this.atk+i:0,Yt(t)>.15&&(this.facing=Bx(t)*1.111),this.walktime+=i*Bi(1.154,Math.hypot(t,e)*1.231);let h=Kt(this.jump/.704);c.at(this.jx,4*h*(1-h)*1.199,this.jz,this.facing-.171*e),this.jump?c.pose("jump",n.time,h):this.atk?c.pose("punch",n.time,this.atk/.347):c.pose(l?"run":"idle",l?this.walktime:r,0,-.183),this.jump>.7&&this.jump-i<.7&&o.fx("land",.548),l&&!this.jump&&Math.floor(r*3.47)!==Math.floor(n.old*3.47)&&o.fx("step",.574)}rift(t){let{J:e,D:i,F:n,portal:r,glint:a}=this,o=this.g,c=o.audio,l=Fe(2.37,3.24,t),h=Fe(6.812,7.697,t),u=ft(.333,1.096,t)*(1-ft(2.156,3.27,t));if(this.city(33.48+.705*u,1.797,Ht((11.91+1.16*u)/o.aspect,8.255-1.24*u),.138),r.at(36.924,0,-.4,o.time),e.at(29.82,0,.12,1.171).pose("idle",t,0,-.176),n.visible=l<1,n.visible){if(n.at(35.67+l*1.347,.127*l+1.477*Z(l*gt)+.758*l,.11-l*.559,-.8+2.17*ft(2.003,2.52,t)),n.turn.scale.setScalar(.97*(1-ft(.46,1,l))),n.pose(l?"jump":t>.379?"show":"idle",t,l),a.visible=t>.42&&l<.85,a.visible){a.position.copy(n.point("hand-1",0,-.054,.068));let f=.966+.373*Z(t*16);a.scale.set(f,f,1),t<2.12&&Math.floor(18*t)!==Math.floor(18*o.old)&&o.effects.burst(a.position,1,["#ffea5b","#ffffff"],.906,"star",{g:1.141,y:.292,size:.144})}}else a.visible=!1;if(o.at(.48)&&c.fx("spark"),o.at(2.359)&&c.fx("jump"),(o.at(3.088)||o.at(7.498))&&(c.fx("warp"),o.effects.flash=.354,o.effects.ring(Rt(36.85,2.145,-.18),"#b6ecff",2.73,.58)),t>3.32&&t<6.563?o.talk("don","After him dude! Cowabunga!","go"):o.talk(null,null),i.visible=h<1,i.visible){let f=Fe(6.348,6.82,t),d=t>=3.32&&t<6.39;i.at(31.564+f*2.76+h*2.618,1.457*Z(h*gt)+h*.906,-.48,1.109-2.062*ft(3.1,3.42,t)*(1-ft(6.026,6.343,t))),i.turn.scale.setScalar(.97*(1-ft(.442,1,h))),i.pose(h?"jump":f?"run":d?"talk":"idle",t,h,-.107,d)}o.at(6.81)&&c.fx("jump"),t>7.89&&(o.chapter("through"),o.controls(1),c.fx("go"),this.facing=1.103,this.jump=0,this.atk=0,this.launch=0)}through(t,e){let i=this.g,n=Ht(0,i.input.x),r=this.J;this.launch||(this.jx=Math.min(34.07,this.jx+n*5.954*e),this.playerMotion(n,0,e),this.jx>=34.07&&(this.launch=.001,i.audio.fx("jump"),i.controls(0)));let a=Kt(this.launch/.87);this.launch&&(this.launch+=e,r.at(34.07+2.93*a,1.651*Z(a*gt)+a*.87,.1-.511*a,1.187).pose("leap",t,a),r.turn.scale.setScalar(Ht(1e-4,1-ft(.458,1,a))),this.launch-e<.61&&this.launch>=.61&&(i.audio.fx("warp"),i.audio.music(null,.33))),this.portal.at(36.924,0,-.4,i.time,1+1.985*ft(.51,1,a)),Lt("go").hidden=n>.17||!!this.launch,i.hint(t>2.43&&this.jx<30.34?"Move right into the portal":""),this.city(33.48+1.242*ft(29.82,34.07,this.jx)+2.107*_i(a),1.797+.41*a,Ht(8.255,12.3/i.aspect)-2.75*_i(a),.138),i.shade(ft(.571,1,a),"#b8fcff"),this.launch>1.047&&this.enterRiver()}},Bx=s=>s<0?-1:1});var ol,Tf=Be(()=>{$e();zs();ol=class{constructor(t){this.g=t,this.el=Lt("fx"),this.ctx=this.el.getContext("2d"),this.clear(),this.rng=We(5420)}resize(){this.dpi=Math.min(devicePixelRatio,2,1430/this.g.width),this.el.width=Math.round(this.g.width*this.dpi),this.el.height=Math.round(this.g.height*this.dpi),this.ctx.setTransform(this.dpi,0,0,this.dpi,0,0)}clear(){this.particles=[],this.words=[],this.rings=[],this.trails=[],this.flash=0,this.speed=0}tick(t){for(let e of this.particles)e.t+=t,!(e.t>e.life)&&(e.v.y-=e.g*t,e.pos.addScaledVector(e.v,t),e.type==="confetti"&&(e.pos.x+=.78*t*Z(e.t*6+e.spin)));this.particles=this.particles.filter(e=>e.t<e.life);for(let e of[this.words,this.rings,this.trails])for(let i of e)i.t+=t;this.words=this.words.filter(e=>e.t<e.life),this.rings=this.rings.filter(e=>e.t<e.life),this.trails=this.trails.filter(e=>e.t<e.life),this.flash=Math.max(0,this.flash-t*3.58)}burst(t,e=22,i=["#ffda34","#ff6422","#fffae8"],n=4,r="spark",a={}){let o=this.rng;for(let c=0;c<e&&this.particles.length<280;c++){let l=o()*ae,h=n*(.21+o()*.98),u=(a.life||.47)*(.54+o()*.75);this.particles.push({pos:t.clone(),v:Rt(Ft(l)*h+(a.x||0),Z(l)*h+(a.y??.84),n*(o()-.5)),color:i[c%i.length],t:0,life:u,type:r,spin:o()*ae,size:(a.size||.067)*(.41+o()),g:a.g??10})}}pop(t,e,i="#ffe72e",n=.72,r=1){this.words.push({pos:t.clone(),text:e,c:i,life:n,t:0,scale:r})}ring(t,e="#fff7b6",i=1.62,n=.386){this.rings.push({pos:t.clone(),c:e,r:i,t:0,life:n})}trace(t,e,i=1,n=1){this.trails.push({pos:t.clone(),wide:i,c:e,dir:n,t:0,life:.22})}val(t,e="punch"){this.g.shake=e==="bot"?.13:.086,this.g.audio.fx(e==="bot"?"bot":"hit"),this.ring(t),this.burst(t,20,["#ffc324","#fffdd9","#fc6841"],6,"spark",{g:12}),this.burst(t,5,["#fffac2","#ffee22"],4,"star",{life:.518,size:.116})}draw(){let t=this.g,e=this.ctx,i=t.width,n=t.height,r=t.time,a=n/t.frame;if(e.clearRect(0,0,i,n),t.part==="title"){for(let c=0;c<51;c++){let l=(.16+c*.618+r*.024)%1*i,h=n*(1-(c*.477+r*.052)%1),u=n*(.0015+c%5*66e-5);e.globalAlpha=.24+.75*(.5+.5*Z(r*2.4+c*13.6)),e.fillStyle=c%4?"#ffaf5a":"#fffdec",e.fillRect(l,h,u,u*1.38)}let o=r%5*.9;o<1&&(e.strokeStyle="#ffeeaf",e.lineWidth=1.7,e.globalAlpha=Z(o*gt),e.beginPath(),e.moveTo(i*(1-.46*o),n*(.04+o*.3)),e.lineTo(i*(1.069-.46*o),n*(-.005+o*.3)),e.stroke()),e.globalAlpha=1}if(this.speed>0){e.lineCap="round";for(let o=0;o<35;o++){let c=i*(1.1-(o*.8927+r*(.65+o%5*.377))%1*1.6),l=(o%2?.74:.016)+.24*(o*1.756%1);e.globalAlpha=(.1+.076*(o%4))*this.speed,e.strokeStyle=o%3?"#9dddff":"#ffc7ed",e.lineWidth=n*(.001+.001*(o%3)),e.beginPath(),e.moveTo(c,l*n),e.lineTo(c+i*.098*(1+o%3),l*n),e.stroke()}e.globalAlpha=1}for(let o of this.trails){let[c,l]=t.project(o.pos),h=o.t/o.life;e.globalAlpha=(1-h)*.74,e.fillStyle=o.c,e.beginPath(),e.moveTo(c,l),e.lineTo(c-a*(.6+h*3.6)*o.dir,l+a*.083),e.lineTo(c-a*.43*o.dir,l+a*o.wide*.066),e.fill()}for(let o of this.particles){let[c,l]=t.project(o.pos),h=o.t/o.life,u=o.size*a*(1-.58*h);if(!(c<0||c>i||l<0||l>n)){if(e.globalAlpha=1-ft(.56,1,h),e.fillStyle=o.color,e.strokeStyle=o.color,o.type==="spark"||o.type==="jet"){e.lineWidth=Math.max(.74,u*.497),e.beginPath(),e.moveTo(c,l),e.lineTo(c-a*o.v.x*.064,l+a*o.v.y*.064),e.stroke();continue}if(e.save(),e.translate(c,l),e.rotate(o.spin+o.t*7.58),o.type==="confetti"&&e.fillRect(-u,-.58*u,2*u,1.28*u*Ft(o.spin+o.t*10)),o.type==="star"){e.beginPath();for(let f=0;f<8;f++){let d=f*ae/8,g=f%2?.301:1.438;e.lineTo(g*u*Ft(d),g*u*Z(d))}e.closePath(),e.fill()}o.type==="smoke"&&(e.globalAlpha*=.154,e.beginPath(),e.arc(0,0,u*(1+4*h),0,ae),e.fill()),e.restore()}}for(let o of this.rings){let[c,l]=t.project(o.pos),h=o.t/o.life;e.globalAlpha=(1-h)**1.6,e.strokeStyle=o.c,e.lineWidth=1+a*.063*(1-h),e.beginPath(),e.arc(c,l,a*o.r*(.11+.89*h**.654),0,ae),e.stroke()}e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";for(let o of this.words){let[c,l]=t.project(o.pos),h=o.t/o.life,u=o.scale*n*.081*(1+.38*Z(h*3*gt)*Math.max(0,1-1.68*h));e.save(),e.globalAlpha=1-ft(.62,1,h),e.translate(Kt(c,n*.19,i-n*.19),Kt(l-h*n*.121,.195*n,.84*n)),e.rotate(-.133),e.fillStyle=o.c,e.strokeStyle="#190d2a",e.lineWidth=u*.169,e.font=u+"px Bang",e.strokeText(o.text,0,0),e.fillText(o.text,0,0),e.restore()}e.globalAlpha=1,this.flash>0&&(e.fillStyle="rgba(223,251,255,"+this.flash+")",e.fillRect(0,0,i,n))}}});var Vx=Lf(()=>{Fi();$e();Sn();af();lf();zs();wf();Tf();var kx={don:"Donatello",jordan:"Jordan",foot:"Foot Soldier",ace:"Foot Soldier",jasmine:"Jasmine",ninja:"Jordan"},zx={don:"#bd83ff",jordan:"#ffda2b",foot:"#ff7bc5",ace:"#ff7bc5",jasmine:"#ffd2bd",ninja:"#ffda2b"},ki=(s,t)=>{s.hidden!==t&&(s.hidden=t)},ll=(s,t)=>{s.textContent!==t&&(s.textContent=t)},jc=class{constructor(){this.scene=new Ss,this.camera=new He(32,1,.05,150),this.renderer=new Go({canvas:Lt("world"),antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(591142),this.bg=new Zo(this.scene),this.stage=Te(this.scene),this.audio=new Jo,this.effects=new ol(this),this.part="boot",this.time=0,this.shake=0,this.pads=0,this.input=new $o(this),this.ram=new Map,this.faces={},this.ready=!1,this.players=[Lt("hp1"),Lt("hp2")].map(t=>{let e=t.querySelector(".bar");return{panel:t,score:t.querySelector("small"),bars:Array.from({length:16},()=>e.appendChild(document.createElement("i")))}}),this.story=new al(this),this.scale=1,this.slow=0,this.manual=!1,this.raf=this.raf.bind(this),this.resize=()=>this.fit(),addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",()=>this.fit()),Lt("world").addEventListener("webglcontextlost",t=>{t.preventDefault(),this.paused=!0,Zc("The graphics paused. Reload to start over.")}),Lt("world").addEventListener("webglcontextrestored",()=>{Lt("failure").hidden=!0,this.fit()}),this.fit()}fit(){let t=Math.round(window.visualViewport?.width||innerWidth),e=Math.round(window.visualViewport?.height||innerHeight),i=t<e;this.paused=i||document.hidden,this.paused&&this.input.reset(),this.audio.pause(this.paused),Lt("rotate").hidden=!i,this.last=performance.now();let n=Math.min(t,Math.round(e*20/9)),r=Math.min(e,Math.round(t*.75));this.width=n,this.height=r,this.aspect=n/r,Object.assign(Lt("stage").style,{width:n+"px",height:r+"px",top:Math.round((e-r)/2)+"px",left:Math.round((t-n)/2)+"px"}),Lt("stage").style.setProperty("--h",r/100+"px"),Lt("stage").style.setProperty("--w",n/100+"px"),this.setPixels(),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix(),this.effects.resize()}setPixels(){this.ratio=Math.min(window.devicePixelRatio||1,2.6,Math.sqrt(19e5/(this.width*this.height)))*this.scale,this.renderer.setSize(Math.max(1,Math.round(this.width*this.ratio)),Math.max(1,Math.round(this.height*this.ratio)),!1)}async boot(){await Promise.all([this.bg.ready,Lt("mark").decode(),...["40px Bang","40px Pixel","italic 800 40px Barlow","40px Round"].map(t=>document.fonts.load(t))]),this.portraits(),this.hp=[16,16],this.score=[0,0],this.story.title(),this.tick(.001),this.draw(),this.ready=!0,Lt("startload").hidden=!0,this.last=performance.now(),requestAnimationFrame(this.raf)}portraits(){let t=new Ss,e=new Is(-.622,.622,.622,-.622,.05,10);this.renderer.setClearColor(0,0),this.renderer.setSize(220,220,!1);let i=new di(220,220,{samples:0});this.renderer.setRenderTarget(i);let n=new Uint8Array(48400*4);for(let r of["jordan","don","ace","ninja","jasmine"]){let a=new Oe(t,r);a.at(0,0,0,r==="don"?-.36:.31),a.pose("idle",1.97);let o=a.point("head",0,r==="jordan"?.487:.388,.04).y;e.position.set(0,o+.038,5),e.lookAt(0,o,0),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.readRenderTargetPixels(i,0,0,220,220,n);let c=document.createElement("canvas");c.width=c.height=220;let l=c.getContext("2d"),h=l.createImageData(220,220);for(let u=0;u<220;u++)h.data.set(n.subarray(u*880,(u+1)*880),(219-u)*880);l.putImageData(h,0,0),this.faces[r]=c,this.renderer.setRenderTarget(i),t.remove(a.group),Dc(a.group)}i.dispose(),this.renderer.setRenderTarget(null),this.renderer.setClearColor(591142,1),this.faces.foot=this.faces.ace,this.avatar("jordan",Lt("hp1")),this.avatar("don",Lt("hp2")),this.setPixels()}avatar(t,e){let i=e.querySelector("canvas"),n=i.getContext("2d");n.clearRect(0,0,160,160),n.drawImage(this.faces[t],0,0,160,160)}newSet(t){this.setName!==t&&(Dc(this.stage),this.setName=t,this.effects.clear(),this.shake=0)}chapter(t){this.part=t,Lt("stage").dataset.scene=t;for(let e of["title","card","end","dialog","go","hint","banner","meter"])ki(Lt(e),!0);this.t=0,this.old=-.1,this.dialogue=null,this.controls(0),this.shade(0),this.effects.flash=0,this.hud(t==="card"||t==="bridge"?1:t==="title"||t==="end"?0:2)}controls(t){this.pads!==t&&this.input.reset(),this.pads=t,ki(Lt("controls"),!t),ki(Lt("jump"),t!==2),ki(Lt("attack"),t!==2)}hud(t){ki(Lt("hud"),!t),ki(Lt("sound"),t===0&&this.part==="title"),ki(Lt("hp2"),t<2)}health(){for(let t=0;t<2;t++){let e=this.players[t];ll(e.score,String(this.score[t])),e.last!==this.hp[t]&&(e.bars.forEach((i,n)=>i.classList.toggle("empty",n>=this.hp[t])),e.last=this.hp[t])}}talk(t,e,i){let n=Lt("dialog");this.dialogue!==e&&(this.dialogue=e,ki(n,!e),e&&(this.avatar(t,n),n.style.setProperty("--accent",zx[t]),n.querySelector("h2").textContent=kx[t],n.querySelector("p").innerHTML=e.replace("CROWN JEWELS","<b>CROWN JEWELS</b>"),n.classList.toggle("single",e.length<29),i&&this.audio.sample(i,.88)))}hint(t=""){ki(Lt("hint"),!t),ll(Lt("hint"),t)}banner(t="",e=""){ki(Lt("banner"),!t),ll(Lt("banner").querySelector("small"),e),ll(Lt("banner").querySelector("b"),t)}shade(t,e="#040218"){let i=Lt("shade");i.style.opacity=Kt(t),this.shadeColor!==e&&(i.style.backgroundColor=e,this.shadeColor=e)}shot(t,e,i,n=.157,r=0,a=0,o=0,c=13){let l=this.camera,h=Math.max(i,5.38);this.frame=h,l.fov=2*Math.atan(h/(2*c))*180/gt,l.position.set(t+c*Z(a)*Ft(n),e+c*Z(n),r+c*Ft(a)*Ft(n)),l.lookAt(t,e,r),l.rotateZ(o),this.shake>0&&(l.position.x+=Z(this.time*173.54)*this.shake,l.position.y+=Ft(this.time*154.11)*this.shake),l.updateProjectionMatrix(),l.updateMatrixWorld(),this.focus=t}backdrop(t,e){this.bg.set(t,this.aspect,e)}project(t){let e=t.clone().project(this.camera);return[(e.x+1)*this.width/2,(1-e.y)*this.height/2]}start(){this.part!=="title"||this.paused||!this.ready||(this.audio.unlock(),this.story.begin(),this.story.update(0))}resetGame(){this.part==="end"&&(this.input.reset(),this.audio.fx("start"),this.story.title(),this.story.update(0))}at(t){return this.old<t&&this.t>=t}tick(t){this.old=this.t,this.t+=t,this.time+=t,bn.tim.value=this.time,this.shake=Math.max(0,this.shake-t*.84);let e=this.part;this.effects.tick(t),this.story.update(t),this.input.drain(),e!==this.part&&this.story.update(0),this.health()}draw(){this.renderer.render(this.scene,this.camera),this.effects.draw()}raf(t){requestAnimationFrame(this.raf);let e=(t-this.last)*.001;if(this.last=t,this.paused||this.manual||e<.001)return;e>.036&&e<.18?this.slow++:e<.027&&(this.slow=Math.max(0,this.slow-1)),this.slow>36&&this.scale>.73&&(this.slow=0,this.scale*=.85,this.setPixels()),e=Math.min(.091,e);let i=Math.ceil(e*60);for(let n=0;n<i;n++)this.tick(e/i);this.draw()}};function Zc(s){Lt("startload").hidden=!0,Lt("failure").hidden=!1,Lt("failure").querySelector("p").textContent=s}try{new jc().boot().catch(t=>{console.error(t),Zc("The game could not finish loading. Check your connection and reload.")})}catch(s){console.error(s),Zc("Please open the link in a WebGL-enabled browser, such as Safari or Chrome.")}});Vx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
