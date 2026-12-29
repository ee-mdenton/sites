(()=>{var Ue=(s,t)=>()=>(s&&(t=s(s=0)),t);var $f=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);function tn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function se(s,t,e){return Math.max(t,Math.min(e,s))}function Qf(s,t){return(s%t+t)%t}function wl(s,t,e){return(1-e)*s+e*t}function Fi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function yc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Es(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yu(){let s=Es("canvas");return s.style.display="block",s}function As(s){s in hh||(hh[s]=!0,console.warn(s))}function bu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function td(){let s={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(n.r=en(n.r),n.g=en(n.g),n.b=en(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(n.r=Ss(n.r),n.g=Ss(n.g),n.b=Ss(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ln?hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[nn]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),s}function en(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Rl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Un.fromArray(s,r);let o=n.x*Math.abs(Un.x)+n.y*Math.abs(Un.y)+n.z*Math.abs(Un.z),c=t.dot(Un),l=e.dot(Un),h=i.dot(Un);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function Hl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function dd(s,t,e,i,n,r,a,o){let c;if(t.side===Be?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===ui,o),c===null)return null;ga.copy(o),ga.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ga);return l<e.near||l>e.far?null:{distance:l,point:ga.clone(),object:s}}function xa(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,fa),s.getVertexPosition(c,da),s.getVertexPosition(l,pa);let h=dd(s,t,e,i,fa,da,pa,Sh);if(h){let u=new U;$i.getBarycoord(Sh,fa,da,pa,u),n&&(h.uv=$i.getInterpolatedAttribute(n,o,c,l,u,new Mt)),r&&(h.uv1=$i.getInterpolatedAttribute(r,o,c,l,u,new Mt)),a&&(h.normal=$i.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};$i.getNormal(fa,da,pa,f.normal),h.face=f,h.barycoord=u}return h}function Yn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let i=Yn(s[e]);for(let n in i)t[n]=i[n]}return t}function pd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}function ya(s,t,e,i,n,r){bs.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(sr.x=r*bs.x-n*bs.y,sr.y=n*bs.x+r*bs.y):sr.copy(bs),s.copy(t),s.x+=sr.x,s.y+=sr.y,s.applyMatrix4(wu)}function Mc(){let s=0,t=0,e=0,i=0;function n(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function Ch(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*s+e}function bd(s,t){let e=1-s;return e*e*t}function Md(s,t){return 2*(1-s)*s*t}function Sd(s,t){return s*s*t}function or(s,t,e,i){return bd(s,t)+Md(s,e)+Sd(s,i)}function wd(s,t){let e=1-s;return e*e*e*t}function Td(s,t){let e=1-s;return 3*e*e*s*t}function Ed(s,t){return 3*(1-s)*s*s*t}function Ad(s,t){return s*s*s*t}function lr(s,t,e,i,n){return wd(s,t)+Td(s,e)+Ed(s,i)+Ad(s,n)}function Cd(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Tu(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Ld(s,t,r,e)),s.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<n;f+=e){let d=s[f],g=s[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Pr(r,a,e,o,c,l,0),a}function Tu(s,t,e,i,n){let r;if(n===Wd(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Rh(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Rh(a/i|0,s[a],s[a+1],r);return r&&Fs(r,r.next)&&(Lr(r),r=r.next),r}function Hn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Fs(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Lr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Pr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Bd(s,i,n,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Id(s,i,n,r):Rd(s)){t.push(c.i,s.i,l.i),Lr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Pd(Hn(s),t),Pr(s,t,e,i,n,r,2)):a===2&&Dd(s,t,e,i,n,r):Pr(Hn(s),t,e,i,n,r,1);break}}}function Rd(s){let t=s.prev,e=s,i=s.next;if(Ae(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(n,r,a),u=Math.min(o,c,l),f=Math.max(n,r,a),d=Math.max(o,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ar(n,o,r,c,a,l,g.x,g.y)&&Ae(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Id(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ae(n,r,a)>=0)return!1;let o=n.x,c=r.x,l=a.x,h=n.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),x=Math.max(o,c,l),m=Math.max(h,u,f),p=tc(d,g,t,e,i),M=tc(x,m,t,e,i),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=p&&v&&v.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==a&&ar(o,h,c,u,l,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&ar(o,h,c,u,l,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==n&&y!==a&&ar(o,h,c,u,l,f,y.x,y.y)&&Ae(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==a&&ar(o,h,c,u,l,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pd(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Fs(i,n)&&Au(i,e,e.next,n)&&Dr(i,n)&&Dr(n,i)&&(t.push(i.i,e.i,n.i),Lr(e),Lr(e.next),e=s=n),e=e.next}while(e!==s);return Hn(e)}function Dd(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vd(a,o)){let c=Cu(a,o);a=Hn(a,a.next),c=Hn(c,c.next),Pr(a,t,e,i,n,r,0),Pr(c,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Ld(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:s.length,l=Tu(s,o,c,i,!1);l===l.next&&(l.steiner=!0),n.push(zd(l))}n.sort(Ud);for(let r=0;r<n.length;r++)e=Nd(n[r],e);return e}function Ud(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Nd(s,t){let e=Fd(s,t);if(!e)return t;let i=Cu(e,s);return Hn(i,i.next),Hn(e,e.next)}function Fd(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Fs(s,e))return e;do{if(Fs(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Eu(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Dr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Od(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Od(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function Bd(s,t,e,i){let n=s;do n.z===0&&(n.z=tc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,kd(n)}function kd(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function tc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function zd(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Eu(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function ar(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Eu(s,t,e,i,n,r,a,o)}function Vd(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Hd(s,t)&&(Dr(s,t)&&Dr(t,s)&&Gd(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Fs(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Fs(s,t){return s.x===t.x&&s.y===t.y}function Au(s,t,e,i){let n=wa(Ae(s,t,e)),r=wa(Ae(s,t,i)),a=wa(Ae(e,i,s)),o=wa(Ae(e,i,t));return!!(n!==r&&a!==o||n===0&&Sa(s,e,t)||r===0&&Sa(s,i,t)||a===0&&Sa(e,s,i)||o===0&&Sa(e,t,i))}function Sa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function wa(s){return s>0?1:s<0?-1:0}function Hd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Dr(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function Gd(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Cu(s,t){let e=ec(s.i,s.x,s.y),i=ec(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Rh(s,t,e,i){let n=ec(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ec(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wd(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function Ih(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ph(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function qd(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Ta(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Yd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tc(s,t,e,i){let n=ip(i);switch(e){case pc:return s*t;case gc:return s*t/n.components*n.byteLength;case _o:return s*t/n.components*n.byteLength;case xc:return s*t*2/n.components*n.byteLength;case vo:return s*t*2/n.components*n.byteLength;case mc:return s*t*3/n.components*n.byteLength;case Si:return s*t*4/n.components*n.byteLength;case yo:return s*t*4/n.components*n.byteLength;case Vr:case Hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mo:case wo:return Math.max(s,16)*Math.max(t,8)/4;case bo:case So:return Math.max(s,8)*Math.max(t,8)/2;case To:case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Go:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xo:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ip(s){switch(s){case ki:case hc:return{byteLength:1,components:1};case ks:case uc:case zs:return{byteLength:2,components:1};case go:case xo:return{byteLength:2,components:4};case En:case mo:case zi:return{byteLength:4,components:1};case fc:case dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Dh,sc,Lh,rc,Uh,Bi,ui,Be,si,rn,kn,an,ac,oc,Nh,yn,Fh,Oh,Bh,kh,zh,Vh,Hh,Gh,Ca,Ra,Wh,Xh,qh,Yh,jh,Zh,Jh,Kh,$h,so,ro,ao,zn,oo,lo,co,ho,lc,Qh,tu,on,eu,iu,nu,su,ru,au,ou,cc,Xn,qn,uo,fo,kr,ws,vn,Ia,yi,lu,zr,Ii,po,Tn,ki,hc,uc,ks,mo,En,zi,zs,go,xo,Vs,fc,dc,pc,mc,Si,Ts,Hs,gc,_o,xc,vo,yo,Vr,Hr,Gr,Wr,bo,Mo,So,wo,To,Eo,Ao,Co,Ro,Io,Po,Do,Lo,Uo,No,Fo,Oo,Bo,ko,zo,Vo,Ho,Go,Wo,Xo,qo,Yo,jo,cr,Pa,Ea,Jl,Kl,$l,cu,hu,uu,fu,ln,ti,nn,hr,fe,On,Ql,du,pu,mu,_c,gu,xu,_u,vu,Da,vc,Ri,ur,sn,Ye,Sl,La,Mt,Ce,U,Tl,ch,Jt,El,hh,uh,fh,ce,as,Ua,ed,Cs,id,Cl,ei,Pe,Na,bi,fr,Fa,bn,Yi,Ei,ia,os,ls,cs,dn,pn,Ln,Qs,na,sa,Un,nd,tr,Il,Rs,ji,Pl,ra,mn,Dl,aa,Ll,Oa,de,hs,Ai,sd,rd,gn,oa,ci,dh,ph,ni,dr,ad,mh,us,Zi,la,er,od,ld,gh,xh,_h,vh,cd,fs,Ul,fi,Ci,Ji,Nl,Ki,ds,ps,yh,Fl,Ol,Bl,kl,zl,Vl,$i,Mu,xn,ca,le,je,hd,Mn,Vn,Ne,ha,ud,Oe,pr,mr,pe,fd,vi,Gl,ms,hi,ir,Ve,De,bh,Nn,ua,Mh,fa,da,pa,Wl,ma,Sh,ga,Le,Oi,Su,md,gd,Fe,gr,_n,wh,Th,Ze,gs,xs,Ba,xr,ka,Qi,xd,Is,Ps,za,Qe,_r,Ds,_s,nr,vs,ys,bs,sr,wu,_a,rr,va,Eh,Xl,Ah,vr,ql,_d,vd,Ni,Fn,yd,ba,yr,br,Mr,Sr,wr,di,Ls,Va,Ma,Yl,jl,Zl,Us,Tr,Ha,Er,Ga,Ar,Cr,Rr,Wa,Xa,Ir,Ns,ic,Bn,Ur,Xd,Mi,Nr,Fr,Or,qa,Ya,Gn,ja,Za,Ja,pi,Sn,Ka,$a,Qa,Br,wn,to,Aa,eo,Ru,Os,Ms,io,Wn,Bs,no,Sc,jd,wc,Zd,Jd,Kd,$d,Qd,tp,ep,nc,ye,d1,Ec=Ue(()=>{Dh=0,sc=1,Lh=2,rc=1,Uh=2,Bi=3,ui=0,Be=1,si=2,rn=0,kn=1,an=2,ac=3,oc=4,Nh=5,yn=100,Fh=101,Oh=102,Bh=103,kh=104,zh=200,Vh=201,Hh=202,Gh=203,Ca=204,Ra=205,Wh=206,Xh=207,qh=208,Yh=209,jh=210,Zh=211,Jh=212,Kh=213,$h=214,so=0,ro=1,ao=2,zn=3,oo=4,lo=5,co=6,ho=7,lc=0,Qh=1,tu=2,on=0,eu=1,iu=2,nu=3,su=4,ru=5,au=6,ou=7,cc=300,Xn=301,qn=302,uo=303,fo=304,kr=306,ws=1e3,vn=1001,Ia=1002,yi=1003,lu=1004,zr=1005,Ii=1006,po=1007,Tn=1008,ki=1009,hc=1010,uc=1011,ks=1012,mo=1013,En=1014,zi=1015,zs=1016,go=1017,xo=1018,Vs=1020,fc=35902,dc=35899,pc=1021,mc=1022,Si=1023,Ts=1026,Hs=1027,gc=1028,_o=1029,xc=1030,vo=1031,yo=1033,Vr=33776,Hr=33777,Gr=33778,Wr=33779,bo=35840,Mo=35841,So=35842,wo=35843,To=36196,Eo=37492,Ao=37496,Co=37808,Ro=37809,Io=37810,Po=37811,Do=37812,Lo=37813,Uo=37814,No=37815,Fo=37816,Oo=37817,Bo=37818,ko=37819,zo=37820,Vo=37821,Ho=36492,Go=36494,Wo=36495,Xo=36283,qo=36284,Yo=36285,jo=36286,cr=2300,Pa=2301,Ea=2302,Jl=2400,Kl=2401,$l=2402,cu=3200,hu=3201,uu=0,fu=1,ln="",ti="srgb",nn="srgb-linear",hr="linear",fe="srgb",On=7680,Ql=519,du=512,pu=513,mu=514,_c=515,gu=516,xu=517,_u=518,vu=519,Da=35044,vc="300 es",Ri=2e3,ur=2001,sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sl=Math.PI/180,La=180/Math.PI;Mt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-o,p=c*f+l*d+h*g+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let A=Math.sqrt(y),E=Math.atan2(A,p*M);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}let v=o*M;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),f=c(i/2),d=c(n/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new U,ch=new Ce,Jt=class s{constructor(t,e,i,n,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],M=n[1],y=n[4],v=n[7],A=n[2],E=n[5],I=n[8];return r[0]=a*x+o*M+c*A,r[3]=a*m+o*y+c*E,r[6]=a*p+o*v+c*I,r[1]=l*x+h*M+u*A,r[4]=l*m+h*y+u*E,r[7]=l*p+h*v+u*I,r[2]=f*x+d*M+g*A,r[5]=f*m+d*y+g*E,r[8]=f*p+d*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(El.makeScale(t,e)),this}rotate(t){return this.premultiply(El.makeRotation(-t)),this}translate(t,e){return this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},El=new Jt;hh={};uh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce=td();Ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=Es("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Es("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=en(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(en(e[i]/255)*255):e[i]=en(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ed=0,Cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=tn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Al(n[a].image)):r.push(Al(n[a]))}else r=Al(n);i.url=r}return e||(t.images[this.uuid]=i),i}};id=0,Cl=new U,ei=class s extends sn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=vn,n=vn,r=Ii,a=Tn,o=Si,c=ki,l=s.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=tn(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cl).x}get height(){return this.source.getSize(Cl).y}get depth(){return this.source.getSize(Cl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=cc;ei.DEFAULT_ANISOTROPY=1;Pe=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(d+1)/2,A=(p+1)/2,E=(h+f)/4,I=(u+x)/4,P=(g+m)/4;return y>v&&y>A?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=E/i,r=I/i):v>A?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=E/n,r=P/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=I/r,n=P/r),this.set(i,n,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends sn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new ei(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Na{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},fr=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=yi,this.minFilter=yi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Fa=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=yi,this.minFilter=yi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),na.subVectors(this.max,Qs),os.subVectors(t.a,Qs),ls.subVectors(t.b,Qs),cs.subVectors(t.c,Qs),dn.subVectors(ls,os),pn.subVectors(cs,ls),Ln.subVectors(os,cs);let e=[0,-dn.z,dn.y,0,-pn.z,pn.y,0,-Ln.z,Ln.y,dn.z,0,-dn.x,pn.z,0,-pn.x,Ln.z,0,-Ln.x,-dn.y,dn.x,0,-pn.y,pn.x,0,-Ln.y,Ln.x,0];return!Rl(e,os,ls,cs,na)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,os,ls,cs,na))?!1:(sa.crossVectors(dn,pn),e=[sa.x,sa.y,sa.z],Rl(e,os,ls,cs,na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new U,new U,new U,new U,new U,new U,new U,new U],Ei=new U,ia=new bn,os=new U,ls=new U,cs=new U,dn=new U,pn=new U,Ln=new U,Qs=new U,na=new U,sa=new U,Un=new U;nd=new bn,tr=new U,Il=new U,Rs=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):nd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(tr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Il)),this.expandByPoint(tr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ji=new U,Pl=new U,ra=new U,mn=new U,Dl=new U,aa=new U,Ll=new U,Oa=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Pl.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),mn.copy(this.origin).sub(Pl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ra),o=mn.dot(this.direction),c=-mn.dot(ra),l=mn.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Pl).addScaledVector(ra,f),d}intersectSphere(t,e){ji.subVectors(t.center,this.origin);let i=ji.dot(this.direction),n=ji.dot(ji)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,i,n,r){Dl.subVectors(e,t),aa.subVectors(i,t),Ll.crossVectors(Dl,aa);let a=this.direction.dot(Ll),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mn.subVectors(this.origin,t);let c=o*this.direction.dot(aa.crossVectors(mn,aa));if(c<0)return null;let l=o*this.direction.dot(Dl.cross(mn));if(l<0||c+l>a)return null;let h=-o*mn.dot(Ll);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class s{constructor(t,e,i,n,r,a,o,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,f,d,g,x,m)}set(t,e,i,n,r,a,o,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,i){let n=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),gn.crossVectors(i,ci),gn.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),gn.crossVectors(i,ci)),gn.normalize(),oa.crossVectors(ci,gn),n[0]=gn.x,n[4]=oa.x,n[8]=ci.x,n[1]=gn.y,n[5]=oa.y,n[9]=ci.y,n[2]=gn.z,n[6]=oa.z,n[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],y=i[7],v=i[11],A=i[15],E=n[0],I=n[4],P=n[8],w=n[12],S=n[1],R=n[5],D=n[9],z=n[13],Y=n[2],X=n[6],G=n[10],ot=n[14],j=n[3],gt=n[7],wt=n[11],Tt=n[15];return r[0]=a*E+o*S+c*Y+l*j,r[4]=a*I+o*R+c*X+l*gt,r[8]=a*P+o*D+c*G+l*wt,r[12]=a*w+o*z+c*ot+l*Tt,r[1]=h*E+u*S+f*Y+d*j,r[5]=h*I+u*R+f*X+d*gt,r[9]=h*P+u*D+f*G+d*wt,r[13]=h*w+u*z+f*ot+d*Tt,r[2]=g*E+x*S+m*Y+p*j,r[6]=g*I+x*R+m*X+p*gt,r[10]=g*P+x*D+m*G+p*wt,r[14]=g*w+x*z+m*ot+p*Tt,r[3]=M*E+y*S+v*Y+A*j,r[7]=M*I+y*R+v*X+A*gt,r[11]=M*P+y*D+v*G+A*wt,r[15]=M*w+y*z+v*ot+A*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-n*l*u-r*o*f+i*l*f+n*o*d-i*c*d)+x*(+e*c*d-e*l*f+r*a*f-n*a*d+n*l*h-r*c*h)+m*(+e*l*u-e*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+p*(-n*o*h-e*c*u+e*o*f+n*a*u-i*a*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*f*l+x*c*d-o*m*d-u*c*p+o*f*p,y=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,v=h*x*l-g*u*l+g*o*d-a*x*d-h*o*p+a*u*p,A=g*u*c-h*x*c-g*o*f+a*x*f+h*o*m-a*u*m,E=e*M+i*y+n*v+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=M*I,t[1]=(x*f*r-u*m*r-x*n*d+i*m*d+u*n*p-i*f*p)*I,t[2]=(o*m*r-x*c*r+x*n*l-i*m*l-o*n*p+i*c*p)*I,t[3]=(u*c*r-o*f*r-u*n*l+i*f*l+o*n*d-i*c*d)*I,t[4]=y*I,t[5]=(h*m*r-g*f*r+g*n*d-e*m*d-h*n*p+e*f*p)*I,t[6]=(g*c*r-a*m*r-g*n*l+e*m*l+a*n*p-e*c*p)*I,t[7]=(a*f*r-h*c*r+h*n*l-e*f*l-a*n*d+e*c*d)*I,t[8]=v*I,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*I,t[10]=(a*x*r-g*o*r+g*i*l-e*x*l-a*i*p+e*o*p)*I,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*d-e*o*d)*I,t[12]=A*I,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*I,t[14]=(g*o*n-a*x*n-g*i*c+e*x*c+a*i*m-e*o*m)*I,t[15]=(a*u*n-h*o*n+h*i*c-e*u*c-a*i*f+e*o*f)*I,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,M=c*l,y=c*h,v=c*u,A=i.x,E=i.y,I=i.z;return n[0]=(1-(x+p))*A,n[1]=(d+v)*A,n[2]=(g-y)*A,n[3]=0,n[4]=(d-v)*E,n[5]=(1-(f+p))*E,n[6]=(m+M)*E,n[7]=0,n[8]=(g+y)*I,n[9]=(m-M)*I,n[10]=(1-(f+x))*I,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=hs.set(n[0],n[1],n[2]).length(),a=hs.set(n[4],n[5],n[6]).length(),o=hs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Ai.copy(this);let l=1/r,h=1/a,u=1/o;return Ai.elements[0]*=l,Ai.elements[1]*=l,Ai.elements[2]*=l,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=u,Ai.elements[9]*=u,Ai.elements[10]*=u,e.setFromRotationMatrix(Ai),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=Ri,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Ri)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ur)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ri,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Ri)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ur)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},hs=new U,Ai=new de,sd=new U(0,0,0),rd=new U(1,1,1),gn=new U,oa=new U,ci=new U,dh=new de,ph=new Ce,ni=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ad=0,mh=new U,us=new Ce,Zi=new de,la=new U,er=new U,od=new U,ld=new Ce,gh=new U(1,0,0),xh=new U(0,1,0),_h=new U(0,0,1),vh={type:"added"},cd={type:"removed"},fs={type:"childadded",child:null},Ul={type:"childremoved",child:null},fi=class s extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new ni,i=new Ce,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Jt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?la.copy(t):la.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(er,la,this.up):Zi.lookAt(la,er,this.up),this.quaternion.setFromRotationMatrix(Zi),n&&(Zi.extractRotation(n.matrixWorld),us.setFromRotationMatrix(Zi),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};fi.DEFAULT_UP=new U(0,1,0);fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ci=new U,Ji=new U,Nl=new U,Ki=new U,ds=new U,ps=new U,yh=new U,Fl=new U,Ol=new U,Bl=new U,kl=new Pe,zl=new Pe,Vl=new Pe,$i=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ci.subVectors(t,e),n.cross(Ci);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ci.subVectors(n,e),Ji.subVectors(i,e),Nl.subVectors(t,e);let a=Ci.dot(Ci),o=Ci.dot(Ji),c=Ci.dot(Nl),l=Ji.dot(Ji),h=Ji.dot(Nl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(a,Ki.y),c.addScaledVector(o,Ki.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return kl.setScalar(0),zl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(t,e),zl.fromBufferAttribute(t,i),Vl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(kl,r.x),a.addScaledVector(zl,r.y),a.addScaledVector(Vl,r.z),a}static isFrontFacing(t,e,i,n){return Ci.subVectors(i,e),Ji.subVectors(t,e),Ci.cross(Ji).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),Ci.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ds.subVectors(n,i),ps.subVectors(r,i),Fl.subVectors(t,i);let c=ds.dot(Fl),l=ps.dot(Fl);if(c<=0&&l<=0)return e.copy(i);Ol.subVectors(t,n);let h=ds.dot(Ol),u=ps.dot(Ol);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(ds,a);Bl.subVectors(t,r);let d=ds.dot(Bl),g=ps.dot(Bl);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(ps,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return yh.subVectors(r,n),o=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(yh,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(i).addScaledVector(ds,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},ca={h:0,s:0,l:0};le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=Qf(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hl(a,r,t+1/3),this.g=Hl(a,r,t),this.b=Hl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,n),this}setStyle(t,e=ti){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let i=Mu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return ce.workingToColorSpace(je.copy(this),t),Math.round(se(je.r*255,0,255))*65536+Math.round(se(je.g*255,0,255))*256+Math.round(se(je.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(je.copy(this),e);let i=je.r,n=je.g,r=je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ti){ce.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,n=je.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(ca);let i=wl(xn.h,ca.h,e),n=wl(xn.s,ca.s,e),r=wl(xn.l,ca.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new le;le.NAMES=Mu;hd=0,Mn=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=kn,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Ra,this.blendEquation=yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=On,this.stencilZFail=On,this.stencilZPass=On,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kn&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ca&&(i.blendSrc=this.blendSrc),this.blendDst!==Ra&&(i.blendDst=this.blendDst),this.blendEquation!==yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==On&&(i.stencilFail=this.stencilFail),this.stencilZFail!==On&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==On&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Vn=class extends Mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ne=new U,ha=new Mt,ud=0,Oe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Da,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),n=ge(n,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Da&&(t.usage=this.usage),t}},pr=class extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}},mr=class extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}},pe=class extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},fd=0,vi=new de,Gl=new fi,ms=new U,hi=new bn,ir=new bn,Ve=new U,De=class s extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yc(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(hi.min,ir.min),hi.expandByPoint(Ve),Ve.addVectors(hi.max,ir.max),hi.expandByPoint(Ve)):(hi.expandByPoint(ir.min),hi.expandByPoint(ir.max))}hi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(ms.fromBufferAttribute(t,l),Ve.add(ms)),n=Math.max(n,i.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<i.count;P++)o[P]=new U,c[P]=new U;let l=new U,h=new U,u=new U,f=new Mt,d=new Mt,g=new Mt,x=new U,m=new U;function p(P,w,S){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[P].add(x),o[w].add(x),o[S].add(x),c[P].add(m),c[w].add(m),c[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,w=M.length;P<w;++P){let S=M[P],R=S.start,D=S.count;for(let z=R,Y=R+D;z<Y;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new U,v=new U,A=new U,E=new U;function I(P){A.fromBufferAttribute(n,P),E.copy(A);let w=o[P];y.copy(w),y.sub(A.multiplyScalar(A.dot(w))).normalize(),v.crossVectors(E,w);let R=v.dot(c[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,R)}for(let P=0,w=M.length;P<w;++P){let S=M[P],R=S.start,D=S.count;for(let z=R,Y=R+D;z<Y;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Oe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bh=new de,Nn=new Oa,ua=new Rs,Mh=new U,fa=new U,da=new U,pa=new U,Wl=new U,ma=new U,Sh=new U,ga=new U,Le=class extends fi{constructor(t=new De,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Wl.fromBufferAttribute(u,t),a?ma.addScaledVector(Wl,h):ma.addScaledVector(Wl.sub(e),h))}e.add(ma)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),Nn.copy(t.ray).recast(t.near),!(ua.containsPoint(Nn.origin)===!1&&(Nn.intersectSphere(ua,Mh)===null||Nn.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),Nn.copy(t.ray).applyMatrix4(bh),!(i.boundingBox!==null&&Nn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Nn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,A=y;v<A;v+=3){let E=o.getX(v),I=o.getX(v+1),P=o.getX(v+2);n=xa(this,p,t,i,l,h,u,E,I,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);n=xa(this,a,t,i,l,h,u,M,y,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,A=y;v<A;v+=3){let E=v,I=v+1,P=v+2;n=xa(this,p,t,i,l,h,u,E,I,P),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,y=m+1,v=m+2;n=xa(this,a,t,i,l,h,u,M,y,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};Oi=class s extends De{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(u,2));function g(x,m,p,M,y,v,A,E,I,P,w){let S=v/I,R=A/P,D=v/2,z=A/2,Y=E/2,X=I+1,G=P+1,ot=0,j=0,gt=new U;for(let wt=0;wt<G;wt++){let Tt=wt*R-z;for(let Ht=0;Ht<X;Ht++){let Bt=Ht*S-D;gt[x]=Bt*M,gt[m]=Tt*y,gt[p]=Y,l.push(gt.x,gt.y,gt.z),gt[x]=0,gt[m]=0,gt[p]=E>0?1:-1,h.push(gt.x,gt.y,gt.z),u.push(Ht/I),u.push(1-wt/P),ot+=1}}for(let wt=0;wt<P;wt++)for(let Tt=0;Tt<I;Tt++){let Ht=f+Tt+X*wt,Bt=f+Tt+X*(wt+1),ne=f+(Tt+1)+X*(wt+1),ie=f+(Tt+1)+X*wt;c.push(Ht,Bt,ie),c.push(Bt,ne,ie),j+=6}o.addGroup(d,j,w),d+=j,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Su={clone:Yn,merge:Je},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends Mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yn(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},gr=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=new U,wh=new Mt,Th=new Mt,Ze=class extends gr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,e){return this.getViewBounds(t,wh,Th),e.subVectors(Th,wh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},gs=-90,xs=1,Ba=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ze(gs,xs,t,e);n.layers=this.layers,this.add(n);let r=new Ze(gs,xs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(gs,xs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(gs,xs,t,e);o.layers=this.layers,this.add(o);let c=new Ze(gs,xs,t,e);c.layers=this.layers,this.add(c);let l=new Ze(gs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xr=class extends ei{constructor(t=[],e=Xn,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ka=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new xr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Oi(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Yn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:rn});r.uniforms.tEquirect.value=e;let a=new Le(n,r),o=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Ii),new Ba(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Qi=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ps=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Da,this.updateRanges=[],this.version=0,this.uuid=tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qe=new U,_r=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),i=ge(i,this.array),n=ge(n,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ds=class extends Mn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nr=new U,vs=new U,ys=new U,bs=new Mt,sr=new Mt,wu=new de,_a=new U,rr=new U,va=new U,Eh=new Mt,Xl=new Mt,Ah=new Mt,vr=class extends fi{constructor(t=new Ds){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new za(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new _r(i,3,0,!1)),_s.setAttribute("uv",new _r(i,2,3,!1))}this.geometry=_s,this.material=t,this.center=new Mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-ys.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;ya(_a.set(-.5,-.5,0),ys,a,vs,n,r),ya(rr.set(.5,-.5,0),ys,a,vs,n,r),ya(va.set(.5,.5,0),ys,a,vs,n,r),Eh.set(0,0),Xl.set(1,0),Ah.set(1,1);let o=t.ray.intersectTriangle(_a,rr,va,!1,nr);if(o===null&&(ya(rr.set(-.5,.5,0),ys,a,vs,n,r),Xl.set(0,1),o=t.ray.intersectTriangle(_a,va,rr,!1,nr),o===null))return;let c=t.ray.origin.distanceTo(nr);c<t.near||c>t.far||e.push({distance:c,point:nr.clone(),uv:$i.getInterpolation(nr,_a,rr,va,Eh,Xl,Ah,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};ql=new U,_d=new U,vd=new Jt,Ni=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ql.subVectors(i,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ql),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vd.getNormalMatrix(t),n=this.coplanarPoint(ql).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fn=new Rs,yd=new Mt(.5,.5),ba=new U,yr=class{constructor(t=new Ni,e=new Ni,i=new Ni,n=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],y=r[13],v=r[14],A=r[15];if(n[0].setComponents(l-a,d-h,p-g,A-M).normalize(),n[1].setComponents(l+a,d+h,p+g,A+M).normalize(),n[2].setComponents(l+o,d+u,p+x,A+y).normalize(),n[3].setComponents(l-o,d-u,p-x,A-y).normalize(),i)n[4].setComponents(c,f,m,v).normalize(),n[5].setComponents(l-c,d-f,p-m,A-v).normalize();else if(n[4].setComponents(l-c,d-f,p-m,A-v).normalize(),e===Ri)n[5].setComponents(l+c,d+f,p+m,A+v).normalize();else if(e===ur)n[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);let e=yd.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ba.x=n.normal.x>0?t.max.x:t.min.x,ba.y=n.normal.y>0?t.max.y:t.min.y,ba.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},br=class extends ei{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mr=class extends ei{constructor(t,e,i=En,n,r,a,o=yi,c=yi,l,h=Ts,u=1){if(h!==Ts&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sr=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wr=class s extends De{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(d,2));function M(){let v=new U,A=new U,E=0,I=(e-t)/i;for(let P=0;P<=r;P++){let w=[],S=P/r,R=S*(e-t)+t;for(let D=0;D<=n;D++){let z=D/n,Y=z*c+o,X=Math.sin(Y),G=Math.cos(Y);A.x=R*X,A.y=-S*i+m,A.z=R*G,u.push(A.x,A.y,A.z),v.set(X,I,G).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-S),w.push(g++)}x.push(w)}for(let P=0;P<n;P++)for(let w=0;w<r;w++){let S=x[w][P],R=x[w+1][P],D=x[w+1][P+1],z=x[w][P+1];(t>0||w!==0)&&(h.push(S,R,z),E+=3),(e>0||w!==r-1)&&(h.push(R,D,z),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){let A=g,E=new Mt,I=new U,P=0,w=v===!0?t:e,S=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let R=g;for(let D=0;D<=n;D++){let Y=D/n*c+o,X=Math.cos(Y),G=Math.sin(Y);I.x=w*G,I.y=m*S,I.z=w*X,u.push(I.x,I.y,I.z),f.push(0,S,0),E.x=X*.5+.5,E.y=G*.5*S+.5,d.push(E.x,E.y),g++}for(let D=0;D<n;D++){let z=A+D,Y=R+D;v===!0?h.push(Y,Y+1,z):h.push(Y+1,Y,z),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),c=e||(a.isVector2?new Mt:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,n=[],r=[],a=[],o=new U,c=new de;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(se(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(n[g],d*g)),a[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ls=class extends di{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Mt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Va=class extends Ls{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ma=new U,Yl=new Mc,jl=new Mc,Zl=new Mc,Us=class extends di{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new U){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%r]:(Ma.subVectors(n[0],n[1]).add(n[0]),l=Ma);let u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Ma.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Yl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),jl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Zl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Yl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),jl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Zl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Yl.calc(c),jl.calc(c),Zl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new U().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Tr=class extends di{constructor(t=new Mt,e=new Mt,i=new Mt,n=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Mt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lr(t,n.x,r.x,a.x,o.x),lr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends di{constructor(t=new U,e=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new U){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lr(t,n.x,r.x,a.x,o.x),lr(t,n.y,r.y,a.y,o.y),lr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Er=class extends di{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends di{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends di{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(or(t,n.x,r.x,a.x),or(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends di{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(or(t,n.x,r.x,a.x),or(t,n.y,r.y,a.y),or(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Ch(o,c.x,l.x,h.x,u.x),Ch(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Mt().fromArray(n))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:Us,CubicBezierCurve:Tr,CubicBezierCurve3:Ha,EllipseCurve:Ls,LineCurve:Er,LineCurve3:Ga,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:Cr,SplineCurve:Rr}),Xa=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Wa[n.type]().fromJSON(n))}return this}},Ir=class extends Xa{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Er(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Ar(this.currentPoint.clone(),new Mt(t,e),new Mt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Tr(this.currentPoint.clone(),new Mt(t,e),new Mt(i,n),new Mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,a,o,c),this}absellipse(t,e,i,n,r,a,o,c){let l=new Ls(t,e,i,n,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class extends Ir{constructor(t){super(t),this.uuid=tn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ir().fromJSON(n))}return this}};ic=class{static triangulate(t,e,i=2){return Cd(t,e,i)}},Bn=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Ih(t),Ph(i,t);let a=t.length;e.forEach(Ih);for(let c=0;c<e.length;c++)n.push(a),a+=e[c].length,Ph(i,e[c]);let o=ic.triangulate(i,n);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};Ur=class s extends De{constructor(t=new Ns([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new pe(n,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Xd,y,v=!1,A,E,I,P;p&&(y=p.getSpacedPoints(h),v=!0,f=!1,A=p.computeFrenetFrames(h,!1),E=new U,I=new U,P=new U),f||(m=0,d=0,g=0,x=0);let w=o.extractPoints(l),S=w.shape,R=w.holes;if(!Bn.isClockWise(S)){S=S.reverse();for(let rt=0,tt=R.length;rt<tt;rt++){let et=R[rt];Bn.isClockWise(et)&&(R[rt]=et.reverse())}}function z(rt){let et=10000000000000001e-36,K=rt[0];for(let dt=1;dt<=rt.length;dt++){let at=dt%rt.length,vt=rt[at],kt=vt.x-K.x,Ot=vt.y-K.y,T=kt*kt+Ot*Ot,_=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(K.x),Math.abs(K.y)),O=et*_*_;if(T<=O){rt.splice(at,1),dt--;continue}K=vt}}z(S),R.forEach(z);let Y=R.length,X=S;for(let rt=0;rt<Y;rt++){let tt=R[rt];S=S.concat(tt)}function G(rt,tt,et){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(tt,et)}let ot=S.length;function j(rt,tt,et){let K,dt,at,vt=rt.x-tt.x,kt=rt.y-tt.y,Ot=et.x-rt.x,T=et.y-rt.y,_=vt*vt+kt*kt,O=vt*T-kt*Ot;if(Math.abs(O)>Number.EPSILON){let J=Math.sqrt(_),st=Math.sqrt(Ot*Ot+T*T),Q=tt.x-kt/J,Dt=tt.y+vt/J,xt=et.x-T/st,Pt=et.y+Ot/st,Lt=((xt-Q)*T-(Pt-Dt)*Ot)/(vt*T-kt*Ot);K=Q+vt*Lt-rt.x,dt=Dt+kt*Lt-rt.y;let ht=K*K+dt*dt;if(ht<=2)return new Mt(K,dt);at=Math.sqrt(ht/2)}else{let J=!1;vt>Number.EPSILON?Ot>Number.EPSILON&&(J=!0):vt<-Number.EPSILON?Ot<-Number.EPSILON&&(J=!0):Math.sign(kt)===Math.sign(T)&&(J=!0),J?(K=-kt,dt=vt,at=Math.sqrt(_)):(K=vt,dt=kt,at=Math.sqrt(_/2))}return new Mt(K/at,dt/at)}let gt=[];for(let rt=0,tt=X.length,et=tt-1,K=rt+1;rt<tt;rt++,et++,K++)et===tt&&(et=0),K===tt&&(K=0),gt[rt]=j(X[rt],X[et],X[K]);let wt=[],Tt,Ht=gt.concat();for(let rt=0,tt=Y;rt<tt;rt++){let et=R[rt];Tt=[];for(let K=0,dt=et.length,at=dt-1,vt=K+1;K<dt;K++,at++,vt++)at===dt&&(at=0),vt===dt&&(vt=0),Tt[K]=j(et[K],et[at],et[vt]);wt.push(Tt),Ht=Ht.concat(Tt)}let Bt;if(m===0)Bt=Bn.triangulateShape(X,R);else{let rt=[],tt=[];for(let et=0;et<m;et++){let K=et/m,dt=d*Math.cos(K*Math.PI/2),at=g*Math.sin(K*Math.PI/2)+x;for(let vt=0,kt=X.length;vt<kt;vt++){let Ot=G(X[vt],gt[vt],at);St(Ot.x,Ot.y,-dt),K===0&&rt.push(Ot)}for(let vt=0,kt=Y;vt<kt;vt++){let Ot=R[vt];Tt=wt[vt];let T=[];for(let _=0,O=Ot.length;_<O;_++){let J=G(Ot[_],Tt[_],at);St(J.x,J.y,-dt),K===0&&T.push(J)}K===0&&tt.push(T)}}Bt=Bn.triangulateShape(rt,tt)}let ne=Bt.length,ie=g+x;for(let rt=0;rt<ot;rt++){let tt=f?G(S[rt],Ht[rt],ie):S[rt];v?(I.copy(A.normals[0]).multiplyScalar(tt.x),E.copy(A.binormals[0]).multiplyScalar(tt.y),P.copy(y[0]).add(I).add(E),St(P.x,P.y,P.z)):St(tt.x,tt.y,0)}for(let rt=1;rt<=h;rt++)for(let tt=0;tt<ot;tt++){let et=f?G(S[tt],Ht[tt],ie):S[tt];v?(I.copy(A.normals[rt]).multiplyScalar(et.x),E.copy(A.binormals[rt]).multiplyScalar(et.y),P.copy(y[rt]).add(I).add(E),St(P.x,P.y,P.z)):St(et.x,et.y,u/h*rt)}for(let rt=m-1;rt>=0;rt--){let tt=rt/m,et=d*Math.cos(tt*Math.PI/2),K=g*Math.sin(tt*Math.PI/2)+x;for(let dt=0,at=X.length;dt<at;dt++){let vt=G(X[dt],gt[dt],K);St(vt.x,vt.y,u+et)}for(let dt=0,at=R.length;dt<at;dt++){let vt=R[dt];Tt=wt[dt];for(let kt=0,Ot=vt.length;kt<Ot;kt++){let T=G(vt[kt],Tt[kt],K);v?St(T.x,T.y+y[h-1].y,y[h-1].x+et):St(T.x,T.y,u+et)}}}V(),$();function V(){let rt=n.length/3;if(f){let tt=0,et=ot*tt;for(let K=0;K<ne;K++){let dt=Bt[K];At(dt[2]+et,dt[1]+et,dt[0]+et)}tt=h+m*2,et=ot*tt;for(let K=0;K<ne;K++){let dt=Bt[K];At(dt[0]+et,dt[1]+et,dt[2]+et)}}else{for(let tt=0;tt<ne;tt++){let et=Bt[tt];At(et[2],et[1],et[0])}for(let tt=0;tt<ne;tt++){let et=Bt[tt];At(et[0]+ot*h,et[1]+ot*h,et[2]+ot*h)}}i.addGroup(rt,n.length/3-rt,0)}function $(){let rt=n.length/3,tt=0;ut(X,tt),tt+=X.length;for(let et=0,K=R.length;et<K;et++){let dt=R[et];ut(dt,tt),tt+=dt.length}i.addGroup(rt,n.length/3-rt,1)}function ut(rt,tt){let et=rt.length;for(;--et>=0;){let K=et,dt=et-1;dt<0&&(dt=rt.length-1);for(let at=0,vt=h+m*2;at<vt;at++){let kt=ot*at,Ot=ot*(at+1),T=tt+K+kt,_=tt+dt+kt,O=tt+dt+Ot,J=tt+K+Ot;zt(T,_,O,J)}}}function St(rt,tt,et){c.push(rt),c.push(tt),c.push(et)}function At(rt,tt,et){$t(rt),$t(tt),$t(et);let K=n.length/3,dt=M.generateTopUV(i,n,K-3,K-2,K-1);C(dt[0]),C(dt[1]),C(dt[2])}function zt(rt,tt,et,K){$t(rt),$t(tt),$t(K),$t(tt),$t(et),$t(K);let dt=n.length/3,at=M.generateSideWallUV(i,n,dt-6,dt-3,dt-2,dt-1);C(at[0]),C(at[1]),C(at[3]),C(at[1]),C(at[2]),C(at[3])}function $t(rt){n.push(c[rt*3+0]),n.push(c[rt*3+1]),n.push(c[rt*3+2])}function C(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return qd(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Wa[n.type]().fromJSON(n)),new s(i,t.options)}},Xd={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new Mt(r,a),new Mt(o,c),new Mt(l,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Mt(a,1-c),new Mt(l,1-u),new Mt(f,1-g),new Mt(x,1-p)]:[new Mt(o,1-c),new Mt(h,1-u),new Mt(d,1-g),new Mt(m,1-p)]}};Mi=class s extends De{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-a;for(let y=0;y<l;y++){let v=y*u-r;g.push(v,-M,0),x.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let y=M+l*p,v=M+l*(p+1),A=M+1+l*(p+1),E=M+1+l*p;d.push(y,v,E),d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Nr=class s extends De{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,f=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],y=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(n+E*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(n+E*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-y),M.push(l++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let y=h[p][M+1],v=h[p][M],A=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&d.push(y,v,E),(p!==i-1||c<Math.PI)&&d.push(v,A,E)}this.setIndex(d),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Fr=class s extends De{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let x=g/n*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/n),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let x=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,M=(n+1)*d+g;a.push(x,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Or=class s extends De{constructor(t=new Cr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new Mt,h=new U,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),p()}function m(y){h=t.getPointAt(y/e,h);let v=a.normals[y],A=a.binormals[y];for(let E=0;E<=n;E++){let I=E/n*Math.PI*2,P=Math.sin(I),w=-Math.cos(I);c.x=w*v.x+P*A.x,c.y=w*v.y+P*A.y,c.z=w*v.z+P*A.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=n;v++){let A=(n+1)*(y-1)+(v-1),E=(n+1)*y+(v-1),I=(n+1)*y+v,P=(n+1)*(y-1)+v;g.push(A,E,P),g.push(E,I,P)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=n;v++)l.x=y/e,l.y=v/n,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},qa=class extends Mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends Mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ja=class extends Gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-i;break;case $l:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,c=2*i-e;break;case $l:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+M*a[l+A]+y*a[c+A]+v*a[u+A];return r}},Za=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Ja=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ta(e,this.TimeBufferType),this.values=Ta(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ta(t.times,Array),values:Ta(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cr:e=this.InterpolantFactoryMethodDiscrete;break;case Pa:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cr;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Yd(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Pa;Sn=class extends pi{constructor(t,e,i){super(t,e,i)}};Sn.prototype.ValueTypeName="bool";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=cr;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;Ka=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}};Ka.prototype.ValueTypeName="color";$a=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}};$a.prototype.ValueTypeName="number";Qa=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ce.slerpFlat(r,0,a,l-o,a,l,c);return r}},Br=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;wn=class extends pi{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=cr;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;to=class extends pi{constructor(t,e,i,n){super(t,e,i,n)}};to.prototype.ValueTypeName="vector";Aa={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},eo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ru=new eo,Os=class{constructor(t){this.manager=t!==void 0?t:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";Ms=new WeakMap,io=class extends Os{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Aa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ms.get(a);u===void 0&&(u=[],Ms.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Es("img");function c(){h(),e&&e(this);let u=Ms.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ms.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),Aa.remove(`image:${t}`);let f=Ms.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Aa.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}},Wn=class extends Os{constructor(t){super(t)}load(t,e,i,n){let r=new ei,a=new io(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Bs=class extends gr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},no=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Sc="\\[\\]\\.:\\/",jd=new RegExp("["+Sc+"]","g"),wc="[^"+Sc+"]",Zd="[^"+Sc.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",wc),Kd=/(WCOD+)?/.source.replace("WCOD",Zd),$d=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),tp=new RegExp("^"+Jd+Kd+$d+Qd+"$"),ep=["material","materials","bones","map"],nc=class{constructor(t,e,i){let n=i||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ye=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(t){let e=tp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);ep.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=nc;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];d1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Qu(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function sp(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}function k0(s,t,e,i,n,r,a){let o=new le(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,A=g(y);A===null?p(o,c):A&&A.isColor&&(p(A,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let A=g(v);A&&(A.isCubeTexture||A.mapping===kr)?(h===void 0&&(h=new Le(new Oi(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Yn(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),jn.copy(v.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(jn)),h.material.toneMapped=ce.getTransfer(A.colorSpace)!==fe,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Le(new Mi(2,2),new Fe({name:"BackgroundMaterial",uniforms:Yn(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ce.getTransfer(A.colorSpace)!==fe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Zo,bc(s)),i.buffers.color.setClear(Zo.r,Zo.g,Zo.b,v,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:m,dispose:M}}function z0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(S,R,D,z,Y){let X=!1,G=u(z,D,R);r!==G&&(r=G,l(r.object)),X=d(S,z,D,Y),X&&g(S,z,D,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(S,R,D,z),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,R,D){let z=D.wireframe===!0,Y=i[S.id];Y===void 0&&(Y={},i[S.id]=Y);let X=Y[R.id];X===void 0&&(X={},Y[R.id]=X);let G=X[z];return G===void 0&&(G=f(c()),X[z]=G),G}function f(S){let R=[],D=[],z=[];for(let Y=0;Y<e;Y++)R[Y]=0,D[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:z,object:S,attributes:{},index:null}}function d(S,R,D,z){let Y=r.attributes,X=R.attributes,G=0,ot=D.getAttributes();for(let j in ot)if(ot[j].location>=0){let wt=Y[j],Tt=X[j];if(Tt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor)),wt===void 0||wt.attribute!==Tt||Tt&&wt.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(S,R,D,z){let Y={},X=R.attributes,G=0,ot=D.getAttributes();for(let j in ot)if(ot[j].location>=0){let wt=X[j];wt===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor));let Tt={};Tt.attribute=wt,wt&&wt.data&&(Tt.data=wt.data),Y[j]=Tt,G++}r.attributes=Y,r.attributesNum=G,r.index=z}function x(){let S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let D=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;D[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),Y[S]!==R&&(s.vertexAttribDivisor(S,R),Y[S]=R)}function M(){let S=r.newAttributes,R=r.enabledAttributes;for(let D=0,z=R.length;D<z;D++)R[D]!==S[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function y(S,R,D,z,Y,X,G){G===!0?s.vertexAttribIPointer(S,R,D,Y,X):s.vertexAttribPointer(S,R,D,z,Y,X)}function v(S,R,D,z){x();let Y=z.attributes,X=D.getAttributes(),G=R.defaultAttributeValues;for(let ot in X){let j=X[ot];if(j.location>=0){let gt=Y[ot];if(gt===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),gt!==void 0){let wt=gt.normalized,Tt=gt.itemSize,Ht=t.get(gt);if(Ht===void 0)continue;let Bt=Ht.buffer,ne=Ht.type,ie=Ht.bytesPerElement,V=ne===s.INT||ne===s.UNSIGNED_INT||gt.gpuType===mo;if(gt.isInterleavedBufferAttribute){let $=gt.data,ut=$.stride,St=gt.offset;if($.isInstancedInterleavedBuffer){for(let At=0;At<j.locationSize;At++)p(j.location+At,$.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let At=0;At<j.locationSize;At++)m(j.location+At);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let At=0;At<j.locationSize;At++)y(j.location+At,Tt/j.locationSize,ne,wt,ut*ie,(St+Tt/j.locationSize*At)*ie,V)}else{if(gt.isInstancedBufferAttribute){for(let $=0;$<j.locationSize;$++)p(j.location+$,gt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let $=0;$<j.locationSize;$++)m(j.location+$);s.bindBuffer(s.ARRAY_BUFFER,Bt);for(let $=0;$<j.locationSize;$++)y(j.location+$,Tt/j.locationSize,ne,wt,Tt*ie,Tt/j.locationSize*$*ie,V)}}else if(G!==void 0){let wt=G[ot];if(wt!==void 0)switch(wt.length){case 2:s.vertexAttrib2fv(j.location,wt);break;case 3:s.vertexAttrib3fv(j.location,wt);break;case 4:s.vertexAttrib4fv(j.location,wt);break;default:s.vertexAttrib1fv(j.location,wt)}}}}M()}function A(){P();for(let S in i){let R=i[S];for(let D in R){let z=R[D];for(let Y in z)h(z[Y].object),delete z[Y];delete R[D]}delete i[S]}}function E(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let D in R){let z=R[D];for(let Y in z)h(z[Y].object),delete z[Y];delete R[D]}delete i[S.id]}function I(S){for(let R in i){let D=i[R];if(D[S.id]===void 0)continue;let z=D[S.id];for(let Y in z)h(z[Y].object),delete z[Y];delete D[S.id]}}function P(){w(),a=!0,r!==n&&(r=n,l(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function V0(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function H0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(I){return!(I!==Si&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let P=I===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ki&&i.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==zi&&!P)}function c(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:E}}function G0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ni,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:i,y=M*4,v=p.clippingState||null;c.value=v,v=h(g,f,y,d);for(let A=0;A!==y;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function W0(s){let t=new WeakMap;function e(a,o){return o===uo?a.mapping=Xn:o===fo&&(a.mapping=qn),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===uo||o===fo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ka(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",n),e(l.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function q0(s){let t=[],e=[],i=[],n=s,r=s-Ws+1+Iu.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let c=1/o;a>s-Ws?c=Iu[a-s+Ws-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let I=E%3*2/3-1,P=E>2?0:-1,w=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];M.set(w,x*g*E),y.set(f,m*g*E);let S=[E,E,E,E,E,E];v.set(S,p*g*E)}let A=new De;A.setAttribute("position",new Oe(M,x)),A.setAttribute("uv",new Oe(y,m)),A.setAttribute("faceIndex",new Oe(v,p)),t.push(A),n>Ws&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lu(s,t,e){let i=new bi(s,t,e);return i.texture.mapping=kr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Y0(s,t,e){let i=new Float32Array(Kn),n=new U(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Uu(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Nu(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rn,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function j0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===uo||c===fo,h=c===Xn||c===qn;if(l||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new $o(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new $o(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function n(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Z0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&As("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function J0(s,t,e,i){let n={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",a),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,v=M.length;y<v;y+=3){let A=M[y+0],E=M[y+1],I=M[y+2];f.push(A,E,E,I,I,A)}}else if(g!==void 0){let M=g.array;x=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let A=y+0,E=y+1,I=y+2;f.push(A,E,E,I,I,A)}}else return;let m=new(yc(f)?mr:pr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function K0(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(i,d,r,f*a),e.update(d,i,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Q0(s,t,e){let i=new WeakMap,n=new Pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*A*4*u),I=new fr(E,v,A,u);I.type=zi,I.needsUpdate=!0;let P=y*4;for(let S=0;S<u;S++){let R=m[S],D=p[S],z=M[S],Y=v*A*4*S;for(let X=0;X<R.count;X++){let G=X*P;d===!0&&(n.fromBufferAttribute(R,X),E[Y+G+0]=n.x,E[Y+G+1]=n.y,E[Y+G+2]=n.z,E[Y+G+3]=0),g===!0&&(n.fromBufferAttribute(D,X),E[Y+G+4]=n.x,E[Y+G+5]=n.y,E[Y+G+6]=n.z,E[Y+G+7]=0),x===!0&&(n.fromBufferAttribute(z,X),E[Y+G+8]=n.x,E[Y+G+9]=n.y,E[Y+G+10]=n.z,E[Y+G+11]=z.itemSize===4?n.w:1)}}f={count:u,texture:I,size:new Mt(v,A)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function tg(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function a(){n=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}function qs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ou[n];if(r===void 0&&(r=new Float32Array(n),Ou[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function tl(s,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function rg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;Vu.set(i),s.uniformMatrix2fv(this.addr,!1,Vu),ze(e,i)}}function ag(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;zu.set(i),s.uniformMatrix3fv(this.addr,!1,zu),ze(e,i)}}function og(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,i))return;ku.set(i),s.uniformMatrix4fv(this.addr,!1,ku),ze(e,i)}}function lg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function gg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Fu.compareFunction=_c,r=Fu):r=tf,e.setTexture2D(t||r,n)}function xg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||nf,n)}function _g(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||sf,n)}function vg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ef,n)}function yg(s){switch(s){case 5126:return eg;case 35664:return ig;case 35665:return ng;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return fg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function bg(s,t){s.uniform1fv(this.addr,t)}function Mg(s,t){let e=qs(t,this.size,2);s.uniform2fv(this.addr,e)}function Sg(s,t){let e=qs(t,this.size,3);s.uniform3fv(this.addr,e)}function wg(s,t){let e=qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Tg(s,t){let e=qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Eg(s,t){let e=qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ag(s,t){let e=qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Cg(s,t){s.uniform1iv(this.addr,t)}function Rg(s,t){s.uniform2iv(this.addr,t)}function Ig(s,t){s.uniform3iv(this.addr,t)}function Pg(s,t){s.uniform4iv(this.addr,t)}function Dg(s,t){s.uniform1uiv(this.addr,t)}function Lg(s,t){s.uniform2uiv(this.addr,t)}function Ug(s,t){s.uniform3uiv(this.addr,t)}function Ng(s,t){s.uniform4uiv(this.addr,t)}function Fg(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||tf,r[a])}function Og(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||nf,r[a])}function Bg(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||sf,r[a])}function kg(s,t,e){let i=this.cache,n=t.length,r=tl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ef,r[a])}function zg(s){switch(s){case 5126:return bg;case 35664:return Mg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Lg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return kg}}function Hu(s,t){s.seq.push(t),s.map[t.id]=t}function Vg(s,t,e){let i=s.name,n=i.length;for(Dc.lastIndex=0;;){let r=Dc.exec(i),a=Dc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Hu(e,l===void 0?new Lc(o,s,t):new Uc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Nc(o),Hu(e,u)),e=u}}}function Gu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function Wg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Xg(s){ce._getMatrix(Wu,ce.workingColorSpace,s);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case hr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wg(s.getShaderSource(t),o)}else return r}function qg(s,t){let e=Xg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yg(s,t){let e;switch(t){case eu:e="Linear";break;case iu:e="Reinhard";break;case nu:e="Cineon";break;case su:e="ACESFilmic";break;case au:e="AgX";break;case ou:e="Neutral";break;case ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function jg(){ce.getLuminanceCoefficients(Ko);let s=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Jg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Xr(s){return s!==""}function qu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Fc(s){return s.replace($g,tx)}function tx(s,t){let e=te[t];if(e===void 0){let i=Qg.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fc(e)}function ju(s){return s.replace(ex,ix)}function ix(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Zu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function nx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function sx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xn:case qn:t="ENVMAP_TYPE_CUBE";break;case kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case qn:t="ENVMAP_MODE_REFRACTION";break}return t}function ax(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qh:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function ox(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=nx(e),l=sx(e),h=rx(e),u=ax(e),f=ox(e),d=Zg(e),g=Jg(r),x=n.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(m=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==on?"#define TONE_MAPPING":"",e.toneMapping!==on?te.tonemapping_pars_fragment:"",e.toneMapping!==on?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Fc(a),a=qu(a,e),a=Yu(a,e),o=Fc(o),o=qu(o,e),o=Yu(o,e),a=ju(a),o=ju(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+a,v=M+p+o,A=Gu(n,n.VERTEX_SHADER,y),E=Gu(n,n.FRAGMENT_SHADER,v);n.attachShader(x,A),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function I(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(x)||"",z=n.getShaderInfoLog(A)||"",Y=n.getShaderInfoLog(E)||"",X=D.trim(),G=z.trim(),ot=Y.trim(),j=!0,gt=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,A,E);else{let wt=Xu(n,A,"vertex"),Tt=Xu(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+wt+`
`+Tt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||ot==="")&&(gt=!1);gt&&(R.diagnostics={runnable:j,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:ot,prefix:p}})}n.deleteShader(A),n.deleteShader(E),P=new Xs(n,x),w=Kg(n,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(x,Hg)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}function hx(s,t,e,i,n,r,a){let o=new dr,c=new Oc,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,S,R,D,z){let Y=D.fog,X=z.geometry,G=w.isMeshStandardMaterial?D.environment:null,ot=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),j=ot&&ot.mapping===kr?ot.image.height:null,gt=g[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Tt=wt!==void 0?wt.length:0,Ht=0;X.morphAttributes.position!==void 0&&(Ht=1),X.morphAttributes.normal!==void 0&&(Ht=2),X.morphAttributes.color!==void 0&&(Ht=3);let Bt,ne,ie,V;if(gt){let Xt=Vi[gt];Bt=Xt.vertexShader,ne=Xt.fragmentShader}else Bt=w.vertexShader,ne=w.fragmentShader,c.update(w),ie=c.getVertexShaderID(w),V=c.getFragmentShaderID(w);let $=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),St=z.isInstancedMesh===!0,At=z.isBatchedMesh===!0,zt=!!w.map,$t=!!w.matcap,C=!!ot,rt=!!w.aoMap,tt=!!w.lightMap,et=!!w.bumpMap,K=!!w.normalMap,dt=!!w.displacementMap,at=!!w.emissiveMap,vt=!!w.metalnessMap,kt=!!w.roughnessMap,Ot=w.anisotropy>0,T=w.clearcoat>0,_=w.dispersion>0,O=w.iridescence>0,J=w.sheen>0,st=w.transmission>0,Q=Ot&&!!w.anisotropyMap,Dt=T&&!!w.clearcoatMap,xt=T&&!!w.clearcoatNormalMap,Pt=T&&!!w.clearcoatRoughnessMap,Lt=O&&!!w.iridescenceMap,ht=O&&!!w.iridescenceThicknessMap,yt=J&&!!w.sheenColorMap,B=J&&!!w.sheenRoughnessMap,Rt=!!w.specularMap,nt=!!w.specularColorMap,Zt=!!w.specularIntensityMap,L=st&&!!w.transmissionMap,ct=st&&!!w.thicknessMap,pt=!!w.gradientMap,bt=!!w.alphaMap,q=w.alphaTest>0,k=!!w.alphaHash,it=!!w.extensions,Ft=on;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ft=s.toneMapping);let re={shaderID:gt,shaderType:w.type,shaderName:w.name,vertexShader:Bt,fragmentShader:ne,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:V,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:At,batchingColor:At&&z._colorsTexture!==null,instancing:St,instancingColor:St&&z.instanceColor!==null,instancingMorph:St&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:nn,alphaToCoverage:!!w.alphaToCoverage,map:zt,matcap:$t,envMap:C,envMapMode:C&&ot.mapping,envMapCubeUVHeight:j,aoMap:rt,lightMap:tt,bumpMap:et,normalMap:K,displacementMap:f&&dt,emissiveMap:at,normalMapObjectSpace:K&&w.normalMapType===fu,normalMapTangentSpace:K&&w.normalMapType===uu,metalnessMap:vt,roughnessMap:kt,anisotropy:Ot,anisotropyMap:Q,clearcoat:T,clearcoatMap:Dt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Pt,dispersion:_,iridescence:O,iridescenceMap:Lt,iridescenceThicknessMap:ht,sheen:J,sheenColorMap:yt,sheenRoughnessMap:B,specularMap:Rt,specularColorMap:nt,specularIntensityMap:Zt,transmission:st,transmissionMap:L,thicknessMap:ct,gradientMap:pt,opaque:w.transparent===!1&&w.blending===kn&&w.alphaToCoverage===!1,alphaMap:bt,alphaTest:q,alphaHash:k,combine:w.combine,mapUv:zt&&x(w.map.channel),aoMapUv:rt&&x(w.aoMap.channel),lightMapUv:tt&&x(w.lightMap.channel),bumpMapUv:et&&x(w.bumpMap.channel),normalMapUv:K&&x(w.normalMap.channel),displacementMapUv:dt&&x(w.displacementMap.channel),emissiveMapUv:at&&x(w.emissiveMap.channel),metalnessMapUv:vt&&x(w.metalnessMap.channel),roughnessMapUv:kt&&x(w.roughnessMap.channel),anisotropyMapUv:Q&&x(w.anisotropyMap.channel),clearcoatMapUv:Dt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:B&&x(w.sheenRoughnessMap.channel),specularMapUv:Rt&&x(w.specularMap.channel),specularColorMapUv:nt&&x(w.specularColorMap.channel),specularIntensityMapUv:Zt&&x(w.specularIntensityMap.channel),transmissionMapUv:L&&x(w.transmissionMap.channel),thicknessMapUv:ct&&x(w.thicknessMap.channel),alphaMapUv:bt&&x(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(K||Ot),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(zt||bt),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ft,decodeVideoTexture:zt&&w.map.isVideoTexture===!0&&ce.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&ce.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===si,flipSided:w.side===Be,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:it&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&w.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)S.push(R),S.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(M(S,w),y(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function y(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let S=g[w.type],R;if(S){let D=Vi[S];R=Su.clone(D.uniforms)}else R=w.uniforms;return R}function A(w,S){let R;for(let D=0,z=h.length;D<z;D++){let Y=h[D];if(Y.cacheKey===S){R=Y,++R.usedTimes;break}}return R===void 0&&(R=new lx(s,S,w,r),h.push(R)),R}function E(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function I(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:P}}function ux(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function fx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ju(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ku(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||fx),i.length>1&&i.sort(f||Ju),n.length>1&&n.sort(f||Ju)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:c,finish:h,sort:l}}function dx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Ku,s.set(i,[a])):n>=r.length?(a=new Ku,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function px(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new le};break;case"SpotLight":e={position:new U,direction:new U,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function mx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function xx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _x(s){let t=new px,e=mx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let n=new U,r=new de,a=new de;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,y=0,v=0,A=0,E=0,I=0;l.sort(xx);for(let w=0,S=l.length;w<S;w++){let R=l[w],D=R.color,z=R.intensity,Y=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*z,u+=D.g*z,f+=D.b*z;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],z);I++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ot=R.shadow,j=e.get(R);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=R.shadow.matrix,M++}i.directional[d]=G,d++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(D).multiplyScalar(z),G.distance=Y,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[x]=G;let ot=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,ot.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=ot.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=X,v++}x++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(D).multiplyScalar(z),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=G,m++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let ot=R.shadow,j=e.get(R);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,j.shadowCameraNear=ot.camera.near,j.shadowCameraFar=ot.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=G,g++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(z),G.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[p]=G,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==A||P.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=A,P.numLightProbes=I,i.version=gx++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let y=l[p];if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function $u(s){let t=new _x(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function vx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new $u(s),t.set(n,[o])):r>=a.length?(o=new $u(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function Mx(s,t,e){let i=new yr,n=new Mt,r=new Mt,a=new Pe,o=new qa({depthPacking:hu}),c=new Ya,l={},h=e.maxTextureSize,u={[ui]:Be,[Be]:ui,[si]:si},f=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:yx,fragmentShader:bx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(E,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(rn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=p!==Bi&&this.type===Bi,Y=p===Bi&&this.type!==Bi;for(let X=0,G=E.length;X<G;X++){let ot=E[X],j=ot.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;n.copy(j.mapSize);let gt=j.getFrameExtents();if(n.multiply(gt),r.copy(j.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/gt.x),n.x=r.x*gt.x,j.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/gt.y),n.y=r.y*gt.y,j.mapSize.y=r.y)),j.map===null||z===!0||Y===!0){let Tt=this.type!==Bi?{minFilter:yi,magFilter:yi}:{};j.map!==null&&j.map.dispose(),j.map=new bi(n.x,n.y,Tt),j.map.texture.name=ot.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();let wt=j.getViewportCount();for(let Tt=0;Tt<wt;Tt++){let Ht=j.getViewport(Tt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),D.viewport(a),j.updateMatrices(ot,Tt),i=j.getFrustum(),v(I,P,j.camera,ot,this.type)}j.isPointLightShadow!==!0&&this.type===Bi&&M(j,P),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,S,R)};function M(E,I){let P=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bi(n.x,n.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(I,null,P,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(I,null,P,d,x,null)}function y(E,I,P,w){let S=null,R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)S=R;else if(S=P.isPointLight===!0?c:o,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let D=S.uuid,z=I.uuid,Y=l[D];Y===void 0&&(Y={},l[D]=Y);let X=Y[z];X===void 0&&(X=S.clone(),Y[z]=X,I.addEventListener("dispose",A)),S=X}if(S.visible=I.visible,S.wireframe=I.wireframe,w===Bi?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:u[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=s.properties.get(S);D.light=P}return S}function v(E,I,P,w,S){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Bi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let z=t.update(E),Y=E.material;if(Array.isArray(Y)){let X=z.groups;for(let G=0,ot=X.length;G<ot;G++){let j=X[G],gt=Y[j.materialIndex];if(gt&&gt.visible){let wt=y(E,gt,w,S);E.onBeforeShadow(s,E,I,P,z,wt,j),s.renderBufferDirect(P,null,z,wt,E,j),E.onAfterShadow(s,E,I,P,z,wt,j)}}}else if(Y.visible){let X=y(E,Y,w,S);E.onBeforeShadow(s,E,I,P,z,X,null),s.renderBufferDirect(P,null,z,X,E,null),E.onAfterShadow(s,E,I,P,z,X,null)}}let D=E.children;for(let z=0,Y=D.length;z<Y;z++)v(D[z],I,P,w,S)}function A(E){E.target.removeEventListener("dispose",A);for(let P in l){let w=l[P],S=E.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}function wx(s,t){function e(){let L=!1,ct=new Pe,pt=null,bt=new Pe(0,0,0,0);return{setMask:function(q){pt!==q&&!L&&(s.colorMask(q,q,q,q),pt=q)},setLocked:function(q){L=q},setClear:function(q,k,it,Ft,re){re===!0&&(q*=Ft,k*=Ft,it*=Ft),ct.set(q,k,it,Ft),bt.equals(ct)===!1&&(s.clearColor(q,k,it,Ft),bt.copy(ct))},reset:function(){L=!1,pt=null,bt.set(-1,0,0,0)}}}function i(){let L=!1,ct=!1,pt=null,bt=null,q=null;return{setReversed:function(k){if(ct!==k){let it=t.get("EXT_clip_control");k?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),ct=k;let Ft=q;q=null,this.setClear(Ft)}},getReversed:function(){return ct},setTest:function(k){k?$(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(k){pt!==k&&!L&&(s.depthMask(k),pt=k)},setFunc:function(k){if(ct&&(k=Sx[k]),bt!==k){switch(k){case so:s.depthFunc(s.NEVER);break;case ro:s.depthFunc(s.ALWAYS);break;case ao:s.depthFunc(s.LESS);break;case zn:s.depthFunc(s.LEQUAL);break;case oo:s.depthFunc(s.EQUAL);break;case lo:s.depthFunc(s.GEQUAL);break;case co:s.depthFunc(s.GREATER);break;case ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}bt=k}},setLocked:function(k){L=k},setClear:function(k){q!==k&&(ct&&(k=1-k),s.clearDepth(k),q=k)},reset:function(){L=!1,pt=null,bt=null,q=null,ct=!1}}}function n(){let L=!1,ct=null,pt=null,bt=null,q=null,k=null,it=null,Ft=null,re=null;return{setTest:function(Xt){L||(Xt?$(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(Xt){ct!==Xt&&!L&&(s.stencilMask(Xt),ct=Xt)},setFunc:function(Xt,be,qe){(pt!==Xt||bt!==be||q!==qe)&&(s.stencilFunc(Xt,be,qe),pt=Xt,bt=be,q=qe)},setOp:function(Xt,be,qe){(k!==Xt||it!==be||Ft!==qe)&&(s.stencilOp(Xt,be,qe),k=Xt,it=be,Ft=qe)},setLocked:function(Xt){L=Xt},setClear:function(Xt){re!==Xt&&(s.clearStencil(Xt),re=Xt)},reset:function(){L=!1,ct=null,pt=null,bt=null,q=null,k=null,it=null,Ft=null,re=null}}}let r=new e,a=new i,o=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,v=null,A=null,E=null,I=new le(0,0,0),P=0,w=!1,S=null,R=null,D=null,z=null,Y=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ot=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=ot>=2);let gt=null,wt={},Tt=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),Bt=new Pe().fromArray(Tt),ne=new Pe().fromArray(Ht);function ie(L,ct,pt,bt){let q=new Uint8Array(4),k=s.createTexture();s.bindTexture(L,k),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<pt;it++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,bt,0,s.RGBA,s.UNSIGNED_BYTE,q):s.texImage2D(ct+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,q);return k}let V={};V[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),V[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),V[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(s.DEPTH_TEST),a.setFunc(zn),et(!1),K(sc),$(s.CULL_FACE),rt(rn);function $(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function ut(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function St(L,ct){return u[L]!==ct?(s.bindFramebuffer(L,ct),u[L]=ct,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ct),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function At(L,ct){let pt=d,bt=!1;if(L){pt=f.get(ct),pt===void 0&&(pt=[],f.set(ct,pt));let q=L.textures;if(pt.length!==q.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let k=0,it=q.length;k<it;k++)pt[k]=s.COLOR_ATTACHMENT0+k;pt.length=q.length,bt=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,bt=!0);bt&&s.drawBuffers(pt)}function zt(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let $t={[yn]:s.FUNC_ADD,[Fh]:s.FUNC_SUBTRACT,[Oh]:s.FUNC_REVERSE_SUBTRACT};$t[Bh]=s.MIN,$t[kh]=s.MAX;let C={[zh]:s.ZERO,[Vh]:s.ONE,[Hh]:s.SRC_COLOR,[Ca]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[qh]:s.DST_COLOR,[Wh]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[Ra]:s.ONE_MINUS_SRC_ALPHA,[Yh]:s.ONE_MINUS_DST_COLOR,[Xh]:s.ONE_MINUS_DST_ALPHA,[Zh]:s.CONSTANT_COLOR,[Jh]:s.ONE_MINUS_CONSTANT_COLOR,[Kh]:s.CONSTANT_ALPHA,[$h]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(L,ct,pt,bt,q,k,it,Ft,re,Xt){if(L===rn){x===!0&&(ut(s.BLEND),x=!1);return}if(x===!1&&($(s.BLEND),x=!0),L!==Nh){if(L!==m||Xt!==w){if((p!==yn||v!==yn)&&(s.blendEquation(s.FUNC_ADD),p=yn,v=yn),Xt)switch(L){case kn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case an:s.blendFunc(s.ONE,s.ONE);break;case ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case kn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case an:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,y=null,A=null,E=null,I.set(0,0,0),P=0,m=L,w=Xt}return}q=q||ct,k=k||pt,it=it||bt,(ct!==p||q!==v)&&(s.blendEquationSeparate($t[ct],$t[q]),p=ct,v=q),(pt!==M||bt!==y||k!==A||it!==E)&&(s.blendFuncSeparate(C[pt],C[bt],C[k],C[it]),M=pt,y=bt,A=k,E=it),(Ft.equals(I)===!1||re!==P)&&(s.blendColor(Ft.r,Ft.g,Ft.b,re),I.copy(Ft),P=re),m=L,w=!1}function tt(L,ct){L.side===si?ut(s.CULL_FACE):$(s.CULL_FACE);let pt=L.side===Be;ct&&(pt=!pt),et(pt),L.blending===kn&&L.transparent===!1?rt(rn):rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let bt=L.stencilWrite;o.setTest(bt),bt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),at(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(L){S!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),S=L)}function K(L){L!==Dh?($(s.CULL_FACE),L!==R&&(L===sc?s.cullFace(s.BACK):L===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),R=L}function dt(L){L!==D&&(G&&s.lineWidth(L),D=L)}function at(L,ct,pt){L?($(s.POLYGON_OFFSET_FILL),(z!==ct||Y!==pt)&&(s.polygonOffset(ct,pt),z=ct,Y=pt)):ut(s.POLYGON_OFFSET_FILL)}function vt(L){L?$(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function kt(L){L===void 0&&(L=s.TEXTURE0+X-1),gt!==L&&(s.activeTexture(L),gt=L)}function Ot(L,ct,pt){pt===void 0&&(gt===null?pt=s.TEXTURE0+X-1:pt=gt);let bt=wt[pt];bt===void 0&&(bt={type:void 0,texture:void 0},wt[pt]=bt),(bt.type!==L||bt.texture!==ct)&&(gt!==pt&&(s.activeTexture(pt),gt=pt),s.bindTexture(L,ct||V[L]),bt.type=L,bt.texture=ct)}function T(){let L=wt[gt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{s.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{s.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{s.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(){try{s.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(){try{s.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{s.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(L){Bt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Bt.copy(L))}function B(L){ne.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ne.copy(L))}function Rt(L,ct){let pt=l.get(ct);pt===void 0&&(pt=new WeakMap,l.set(ct,pt));let bt=pt.get(L);bt===void 0&&(bt=s.getUniformBlockIndex(ct,L.name),pt.set(L,bt))}function nt(L,ct){let bt=l.get(ct).get(L);c.get(ct)!==bt&&(s.uniformBlockBinding(ct,bt,L.__bindingPointIndex),c.set(ct,bt))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},gt=null,wt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,v=null,A=null,E=null,I=new le(0,0,0),P=0,w=!1,S=null,R=null,D=null,z=null,Y=null,Bt.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ut,bindFramebuffer:St,drawBuffers:At,useProgram:zt,setBlending:rt,setMaterial:tt,setFlipSided:et,setCullFace:K,setLineWidth:dt,setPolygonOffset:at,setScissorTest:vt,activeTexture:kt,bindTexture:Ot,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:Lt,texImage3D:ht,updateUBOMapping:Rt,uniformBlockBinding:nt,texStorage2D:xt,texStorage3D:Pt,texSubImage2D:J,texSubImage3D:st,compressedTexSubImage2D:Q,compressedTexSubImage3D:Dt,scissor:yt,viewport:B,reset:Zt}}function Tx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return d?new OffscreenCanvas(T,_):Es("canvas")}function x(T,_,O){let J=1,st=Ot(T);if((st.width>O||st.height>O)&&(J=O/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Q=Math.floor(J*st.width),Dt=Math.floor(J*st.height);u===void 0&&(u=g(Q,Dt));let xt=_?g(Q,Dt):u;return xt.width=Q,xt.height=Dt,xt.getContext("2d").drawImage(T,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Q+"x"+Dt+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(T,_,O,J,st=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=_;if(_===s.RED&&(O===s.FLOAT&&(Q=s.R32F),O===s.HALF_FLOAT&&(Q=s.R16F),O===s.UNSIGNED_BYTE&&(Q=s.R8)),_===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.R8UI),O===s.UNSIGNED_SHORT&&(Q=s.R16UI),O===s.UNSIGNED_INT&&(Q=s.R32UI),O===s.BYTE&&(Q=s.R8I),O===s.SHORT&&(Q=s.R16I),O===s.INT&&(Q=s.R32I)),_===s.RG&&(O===s.FLOAT&&(Q=s.RG32F),O===s.HALF_FLOAT&&(Q=s.RG16F),O===s.UNSIGNED_BYTE&&(Q=s.RG8)),_===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RG8UI),O===s.UNSIGNED_SHORT&&(Q=s.RG16UI),O===s.UNSIGNED_INT&&(Q=s.RG32UI),O===s.BYTE&&(Q=s.RG8I),O===s.SHORT&&(Q=s.RG16I),O===s.INT&&(Q=s.RG32I)),_===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),O===s.UNSIGNED_INT&&(Q=s.RGB32UI),O===s.BYTE&&(Q=s.RGB8I),O===s.SHORT&&(Q=s.RGB16I),O===s.INT&&(Q=s.RGB32I)),_===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),O===s.UNSIGNED_INT&&(Q=s.RGBA32UI),O===s.BYTE&&(Q=s.RGBA8I),O===s.SHORT&&(Q=s.RGBA16I),O===s.INT&&(Q=s.RGBA32I)),_===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),_===s.RGBA){let Dt=st?hr:ce.getTransfer(J);O===s.FLOAT&&(Q=s.RGBA32F),O===s.HALF_FLOAT&&(Q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Q=Dt===fe?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(T,_){let O;return T?_===null||_===En||_===Vs?O=s.DEPTH24_STENCIL8:_===zi?O=s.DEPTH32F_STENCIL8:_===ks&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===En||_===Vs?O=s.DEPTH_COMPONENT24:_===zi?O=s.DEPTH_COMPONENT32F:_===ks&&(O=s.DEPTH_COMPONENT16),O}function A(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==yi&&T.minFilter!==Ii?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),P(_),_.isVideoTexture&&h.delete(_)}function I(T){let _=T.target;_.removeEventListener("dispose",I),S(_)}function P(T){let _=i.get(T);if(_.__webglInit===void 0)return;let O=T.source,J=f.get(O);if(J){let st=J[_.__cacheKey];st.usedTimes--,st.usedTimes===0&&w(T),Object.keys(J).length===0&&f.delete(O)}i.remove(T)}function w(T){let _=i.get(T);s.deleteTexture(_.__webglTexture);let O=T.source,J=f.get(O);delete J[_.__cacheKey],a.memory.textures--}function S(T){let _=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let st=0;st<_.__webglFramebuffer[J].length;st++)s.deleteFramebuffer(_.__webglFramebuffer[J][st]);else s.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)s.deleteFramebuffer(_.__webglFramebuffer[J]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=T.textures;for(let J=0,st=O.length;J<st;J++){let Q=i.get(O[J]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(O[J])}i.remove(T)}let R=0;function D(){R=0}function z(){let T=R;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),R+=1,T}function Y(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function X(T,_){let O=i.get(T);if(T.isVideoTexture&&vt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(O,T,_);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+_)}function G(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){V(O,T,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+_)}function ot(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){V(O,T,_);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+_)}function j(T,_){let O=i.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+_)}let gt={[ws]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[Ia]:s.MIRRORED_REPEAT},wt={[yi]:s.NEAREST,[lu]:s.NEAREST_MIPMAP_NEAREST,[zr]:s.NEAREST_MIPMAP_LINEAR,[Ii]:s.LINEAR,[po]:s.LINEAR_MIPMAP_NEAREST,[Tn]:s.LINEAR_MIPMAP_LINEAR},Tt={[du]:s.NEVER,[vu]:s.ALWAYS,[pu]:s.LESS,[_c]:s.LEQUAL,[mu]:s.EQUAL,[_u]:s.GEQUAL,[gu]:s.GREATER,[xu]:s.NOTEQUAL};function Ht(T,_){if(_.type===zi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ii||_.magFilter===po||_.magFilter===zr||_.magFilter===Tn||_.minFilter===Ii||_.minFilter===po||_.minFilter===zr||_.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,gt[_.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,gt[_.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,gt[_.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,wt[_.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,wt[_.minFilter]),_.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Tt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===yi||_.minFilter!==zr&&_.minFilter!==Tn||_.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Bt(T,_){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let J=_.source,st=f.get(J);st===void 0&&(st={},f.set(J,st));let Q=Y(_);if(Q!==T.__cacheKey){st[Q]===void 0&&(st[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),st[Q].usedTimes++;let Dt=st[T.__cacheKey];Dt!==void 0&&(st[T.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(_)),T.__cacheKey=Q,T.__webglTexture=st[Q].texture}return O}function ne(T,_,O){return Math.floor(Math.floor(T/O)/_)}function ie(T,_,O,J){let Q=T.updateRanges;if(Q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,O,J,_.data);else{Q.sort((ht,yt)=>ht.start-yt.start);let Dt=0;for(let ht=1;ht<Q.length;ht++){let yt=Q[Dt],B=Q[ht],Rt=yt.start+yt.count,nt=ne(B.start,_.width,4),Zt=ne(yt.start,_.width,4);B.start<=Rt+1&&nt===Zt&&ne(B.start+B.count-1,_.width,4)===nt?yt.count=Math.max(yt.count,B.start+B.count-yt.start):(++Dt,Q[Dt]=B)}Q.length=Dt+1;let xt=s.getParameter(s.UNPACK_ROW_LENGTH),Pt=s.getParameter(s.UNPACK_SKIP_PIXELS),Lt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let ht=0,yt=Q.length;ht<yt;ht++){let B=Q[ht],Rt=Math.floor(B.start/4),nt=Math.ceil(B.count/4),Zt=Rt%_.width,L=Math.floor(Rt/_.width),ct=nt,pt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Zt),s.pixelStorei(s.UNPACK_SKIP_ROWS,L),e.texSubImage2D(s.TEXTURE_2D,0,Zt,L,ct,pt,O,J,_.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,xt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Lt)}}function V(T,_,O){let J=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=s.TEXTURE_3D);let st=Bt(T,_),Q=_.source;e.bindTexture(J,T.__webglTexture,s.TEXTURE0+O);let Dt=i.get(Q);if(Q.version!==Dt.__version||st===!0){e.activeTexture(s.TEXTURE0+O);let xt=ce.getPrimaries(ce.workingColorSpace),Pt=_.colorSpace===ln?null:ce.getPrimaries(_.colorSpace),Lt=_.colorSpace===ln||xt===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ht=x(_.image,!1,n.maxTextureSize);ht=kt(_,ht);let yt=r.convert(_.format,_.colorSpace),B=r.convert(_.type),Rt=y(_.internalFormat,yt,B,_.colorSpace,_.isVideoTexture);Ht(J,_);let nt,Zt=_.mipmaps,L=_.isVideoTexture!==!0,ct=Dt.__version===void 0||st===!0,pt=Q.dataReady,bt=A(_,ht);if(_.isDepthTexture)Rt=v(_.format===Hs,_.type),ct&&(L?e.texStorage2D(s.TEXTURE_2D,1,Rt,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Rt,ht.width,ht.height,0,yt,B,null));else if(_.isDataTexture)if(Zt.length>0){L&&ct&&e.texStorage2D(s.TEXTURE_2D,bt,Rt,Zt[0].width,Zt[0].height);for(let q=0,k=Zt.length;q<k;q++)nt=Zt[q],L?pt&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,nt.width,nt.height,yt,B,nt.data):e.texImage2D(s.TEXTURE_2D,q,Rt,nt.width,nt.height,0,yt,B,nt.data);_.generateMipmaps=!1}else L?(ct&&e.texStorage2D(s.TEXTURE_2D,bt,Rt,ht.width,ht.height),pt&&ie(_,ht,yt,B)):e.texImage2D(s.TEXTURE_2D,0,Rt,ht.width,ht.height,0,yt,B,ht.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){L&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Rt,Zt[0].width,Zt[0].height,ht.depth);for(let q=0,k=Zt.length;q<k;q++)if(nt=Zt[q],_.format!==Si)if(yt!==null)if(L){if(pt)if(_.layerUpdates.size>0){let it=Tc(nt.width,nt.height,_.format,_.type);for(let Ft of _.layerUpdates){let re=nt.data.subarray(Ft*it/nt.data.BYTES_PER_ELEMENT,(Ft+1)*it/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,Ft,nt.width,nt.height,1,yt,re)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,nt.width,nt.height,ht.depth,yt,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Rt,nt.width,nt.height,ht.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,nt.width,nt.height,ht.depth,yt,B,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Rt,nt.width,nt.height,ht.depth,0,yt,B,nt.data)}else{L&&ct&&e.texStorage2D(s.TEXTURE_2D,bt,Rt,Zt[0].width,Zt[0].height);for(let q=0,k=Zt.length;q<k;q++)nt=Zt[q],_.format!==Si?yt!==null?L?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,nt.width,nt.height,yt,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Rt,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?pt&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,nt.width,nt.height,yt,B,nt.data):e.texImage2D(s.TEXTURE_2D,q,Rt,nt.width,nt.height,0,yt,B,nt.data)}else if(_.isDataArrayTexture)if(L){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,bt,Rt,ht.width,ht.height,ht.depth),pt)if(_.layerUpdates.size>0){let q=Tc(ht.width,ht.height,_.format,_.type);for(let k of _.layerUpdates){let it=ht.data.subarray(k*q/ht.data.BYTES_PER_ELEMENT,(k+1)*q/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,k,ht.width,ht.height,1,yt,B,it)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,yt,B,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,ht.width,ht.height,ht.depth,0,yt,B,ht.data);else if(_.isData3DTexture)L?(ct&&e.texStorage3D(s.TEXTURE_3D,bt,Rt,ht.width,ht.height,ht.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,yt,B,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,ht.width,ht.height,ht.depth,0,yt,B,ht.data);else if(_.isFramebufferTexture){if(ct)if(L)e.texStorage2D(s.TEXTURE_2D,bt,Rt,ht.width,ht.height);else{let q=ht.width,k=ht.height;for(let it=0;it<bt;it++)e.texImage2D(s.TEXTURE_2D,it,Rt,q,k,0,yt,B,null),q>>=1,k>>=1}}else if(Zt.length>0){if(L&&ct){let q=Ot(Zt[0]);e.texStorage2D(s.TEXTURE_2D,bt,Rt,q.width,q.height)}for(let q=0,k=Zt.length;q<k;q++)nt=Zt[q],L?pt&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,yt,B,nt):e.texImage2D(s.TEXTURE_2D,q,Rt,yt,B,nt);_.generateMipmaps=!1}else if(L){if(ct){let q=Ot(ht);e.texStorage2D(s.TEXTURE_2D,bt,Rt,q.width,q.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,B,ht)}else e.texImage2D(s.TEXTURE_2D,0,Rt,yt,B,ht);m(_)&&p(J),Dt.__version=Q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function $(T,_,O){if(_.image.length!==6)return;let J=Bt(T,_),st=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+O);let Q=i.get(st);if(st.version!==Q.__version||J===!0){e.activeTexture(s.TEXTURE0+O);let Dt=ce.getPrimaries(ce.workingColorSpace),xt=_.colorSpace===ln?null:ce.getPrimaries(_.colorSpace),Pt=_.colorSpace===ln||Dt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Lt=_.isCompressedTexture||_.image[0].isCompressedTexture,ht=_.image[0]&&_.image[0].isDataTexture,yt=[];for(let k=0;k<6;k++)!Lt&&!ht?yt[k]=x(_.image[k],!0,n.maxCubemapSize):yt[k]=ht?_.image[k].image:_.image[k],yt[k]=kt(_,yt[k]);let B=yt[0],Rt=r.convert(_.format,_.colorSpace),nt=r.convert(_.type),Zt=y(_.internalFormat,Rt,nt,_.colorSpace),L=_.isVideoTexture!==!0,ct=Q.__version===void 0||J===!0,pt=st.dataReady,bt=A(_,B);Ht(s.TEXTURE_CUBE_MAP,_);let q;if(Lt){L&&ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,Zt,B.width,B.height);for(let k=0;k<6;k++){q=yt[k].mipmaps;for(let it=0;it<q.length;it++){let Ft=q[it];_.format!==Si?Rt!==null?L?pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it,0,0,Ft.width,Ft.height,Rt,Ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it,Zt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it,0,0,Ft.width,Ft.height,Rt,nt,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it,Zt,Ft.width,Ft.height,0,Rt,nt,Ft.data)}}}else{if(q=_.mipmaps,L&&ct){q.length>0&&bt++;let k=Ot(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,bt,Zt,k.width,k.height)}for(let k=0;k<6;k++)if(ht){L?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,yt[k].width,yt[k].height,Rt,nt,yt[k].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Zt,yt[k].width,yt[k].height,0,Rt,nt,yt[k].data);for(let it=0;it<q.length;it++){let re=q[it].image[k].image;L?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it+1,0,0,re.width,re.height,Rt,nt,re.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it+1,Zt,re.width,re.height,0,Rt,nt,re.data)}}else{L?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Rt,nt,yt[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Zt,Rt,nt,yt[k]);for(let it=0;it<q.length;it++){let Ft=q[it];L?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it+1,0,0,Rt,nt,Ft.image[k]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+k,it+1,Zt,Rt,nt,Ft.image[k])}}}m(_)&&p(s.TEXTURE_CUBE_MAP),Q.__version=st.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ut(T,_,O,J,st,Q){let Dt=r.convert(O.format,O.colorSpace),xt=r.convert(O.type),Pt=y(O.internalFormat,Dt,xt,O.colorSpace),Lt=i.get(_),ht=i.get(O);if(ht.__renderTarget=_,!Lt.__hasExternalTextures){let yt=Math.max(1,_.width>>Q),B=Math.max(1,_.height>>Q);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,Q,Pt,yt,B,_.depth,0,Dt,xt,null):e.texImage2D(st,Q,Pt,yt,B,0,Dt,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),at(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,st,ht.__webglTexture,0,dt(_)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,st,ht.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(T,_,O){if(s.bindRenderbuffer(s.RENDERBUFFER,T),_.depthBuffer){let J=_.depthTexture,st=J&&J.isDepthTexture?J.type:null,Q=v(_.stencilBuffer,st),Dt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=dt(_);at(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Q,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Q,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Q,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,T)}else{let J=_.textures;for(let st=0;st<J.length;st++){let Q=J[st],Dt=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),Pt=y(Q.internalFormat,Dt,xt,Q.colorSpace),Lt=dt(_);O&&at(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,Pt,_.width,_.height):at(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,Pt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let st=J.__webglTexture,Q=dt(_);if(_.depthTexture.format===Ts)at(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(_.depthTexture.format===Hs)at(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function zt(T){let _=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let st=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),_.__depthDisposeCallback=st}_.__boundDepthTexture=J}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let J=T.texture.mipmaps;J&&J.length>0?At(_.__webglFramebuffer[0],T):At(_.__webglFramebuffer,T)}else if(O){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=s.createRenderbuffer(),St(_.__webglDepthbuffer[J],T,!1);else{let st=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,Q)}}else{let J=T.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),St(_.__webglDepthbuffer,T,!1);else{let st=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,Q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(T,_,O){let J=i.get(T);_!==void 0&&ut(J.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&zt(T)}function C(T){let _=T.texture,O=i.get(T),J=i.get(_);T.addEventListener("dispose",I);let st=T.textures,Q=T.isWebGLCubeRenderTarget===!0,Dt=st.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=_.version,a.memory.textures++),Q){O.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[xt]=[];for(let Pt=0;Pt<_.mipmaps.length;Pt++)O.__webglFramebuffer[xt][Pt]=s.createFramebuffer()}else O.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let xt=0;xt<_.mipmaps.length;xt++)O.__webglFramebuffer[xt]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let xt=0,Pt=st.length;xt<Pt;xt++){let Lt=i.get(st[xt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&at(T)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xt=0;xt<st.length;xt++){let Pt=st[xt];O.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[xt]);let Lt=r.convert(Pt.format,Pt.colorSpace),ht=r.convert(Pt.type),yt=y(Pt.internalFormat,Lt,ht,Pt.colorSpace,T.isXRRenderTarget===!0),B=dt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,B,yt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,O.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),St(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,_);for(let xt=0;xt<6;xt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Pt=0;Pt<_.mipmaps.length;Pt++)ut(O.__webglFramebuffer[xt][Pt],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Pt);else ut(O.__webglFramebuffer[xt],T,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(_)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let xt=0,Pt=st.length;xt<Pt;xt++){let Lt=st[xt],ht=i.get(Lt),yt=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(yt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,ht.__webglTexture),Ht(yt,Lt),ut(O.__webglFramebuffer,T,Lt,s.COLOR_ATTACHMENT0+xt,yt,0),m(Lt)&&p(yt)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,J.__webglTexture),Ht(xt,_),_.mipmaps&&_.mipmaps.length>0)for(let Pt=0;Pt<_.mipmaps.length;Pt++)ut(O.__webglFramebuffer[Pt],T,_,s.COLOR_ATTACHMENT0,xt,Pt);else ut(O.__webglFramebuffer,T,_,s.COLOR_ATTACHMENT0,xt,0);m(_)&&p(xt),e.unbindTexture()}T.depthBuffer&&zt(T)}function rt(T){let _=T.textures;for(let O=0,J=_.length;O<J;O++){let st=_[O];if(m(st)){let Q=M(T),Dt=i.get(st).__webglTexture;e.bindTexture(Q,Dt),p(Q),e.unbindTexture()}}}let tt=[],et=[];function K(T){if(T.samples>0){if(at(T)===!1){let _=T.textures,O=T.width,J=T.height,st=s.COLOR_BUFFER_BIT,Q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=i.get(T),xt=_.length>1;if(xt)for(let Lt=0;Lt<_.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let Pt=T.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<_.length;Lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let ht=i.get(_[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,O,J,0,0,O,J,st,s.NEAREST),c===!0&&(tt.length=0,et.length=0,tt.push(s.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(tt.push(Q),et.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,et)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Lt=0;Lt<_.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let ht=i.get(_[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,ht,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let _=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function dt(T){return Math.min(n.maxSamples,T.samples)}function at(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function vt(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function kt(T,_){let O=T.colorSpace,J=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==nn&&O!==ln&&(ce.getTransfer(O)===fe?(J!==Si||st!==ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function Ot(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=ot,this.setTextureCube=j,this.rebindTextures=$t,this.setupRenderTarget=C,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=at}function Ex(s,t){function e(i,n=ln){let r,a=ce.getTransfer(n);if(i===ki)return s.UNSIGNED_BYTE;if(i===go)return s.UNSIGNED_SHORT_4_4_4_4;if(i===xo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===hc)return s.BYTE;if(i===uc)return s.SHORT;if(i===ks)return s.UNSIGNED_SHORT;if(i===mo)return s.INT;if(i===En)return s.UNSIGNED_INT;if(i===zi)return s.FLOAT;if(i===zs)return s.HALF_FLOAT;if(i===pc)return s.ALPHA;if(i===mc)return s.RGB;if(i===Si)return s.RGBA;if(i===Ts)return s.DEPTH_COMPONENT;if(i===Hs)return s.DEPTH_STENCIL;if(i===gc)return s.RED;if(i===_o)return s.RED_INTEGER;if(i===xc)return s.RG;if(i===vo)return s.RG_INTEGER;if(i===yo)return s.RGBA_INTEGER;if(i===Vr||i===Hr||i===Gr||i===Wr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bo||i===Mo||i===So||i===wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===To||i===Eo||i===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===To||i===Eo)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Co||i===Ro||i===Io||i===Po||i===Do||i===Lo||i===Uo||i===No||i===Fo||i===Oo||i===Bo||i===ko||i===zo||i===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Po)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ho||i===Go||i===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ho)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xo||i===qo||i===Yo||i===jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function Ix(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,bc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,Zn.copy(v),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Zn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Px(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let v=y.program;i.uniformBlockBinding(M,v)}function l(M,y){let v=n[M.id];v===void 0&&(g(M),v=h(M),n[M.id]=v,M.addEventListener("dispose",m));let A=y.program;i.updateUBOMapping(M,A);let E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){let y=u();M.__bindingPointIndex=y;let v=s.createBuffer(),A=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=n[M.id],v=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,I=v.length;E<I;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,S=P.length;w<S;w++){let R=P[w];if(d(R,E,w,A)===!0){let D=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],Y=0;for(let X=0;X<z.length;X++){let G=z[X],ot=x(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,D+Y,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,Y),Y+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,y,v,A){let E=M.value,I=y+"_"+v;if(A[I]===void 0)return typeof E=="number"||typeof E=="boolean"?A[I]=E:A[I]=E.clone(),!0;{let P=A[I];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[I]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(M){let y=M.uniforms,v=0,A=16;for(let I=0,P=y.length;I<P;I++){let w=Array.isArray(y[I])?y[I]:[y[I]];for(let S=0,R=w.length;S<R;S++){let D=w[S],z=Array.isArray(D.value)?D.value:[D.value];for(let Y=0,X=z.length;Y<X;Y++){let G=z[Y],ot=x(G),j=v%A,gt=j%ot.boundary,wt=j+gt;v+=gt,wt!==0&&A-wt<ot.storage&&(v+=A-wt),D.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=ot.storage}}}let E=v%A;return E>0&&(v+=A-E),M.__size=v,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function p(){for(let M in n)s.deleteBuffer(n[M]);a=[],n={},r={}}return{bind:c,update:l,dispose:p}}var rp,ap,op,lp,cp,hp,up,fp,dp,pp,mp,gp,xp,_p,vp,yp,bp,Mp,Sp,wp,Tp,Ep,Ap,Cp,Rp,Ip,Pp,Dp,Lp,Up,Np,Fp,Op,Bp,kp,zp,Vp,Hp,Gp,Wp,Xp,qp,Yp,jp,Zp,Jp,Kp,$p,Qp,tm,em,im,nm,sm,rm,am,om,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,_m,vm,ym,bm,Mm,Sm,wm,Tm,Em,Am,Cm,Rm,Im,Pm,Dm,Lm,Um,Nm,Fm,Om,Bm,km,zm,Vm,Hm,Gm,Wm,Xm,qm,Ym,jm,Zm,Jm,Km,$m,Qm,t0,e0,i0,n0,s0,r0,a0,o0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,_0,v0,y0,b0,M0,S0,w0,T0,E0,A0,C0,R0,I0,P0,D0,L0,U0,N0,F0,O0,te,Et,Vi,Zo,jn,B0,Ws,Iu,Kn,Ac,Pu,Cc,Rc,Ic,Pc,Jn,Gs,Du,X0,$o,tf,Fu,ef,nf,sf,Ou,Bu,ku,zu,Vu,Lc,Uc,Nc,Dc,Xs,Hg,Gg,Wu,Ko,$g,Qg,ex,cx,Oc,Bc,gx,yx,bx,Sx,Ax,Cx,kc,zc,Zn,Rx,Qo,Pi=Ue(()=>{Ec();Ec();rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,b0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,P0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:fp,batching_pars_vertex:dp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Tp,color_pars_vertex:Ep,color_vertex:Ap,common:Cp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Pp,displacementmap_vertex:Dp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:kp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Kp,envmap_vertex:Vp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:$p,lights_toon_pars_fragment:Qp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:im,lights_physical_pars_fragment:nm,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:dm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:bm,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Tm,normal_vertex:Em,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Pm,opaque_fragment:Dm,packing:Lm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:jm,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:$m,transmission_pars_fragment:Qm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:i0,worldpos_vertex:n0,background_vert:s0,background_frag:r0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:h0,depth_frag:u0,distanceRGBA_vert:f0,distanceRGBA_frag:d0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:v0,meshlambert_vert:y0,meshlambert_frag:b0,meshmatcap_vert:M0,meshmatcap_frag:S0,meshnormal_vert:w0,meshnormal_frag:T0,meshphong_vert:E0,meshphong_frag:A0,meshphysical_vert:C0,meshphysical_frag:R0,meshtoon_vert:I0,meshtoon_frag:P0,points_vert:D0,points_frag:L0,shadow_vert:U0,shadow_frag:N0,sprite_vert:F0,sprite_frag:O0},Et={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Vi={basic:{uniforms:Je([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Je([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Je([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Je([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Je([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new le(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Je([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Je([Et.points,Et.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Je([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Je([Et.common,Et.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Je([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Je([Et.sprite,Et.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Je([Et.common,Et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Je([Et.lights,Et.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Vi.physical={uniforms:Je([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};Zo={r:0,b:0,g:0},jn=new ni,B0=new de;Ws=4,Iu=[.125,.215,.35,.446,.526,.582],Kn=20,Ac=new Bs,Pu=new le,Cc=null,Rc=0,Ic=0,Pc=!1,Jn=(1+Math.sqrt(5))/2,Gs=1/Jn,Du=[new U(-Jn,Gs,0),new U(Jn,Gs,0),new U(-Gs,0,Jn),new U(Gs,0,Jn),new U(0,Jn,-Gs),new U(0,Jn,Gs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],X0=new U,$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=X0}=r;Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Rc,Ic),this._renderer.xr.enabled=Pc,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xn||t.mapping===qn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:zs,format:Si,colorSpace:nn,depthBuffer:!1},n=Lu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(r)),this._blurMaterial=Y0(r,t,e)}return n}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,i,n,r){let c=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Pu),u.toneMapping=on,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new Vn({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),m=new Le(new Oi,x),p=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(Pu),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let A=this._cubeSize;Jo(n,v*A,y>2?A:0,A,A),u.setRenderTarget(n),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Xn||t.mapping===qn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Jo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Ac)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Du[(n-r-1)%Du.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Le(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Kn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Kn;m>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Kn}`);let p=[],M=0;for(let I=0;I<Kn;++I){let P=I/x,w=Math.exp(-P*P/2);p.push(w),I===0?M+=w:I<m&&(M+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let v=this._sizeLods[n],A=3*v*(n>y-Ws?n-y+Ws:0),E=4*(this._cubeSize-v);Jo(e,A,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Ac)}};tf=new ei,Fu=new Mr(1,1),ef=new fr,nf=new Fa,sf=new xr,Ou=[],Bu=[],ku=new Float32Array(16),zu=new Float32Array(9),Vu=new Float32Array(4);Lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yg(e.type)}},Uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Dc=/(\w+)(\])?(\[|\.)?/g;Xs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Vg(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};Hg=37297,Gg=0;Wu=new Jt;Ko=new U;$g=/^[ \t]*#include +<([\w\d./]+)>/gm;Qg=new Map;ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cx=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bc(t),e.set(t,i)),i}},Bc=class{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}};gx=0;yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`;Sx={[so]:ro,[ao]:co,[oo]:ho,[zn]:lo,[ro]:so,[co]:ao,[ho]:oo,[lo]:zn};Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fe({vertexShader:Ax,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends sn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new kc,p={},M=e.getContextAttributes(),y=null,v=null,A=[],E=[],I=new Mt,P=null,w=new Ze;w.viewport=new Pe;let S=new Ze;S.viewport=new Pe;let R=[w,S],D=new no,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=A[V];return $===void 0&&($=new Is,A[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=A[V];return $===void 0&&($=new Is,A[V]=$),$.getGripSpace()},this.getHand=function(V){let $=A[V];return $===void 0&&($=new Is,A[V]=$),$.getHandSpace()};function X(V){let $=E.indexOf(V.inputSource);if($===-1)return;let ut=A[$];ut!==void 0&&(ut.update(V.inputSource,V.frame,l||a),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",ot);for(let V=0;V<A.length;V++){let $=E[V];$!==null&&(E[V]=null,A[V].disconnect($))}z=null,Y=null,m.reset();for(let V in p)delete p[V];t.setRenderTarget(y),d=null,f=null,u=null,n=null,v=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",G),n.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,St=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=M.stencil?Hs:Ts,St=M.stencil?Vs:En);let zt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new bi(f.textureWidth,f.textureHeight,{format:Si,type:ki,depthTexture:new Mr(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,ut),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new bi(d.framebufferWidth,d.framebufferHeight,{format:Si,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),ie.setContext(n),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(V){for(let $=0;$<V.removed.length;$++){let ut=V.removed[$],St=E.indexOf(ut);St>=0&&(E[St]=null,A[St].disconnect(ut))}for(let $=0;$<V.added.length;$++){let ut=V.added[$],St=E.indexOf(ut);if(St===-1){for(let zt=0;zt<A.length;zt++)if(zt>=E.length){E.push(ut),St=zt;break}else if(E[zt]===null){E[zt]=ut,St=zt;break}if(St===-1)break}let At=A[St];At&&At.connect(ut)}}let j=new U,gt=new U;function wt(V,$,ut){j.setFromMatrixPosition($.matrixWorld),gt.setFromMatrixPosition(ut.matrixWorld);let St=j.distanceTo(gt),At=$.projectionMatrix.elements,zt=ut.projectionMatrix.elements,$t=At[14]/(At[10]-1),C=At[14]/(At[10]+1),rt=(At[9]+1)/At[5],tt=(At[9]-1)/At[5],et=(At[8]-1)/At[0],K=(zt[8]+1)/zt[0],dt=$t*et,at=$t*K,vt=St/(-et+K),kt=vt*-et;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(kt),V.translateZ(vt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),At[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Ot=$t+vt,T=C+vt,_=dt-kt,O=at+(St-kt),J=rt*C/T*Ot,st=tt*C/T*Ot;V.projectionMatrix.makePerspective(_,O,J,st,Ot,T),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Tt(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let $=V.near,ut=V.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ut=m.depthFar)),D.near=S.near=w.near=$,D.far=S.far=w.far=ut,(z!==D.near||Y!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,Y=D.far),D.layers.mask=V.layers.mask|6,w.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let St=V.parent,At=D.cameras;Tt(D,St);for(let zt=0;zt<At.length;zt++)Tt(At[zt],St);At.length===2?wt(D,w,S):D.projectionMatrix.copy(w.projectionMatrix),Ht(V,D,St)};function Ht(V,$,ut){ut===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=La*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(V){return p[V]};let Bt=null;function ne(V,$){if(h=$.getViewerPose(l||a),g=$,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let St=!1;ut.length!==D.cameras.length&&(D.cameras.length=0,St=!0);for(let C=0;C<ut.length;C++){let rt=ut[C],tt=null;if(d!==null)tt=d.getViewport(rt);else{let K=u.getViewSubImage(f,rt);tt=K.viewport,C===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let et=R[C];et===void 0&&(et=new Ze,et.layers.enable(C),et.viewport=new Pe,R[C]=et),et.matrix.fromArray(rt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(rt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(tt.x,tt.y,tt.width,tt.height),C===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),St===!0&&D.cameras.push(et)}let At=n.enabledFeatures;if(At&&At.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let C=u.getDepthInformation(ut[0]);C&&C.isValid&&C.texture&&m.init(C,n.renderState)}if(At&&At.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let C=0;C<ut.length;C++){let rt=ut[C].camera;if(rt){let tt=p[rt];tt||(tt=new Sr,p[rt]=tt);let et=u.getCameraImage(rt);tt.sourceTexture=et}}}}for(let ut=0;ut<A.length;ut++){let St=E[ut],At=A[ut];St!==null&&At!==void 0&&At.update(St,$,l||a)}Bt&&Bt(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let ie=new Qu;ie.setAnimationLoop(ne),this.setAnimationLoop=function(V){Bt=V},this.dispose=function(){}}},Zn=new ni,Rx=new de;Qo=class{constructor(t={}){let{canvas:e=yu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=on,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,A=!1;this._outputColorSpace=ti;let E=0,I=0,P=null,w=-1,S=null,R=new Pe,D=new Pe,z=null,Y=new le(0),X=0,G=e.width,ot=e.height,j=1,gt=null,wt=null,Tt=new Pe(0,0,G,ot),Ht=new Pe(0,0,G,ot),Bt=!1,ne=new yr,ie=!1,V=!1,$=new de,ut=new U,St=new Pe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function $t(){return P===null?j:1}let C=i;function rt(b,N){return e.getContext(b,N)}try{let b={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",q,!1),C===null){let N="webgl2";if(C=rt(N,b),C===null)throw rt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let tt,et,K,dt,at,vt,kt,Ot,T,_,O,J,st,Q,Dt,xt,Pt,Lt,ht,yt,B,Rt,nt,Zt;function L(){tt=new Z0(C),tt.init(),Rt=new Ex(C,tt),et=new H0(C,tt,t,Rt),K=new wx(C,tt),et.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),dt=new $0(C),at=new ux,vt=new Tx(C,tt,K,at,et,Rt,dt),kt=new W0(v),Ot=new j0(v),T=new sp(C),nt=new z0(C,T),_=new J0(C,T,dt,nt),O=new tg(C,_,T,dt),ht=new Q0(C,et,vt),xt=new G0(at),J=new hx(v,kt,Ot,tt,et,nt,xt),st=new Ix(v,at),Q=new dx,Dt=new vx(tt),Lt=new k0(v,kt,Ot,K,O,d,c),Pt=new Mx(v,O,et),Zt=new Px(C,dt,et,K),yt=new V0(C,tt,dt),B=new K0(C,tt,dt),dt.programs=J.programs,v.capabilities=et,v.extensions=tt,v.properties=at,v.renderLists=Q,v.shadowMap=Pt,v.state=K,v.info=dt}L();let ct=new zc(v,C);this.xr=ct,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=tt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=tt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(b){b!==void 0&&(j=b,this.setSize(G,ot,!1))},this.getSize=function(b){return b.set(G,ot)},this.setSize=function(b,N,H=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,ot=N,e.width=Math.floor(b*j),e.height=Math.floor(N*j),H===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(G*j,ot*j).floor()},this.setDrawingBufferSize=function(b,N,H){G=b,ot=N,j=H,e.width=Math.floor(b*H),e.height=Math.floor(N*H),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(Tt)},this.setViewport=function(b,N,H,W){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,N,H,W),K.viewport(R.copy(Tt).multiplyScalar(j).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,N,H,W){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,N,H,W),K.scissor(D.copy(Ht).multiplyScalar(j).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(b){K.setScissorTest(Bt=b)},this.setOpaqueSort=function(b){gt=b},this.setTransparentSort=function(b){wt=b},this.getClearColor=function(b){return b.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,H=!0){let W=0;if(b){let F=!1;if(P!==null){let ft=P.texture.format;F=ft===yo||ft===vo||ft===_o}if(F){let ft=P.texture.type,Ct=ft===ki||ft===En||ft===ks||ft===Vs||ft===go||ft===xo,Ut=Lt.getClearColor(),It=Lt.getClearAlpha(),qt=Ut.r,jt=Ut.g,Vt=Ut.b;Ct?(g[0]=qt,g[1]=jt,g[2]=Vt,g[3]=It,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=qt,x[1]=jt,x[2]=Vt,x[3]=It,C.clearBufferiv(C.COLOR,0,x))}else W|=C.COLOR_BUFFER_BIT}N&&(W|=C.DEPTH_BUFFER_BIT),H&&(W|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",q,!1),Lt.dispose(),Q.dispose(),Dt.dispose(),at.dispose(),kt.dispose(),Ot.dispose(),O.dispose(),nt.dispose(),Zt.dispose(),J.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",qe),ct.removeEventListener("sessionend",Xi),qi.stop()};function pt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let b=dt.autoReset,N=Pt.enabled,H=Pt.autoUpdate,W=Pt.needsUpdate,F=Pt.type;L(),dt.autoReset=b,Pt.enabled=N,Pt.autoUpdate=H,Pt.needsUpdate=W,Pt.type=F}function q(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function k(b){let N=b.target;N.removeEventListener("dispose",k),it(N)}function it(b){Ft(b),at.remove(b)}function Ft(b){let N=at.get(b).programs;N!==void 0&&(N.forEach(function(H){J.releaseProgram(H)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,H,W,F,ft){N===null&&(N=At);let Ct=F.isMesh&&F.matrixWorld.determinant()<0,Ut=ta(b,N,H,W,F);K.setMaterial(W,Ct);let It=H.index,qt=1;if(W.wireframe===!0){if(It=_.getWireframeAttribute(H),It===void 0)return;qt=2}let jt=H.drawRange,Vt=H.attributes.position,ae=jt.start*qt,me=(jt.start+jt.count)*qt;ft!==null&&(ae=Math.max(ae,ft.start*qt),me=Math.min(me,(ft.start+ft.count)*qt)),It!==null?(ae=Math.max(ae,0),me=Math.min(me,It.count)):Vt!=null&&(ae=Math.max(ae,0),me=Math.min(me,Vt.count));let Ie=me-ae;if(Ie<0||Ie===1/0)return;nt.setup(F,W,Ut,H,It);let ve,xe=yt;if(It!==null&&(ve=T.get(It),xe=B,xe.setIndex(ve)),F.isMesh)W.wireframe===!0?(K.setLineWidth(W.wireframeLinewidth*$t()),xe.setMode(C.LINES)):xe.setMode(C.TRIANGLES);else if(F.isLine){let Gt=W.linewidth;Gt===void 0&&(Gt=1),K.setLineWidth(Gt*$t()),F.isLineSegments?xe.setMode(C.LINES):F.isLineLoop?xe.setMode(C.LINE_LOOP):xe.setMode(C.LINE_STRIP)}else F.isPoints?xe.setMode(C.POINTS):F.isSprite&&xe.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))xe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Gt=F._multiDrawStarts,Te=F._multiDrawCounts,he=F._multiDrawCount,oi=It?T.get(It).bytesPerElement:1,rs=at.get(W).currentProgram.getUniforms();for(let li=0;li<he;li++)rs.setValue(C,"_gl_DrawID",li),xe.render(Gt[li]/oi,Te[li])}else if(F.isInstancedMesh)xe.renderInstances(ae,Ie,F.count);else if(H.isInstancedBufferGeometry){let Gt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Te=Math.min(H.instanceCount,Gt);xe.renderInstances(ae,Ie,Te)}else xe.render(ae,Ie)};function re(b,N,H){b.transparent===!0&&b.side===si&&b.forceSinglePass===!1?(b.side=Be,b.needsUpdate=!0,fn(b,N,H),b.side=ui,b.needsUpdate=!0,fn(b,N,H),b.side=si):fn(b,N,H)}this.compile=function(b,N,H=null){H===null&&(H=b),p=Dt.get(H),p.init(N),y.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==H&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ft=F.material;if(ft)if(Array.isArray(ft))for(let Ct=0;Ct<ft.length;Ct++){let Ut=ft[Ct];re(Ut,H,F),W.add(Ut)}else re(ft,H,F),W.add(ft)}),p=y.pop(),W},this.compileAsync=function(b,N,H=null){let W=this.compile(b,N,H);return new Promise(F=>{function ft(){if(W.forEach(function(Ct){at.get(Ct).currentProgram.isReady()&&W.delete(Ct)}),W.size===0){F(b);return}setTimeout(ft,10)}tt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Xt=null;function be(b){Xt&&Xt(b)}function qe(){qi.stop()}function Xi(){qi.start()}let qi=new Qu;qi.setAnimationLoop(be),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(b){Xt=b,ct.setAnimationLoop(b),b===null?qi.stop():qi.start()},ct.addEventListener("sessionstart",qe),ct.addEventListener("sessionend",Xi),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(N),N=ct.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,P),p=Dt.get(b,y.length),p.init(N),y.push(p),$.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ne.setFromProjectionMatrix($,Ri,N.reversedDepth),V=this.localClippingEnabled,ie=xt.init(this.clippingPlanes,V),m=Q.get(b,M.length),m.init(),M.push(m),ct.enabled===!0&&ct.isPresenting===!0){let ft=v.xr.getDepthSensingMesh();ft!==null&&Ke(ft,N,-1/0,v.sortObjects)}Ke(b,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(gt,wt),zt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,zt&&Lt.addToRenderList(m,b),this.info.render.frame++,ie===!0&&xt.beginShadows();let H=p.state.shadowsArray;Pt.render(H,b,N),ie===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,F=m.transmissive;if(p.setupLights(),N.isArrayCamera){let ft=N.cameras;if(F.length>0)for(let Ct=0,Ut=ft.length;Ct<Ut;Ct++){let It=ft[Ct];gi(W,F,b,It)}zt&&Lt.render(b);for(let Ct=0,Ut=ft.length;Ct<Ut;Ct++){let It=ft[Ct];we(m,b,It,It.viewport)}}else F.length>0&&gi(W,F,b,N),zt&&Lt.render(b),we(m,b,N);P!==null&&I===0&&(vt.updateMultisampleRenderTarget(P),vt.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,N),nt.resetDefaultState(),w=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],ie===!0&&xt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ke(b,N,H,W){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ne.intersectsSprite(b)){W&&St.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);let Ct=O.update(b),Ut=b.material;Ut.visible&&m.push(b,Ct,Ut,H,St.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ne.intersectsObject(b))){let Ct=O.update(b),Ut=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),St.copy(b.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),St.copy(Ct.boundingSphere.center)),St.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(Ut)){let It=Ct.groups;for(let qt=0,jt=It.length;qt<jt;qt++){let Vt=It[qt],ae=Ut[Vt.materialIndex];ae&&ae.visible&&m.push(b,Ct,ae,H,St.z,Vt)}}else Ut.visible&&m.push(b,Ct,Ut,H,St.z,null)}}let ft=b.children;for(let Ct=0,Ut=ft.length;Ct<Ut;Ct++)Ke(ft[Ct],N,H,W)}function we(b,N,H,W){let F=b.opaque,ft=b.transmissive,Ct=b.transparent;p.setupLightsView(H),ie===!0&&xt.setGlobalState(v.clippingPlanes,H),W&&K.viewport(R.copy(W)),F.length>0&&ns(F,N,H),ft.length>0&&ns(ft,N,H),Ct.length>0&&ns(Ct,N,H),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function gi(b,N,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new bi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?zs:ki,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ft=p.state.transmissionRenderTarget[W.id],Ct=W.viewport||R;ft.setSize(Ct.z*v.transmissionResolutionScale,Ct.w*v.transmissionResolutionScale);let Ut=v.getRenderTarget(),It=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();v.setRenderTarget(ft),v.getClearColor(Y),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),zt&&Lt.render(H);let jt=v.toneMapping;v.toneMapping=on;let Vt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ie===!0&&xt.setGlobalState(v.clippingPlanes,W),ns(b,H,W),vt.updateMultisampleRenderTarget(ft),vt.updateRenderTargetMipmap(ft),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let me=0,Ie=N.length;me<Ie;me++){let ve=N[me],xe=ve.object,Gt=ve.geometry,Te=ve.material,he=ve.group;if(Te.side===si&&xe.layers.test(W.layers)){let oi=Te.side;Te.side=Be,Te.needsUpdate=!0,ss(xe,H,W,Gt,Te,he),Te.side=oi,Te.needsUpdate=!0,ae=!0}}ae===!0&&(vt.updateMultisampleRenderTarget(ft),vt.updateRenderTargetMipmap(ft))}v.setRenderTarget(Ut,It,qt),v.setClearColor(Y,X),Vt!==void 0&&(W.viewport=Vt),v.toneMapping=jt}function ns(b,N,H){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ft=b.length;F<ft;F++){let Ct=b[F],Ut=Ct.object,It=Ct.geometry,qt=Ct.group,jt=Ct.material;jt.allowOverride===!0&&W!==null&&(jt=W),Ut.layers.test(H.layers)&&ss(Ut,N,H,It,jt,qt)}}function ss(b,N,H,W,F,ft){b.onBeforeRender(v,N,H,W,F,ft),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(v,N,H,W,b,ft),F.transparent===!0&&F.side===si&&F.forceSinglePass===!1?(F.side=Be,F.needsUpdate=!0,v.renderBufferDirect(H,N,W,F,b,ft),F.side=ui,F.needsUpdate=!0,v.renderBufferDirect(H,N,W,F,b,ft),F.side=si):v.renderBufferDirect(H,N,W,F,b,ft),b.onAfterRender(v,N,H,W,F,ft)}function fn(b,N,H){N.isScene!==!0&&(N=At);let W=at.get(b),F=p.state.lights,ft=p.state.shadowsArray,Ct=F.state.version,Ut=J.getParameters(b,F.state,ft,N,H),It=J.getProgramCacheKey(Ut),qt=W.programs;W.environment=b.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(b.isMeshStandardMaterial?Ot:kt).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,qt===void 0&&(b.addEventListener("dispose",k),qt=new Map,W.programs=qt);let jt=qt.get(It);if(jt!==void 0){if(W.currentProgram===jt&&W.lightsStateVersion===Ct)return Qr(b,Ut),jt}else Ut.uniforms=J.getUniforms(b),b.onBeforeCompile(Ut,v),jt=J.acquireProgram(Ut,It),qt.set(It,jt),W.uniforms=Ut.uniforms;let Vt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Vt.clippingPlanes=xt.uniform),Qr(b,Ut),W.needsLights=jf(b),W.lightsStateVersion=Ct,W.needsLights&&(Vt.ambientLightColor.value=F.state.ambient,Vt.lightProbe.value=F.state.probe,Vt.directionalLights.value=F.state.directional,Vt.directionalLightShadows.value=F.state.directionalShadow,Vt.spotLights.value=F.state.spot,Vt.spotLightShadows.value=F.state.spotShadow,Vt.rectAreaLights.value=F.state.rectArea,Vt.ltc_1.value=F.state.rectAreaLTC1,Vt.ltc_2.value=F.state.rectAreaLTC2,Vt.pointLights.value=F.state.point,Vt.pointLightShadows.value=F.state.pointShadow,Vt.hemisphereLights.value=F.state.hemi,Vt.directionalShadowMap.value=F.state.directionalShadowMap,Vt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Vt.spotShadowMap.value=F.state.spotShadowMap,Vt.spotLightMatrix.value=F.state.spotLightMatrix,Vt.spotLightMap.value=F.state.spotLightMap,Vt.pointShadowMap.value=F.state.pointShadowMap,Vt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=jt,W.uniformsList=null,jt}function Ks(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Xs.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Qr(b,N){let H=at.get(b);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function ta(b,N,H,W,F){N.isScene!==!0&&(N=At),vt.resetTextureUnits();let ft=N.fog,Ct=W.isMeshStandardMaterial?N.environment:null,Ut=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:nn,It=(W.isMeshStandardMaterial?Ot:kt).get(W.envMap||Ct),qt=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,jt=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Vt=!!H.morphAttributes.position,ae=!!H.morphAttributes.normal,me=!!H.morphAttributes.color,Ie=on;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ie=v.toneMapping);let ve=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xe=ve!==void 0?ve.length:0,Gt=at.get(W),Te=p.state.lights;if(ie===!0&&(V===!0||b!==S)){let $e=b===S&&W.id===w;xt.setState(W,b,$e)}let he=!1;W.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Te.state.version||Gt.outputColorSpace!==Ut||F.isBatchedMesh&&Gt.batching===!1||!F.isBatchedMesh&&Gt.batching===!0||F.isBatchedMesh&&Gt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Gt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Gt.instancing===!1||!F.isInstancedMesh&&Gt.instancing===!0||F.isSkinnedMesh&&Gt.skinning===!1||!F.isSkinnedMesh&&Gt.skinning===!0||F.isInstancedMesh&&Gt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Gt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Gt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Gt.instancingMorph===!1&&F.morphTexture!==null||Gt.envMap!==It||W.fog===!0&&Gt.fog!==ft||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==xt.numPlanes||Gt.numIntersection!==xt.numIntersection)||Gt.vertexAlphas!==qt||Gt.vertexTangents!==jt||Gt.morphTargets!==Vt||Gt.morphNormals!==ae||Gt.morphColors!==me||Gt.toneMapping!==Ie||Gt.morphTargetsCount!==xe)&&(he=!0):(he=!0,Gt.__version=W.version);let oi=Gt.currentProgram;he===!0&&(oi=fn(W,N,F));let rs=!1,li=!1,$s=!1,Ee=oi.getUniforms(),xi=Gt.uniforms;if(K.useProgram(oi.program)&&(rs=!0,li=!0,$s=!0),W.id!==w&&(w=W.id,li=!0),rs||S!==b){K.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ee.setValue(C,"projectionMatrix",b.projectionMatrix),Ee.setValue(C,"viewMatrix",b.matrixWorldInverse);let ii=Ee.map.cameraPosition;ii!==void 0&&ii.setValue(C,ut.setFromMatrixPosition(b.matrixWorld)),et.logarithmicDepthBuffer&&Ee.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ee.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,li=!0,$s=!0)}if(F.isSkinnedMesh){Ee.setOptional(C,F,"bindMatrix"),Ee.setOptional(C,F,"bindMatrixInverse");let $e=F.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ee.setValue(C,"boneTexture",$e.boneTexture,vt))}F.isBatchedMesh&&(Ee.setOptional(C,F,"batchingTexture"),Ee.setValue(C,"batchingTexture",F._matricesTexture,vt),Ee.setOptional(C,F,"batchingIdTexture"),Ee.setValue(C,"batchingIdTexture",F._indirectTexture,vt),Ee.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&Ee.setValue(C,"batchingColorTexture",F._colorsTexture,vt));let _i=H.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&ht.update(F,H,oi),(li||Gt.receiveShadow!==F.receiveShadow)&&(Gt.receiveShadow=F.receiveShadow,Ee.setValue(C,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(xi.envMap.value=It,xi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(xi.envMapIntensity.value=N.environmentIntensity),li&&(Ee.setValue(C,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&ea(xi,$s),ft&&W.fog===!0&&st.refreshFogUniforms(xi,ft),st.refreshMaterialUniforms(xi,W,j,ot,p.state.transmissionRenderTarget[b.id]),Xs.upload(C,Ks(Gt),xi,vt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xs.upload(C,Ks(Gt),xi,vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ee.setValue(C,"center",F.center),Ee.setValue(C,"modelViewMatrix",F.modelViewMatrix),Ee.setValue(C,"normalMatrix",F.normalMatrix),Ee.setValue(C,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let $e=W.uniformsGroups;for(let ii=0,Ml=$e.length;ii<Ml;ii++){let Dn=$e[ii];Zt.update(Dn,oi),Zt.bind(Dn,oi)}}return oi}function ea(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function jf(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,N,H){let W=at.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),at.get(b.texture).__webglTexture=N,at.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:H,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let H=at.get(b);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};let Zf=C.createFramebuffer();this.setRenderTarget=function(b,N=0,H=0){P=b,E=N,I=H;let W=!0,F=null,ft=!1,Ct=!1;if(b){let It=at.get(b);if(It.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(C.FRAMEBUFFER,null),W=!1;else if(It.__webglFramebuffer===void 0)vt.setupRenderTarget(b);else if(It.__hasExternalTextures)vt.rebindTextures(b,at.get(b.texture).__webglTexture,at.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Vt=b.depthTexture;if(It.__boundDepthTexture!==Vt){if(Vt!==null&&at.has(Vt)&&(b.width!==Vt.image.width||b.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(b)}}let qt=b.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);let jt=at.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(jt[N])?F=jt[N][H]:F=jt[N],ft=!0):b.samples>0&&vt.useMultisampledRTT(b)===!1?F=at.get(b).__webglMultisampledFramebuffer:Array.isArray(jt)?F=jt[H]:F=jt,R.copy(b.viewport),D.copy(b.scissor),z=b.scissorTest}else R.copy(Tt).multiplyScalar(j).floor(),D.copy(Ht).multiplyScalar(j).floor(),z=Bt;if(H!==0&&(F=Zf),K.bindFramebuffer(C.FRAMEBUFFER,F)&&W&&K.drawBuffers(b,F),K.viewport(R),K.scissor(D),K.setScissorTest(z),ft){let It=at.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,It.__webglTexture,H)}else if(Ct){let It=N;for(let qt=0;qt<b.textures.length;qt++){let jt=at.get(b.textures[qt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+qt,jt.__webglTexture,H,It)}}else if(b!==null&&H!==0){let It=at.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,It.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(b,N,H,W,F,ft,Ct,Ut=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){K.bindFramebuffer(C.FRAMEBUFFER,It);try{let qt=b.textures[Ut],jt=qt.format,Vt=qt.type;if(!et.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-W&&H>=0&&H<=b.height-F&&(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ut),C.readPixels(N,H,W,F,Rt.convert(jt),Rt.convert(Vt),ft))}finally{let qt=P!==null?at.get(P).__webglFramebuffer:null;K.bindFramebuffer(C.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(b,N,H,W,F,ft,Ct,Ut=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It)if(N>=0&&N<=b.width-W&&H>=0&&H<=b.height-F){K.bindFramebuffer(C.FRAMEBUFFER,It);let qt=b.textures[Ut],jt=qt.format,Vt=qt.type;if(!et.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ae),C.bufferData(C.PIXEL_PACK_BUFFER,ft.byteLength,C.STREAM_READ),b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ut),C.readPixels(N,H,W,F,Rt.convert(jt),Rt.convert(Vt),0);let me=P!==null?at.get(P).__webglFramebuffer:null;K.bindFramebuffer(C.FRAMEBUFFER,me);let Ie=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await bu(C,Ie,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ae),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ft),C.deleteBuffer(ae),C.deleteSync(Ie),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,H=0){let W=Math.pow(2,-H),F=Math.floor(b.image.width*W),ft=Math.floor(b.image.height*W),Ct=N!==null?N.x:0,Ut=N!==null?N.y:0;vt.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,Ct,Ut,F,ft),K.unbindTexture()};let Jf=C.createFramebuffer(),Kf=C.createFramebuffer();this.copyTextureToTexture=function(b,N,H=null,W=null,F=0,ft=null){ft===null&&(F!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=F,F=0):ft=0);let Ct,Ut,It,qt,jt,Vt,ae,me,Ie,ve=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(H!==null)Ct=H.max.x-H.min.x,Ut=H.max.y-H.min.y,It=H.isBox3?H.max.z-H.min.z:1,qt=H.min.x,jt=H.min.y,Vt=H.isBox3?H.min.z:0;else{let _i=Math.pow(2,-F);Ct=Math.floor(ve.width*_i),Ut=Math.floor(ve.height*_i),b.isDataArrayTexture?It=ve.depth:b.isData3DTexture?It=Math.floor(ve.depth*_i):It=1,qt=0,jt=0,Vt=0}W!==null?(ae=W.x,me=W.y,Ie=W.z):(ae=0,me=0,Ie=0);let xe=Rt.convert(N.format),Gt=Rt.convert(N.type),Te;N.isData3DTexture?(vt.setTexture3D(N,0),Te=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(vt.setTexture2DArray(N,0),Te=C.TEXTURE_2D_ARRAY):(vt.setTexture2D(N,0),Te=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let he=C.getParameter(C.UNPACK_ROW_LENGTH),oi=C.getParameter(C.UNPACK_IMAGE_HEIGHT),rs=C.getParameter(C.UNPACK_SKIP_PIXELS),li=C.getParameter(C.UNPACK_SKIP_ROWS),$s=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ve.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ve.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qt),C.pixelStorei(C.UNPACK_SKIP_ROWS,jt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Vt);let Ee=b.isDataArrayTexture||b.isData3DTexture,xi=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let _i=at.get(b),$e=at.get(N),ii=at.get(_i.__renderTarget),Ml=at.get($e.__renderTarget);K.bindFramebuffer(C.READ_FRAMEBUFFER,ii.__webglFramebuffer),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Dn=0;Dn<It;Dn++)Ee&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,at.get(b).__webglTexture,F,Vt+Dn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,at.get(N).__webglTexture,ft,Ie+Dn)),C.blitFramebuffer(qt,jt,Ct,Ut,ae,me,Ct,Ut,C.DEPTH_BUFFER_BIT,C.NEAREST);K.bindFramebuffer(C.READ_FRAMEBUFFER,null),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||at.has(b)){let _i=at.get(b),$e=at.get(N);K.bindFramebuffer(C.READ_FRAMEBUFFER,Jf),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,Kf);for(let ii=0;ii<It;ii++)Ee?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,_i.__webglTexture,F,Vt+ii):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,_i.__webglTexture,F),xi?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$e.__webglTexture,ft,Ie+ii):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$e.__webglTexture,ft),F!==0?C.blitFramebuffer(qt,jt,Ct,Ut,ae,me,Ct,Ut,C.COLOR_BUFFER_BIT,C.NEAREST):xi?C.copyTexSubImage3D(Te,ft,ae,me,Ie+ii,qt,jt,Ct,Ut):C.copyTexSubImage2D(Te,ft,ae,me,qt,jt,Ct,Ut);K.bindFramebuffer(C.READ_FRAMEBUFFER,null),K.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else xi?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Te,ft,ae,me,Ie,Ct,Ut,It,xe,Gt,ve.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Te,ft,ae,me,Ie,Ct,Ut,It,xe,ve.data):C.texSubImage3D(Te,ft,ae,me,Ie,Ct,Ut,It,xe,Gt,ve):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ft,ae,me,Ct,Ut,xe,Gt,ve.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ft,ae,me,ve.width,ve.height,xe,ve.data):C.texSubImage2D(C.TEXTURE_2D,ft,ae,me,Ct,Ut,xe,Gt,ve);C.pixelStorei(C.UNPACK_ROW_LENGTH,he),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,oi),C.pixelStorei(C.UNPACK_SKIP_PIXELS,rs),C.pixelStorei(C.UNPACK_SKIP_ROWS,li),C.pixelStorei(C.UNPACK_SKIP_IMAGES,$s),ft===0&&N.generateMipmaps&&C.generateMipmap(Te),K.unbindTexture()},this.initRenderTarget=function(b){at.get(b).__webglFramebuffer===void 0&&vt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?vt.setTextureCube(b,0):b.isData3DTexture?vt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?vt.setTexture2DArray(b,0):vt.setTexture2D(b,0),K.unbindTexture()},this.resetState=function(){E=0,I=0,P=null,K.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}});function wi(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;qr.copy(t),qr[i]=0,qr.normalize();let l=.5*a/(a+o),h=1-qr.angleTo(s)/c;return Math.sign(qr[e])===1?h*l:o/(a+o)+l+l*(1-h)}var qr,el,rf=Ue(()=>{Pi();qr=new U;el=class s extends Oi{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new U,l=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new U,m=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[M+0]=wi(x,l,"z","y",r,i),d[M+1]=1-wi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[M+0]=1-wi(x,l,"z","y",r,i),d[M+1]=1-wi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[M+0]=1-wi(x,l,"x","z",r,t),d[M+1]=wi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[M+0]=1-wi(x,l,"x","z",r,t),d[M+1]=1-wi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[M+0]=1-wi(x,l,"x","y",r,t),d[M+1]=1-wi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[M+0]=wi(x,l,"x","y",r,t),d[M+1]=1-wi(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}}});function Se(s,t=0,e=0,i=0){let n=new Qi;return n.position.set(t,e,i),s&&s.add(n),n}function ai(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d");return e(n,s,t),i}function Zr(s,t=!1){let e=new br(s);return t&&(e.wrapS=e.wrapT=ws),e.anisotropy=4,e}function Ti(s,t,e,i,n,r,a,o=1,c={}){let l=new Vn({map:t,transparent:!0,opacity:o,depthWrite:!1,...c}),h=new Le(new Mi(e,i),l);return h.position.set(n,r,a),s.add(h),h}function Re(s,t,e,i,n,r,a,o=16777215,c=1){let l=new vr(new Ds({map:t,color:o,opacity:c,transparent:!0,blending:an,depthWrite:!1,fog:!1}));return l.scale.set(r,a,1),l.position.set(e,i,n),s.add(l),l}function Yr(s,t){return Hc.has(s)||Hc.set(s,t()),Hc.get(s)}function Qn(s,t=null,e=!1){let i={...Ge,joints:{value:t},flash:{value:0},tint:{value:0},solid:{value:Gi(8519912)}};function n(a){let o=new Fe({vertexShader:Lx,fragmentShader:Ux,uniforms:i,side:a?Be:ui,defines:{...t?{RIG:1}:{},...a?{OUTLINE:1}:{}}}),c=new Le(s,o);return c.frustumCulled=!t,c}let r=n(!1);return e&&r.add(n(!0)),r.params=i,r}function Xc(s){let t=new Set;s.traverse(e=>{e.geometry&&!e.userData.keep&&!e.isSprite&&e.geometry.dispose(),e.material?.map&&!e.material.map.userData.keep&&e.material.map!==_e&&t.add(e.material.map),e.material?.uniforms?.road?.value&&t.add(e.material.uniforms.road.value),e.material?.dispose()});for(let e of t)e.dispose();s.clear()}var _t,Z,Wt,jr,wy,Yt,Qt,Hi,$n,Ty,oe,Kt,ee,mi,He,lt,ri,mt,Gi,Ge,Hc,af,of,Gc,lf,il,nl,Wc,Dx,Lx,Ux,Me,Di,Nx,_e,We=Ue(()=>{Pi();rf();({PI:_t,sin:Z,cos:Wt,sqrt:jr,pow:wy,abs:Yt,max:Qt,min:Hi,sign:$n,atan2:Ty}=Math),oe=_t*2,Kt=(s,t=0,e=1)=>Math.max(t,Math.min(s,e)),ee=(s,t,e)=>s+(t-s)*e,mi=s=>(s=Kt(s),s*s*(3-2*s)),He=(s,t,e)=>Kt((e-s)/(t-s)),lt=(s,t,e)=>mi((e-s)/(t-s)),ri=s=>()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296,mt=(s=0,t=0,e=0)=>new U(s,t,e),Gi=s=>new le().setHex(s,nn),Ge={tim:{value:0},neon:{value:0},party:{value:0}};Hc=new Map;af=mt(1,1,1),of=mt(0,1,0),Gc=new de,lf=new Jt,il=mt(),nl=mt(),Wc=new Ce,Dx=new ni,Lx=`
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
}`,Ux=`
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
}`,Me=class{constructor(t=0){this.pos=[],this.norm=[],this.idx=[],this.colors=[],this.info=[],this.id=0,this.ink=t,this.gloss=0}coat(t=0,e=this.ink){return this.gloss=t,this.ink=e,this}joint(t){return this.id=t,this}put(t,e,i,n=af,r=null){let{position:a,normal:o}=t.attributes,c=this.pos.length/3,l=Gi(e),h=r?.isQuaternion?r:Wc.setFromEuler(Dx.set(...r||[0,0,0]));Gc.compose(i,h,n),lf.getNormalMatrix(Gc);for(let u=0;u<a.count;u++)il.fromBufferAttribute(a,u).applyMatrix4(Gc),nl.fromBufferAttribute(o,u).applyMatrix3(lf).normalize(),this.pos.push(il.x,il.y,il.z),this.norm.push(nl.x,nl.y,nl.z),this.colors.push(l.r,l.g,l.b),this.info.push(this.id,this.gloss,this.ink);if(t.index){let u=t.index.array;for(let f=0;f<u.length;f++)this.idx.push(u[f]+c)}else for(let u=0;u<a.count;u++)this.idx.push(c+u);return this}ball(t,e,i,n,r,a=r,o=r,c=null,l=12,h=Math.max(4,Math.floor(l*.67))){return this.put(Yr("s"+l+","+h,()=>new Nr(1,l,h)),t,mt(e,i,n),mt(r,a,o),c)}box(t,e,i,n,r,a,o,c=null,l=0){return l>0?this.put(Yr([r,a,o,l].join(","),()=>new el(r,a,o,1,l)),t,mt(e,i,n),af,c):this.put(Yr("box",()=>new Oi),t,mt(e,i,n),mt(r,a,o),c)}cyl(t,e,i,n,r,a,o=r,c=null,l=16,h=1){return this.put(Yr("c"+[l,o/r].join(),()=>new wr(1,o/r,1,l)),t,mt(e,i,n),mt(r,a,r*h),c)}span(t,e,i,n,r=n,a=10){let o=mt(...e),c=mt(...i),l=c.clone().sub(o);return this.cyl(t,...o.lerp(c,.5).toArray(),r,l.length(),n,Wc.setFromUnitVectors(of,l.normalize()),a)}beam(t,e,i,n,r){let a=mt(...e),o=mt(...i),c=o.clone().sub(a);return this.box(t,...a.lerp(o,.5).toArray(),n,c.length(),r,Wc.setFromUnitVectors(of,c.normalize()))}tube(t,e,i,n=6,r=0){let a=new Us(e.map(o=>mt(...o)));return this.put(new Or(a,r||Math.max(5,e.length*2),i,n,!1),t,mt())}ring(t,e,i,n,r,a,o=null,c=[1,1,1],l=24){return this.put(Yr("t"+[r,a,l].join(),()=>new Fr(r,a,6,l)),t,mt(e,i,n),mt(...c),o)}loft(t,e,i=16,n=1){let r=new De,a=[],o=[],c=h=>Math.sign(h)*Math.pow(Math.abs(h),n);for(let h=0;h<e.length;h++){let[u,f,d=f,g=0,x=0]=e[h];for(let m=0;m<i;m++){let p=m*oe/i;if(a.push(x+f*c(Z(p)),u,g+d*c(Wt(p))),h){let M=(h-1)*i+m,y=(h-1)*i+(m+1)%i;o.push(M,y,M+i,y,y+i,M+i)}}}let l=(e.length-1)*i;for(let h=1;h<i-1;h++)o.push(0,h+1,h,l,l+h,l+h+1);return r.setAttribute("position",new pe(a,3)),r.setIndex(o),r.computeVertexNormals(),this.put(r,t,mt())}flat(t,e,i=.01,n=0){let r=new Ns(e.map(([a,o])=>new Mt(a,o)));return r.closePath(),this.put(new Ur(r,{depth:i,bevelEnabled:!1}),t,mt(0,0,n))}bake(){let t=new De;for(let[e,i]of[["position",this.pos],["normal",this.norm],["inkColor",this.colors],["spec",this.info]])t.setAttribute(e,new pe(i,3));return t.setIndex(this.idx),t.computeBoundingSphere(),t}finish(t,e=0,i=0,n=0){let r=Qn(this.bake());return r.position.set(e,i,n),t.add(r),r}};Di=s=>{let t=Zr(s);return t.colorSpace=ti,t},Nx=(s,t,e,i,n)=>{let r=s.createRadialGradient(t,e,0,t,e,i);for(let a=0;a<n.length;a++)r.addColorStop(a/(n.length-1),n[a]);s.fillStyle=r,s.fillRect(t-i,e-i,i*2,i*2)},_e=Di(ai(128,128,s=>Nx(s,64,64,64,["#fff","#ffffff99","#ffffff39","#ffffff17","#ffffff05","#ffffff00"])))});var hf,cf=Ue(()=>{hf={help:[0,0,0,96,197,224,229,204,162,76,48,106,206,220,208,200,172,100,33,0,0,0,0,0,0,0,0,0,0,0,0,0,30,101,45,0,9,42,127,176,188,196,207,183,112,39,7,0,64,212,255,255,245,191,97,114,126,39,21,36,112,179,187,182,174,159,129,50,36,95,165,200,189,133,73,26,0,0,0,0,0,0,0,0,0,0,15,145,255,255,255,255,255,255,255,120,93,157,199,151,78,83,137,172,179,142,87,28,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],go:[0,0,4,102,159,195,203,174,74,26,2,33,132,211,254,255,255,248,210,194,187,155,120,219,244,231,206,187,175,172,169,183,192,152,50,9,0,0,0,0,0,0,0,0,0,93,192,212,223,239,232,231,248,255,208,86,92,217,255,255,244,188,148,187,228,234,240,255,253,255,228,205,189,152,118,76,23,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],ride:[0,0,4,101,152,193,209,203,174,117,44,11,53,165,227,218,197,170,151,136,142,115,43,17,104,255,255,248,213,201,188,187,154,136,135,96,23,0,0,0,0,0,0,0,0,89,128,162,215,251,243,224,207,180,146,174,124,52,91,221,255,255,252,255,255,252,213,195,173,125,86,34,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],gift:[0,0,0,0,77,249,255,255,150,76,34,7,0,0,55,155,181,255,255,255,201,112,49,14,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],win:[0,0,84,186,231,240,245,242,249,255,252,229,198,164,94,39,3,0,29,148,255,255,255,227,128,94,86,95,187,243,248,255,250,230,225,209,184,156,124,92,53,36,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}});function df(s,t){uf=Ge.tim.value,ff=s,Jr=hf[t]}function pf(s){if(!Jr||ff!==s)return 0;let t=(Ge.tim.value-uf)*30+.4;if(t<0||t>=Jr.length)return 0;let e=Math.floor(t);return ee(Jr[e]||0,Jr[e+1]||0,t-e)/255}var uf,Jr,ff,qc=Ue(()=>{cf();We();uf=-9,Jr=null,ff=null});function xf(s,t,e){let i=s.pos.length/3;for(let r=0;r<6;r++){let a=[.061,.073,.068,.068,.058,.009][r],o=r===5?.005:.016;for(let[c,l]of[[1,0],[0,1],[-1,0],[0,-1]]){let h=Gi(t).multiplyScalar(l===0?c>0?1:.83:1.076);s.pos.push(0,c*a,l*o),s.norm.push(0,c,l),s.colors.push(h.r,h.g,h.b),s.info.push(e+r,0,.0081)}if(r>0)for(let c=0;c<4;c++){let l=i+4*(r-1)+c,h=i+4*(r-1)+(c+1)%4;s.idx.push(l,h,h+4,l,h+4,l+4)}}let n=i+20;s.idx.push(n,n+1,n+2,n+2,n+3,n)}function kx(s){s.cyl(12282664,0,0,0,.059,3.81,.059,null,12);for(let t of Cn){s.cyl(15179088,0,1.69*t,0,.061,.397,.061,null,12),s.cyl(_f,0,1.829*t,0,.064,.051),s.cyl(16368999,0,1.873*t,0,.065,.023),s.cyl(4596040,0,1.159*t,0,.063,.326);for(let e=0;e<4;e++)s.cyl(e===0?An:10574327,0,t*(1.027+e*.083),0,.065,.047,.065,[.097,0,.131],10);s.cyl(Bx,0,t*.422,0,.064,.663);for(let e=0;e<8;e++)s.cyl(e<1||e>6?An:14598026,0,t*(.14+e*.082),0,.066,.065,.066,[0,0,-.155],10)}}function zx(s){if(Ys.has(s))return Ys.get(s);let t=new Me(.009),e=Ox[s];if(t.joint(22).loft(e,[[-.077,.037,.021],[-.035,.084,.072],[.054,.076,.064],[.077,.027,.02]],9),xf(t,e,24),xf(t,e,30),t.joint(23),s==="don")kx(t);else if(s==="leo")for(let n of Cn){let r=o=>[n*o*.635,o*.772,n*.067],a=(o,c,l,h,u=h)=>t.span(o,r(c),r(l),h,u,10);a(_f,-1.09,.747,.087),a(An,-1.08,-.992,.092),a(An,.685,.753,.184),a(1712455,.711,1.481,.07);for(let o=0;o<7;o++)a(o===6?An:4685264,.804+o*.107,.868+o*.107,.077);a(An,.827,.842,.08)}else if(s==="raph")for(let n of Cn){let r=n*.509,a=.206;t.cyl(jc,r,.115,a,.04,.791,.006),t.cyl(4661554,r,.693,a,.045,.378);for(let o=0;o<3;o++)t.cyl(14039349,r,.606+o*.097,a,.049,.04);t.ball(An,r,.879,a,.058);for(let o of Cn)t.tube(jc,[[r,.561,a],[r+o*.104,.491,a],[r+o*.117,.428,a],[r+o*.088,.313,a]],.023)}else if(s==="mike")for(let n of Cn){for(let r of[-1,1]){let a=n*(.474+r*.064),o=.034-r*.079;t.cyl(12277538,a,.132,o,.052,.72);for(let c of[-1,1])t.cyl(An,a,.132+.315*c,o,.055,.058);t.cyl(4991008,a,.078,o,.057,.199)}for(let r=0;r<5;r++){let a=(r-2)*.5;t.ring(jc,n*(.474+a*.064),.522+.079*(1-a*a),.034-a*.079,.03,.01,[0,r%2?.42:-.47,a*.84],[1,1.157,1],8)}}let i=t.bake();return Ys.set(s,i),i}function vf(s){let t=s.kind==="skater",e=s.kind;if(!Ys.has(e)){let n=new Me(.006).joint(4);if(t)n.loft(14036546,[[3.347,.183,.207],[3.411,.205,.224],[3.535,.166,.17,-.038],[3.613,.093,.093,-.101],[3.628,.031,.044,-.123]],14),n.cyl(4791880,0,3.377,0,.219,.088,.209,null,16,1.04),n.box(16759100,.11,3.381,.192,.064,.051,.026,[0,.466,0]),n.cyl(2633809,0,3.044,-.029,.168,.157,.186,null,15,1.14);else{n.loft(1466785,[[3.366,.203,.224],[3.458,.21,.218,-.02],[3.552,.156,.171,-.023],[3.592,.061,.076,-.028]],14),n.ball(1036255,0,3.369,.228,.243,.021,.206,[-.076,0,0],14),n.box(15913005,0,3.45,.206,.093,.095,.046,[-.264,0,.714]),n.cyl(1054256,0,3.366,0,.221,.038,.21,null,16,1.079);for(let r of Cn)n.box(1117993,r*.092,3.292,.217,.148,.079,.039,[.02,r*.335,0],.014),n.box(2997461,r*.087,3.307,.239,.106,.017,.015,[0,r*.335,.109]),n.span(1053731,[r*.158,3.31,.189],[r*.194,3.312,-.007],.016);n.box(1184818,0,3.316,.25,.065,.024,.03)}Ys.set(e,n.bake())}let i=Qn(Ys.get(e),s.palette);i.userData.keep=!0,s.turn.add(i)}var Yc,Cn,mf,Ys,Ox,An,Bx,jc,_f,gf,sl,yf=Ue(()=>{Pi();We();Yc=mt(0,1,0),Cn=[-1,1],mf=mt(1,1,1),Ys=new Map,Ox={don:10173695,leo:3379455,raph:16720430,mike:16745738},An=14587183,Bx=6238238,jc=14087420,_f=2299954,gf=(s,t)=>new Ce().setFromUnitVectors(s,t.clone().normalize());sl=class{constructor(t,e){this.a=t,this.don=t.kind==="don",this.time=-1,this.grip=0,this.m=Qn(zx(t.kind),t.palette,e),this.m.userData.keep=!0,this.m.children.forEach(i=>i.userData.keep=!0),t.turn.add(this.m),this.shake=0}hold(t,e,i,n){if(!this.don)return;let r=this.a,a=["ride","staff","boardHit","air","guard"].includes(t),o=t==="staff",c=o?lt(0,.125,e)*(1-lt(.125,.303,e)):0,l=o?lt(.088,.328,e)*(1-lt(.328,.807,e)):0,h=o?lt(.317,.565,e)*(1-lt(.565,1,e)):0,u=n-this.time,f=this.grip;if(this.grip=n===0||u>.35||u<0?Number(a):Kt(f+(a?1:-1)*u*4.89),this.time=n,this.grip<=0)return;let d=mt(.778-.393*c+.129*l,.546+.443*c-.627*l-.881*h,i*(-.245-.283*c+.631*l+.752*h)).normalize(),g=mt(i*(.071-.346*c+.549*l+.354*h),2.129+.448*c-.179*l-.323*h+.047*Z(n*4.7),.984+.089*l);for(let x of Cn){let m=g.clone().addScaledVector(d,.465*x);r.arm(x,m,mt(x*.651,-.914,-.899),lt(.168,1,this.grip))}}update(){let t=this.a,e=t.palette,i=this.phase,n=this.dir||1;this.m.params.flash.value=t.flash,this.m.params.tint.value!==t.mesh.params.tint.value&&(this.m.params.tint.value=t.mesh.params.tint.value);let r=e[23],a=e[2],o=t.size;if(this.don){let u=mt(0,.71*o,-.17*o).applyMatrix4(a),f=mt(.634,.774,-.013).transformDirection(a),d=gf(Yc,f),g=lt(0,1,this.grip);if(g>0){let x=Cn.map(M=>mt(0,-t.def.byKey["hand"+M].length*.527,0).applyMatrix4(t.bones["hand"+M].matrixWorld)),m=x[0].clone().lerp(x[1],.5),p=gf(Yc,x[1].sub(x[0]));d.slerp(p,g),u.lerp(m,g),u.y+=.623*Z(_t*g),u.x+=n*.767*Z(_t*g)}r.compose(u,d,mf)}else{let u=t.kind==="leo";r.multiplyMatrices(u?a:e[1],new de().makeTranslation(0,u?2.343:1.677,u?-.561:.068))}let c=mt(0,.943*o,.001).applyMatrix4(e[4]),l=new Ce().setFromRotationMatrix(e[4]);e[22].compose(c,l,mf);let h=this.shake||0;for(let u=0;u<2;u++){let f=u*2-1,d=[];for(let g=0;g<6;g++){let x=g*.2,m=Z(2.118*i-x*4.19+t.offset+u*.891),p=Z(6.8*i-4.631*x+u+.939*t.offset),M=mt((f*.161+.103*m-n*.263)*x,(.126+f*.138+.148*h)*x+.095*Z(x*_t)+(.076+.051*h)*p*x,-(.773+.116*u+.177*h)*x);M.applyQuaternion(l),d.push(M.add(c))}for(let g=0;g<6;g++){let x=d[Math.min(g+1,5)].clone().sub(d[Math.max(0,g-1)]).normalize(),m=x.clone().cross(Yc).normalize(),p=m.clone().cross(x),M=new Ce().setFromAxisAngle(x,f*.277+.384*Z(i*5.446-g*.677));e[24+u*6+g].makeBasis(x,p.applyQuaternion(M),m.applyQuaternion(M)).setPosition(d[g])}}}}});async function bf(s){if(Zc.has(s))return;let t="./cast/"+s,[e,i]=await Promise.all([fetch(t+".rig").then(x=>{if(!x.ok)throw Error("Model missing "+s);return x.arrayBuffer()}),new Wn().loadAsync(t+".webp")]);i.userData.keep=!0,i.anisotropy=4;let n=new DataView(e).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n)));if(r.version!==2||r.joints.length>36)throw Error("Incompatible character data "+s);let a=r.vertices,o=4+n;function c(x,m){let p=new x(e,o,m);return o+=x.BYTES_PER_ELEMENT*m,p}let l=new De,h=c(Int16Array,3*a);l.setAttribute("position",new Oe(Float32Array.from(h,x=>x/7800),3));for(let[x,m,p,M]of[["normal",Int8Array,3,!0],["occlusion",Uint8Array,1,!0],["uv",Uint16Array,2,!0],["skinIndex",Uint8Array,4,!1],["skinWeight",Uint8Array,4,!0],["zones",Uint8Array,2,!0]])l.setAttribute(x,new Oe(c(m,a*p),p,M));l.setIndex(new Oe(c(Uint16Array,3*r.faces),1));let u=new De;for(let[x,m]of Object.entries(l.attributes))u.setAttribute(x,m);let f=(e.byteLength-o)/2;if(f<3||f%3||f>3*r.faces)throw Error("Invalid model file "+s);u.setIndex(new Oe(c(Uint16Array,f),1));let d=r.joints.map(({name:x,parent:m,anchor:p,orient:M,tip:y},v)=>{let A=mt(...p),E=new Ce;M&&E.setFromUnitVectors(mt(0,-1,0),mt(...M).normalize());let I=new de().compose(A,E,mt(1,1,1)).invert();return{name:x,slot:v,parent:m,at:A,q:E,inv:I,tip:mt(...y)}}),g=Object.fromEntries(d.map(x=>[x.name,x]));for(let x of d){let m=g[x.parent],p=x.at.clone();m&&p.sub(m.at).applyQuaternion(m.q.clone().invert()),[x.x,x.y,x.z]=p.toArray(),x.length=x.tip.distanceTo(x.at)}Zc.set(s,{source:s,geo:l,lower:u,atlas:i,bones:d,byKey:g,info:r})}function Mf(s){return Zc.get(Vx[s])}function Sf(s,t,e,i,n){let[r,a,o]=Wx[t],c={...Ge,joints:{value:e},ink:{value:s.atlas},stroke:{value:s.source==="jordan"||s.source==="jasmine"?.0096:.0125},tint:{value:0},solid:{value:Gi(7340250)},flash:{value:0},voice:{value:0},blink:{value:0},stature:{value:s.info.height},cheek:{value:t==="mike"?.005:t==="raph"?3e-4:0},accent:{value:Gi(r)},skin:{value:Gi(a)},weight:{value:o},contrast:{value:.94}},l=u=>{let f={};u&&(f.EDGE=1),s.source==="ninja"&&(f.NINJA=1),(s.source==="jordan"||s.source==="jasmine")&&(f.HUMAN=1),t==="jordan"&&(f.BEARD=1),t==="ninja"&&(f.GOLD=1),(t==="guest"||t==="skater")&&(f.GUEST=1),s.source==="shell"&&(f.TURTLE=1);let d=new Fe({uniforms:c,vertexShader:Hx,fragmentShader:Gx,side:u?Be:ui,defines:f}),g=new Le(n?s.lower:s.geo,d);return g.frustumCulled=!1,g.userData.keep=!0,g},h=l(!1);return h.params=c,i&&h.add(l(!0)),h}var Zc,Vx,Hx,Gx,Wx,rl=Ue(()=>{Pi();We();Zc=new Map,Vx={jordan:"jordan",don:"shell",leo:"shell",raph:"shell",mike:"shell",foot:"ninja",ace:"ninja",ninja:"ninja",jasmine:"jasmine",guest:"jordan",skater:"jordan"};Hx=`
attribute vec4 skinIndex,skinWeight;
attribute vec2 zones;
attribute float occlusion;
uniform mat4 joints[36];
uniform float weight,stroke;
varying vec2 vUV,region;
varying vec3 N,rest;
varying float ao;
void main(){
   vec3 p=position;rest=position;
   #ifdef GUEST
       if(p.y>3.372)p.y=3.372+(p.y-3.372)*.203;
       if(p.y>2.889&&p.y<3.172&&p.z>.023)p.y+=.054*smoothstep(2.889,2.991,p.y)*(1.-smoothstep(3.02,3.172,p.y));
   #endif
   mat4 transform=
     joints[int(skinIndex.x)]*skinWeight.x+
     joints[int(skinIndex.y)]*skinWeight.y+
     joints[int(skinIndex.z)]*skinWeight.z+
     joints[int(skinIndex.w)]*skinWeight.w;
   vec3 n=normalize(mat3(transform)*normal);
   p=(transform*vec4(p,1.)).xyz;
   p.x*=weight;
   #ifdef EDGE
      p+=n*stroke;
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   N=normalize(normalMatrix*n);vUV=uv;ao=occlusion;region=zones;
}`,Gx=`
uniform sampler2D ink;
uniform float neon,party,tint,flash,cheek,contrast,stature,blink,voice;
uniform vec3 solid,accent,skin;
varying vec3 N,rest;
varying vec2 vUV,region;
varying float ao;
void main(){
   if(tint>.99){gl_FragColor=vec4(solid,1.);return;}
   #ifdef EDGE
     gl_FragColor=vec4(mix(vec3(.04,.019,.095),vec3(.97,.92,1.),step(.77,flash)),1.);
   #else
     vec3 c=texture2D(ink,vUV).rgb;
     vec3 n=normalize(N);
     float mx=max(max(c.r,c.g),c.b);
     float mn=min(min(c.r,c.g),c.b);
     float v=dot(c,vec3(.276,.593,.131));
     float sat=mx-mn;
     c=mix(vec3(v),c,1.154);
     #ifdef TURTLE
        float fabric=smoothstep(.034,.137,c.b-c.g)*smoothstep(.004,.061,c.b-c.r);
        float green=smoothstep(.01,.226,c.g-c.r);
        vec3 reptile=c*skin;
        reptile+=vec3(.011,.062,.073)*smoothstep(.051,.314,c.g);
        c=mix(c,reptile,green);
        c=mix(c,accent*(.124+1.196*mx)+.187*vec3(mn),fabric);
        vec3 bind=rest/3.38;
        float stripe=abs(bind.y-.947-.174*bind.z);
        float wrap=(1.-smoothstep(.0144,.0161,stripe))*(1.-smoothstep(.064,.082,bind.z));
        float edgeShade=mix(.493,.861,1.-smoothstep(.008,.016,stripe));
        c=mix(c,accent*edgeShade+vec3(.024),wrap);
        c*=1.-.28*(1.-smoothstep(.015,.019,stripe))*(1.-wrap)*(1.-smoothstep(.064,.082,bind.z));
        // Expression guides are measured on the unposed muzzle, so they
        // do not slide along the UV seams as the jaw or neck turns.
        float dx=abs(bind.x);
        float o=clamp(dx/.06,0.,1.);
        float line=bind.y-.90026-.0153*o*o*o;
        float gate=(1.-smoothstep(.051,.060,dx))*smoothstep(.09,.106,bind.z);
        float open=(.00145+.0105*voice+cheek)*(1.-.97*o*o);
        float gap=1.-smoothstep(open*.70,open*.70+.00166,abs(line-.0009));
        vec3 teeth=mix(vec3(1.,.944,.796),vec3(1.,.987,.919),1.-o);
        vec3 mouth=mix(vec3(.069,.024,.062),teeth,smoothstep(.04,.17,line/max(open,.001))*smoothstep(.0009,.006,open));
        mouth=mix(mouth,vec3(.87,.184,.28),(1.-smoothstep(-.64,-.391,line/max(open,.001)))*(1.-smoothstep(.014,.035,dx))*voice);
        c=mix(c,mouth,gate*gap);
        if(blink>0.){
           float mask=step(.08,bind.z)*step(.938,bind.y)*step(bind.y,.962)*step(dx,.054);
           c=mix(c,accent*.57,mask*blink*smoothstep(.28,.65,mn));
        }
     #endif
     #if defined(HUMAN) && !defined(GUEST)
        vec3 bind=rest/stature;
        float x=abs(bind.x);
        #ifdef BEARD
           float curve=.8716+.0083*pow(min(1.,x/.026),1.8);
           float gate=smoothstep(.043,.056,bind.z)*(1.-smoothstep(.021,.026,x));
           float distance=bind.y-curve;
           float grizzle=smoothstep(.01,.025,bind.z)*smoothstep(.821,.843,bind.y)*(1.-smoothstep(.859,.878,bind.y+.011*(1.-smoothstep(.007,.026,x))));
           c=mix(c,vec3(.043,.037,.056)+.427*vec3(v),grizzle*.79);
           float grin=(1.-smoothstep(.00038,.00183,abs(distance-.00031)-.00144*cheek*(1.-smoothstep(.004,.025,x))));
           c=mix(c,vec3(.816,.704,.633)+.197*c,gate*grin*cheek);
           float closeY=.9098+.078*x,closeX=.0219;
           vec3 lid=vec3(.471,.248,.161);
        #else
           float closeY=.9157+.111*x,closeX=.0233;
           vec3 lid=vec3(.871,.591,.489);
           c=mix(c,c*vec3(.667,.693,.81),region.x);
        #endif
        if(blink>0.){
            float gateEye=(1.-smoothstep(.01,.014,abs(x-closeX)))*smoothstep(.037,.046,bind.z);
            float amount=bind.y-closeY;
            float mask=1.-smoothstep(.0036,.0066,abs(amount));
            float line=1.-smoothstep(.00032,.0015,abs(amount+.00163-.19*abs(x-closeX)));
            c=mix(c,mix(lid,vec3(.076,.037,.064),line),mask*gateEye*blink);
        }
     #endif
     #ifdef NINJA
        float purple=smoothstep(.047,.16,c.b-c.g)*smoothstep(.001,.135,c.b-c.r);
        float band=smoothstep(.056,.20,c.r-c.g)*smoothstep(.03,.14,c.r-c.b);
        c=mix(c,accent*(.057+1.231*mx)+vec3(.348*mn),purple);
        #ifdef GOLD
           c=mix(c,vec3(1.,.64,.07)*(.29+mx)+vec3(.173*mn),band);
        #endif
        c+=vec3(.4,.39,.12)*smoothstep(.13,.52,c.g-c.b)*region.y;
     #endif
     #ifdef GUEST
        vec3 bind=rest/3.61;
        float jacket=smoothstep(.526,.607,bind.y)*(1.-smoothstep(.806,.853,bind.y))*(1.-smoothstep(.34,.419,abs(bind.x)));
        float tShirt=smoothstep(.621,.86,mn);
        vec3 dye=accent*(.281+1.304*mx)+vec3(.295*mn);
        c=mix(c,mix(dye,vec3(.076,.078,.173)*c,tShirt),jacket);
        c=mix(c,c*skin,region.y);
        c=mix(c,c*vec3(.88,1.18,1.49),step(.12,bind.y)*(1.-step(.556,bind.y)));
     #endif
     c=clamp(c,vec3(.016),vec3(1.));
     c=pow(c,vec3(contrast));
     float key=dot(n,normalize(vec3(-.52,.811,.59)));
     float m=smoothstep(-.126,.021,key);
     float h=smoothstep(.54,.69,key);
     vec3 light=mix(vec3(.57,.535,.72),vec3(1.01,.971,.972),m);
     light+=.075*h+.12*key;
     float facing=max(0.,n.z);
     float rim=(1.-smoothstep(.15,.49,facing));
     vec3 cool=mix(vec3(.19,.5,1.),vec3(.04,1.,1.),neon);
     vec3 hot=mix(vec3(1.,.51,.24),vec3(1.,.08,.5),neon);
     hot=mix(hot,vec3(1.,.35,.056),party);
     vec3 edge=mix(cool,hot,smoothstep(-.21,.29,n.x));
     vec3 col=c*light*(.86+.14*ao);
     col+=vec3(.024,.017,.064)*(.91-.5*m);
     col+=edge*rim*(.13+.22*ao)*(.948+.35*n.y);
     col+=pow(max(0.,dot(n,normalize(vec3(-.81,.49,-.299)))),4.)*cool*.29;
     col+=pow(max(0.,dot(n,normalize(vec3(.84,.52,-.14)))),4.)*hot*.28;
     col+=h*smoothstep(.976,.996,dot(n,normalize(vec3(-.37,.51,.87))))*(.069+.084*mx);
     gl_FragColor=vec4(mix(min(vec3(1.),col),vec3(1.,.98,.84),flash),1.);
   #endif
}`,Wx={don:[10172671,12124130,1],leo:[2985471,9631231,1.023],raph:[16721458,10151643,1.095],mike:[16746258,16775577,.966],ace:[16075679,16777215,.97],foot:[12272639,16777215,1],ninja:[6762418,16777215,1.02],jordan:[16760093,16777215,1],guest:[1418956,16771777,.945],skater:[16726092,12034432,1.065],jasmine:[16768716,16777215,1]}});function Tf(s,t,e,i,n,r,a=1){let o=mt().setFromMatrixPosition(s.matrixWorld),c=e.clone().sub(o),l=Kt(c.length(),Yt(n-r)+.013,n+r-.0018);c.normalize();let h=i.clone().addScaledVector(c,-i.dot(c)).normalize(),u=(n*n-r*r+l*l)/(2*l),f=c.clone().multiplyScalar(u).addScaledVector(h,jr(Qt(0,n*n-u*u))),d=wf(f.clone()),g=wf(c.multiplyScalar(l).sub(f)),x=new Ce().setFromRotationMatrix(s.parent.matrixWorld).invert();s.quaternion.slerp(x.multiply(d.clone()),a),t.quaternion.slerp(d.invert().multiply(g),a),s.updateMatrixWorld(!0)}var Xx,al,qx,wf,Li,ol,Ef=Ue(()=>{Pi();We();qc();yf();rl();Xx=mt(0,-1,0),al=[-1,1],qx=(s=0,t=0,e=0)=>new Ce().setFromEuler(new ni(s,t,e,"YXZ")),wf=s=>new Ce().setFromUnitVectors(Xx,s.normalize()),Li=(s,t,e,i)=>lt(t,e,s)*(1-lt(e,i,s));ol=class{constructor(t,e,i,n,r,a,o){this.kind=e,this.def=r,this.size=r.info.height,this.turtle=r.source==="shell",this.ninja=r.source==="ninja",this.girl=e==="jasmine",this.group=Se(t),this.anchor=Se(this.group),this.turn=Se(this.anchor),this.group.name=e,this.turn.scale.setScalar(i),this.root=Se(null),this.bones={},this.palette=Array.from({length:36},()=>new de),this.nodes=r.bones.map(({name:c,parent:l,x:h,y:u,z:f})=>{let d=Se(l?this.bones[l]:this.root,h,u,f);return this.bones[c]=d,d}),this.mesh=Sf(r,e,this.palette,n,o),this.turn.add(this.mesh),(e==="guest"||e==="skater")&&vf(this),this.turtle&&(this.gear=new sl(this,n)),this.shadow=a(this.group,this.turtle?2.27:2.04,1.07),this.offset=0,this.flash=0,this.face=1,this.dir=1,this.lastTime=0,this.lastMove="",this.previous=null,this.at(0,0,0,1),this.pose("idle",0),this.lastTime=0,this.pace=0}get x(){return this.group.position.x}get y(){return this.anchor.position.y}get z(){return this.group.position.z}get visible(){return this.group.visible}set visible(t){this.group.visible=t}ghost(t=1){return this.mesh.params.tint.value=t,this.shadow.visible=!t,this}color(t){return this.mesh.params.solid.value.copy(Gi(t)),this}at(t=0,e=0,i=0,n=this.dir,r=0){let a=Ge.tim.value-this.lastTime;if(a>5e-4&&a<.18){let o=(t-this.x)/(a*this.turn.scale.x),c=(i-this.z)/(a*this.turn.scale.x),l=Math.hypot(o,c);l>.19&&l<18&&(this.pace=l,this.course=Math.atan2(o,c)-n)}return this.group.position.set(t,r,i),this.anchor.position.set(0,e,0),this.dir=n,this.turn.rotation.y=n,this.face=$n(n)||1,this.shadow.material.opacity=.864/(1+Qt(0,e)*.651),this.shadow.scale.setScalar(.87+.13/(1+Qt(0,e))),this}point(t,e=0,i=0,n=0){return this.turn.updateWorldMatrix(!0,!1),t.startsWith("hand")&&(i-=this.def.byKey[t].length*.52),mt(e,i,n).applyMatrix4(this.bones[t].matrixWorld).applyMatrix4(this.turn.matrixWorld)}sync(){this.root.updateMatrixWorld(!0);for(let t=0;t<this.nodes.length;t++)this.palette[t].multiplyMatrices(this.nodes[t].matrixWorld,this.def.bones[t].inv);return this.gear&&this.gear.update(),this.mesh.params.flash.value=this.flash,this}arm(t,e,i,n=1){let r=this.bones,a=this.def.byKey;Tf(r["arm"+t],r["fore"+t],e,i,a["arm"+t].length,a["fore"+t].length+a["hand"+t].length*.545,n)}reach(t,e,i=1){if(i<=0)return;let n=this.turn.worldToLocal(e.clone());this.arm(t,n,mt(t*.58,-.974,-.55),Kt(i)),this.sync()}transition(t,e){e<=0||this.lastTime===0||e<this.lastTime||e-this.lastTime>.208?this.previous=null:(this.lastMove!==t||this.lastFace!==this.face)&&(this.previous=this.displayed,this.blendStart=e,this.blendTime={punch:.054,punch2:.055,kick:.059,staff:.064,fall:.056,guard:.086,boardHit:.051,flail:.037,jump:.082,leap:.088,run:.111,rise:.088}[t]||.172);let i=e-this.lastTime;if(this.displayed&&i>0&&i<.117&&this.lastTime>0)for(let n of al)for(let[r,a]of[["arm",26.7],["fore",31.8]]){let o=r+n,c=this.displayed.q[this.def.byKey[o].slot],l=this.bones[o].quaternion;Math.abs(c.dot(l))<Wt(i*a*.5)&&l.slerp(c,1-i*a/c.angleTo(l))}if(this.lastTime=e,this.lastMove=t,this.lastFace=this.face,this.previous){let n=lt(0,this.blendTime,e-this.blendStart+.009);if(n>=1)this.previous=null;else{this.bones.hip.position.lerp(this.previous.hip,1-n);for(let r=0;r<this.nodes.length;r++)this.nodes[r].quaternion.slerp(this.previous.q[r],1-n)}}(!this.displayed||this.displayed===this.previous)&&(this.displayed={hip:mt(),q:this.nodes.map(()=>new Ce)}),this.displayed.hip.copy(this.bones.hip.position);for(let n=0;n<this.nodes.length;n++)this.displayed.q[n].copy(this.nodes[n].quaternion)}pose(t,e,i=0,n=0,r=!1){let a=this.bones,o=this.def.byKey,c=this.size,l=this.girl,h=this.ninja,u=this.turtle,f=Z(3.04*e+this.offset),d=f*.009,g=Kt(i),x=Ge.tim.value,m=t==="run",p=m||t==="walk",M=["skate","ride","tuck","trick","punch","punch2","kick","staff","guard","air","boardHit"].includes(t),y=this.ramp?.trick,v=t==="trick"?Z(g*_t):0,A=v*(y===2||y===4||y===5?1:0),E=v*(y===0||y===3||y===5?1:0),I=t==="punch"||t==="punch2",P=t==="staff",w=t==="kick",S=t==="punch2"?1:-1,R=Li(g,0,.143,.325),D=Li(g,.115,.353,.892),z=Li(g,.344,.604,1),Y=r||t==="talk"||t==="point",X=(e*(m?1.69:1.028)+.01)%1;X<0&&X++;let G=m?.355:.544,ot=X*2%1,j=1;p&&t===this.lastMove&&x>this.lastTime+.001&&(j=Kt((e-this.lastGait)/(x-this.lastTime),.62,1.79));let gt=p&&this.pace,wt=gt?Math.atan2(Z(this.course),Wt(this.course)):0,Tt=Kt(wt,-.753,.753);this.lastGait=e;let Ht=Wt(oe*(X+.024)),Bt=Z(e*3.8+this.offset),ne=o.hip.y,ie=ne,V=.031,$=-.074,ut=0,St=-.051,At=.014*f,zt=n,$t=.016*f,C=0,rt=0,tt=0,et=0,K=.029,dt=0,at=0,vt=0,kt=0,Ot=0,T=0,_=u?.121:h?.119:l?.023:.056,O=u?.044:h?.076:.046,J=0,st=t==="dance"||t==="cheer"||t==="pump"||t==="win";if(p){let B=Wt((ot-.84)*oe);K=m?.124-.069*B:h?.142-.026*B:.034+.026*Wt(ot*oe),V=m?h?.528:u?.391:.296:h?.44:.048,ut=(m?.042:.061)*Ht,$=(m?.378:.22)*Ht,tt=-Ht*(m?.227:.124),et=-.041*Wt(oe*X),$t=(m?.018:.056)*Z(oe*(X+.066)),C=m?.036:0,St=-V*.52+.011*B,zt+=.069*Ht,_=m?.019:.028,O=0}else if(M){let B=t==="trick"||t==="tuck"||t==="air",Rt=Z(e*4.5+this.offset);if(_=t==="skate"?.111:.139,O=.055,vt=.15*Rt,V=.292+.041*f,$=-.136,tt=.264,zt+=.462,St=-.213,K=.169+.013*Rt,ut=-.117+.04*Rt,$t=.093,C=-.137,B&&(K=.343+.041*f,V=.544,$=-.317,ut=-.2,St=-.361,C=-.269,t==="trick"&&($+=.586*Z(g*_t),ut-=.249*Z(g*_t),rt=-.056*Z(g*_t))),this.ramp){let nt=this.ramp.impact;K+=nt*.095+.074*A-.077*E,V+=nt*.193+A*.163,St-=nt*.111,$+=y===1?.274*v:0,ut+=.233*A,$t+=.134*A}if(t==="guard"&&(K+=.11,V+=.087,$=-.539,$t=-.024),t==="boardHit"){let nt=Li(g,0,.234,1);ut+=.52*nt,V-=.525*nt,$+=.42*nt,St-=.214*nt,$t-=.376*nt,K+=.08*nt}if(I||w||P){let nt=S;$t+=-.227*R+.236*D+.094*z,C+=.159*D,K+=.077*R-.061*D+.046*z,ut+=.215*R-.207*D+.022*z,$+=-nt*(-.424*R+.772*D+.411*z),tt+=-.111*R+.239*D,V+=.099*D,St+=.032*R-.092*D,zt-=.052*R,w&&(tt+=.715*D,$-=.764*D,ut+=.657*D,V-=.242*D,K+=.033*D,$t-=.512*D),P&&($=-.69*R+.514*D+.388*z,zt-=.16*z)}}else switch((u||h)&&(V=u?.128:.213,K=u?.093:.116,$=-.292,tt=.146,St=-.135,ut=-.031),t){case"idle":!u&&!h&&($t=-.058,ut=.048,At=.019*Bt,zt+=.048*f,tt=.063);break;case"jump":case"leap":kt=Z(_t*g),K=.149+.116*kt,et=.123*kt,V=.179+.227*kt,$=.377*kt,ut=-.117*kt,St=-.149;break;case"fall":case"down":case"rise":T=t==="down"?1:t==="fall"?mi(g):1-mi(g),Ot=t==="rise"?Z(_t*g):0,rt=-1.621*T+.34*Ot,tt=-.061*T,V=.06+.234*T+.527*Ot,$=.264*T,St=.515*T+.184*Ot,$t=-.04*T,C=-.128*T,ut=-.076*T;break;case"duck":case"lift":at=t==="lift"?1-mi(g):g,K=.085+.358*at,V=.095+.581*at,C=-.193*at,ut=-.185*at,St=.134*at,$=.157;break;case"show":case"point":$=-.254,zt-=.105,_=.095,St=-.018;break;case"talk":zt+=.091*Z(e*3),At=.046*Z(e*3.392),St+=.063*f,$=-.096+.08*f,$t=.028*f;break;case"catch":case"hold":V=.097,St=.364,$=.038,zt=0,tt=0,$t=0;break;case"throw":dt=lt(0,.5,g),$=ee(-.72,.575,dt),V=.036+.277*dt,C=.154*dt,K=.062+.104*Z(_t*g);break;case"dance":case"cheer":case"pump":case"win":K=.069+.044*f,V=.031,ut=.164*Z(e*3.5+this.offset),$=.109*Bt,$t=.085*f,At=-ut*.34,St=-.12+.064*f,_=.093,tt=.078;break;case"drink":St=-.321;break;case"surprise":V=-.123,St=-.083,K=.114,$=.257;break;case"flail":rt=-.44,$=.341,V=-.11,et=.282,ut=-.316;break}M&&this.face<0&&($t*=-1,$*=-1,ut*=-1,tt*=-1,zt*=-1),u&&!p&&!M&&(this.kind==="raph"?(_+=.027,K+=.037,V+=.09,$-=.21,St+=.075,ut-=.079,zt+=.059,$t-=.076):this.kind==="leo"?(K-=.026,V-=.052,$+=.19,St+=.024,At-=.051,_-=.019):this.kind==="mike"&&(K+=.032+.045*Z(6.514*e),ut+=.128*Bt,V+=.037,zt+=.111*Bt,_+=.015,$t+=.083*Bt)),ne=ie*(1-K)+d,(T||Ot)&&(ne=ee(ne,.273,T)-.266*Ot),a.hip.position.set($t,ne,C),a.hip.rotation.set(rt,tt,et,"YXZ");let Q=$+.017*Bt;a.waist.rotation.set(V*.38,Q*.363,ut*.412,"YXZ"),a.body.rotation.set(V*.62+d*.58,Q*.637,ut*.588,"ZXY");let Dt=zt-.87*$-.737*tt,xt=St-V*.153-.552*ut*$;a.neck.rotation.set(xt*.374,Dt*.316,At-.293*ut,"YXZ"),a.head.rotation.set(xt*.626,Dt*.684,At*.58-.516*ut,"YXZ");let Pt=x>0?pf(this.kind):Number(Y);a.jaw.rotation.x=(h?.048:u?.168:.094)*Pt,this.mesh.params.voice.value=Pt,this.kind==="jordan"&&(this.mesh.params.cheek.value=T?0:st||t==="surprise"||t==="hold"?1:M?.055:.27+.089*f);let Lt=3.95+.622*Z(this.offset+1.7),ht=(x+.223+Yt(this.offset)*.295)%Lt;this.mesh.params.blink.value=Li(ht,1.355,1.411,1.534);for(let B of al)a["clav"+B].rotation.set(0,0,0),st&&(a["clav"+B].rotation.z=B*(.178+.037*Bt)),I&&B*this.face===S&&(a["clav"+B].rotation.y=B*(.217*R-.217*D)),p&&(a["clav"+B].rotation.y=B*Ht*.066);this.root.updateMatrixWorld(!0);let yt=M?this.face:1;for(let B of al){let Rt=B*yt,nt=a["thigh"+B],Zt=a["shin"+B],L=a["foot"+B],ct=a["toe"+B],pt=o["thigh"+B],bt=o["foot"+B].at,q=pt.length+o["shin"+B].length,k=B*(Yt(pt.at.x)+_*c),it=bt.y,Ft=bt.z*.33+B*O*c,re=B*.112,Xt=h?-.119:u?-.143:0,be=0,qe=0;(u||h)&&(it-=c*(u?.0186:.0135));let Xi=mt(B*(u?.66:h?.453:.263),0,1);if(p){let Ke=(X+(B===1?.5:0))%1,we=Kt(Ke/G),gi=Kt((Ke-G)/(1-G)),ns=Z(_t*gi),ss=Li(gi,0,.269,.883),fn=lt(.647,1,we)*(1-lt(0,.504,gi)),Ks=Li(gi,.548,.902,1)+.61*Li(we,0,.052,.21),Qr=gt?Kt(this.pace*G/(2*q*j*(m?1.69:1.028)),.13,m?.527:.4):m?.438:.356;Ft=bt.z*.51+q*Qr*(1-2*we+2*mi(gi))-q*ss*(m?.209:.042),it+=q*((m?.35:.113)*ns+.094*ss+(m?.212:.104)*fn+.041*Ks),Xt+=(m?.684:.357)*fn+(m?.684:.38)*ss-.282*Ks,be=-.383*fn,re=B*.022,k-=B*.032;let ta=Ft-bt.z*.51,ea=k;k=ea*Wt(Tt)+ta*Z(Tt),Ft=bt.z*.51+ta*Wt(Tt)-ea*Z(Tt),re+=Tt*.84,Xi.set(B*.077+Z(Tt),.079,Wt(Tt))}else if(M){let Ke=t==="trick"||t==="tuck"||t==="air",we=Rt===1;if(k*=Ke?.852:1,Ft=(t==="skate"||t==="trick"||t==="tuck"?.29:.431)*Rt*Yt(k)-.095,re=yt*(we?.57:-.282),Xi.set(B*(we?.994:.582),.021,1),Ke&&(Ft+=we?.146:-.157,Xt+=we?-.076:.144,qe=-B*.108,it+=we?.023:.066),this.ramp&&(it+=(we?.186:.303)*E+.079*A,k*=1+(we?.216:-.202)*E-.231*A,Ft+=we?.216*E:-.151*E,Xt+=we?-.423*E:.363*E),(I||P)&&(Xi.x+=yt*.51*D,Xt+=we?0:.23*D,it+=we?0:.066*D),w&&we){let gi=Li(g,.021,.255,.824);k=B*(Yt(k)+.758*D-.127*R),it+=1.618*D+.627*gi,Ft+=.383*D+.324*gi,Xt-=.978*D,qe=B*.494*D,re+=B*.623*D,Xi.set(B*.183,1.64*gi,1)}}else if(T||Ot)Ft+=q*(T*.878+Ot*.096),Xt-=1.038*T,Xi.set(.36*B,.061+T,1-T*.979),k+=B*.106*T,qe+=B*.297*T,it+=.052*T;else if(kt||t==="flail"){let Ke=kt||.934;it+=(B===-1?.887:.579)*Ke,Ft+=(B===-1?.579:-.588)*Ke,Xt+=(B===-1?.147:.869)*Ke,k+=B*.189*Ke}else if(at)B===-1?Ft+=.631*at:(Ft-=.74*at,Xt+=.937*at,it+=.326*at);else if(st&&(t==="dance"||t==="pump")){let we=Li(.5+.5*Bt*B,.617,.996,1.2);it+=.104*we,Xt+=.23*we,Ft-=.148*we}Tf(nt,Zt,mt(k,it,Ft),Xi,pt.length,o["shin"+B].length);let qi=new Ce().setFromRotationMatrix(Zt.matrixWorld).invert();L.quaternion.copy(qi.multiply(qx(Xt,re,qe))),ct.rotation.x=be}for(let B of al){let Rt=B*yt,nt=Rt===1,Zt=a["arm"+B],L=a["hand"+B],ct=mt().setFromMatrixPosition(Zt.matrixWorld),pt=o["arm"+B].length+o["fore"+B].length+o["hand"+B].length*.545,bt=mt(B*.525,-.692,-1),q=B*(l?.127:.215),k=-.932+.015*f,it=.139+.04*Bt*B,Ft=0,re=0;if((u||h)&&(q=B*(h?.247:.189),k=B<0?-.337:-.561,it=B<0?.681:.566,bt.set(B*.693,-1,-.966)),p){let Xt=(X+(B===1?.5:0)+.042)%1,be=Wt(oe*Xt);m?(q=B*(.082+.138*be),k=-.348-.441*be,it=.181-.548*be,bt.set(B*.314,-.934,-1.168)):(q=B*.167,k=-.903-.011*be,it=.104-.448*be,h&&(k+=.425,it+=.262,q*=1.47))}else if(M)if(t==="skate"||t==="tuck"||t==="trick")q=B*(.821+.091*f),k=(nt?-.481:-.193)+.167*Z(4*e+B),it=nt?.366:-.29,bt.set(B*.444,-.927,-.37),t!=="skate"&&(nt?(q=B*.277,k=-.901,it=.411):(q=B*.776,k=.232,it=-.476)),t==="trick"&&(k+=nt?.715*v:.407*v,q-=B*.123*Bt,it+=.254*Bt,nt?(q=ee(q,B*.031,A),k=ee(k,-.983,A),it=ee(it,.127,A)):(y===1||y===3)&&(q-=B*.312*v,it+=.676*v));else{if(q=nt?B*.435:B*.238,k=nt?-.316:-.298,it=nt?.687:.518,bt.set(B*.427,-1,-.729),t==="air"&&(q=B*.708,k=nt?-.723:.314,it=nt?.452:-.476),t==="guard"&&(q=nt?B*.056:yt*.319,k=nt?.145:-.026,it=nt?.568:.621),t==="boardHit"){let be=Li(g,0,.217,1);q+=be*B*.478,k+=.438*be,it-=.766*be}I&&(Rt===S?(q=ee(q-yt*.28*R,yt*(nt?.937:.729),D),k=ee(k-.153*R,-.086,D)+.082*z,it=ee(it-.213*R,nt?.483:.759,D)-.093*z,re=-B*.916*D,bt.set(B*.973,-.396,-.492)):(q-=yt*(.213*D+.236*R),k-=.133*D,it-=.26*D)),w&&(q+=B*(nt?.173:.583)*D,k+=(nt?-.133:.182)*D,it-=(nt?.145:.73)*D)}else if(st){let Xt=Z(6.514*e+this.offset+B*.613),be=t==="pump",qe=t==="dance";q=B*(.556+.15*Xt),k=.697+.179*Xt,it=.231+.119*Bt,be&&(q=B*(.364+.099*Bt),k=.467+.438*Xt,it=.267-.079*Xt),qe&&(q+=B*.178*Bt,k=.172+.389*Z(e*5+B*1.64),it+=.128*f),t==="win"&&(k=.711+.064*Bt,q=B*.612,it=.136),bt.set(B*1.316,-.594,-.559),re=B*.223}else t==="jump"||t==="leap"?(q=B*(.254+.44*kt),k=-.436+(B>0?.919:-.219)*kt,it=.389+(B>0?.169:-.82)*kt):t==="flail"?(q=B*.849,k=B*.458,it=.229+.213*f,bt.set(B*.92,-.55,-.17)):T||Ot?(q=B*(.21+.435*T),k=ee(-.832,-.209,T),it=.777*T+.316*Ot,B===1&&Ot>0&&(it-=.785*Ot,k-=.474*Ot)):t==="show"||t==="point"?(B===-1||t==="point")&&(q=B*.391,k=.167+.119*Bt,it=.674,bt.set(B*.163,-1,-.373),Ft=.183):t==="hold"||t==="catch"?(q=(B*.373-ct.x)/pt,k=(ie+.239-ct.y)/pt,it=(.793-ct.z)/pt,bt.set(B*.743,-1,-.614)):t==="throw"?B===-1?(q=B*(.547-.389*dt),k=.135-.284*dt,it=-.347+1.35*dt):(q=B*.351,k=-.572,it=.441-.42*dt):t==="talk"?B===1?(q=.473+.127*Bt,k=-.162+.289*f,it=.639+.094*Bt):(q=-.187,k=-.634+.151*Bt,it=.553+.064*f):t==="surprise"?(q=B*.642,k=-.146+.055*f,it=.576):(t==="drink"||t==="smoke")&&B===-1&&(q=.221,k=.24,it=.428,bt.set(-.413,-1,-.297));u&&!p&&!M&&(this.kind==="raph"&&(q+=B*.165,k+=B===1?.079:-.174,it-=.092),this.kind==="leo"&&(q-=B*.14,k+=.172*B,it+=.046),this.kind==="mike"&&(q+=B*.053,k+=.23*Z(4.161*e+B*1.39),it+=.072*Bt)),this.arm(B,ct.addScaledVector(mt(q,k,it),pt),bt),L.rotation.set(Ft,re,0)}return this.gear&&(this.gear.phase=e,this.gear.dir=yt,this.gear.shake=m||M?1:0,this.gear.hold(t,g,yt,x)),this.transition(t,x),this.sync()}}});function Rn(s,t=2.08,e=1.01){let i=Ti(s,Af,t,e,0,.022,0,.83);return i.rotation.x=-_t/2,i.renderOrder=1,i}var Af,Xe,In=Ue(()=>{We();Ef();rl();Af=Di(ai(128,128,s=>{let t=s.createRadialGradient(64,64,1,64,64,64);t.addColorStop(0,"#0b031eff"),t.addColorStop(.61,"#060416c0"),t.addColorStop(.85,"#08031350"),t.addColorStop(1,"#0d062000"),s.fillStyle=t,s.fillRect(0,0,128,128)}));Af.userData.keep=!0;Xe=class extends ol{constructor(t,e,i=1,n=!0,r=i<.93){super(t,e,i,n,Mf(e),Rn,r)}}});function Yx(){let s=ri(89734);return Zr(ai(2048,1024,(t,e,i)=>{function n(r,a,o){t.save(),t.translate(0,r);let c=[];for(let l=0;l<e;l++){let h=l*oe/e;c.push(123+33*Z(3*h+.7)+27*Wt(6*h+.1)+18*Z(9*h)+14*Wt(14*h)+5*Z(38*h)+s()*4)}t.fillStyle=a,t.beginPath(),t.moveTo(0,256);for(let l=0;l<e;l++)t.lineTo(l,c[l]);t.lineTo(e,256),t.fill();for(let l=0;l<1550;l++){let h=Math.floor(s()*e),u=c[h]+s()**.8*97+5;t.fillStyle=s()<.72?"#ffb46c":"#a4bbff",t.globalAlpha=.26+s()*.55,t.fillRect(h,u,1+o*s(),.75+s()*1.2)}t.restore()}n(0,"#4f4181",1),n(256,"#252555",2),t.save(),t.translate(0,512);for(let r=0;r<43;r++){let a=s()*e,o=46+s()*388,c=52+198*s(),l=8+26*s();for(let h=-1;h<=1;h++)for(let u=0;u<26;u++){let f=a+h*e+c*Z(31.41*r+u*32.173),d=o+l*.43*Z(u*58.253);t.fillStyle=u<9?"rgba(81,80,166,.115)":"rgba(102,92,171,.105)",t.beginPath(),t.ellipse(f,d,c*(.16+.37*Math.abs(Wt(u*2.6))),l*(.19+.612*Math.abs(Z(u*7.8))),-.036,0,oe),t.fill()}}t.restore()}),!0)}var jx,Zx,ll,Cf=Ue(()=>{Pi();We();jx=`
 varying vec2 v;
 void main(){
  v=uv;gl_Position=vec4(position.xy,1.,1.);
 }`,Zx=`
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
}`,ll=class{constructor(t){let e=new Wn;this.tex={},this.ready=Promise.all(["steel","neon","hideout","club"].map(i=>new Promise((n,r)=>{let a=e.load("./art/"+i+".webp",n,void 0,r);a.anisotropy=4,this.tex[i]=a}))),this.u={...Ge,atlas:{value:Yx()},city:{value:this.tex.steel}};for(let i of["aspect","mode","shift","horizon","span","offset","rush","zoom","pulse","tilt","night"])this.u[i]={value:0};this.plane=new Le(new Mi(2,2),new Fe({uniforms:this.u,vertexShader:jx,fragmentShader:Zx,depthTest:!1,depthWrite:!1})),this.plane.frustumCulled=!1,this.plane.renderOrder=-1e3,t.add(this.plane)}set(t,e,{shift:i=0,horizon:n=.425,span:r=1.65,offset:a=0,rush:o=0,zoom:c=1,pulse:l=0,tilt:h=0,night:u=0}={}){let f=["steel","neon","hideout","club","black"].indexOf(t);for(let[d,g]of Object.entries({mode:f,shift:i,horizon:n,span:r,offset:a,rush:o,zoom:c,pulse:l,tilt:h,night:u,aspect:e}))this.u[d].value=g;this.u.city.value=this.tex[t]||this.tex.steel,this.u.neon.value=f===1||f===3?1:0,this.u.party.value=f===3?1:0}}});var Jc,Rf,cl,If=Ue(()=>{We();Jc=["card","city","help","go","ride","chase","gift","win","cheer","skate"],Rf={city:.43,chase:.44,skate:.43},cl=class{constructor(){this.mediaMode=!(window.AudioContext||window.webkitAudioContext),this.media={},this.waiting=new Set,this.raw={},this.buffers={},this.playing=null,this.muted=!1,this.generation=0,this.mediaMode||(this.fetches=Jc.map(t=>this.raw[t]=fetch("./sound/"+t+".mp3").then(e=>{if(!e.ok)throw Error(t);return e.arrayBuffer()}).catch(()=>null)))}playFile(t,e,i=!1,n=1){let r=this.media[t];if(!r)return null;r.loop=i,r.muted=this.muted;try{r.volume=Kt(e*.84),r.currentTime=0,r.playbackRate=n}catch{}return r.play()?.catch(()=>{}),r}async unlock(){if(this.mediaMode){if(!window.Audio||this.media.card)return;for(let t of Jc){let e=this.media[t]=new Audio("./sound/"+t+".mp3");e.preload="auto",e.load()}return}if(this.ac){this.ac.state!=="running"&&this.ac.resume().catch(()=>{});return}try{let t=this.ac=new(window.AudioContext||window.webkitAudioContext);this.out=t.createGain(),this.out.gain.value=.83;let e=t.createDynamicsCompressor();e.threshold.value=-6,e.knee.value=7,e.ratio.value=4,this.out.connect(e),e.connect(t.destination),this.musicGain=t.createGain(),this.musicGain.connect(this.out);let i=t.createBufferSource();i.buffer=t.createBuffer(1,32,t.sampleRate),i.connect(this.out),i.start(0),t.resume().catch(()=>{}),this.noiseBuf=t.createBuffer(1,t.sampleRate,t.sampleRate);let n=this.noiseBuf.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;this.decoded=Promise.all(Jc.map(async r=>{try{let a=await this.raw[r];a&&(this.buffers[r]=await t.decodeAudioData(a))}catch{}}))}catch{}}pause(t){if(this.mediaMode)for(let e of Object.values(this.media))t&&!e.paused?(this.waiting.add(e),e.pause()):!t&&this.waiting.delete(e)&&e.play()?.catch(()=>{});else this.ac&&(t?this.ac.suspend().catch(()=>{}):this.ac.resume().catch(()=>{}))}mute(){this.muted=!this.muted;for(let t of Object.values(this.media))t.muted=this.muted;return this.ac&&this.out.gain.setTargetAtTime(this.muted?0:.83,this.ac.currentTime,.03),this.muted||this.unlock(),this.muted}async sample(t,e=1,i=1){if(this.testing)return;if(this.mediaMode){this.playFile(t,e,!1,i);return}let n=this.ac;if(!n)return;let r=this.generation,a=0;for(;!this.buffers[t]&&a++<31;)await new Promise(l=>setTimeout(l,27));if(r!==this.generation||!this.buffers[t])return;let o=n.createBufferSource(),c=n.createGain();if(o.buffer=this.buffers[t],o.playbackRate.value=i,c.gain.value=e,o.connect(c),c.connect(this.out),o.start(),t!=="cheer"){let l=this.musicGain.gain,h=n.currentTime;l.cancelScheduledValues(h),l.setTargetAtTime(.34,h,.066),l.setTargetAtTime(1,h+o.buffer.duration/i-.18,.21)}}music(t,e=.62){if(this.testing||this.current===t)return;if(this.mediaMode){this.playing?.pause(),this.current=t,this.playing=t?this.playFile(t,Rf[t]*.77,!0):null;return}if(!this.ac)return;this.current=t,this.generation++;let i=this.ac,n=i.currentTime;if(this.playing){let{s:o,g:c}=this.playing;c.gain.cancelScheduledValues(n),c.gain.setTargetAtTime(0,n,e/4+.004),o.stop(n+e+.01),this.playing=null}if(!t)return;if(!this.buffers[t]){let o=this.generation;this.decoded?.then(()=>{o===this.generation&&this.buffers[t]&&(this.current=null,this.music(t,e))});return}let r=i.createGain(),a=i.createBufferSource();a.buffer=this.buffers[t],a.loop=!0,a.connect(r),r.connect(this.musicGain),r.gain.value=.001,r.gain.setTargetAtTime(Rf[t],n,e*.28+.001),a.start(),this.playing={s:a,g:r}}tone(t,e,i,n,r="triangle",a=0,o=.006){let c=this.ac;if(!c||this.muted||this.testing)return;let l=c.currentTime+a,h=r==="noise",u=h?c.createBufferSource():c.createOscillator(),f=c.createGain(),d;if(h){u.buffer=this.noiseBuf,u.loop=!0;let g=c.createBiquadFilter();g.type="bandpass",g.Q.value=.88,d=g.frequency,u.connect(g),g.connect(f)}else u.type=r,d=u.frequency,u.connect(f);d.setValueAtTime(t,l),d.exponentialRampToValueAtTime(e,l+i),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(n,l+o),f.gain.exponentialRampToValueAtTime(1e-4,l+i),f.connect(this.out),u.start(l),u.stop(l+i+.012)}fx(t,e=1){let i=(n,r,a,o,c,l,h)=>this.tone(n,r,a,o*e,c,l,h);switch(t){case"start":i(502,1024,.145,.159,"square"),i(1194,2298,.285,.116,"square",.093);break;case"step":i(610,193,.11,.105,"noise"),i(133,61,.083,.099);break;case"go":i(824,828,.078,.11,"square"),i(1278,1282,.145,.105,"square",.089);break;case"hit":i(947,113,.192,.325,"noise"),i(255,47,.226,.523,"sine"),i(182,80,.152,.136,"sawtooth");break;case"strike":i(470,4730,.225,.291,"noise",0,.051),i(251,81,.14,.166,"sawtooth");break;case"jump":i(229,622,.34,.22,"triangle"),i(290,3210,.275,.138,"noise");break;case"splash":i(3500,492,.54,.359,"noise"),i(160,90,.161,.23);break;case"bot":i(1431,525,.21,.119,"square"),i(2824,431,.33,.215,"noise"),i(916,247,.294,.128,"square",.082);break;case"rift":i(180,2150,1.3,.18,"sawtooth",0,.282),i(86,571,.86,.369,"sine",0,.336),i(240,6712,1.22,.348,"noise",0,.32);break;case"warp":i(79,48,.632,.522,"sine"),i(4117,326,.77,.626,"noise"),i(1328,129,.672,.139,"square");break;case"engine":i(85,425,.749,.199,"sawtooth",0,.108),i(216,3442,.755,.384,"noise",0,.121);break;case"spark":i(1574,1591,.26,.126,"sine"),i(2593,2784,.36,.098,"sine",.101);break;case"skate":i(264,323,.14,.173,"noise"),i(429,160,.096,.103);break;case"land":i(234,72,.204,.421,"triangle"),i(2231,221,.216,.332,"noise");break;case"spin":for(let n=0;n<4;n++)i(210+n*160,678+n*208,.174,.158,"triangle",n*.093);break;case"warn":i(356,156,.24,.138,"square"),i(356,156,.24,.1,"square",.214);break}}}});var Nt,hl,js=Ue(()=>{We();Nt=s=>document.getElementById(s),hl=class{constructor(t){this.game=t,this.stick=Nt("stick"),this.keys=new Set,this.active={},this.joy=null,this.reset();for(let[e,i]of[["pointerdown",n=>this.down(n)],["pointermove",n=>this.move(n)],["pointerup",n=>this.up(n)],["pointercancel",n=>this.up(n)],["lostpointercapture",n=>this.up(n)]])Nt("stage").addEventListener(e,i,{passive:!1});window.addEventListener("blur",()=>this.reset()),window.addEventListener("keydown",e=>this.keydown(e)),window.addEventListener("keyup",e=>{this.keys.delete(e.code),this.buttons()}),window.addEventListener("contextmenu",e=>e.preventDefault());for(let e of["sound","reset"])Nt(e).addEventListener("click",i=>{if(i.stopPropagation(),!t.paused)if(e==="sound"){let n=t.audio.mute();Nt(e).classList.toggle("onmute",n),Nt(e).setAttribute("aria-label",n?"Unmute sound":"Mute sound")}else t.resetGame()})}get x(){return Kt(this.dx+(this.keys.has("ArrowRight")||this.keys.has("KeyD")?1:0)-(this.keys.has("ArrowLeft")||this.keys.has("KeyA")?1:0),-1,1)}get z(){return Kt(this.dy+(this.keys.has("ArrowDown")||this.keys.has("KeyS")?1:0)-(this.keys.has("ArrowUp")||this.keys.has("KeyW")?1:0),-1,1)}get attacking(){return this.keys.has("KeyX")||this.keys.has("KeyJ")||Object.values(this.active).includes("attack")}reset(){this.keys.clear(),this.active={},this.jump=this.attack=this.trick=!1,this.dx=this.dy=0,this.joy=null,this.clearStick(),this.buttons()}clearStick(){this.stick.style.transform="",Nt("knob").style.transform="",this.dx=this.dy=0}buttons(){Nt("attack").classList.toggle("pressed",this.attacking),Nt("jump").classList.toggle("pressed",Object.values(this.active).includes("jump")||this.keys.has("Space")||this.keys.has("KeyZ")||this.keys.has("KeyK"))}keydown(t){if(!(this.game.paused||t.ctrlKey||t.altKey||t.metaKey)&&["Enter","Space","KeyZ","KeyX","KeyJ","KeyK","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyA","KeyS","KeyD","KeyW","KeyR"].includes(t.code)&&(t.preventDefault(),!(t.repeat||this.keys.has(t.code)))){if(this.game.audio.unlock(),this.game.part==="title"){this.game.start();return}if(this.game.part==="end"){t.code==="KeyR"?this.game.resetGame():this.trick=!0;return}this.keys.add(t.code),["Space","KeyZ","KeyK"].includes(t.code)&&(this.jump=!0),["KeyX","KeyJ"].includes(t.code)&&(this.attack=!0),this.buttons()}}down(t){let e=this.game;if(e.paused||t.button>0||t.target.closest("#reset,#sound,#failure"))return;if(t.preventDefault(),e.audio.unlock(),e.part==="title"){e.start();return}if(e.part==="end"){this.trick=!0;return}if(!e.pads)return;let i=t.target.closest("button");if(i&&e.pads===2)this[i.id]=!0,this.active[t.pointerId]=i.id,this.buttons();else if(t.clientX<=innerWidth*.54&&this.joy===null){this.joy=t.pointerId,this.active[this.joy]="joystick";let n=this.stick.getBoundingClientRect();if(this.ox=n.x+n.width*.5,this.oy=n.y+n.height*.5,this.range=n.width*.307,Math.hypot(t.clientX-this.ox,t.clientY-this.oy)>n.width*.64){let a=t.clientX-this.ox,o=t.clientY-this.oy;this.ox=t.clientX,this.oy=t.clientY,this.stick.style.transform="translate("+a+"px,"+o+"px)"}this.move(t)}else e.pads===1&&t.clientX>innerWidth*.54?(this.active[t.pointerId]="right",this.keys.add("ArrowRight")):e.pads===2&&t.clientX>innerWidth*.54&&(this.attack=!0,this.active[t.pointerId]="attack",this.buttons());try{Nt("stage").setPointerCapture(t.pointerId)}catch{}}move(t){if(this.joy!==t.pointerId)return;t.preventDefault();let e=t.clientX-this.ox,i=t.clientY-this.oy,n=Math.hypot(e,i),r=Math.min(n,this.range),a=n>.128*this.range?Math.min(1,n/this.range*1.5):0;this.dx=a*e/(n||1),this.dy=a*i/(n||1),Nt("knob").style.transform="translate("+e*r/(n||1)+"px,"+i*r/(n||1)+"px)"}up(t){if(!this.active[t.pointerId])return;let e=this.active[t.pointerId];delete this.active[t.pointerId],this.buttons(),e==="joystick"&&(this.joy=null,this.clearStick()),e==="right"&&!Object.values(this.active).includes("right")&&this.keys.delete("ArrowRight")}drain(){this.jump=this.attack=this.trick=!1}}});function Jx(s,t){let e=ri(84598),i=ai(1024,768,(a,o,c)=>{a.fillStyle="#343854",a.fillRect(0,0,o,c);for(let l=0;l<7e4;l++)a.fillStyle=e()>.62?"#8b98bb3e":"#1315354c",a.fillRect(e()*o,e()*c,1+2*e(),1+1.7*e());for(let l=0;l<70;l++){let h=e()*o,u=e()*c;a.beginPath(),a.moveTo(h,u);for(let f=0;f<15;f++)h+=e()*13,u+=e()*13-6,a.lineTo(h,u);a.strokeStyle="#1e203876",a.lineWidth=1.2,a.stroke()}for(let l=0;l<3;l++)a.fillStyle="#dbcfaf",a.fillRect(341*l+40,595,181,8),a.fillStyle="#181829",a.fillRect(341*l,0,3,c),a.fillStyle="#4c5272",a.fillRect(341*l+3,0,3,c);a.fillStyle="#f2a11c",a.fillRect(0,134,o,6),a.fillRect(0,147,o,6),a.fillStyle="#8d9dc8",a.fillRect(0,86,o,6),a.fillStyle="#111634",a.fillRect(0,74,o,4);for(let l=0;l<2300;l++)a.fillStyle="#34334999",a.fillRect(e()*o,e()*c,2+e()*6,2+e()*4);a.fillStyle="#3f4862",a.fillRect(0,0,o,73);for(let l=0;l<11;l++)a.fillStyle="#22273b",a.fillRect(l*93,0,3,72),a.fillStyle="#7a8195",a.fillRect(l*93+3,0,2,72);a.save(),a.translate(635,482),a.scale(1,.94);for(let[l,h]of[[48,"#11162a"],[45,"#74789a"],[41,"#27283b"],[36,"#535678"],[31,"#222646"]])a.beginPath(),a.arc(0,0,l,0,oe),a.fillStyle=h,a.fill();a.rotate(.72);for(let l=-2;l<=2;l++){a.fillStyle="#505663";let h=Math.sqrt(27**2-(l*10)**2);a.fillRect(l*10-2,-h,4,h*2)}a.restore()}),n=new Fe({uniforms:{...Ge,road:{value:Zr(i,!0)}},vertexShader:"varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}",fragmentShader:`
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
 }`}),r=new Le(new Mi(t,11),n);r.rotation.x=-_t/2,r.position.set(t*.5-16,0,1.95),s.add(r)}function Pf(s){let t=new Me,e=1848667,i=3564698,n=6915759,r=1320772;Jx(s,98);for(let o=-1;o<3;o++){let c=o*32-7,l=f=>3.01+3.23*4*f*(1-f),h=f=>2.912-2.81*4*f*(1-f);for(let f=0;f<16;f++){let d=c+f*2,g=l(f/16),x=l((f+1)/16),m=h(f/16),p=h((f+1)/16);for(let[M,y,v]of[[g,x,.327],[m,p,.232]]){t.beam(e,[d,M,-3.544],[d+2,y,-3.544],v,.27).beam(i,[d,M+.073,-3.38],[d+2,y+.073,-3.38],v*.52,.082).beam(n,[d,M+v*.5,-3.32],[d+2,y+v*.5,-3.32],.026,.078).beam(r,[d,M-v*.45,-3.334],[d+2,y-v*.45,-3.334],.065,.084),t.box(1520985,d,M,-3.301,.213,v+.06,.068);for(let A of[-1,1])t.ball(n,d+.059*A,M+.056*A,-3.251,.031,.032,.032,null,6,4)}f%2===0&&(t.box(e,d,(m+g)/2,-3.58,.098,g-m,.23),t.box(n,d-.041,(m+g)/2,-3.441,.016,g-m,.017),f!==14&&(t.beam(2639213,[d,m,-3.7],[d+4,l((f+2)/16),-3.7],.065,.071),t.beam(2637159,[d,g,-3.699],[d+4,h((f+2)/16),-3.699],.065,.071)))}let u=16760925;t.box(5716305,c,2.17,-3.384,1.09,4.34,.708),t.box(11826486,c,2.553,-3.072,.991,5.106,.288);for(let f of[-1,1])t.box(u,c+.353*f,2.38,-2.864,.114,4.38,.249),t.box(6373456,c+.18*f,2.158,-2.919,.106,3.907,.045);for(let[f,d]of[[.378,1.4],[3.54,1.154],[4.1,1.24],[4.41,1.36],[4.61,1.126]])t.box(u,c,f,-3.139,d,.148,.868);t.cyl(14589765,c,4.936,-3.104,.145,.527,.623,null,6),t.ball(5680307,c,5.221,-3.104,.202,.256,.202)}t.box(2105911,26,.094,-3.163,92,.191,.531),t.box(11644860,26,.198,-3.136,92,.041,.562);for(let o=0;o<2;o++)t.box(3753579,26,.33+.58*o,-3.12,92,.082,.153),t.box(11648981,26,.374+.58*o,-3.112,92,.026,.16);for(let o=-36;o<144;o++)t.box(o%6?4543606:8555951,o*.5,.581,-3.123,o%6?.038:.09,.713,.129);for(let o=-1;o<7;o++){let c=7+10*o,l=-2.884;t.cyl(r,c,2.24,l,.052,4.38,.092),t.cyl(4743308,c,.652,l,.142,1.1,.18);for(let h of[.16,1.1,1.24,3.75,4.04])t.cyl(10713161,c,h,l,.176,.091,.178,null,10);t.cyl(4078933,c,4.141,l,.236,.174,.153),t.coat(1).cyl(16774844,c,4.47,l,.221,.55,.193,null,8),t.coat(0).cyl(3748680,c,4.83,l,.129,.201,.336,null,8),t.ball(8939080,c,4.997,l,.079);for(let h of[-1,1])t.span(r,[c+.16*h,4.164,l+.19],[c+.213*h,4.734,l+.19],.023);Re(s,_e,c,4.489,l+.32,2.72,2.72,16750144,.57),Re(s,_e,c,4.47,l+.35,1.23,1.49,16766055,.52)}t.finish(s);let a=Di(ai(800,164,(o,c,l)=>{o.fillStyle="#081425",o.fillRect(0,0,c,l),o.strokeStyle="#fff4c7",o.fillStyle="#144950",o.lineWidth=7,o.beginPath(),o.roundRect(7,7,c-14,l-14,14),o.fill(),o.stroke(),o.fillStyle="#ffcd40",o.fillRect(15,15,111,134),o.fillStyle="#191832",o.textAlign="center",o.font="italic 800 65px Barlow",o.fillText("PGH",66,104),o.fillStyle="#fffdf1",o.font="italic 800 81px Barlow",o.fillText("SMITHFIELD ST BRIDGE",459,111)}));for(let o of[5.672,27.13])Ti(s,a,3.064,.632,o,1.32,-2.96)}var Kx,Zs,Kc=Ue(()=>{Pi();We();Kx=`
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
 }`,Zs=class{constructor(t){this.group=Se(t),this.disc=new Le(new Mi(6.32,6.32),new Fe({uniforms:{...Ge},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Kx,transparent:!0,depthWrite:!1,side:si})),this.group.add(this.disc),this.disc.position.y=2.247,this.disc.rotation.y=-.328,this.disc.renderOrder=1,this.light=Re(this.group,_e,0,2.3,.29,7,7,49151,.335),this.base=Ti(this.group,_e,6.9,4.4,0,.042,0,.834,{color:1958655,blending:an}),this.base.rotation.x=-_t/2}at(t,e,i,n,r=1){this.group.position.set(t,e+(1-r)*2,i),this.group.scale.setScalar(Math.max(1e-4,r)),this.group.visible=r>.005,this.disc.position.y=2.247+.056*Z(n*3),this.light.material.opacity=.323+.072*Z(n*8)}}});function Qx(s){let t=s==="jordan",e=s==="don",i=!t&&!e,n=t?59647:e?12616959:16726381,r=t?16754702:e?8863731:2651379,a=new Me(.009);a.box($x,0,-.153,0,2.39,.226,.836,null,.086).box(eh,0,-.083,0,2.566,.11,.931,null,.045);for(let o of[-1,1])a.box(r,o*.834,-.036,0,1.074,.145,1.014,[0,0,o*.043],.071),a.box(1909317,0,.006,o*.426,.711,.108,.081,null,.029),a.coat(1,.002).box(n,.062,-.17,o*.477,2.012,.069,.036,null,.015),a.coat(0,.006).box(ul,-1.049,.022,o*.443,.437,.147,.138,[0,0,-.177],.04),a.box(r,-1.19,-.039,o*.405,.351,.35,.202,[0,.16*o,-.29],.062),a.cyl(eh,-1.214,-.142,o*.282,.159,.211,.157,[0,0,_t/2],12),a.coat(1,.001).cyl(n,-1.339,-.142,o*.282,.127,.054,.131,[0,0,_t/2],12),a.coat(0,.011);a.box(5658997,0,-.022,0,.667,.094,.769,null,.03);for(let o=-3;o<4;o++)a.box(3093845,o*.078,.029,0,.026,.013,.737);if(a.box(r,1.325,.009,0,.253,.16,.934,[0,0,.263],.076),a.coat(.62,.004).box(n,1.446,.034,0,.052,.048,.755,[0,0,.236]),i){a.cyl($c,1.026,.081,0,.157,.025,.16,[0,0,.041],15,.698),a.cyl($c,.924,.08,.022,.113,.025,.11,null,12,.693);for(let o=0;o<5;o++)a.cyl($c,1.216-.018*Yt(o-2),.093,(o-2)*.084,.048-o*.003,.018,.049-o*.003,null,7)}else for(let o=0;o<3;o++)for(let c of[-1,1])a.box(16777171,.822+.169*o,.109,c*.161,.075,.017,.37,[0,.551*c,.05]);return a.bake()}function dl(s){let t=new Me,e=Se(s);t.box(1774642,0,-.038,0,2.247,.095,.646,null,.043),t.box(16438117,0,-.098,0,2.286,.061,.638,null,.026),t.box(9317616,0,-.144,0,2.22,.065,.659,null,.029);for(let i of[-1,1]){t.box(16762920,i*1.18,.006,0,.455,.109,.664,[0,0,.251*i],.054),t.box(1774642,i*1.197,.052,0,.447,.059,.67,[0,0,.251*i],.025),t.box(10266312,i*.793,-.19,0,.173,.146,.337),t.cyl(6383223,i*.784,-.265,0,.048,.746,.046,[_t/2,0,0]);for(let n of[-1,1])t.cyl(16769932,i*.784,-.266,n*.331,.147,.142,.147,[_t/2,0,0]),t.cyl(2629687,i*.784,-.266,n*.416,.081,.042,.081,[_t/2,0,0]),t.cyl(14937593,i*.784,-.266,n*.441,.028,.021,.028,[_t/2,0,0])}for(let i=-2;i<=2;i++)t.box(16576548,i*.178,-.175,0,.082,.012,.574,[0,-.29,0]);return t.finish(e),e}function Df(s){let t=[];for(let e=0;e<4;e++){let i=Se(s.stage),n=new Me,r=[3730431,16731029,16761393,2555891][e];if(e%2===0){for(let l of[-.78,.78])n.box(1120568,l,2.17,0,.447,5.848,1.19),n.box(5659766,l,2.598,.478,.18,5.278,.281),n.coat(1).box(r,l,2.591,.643,.066,5.248,.069),n.coat(0);n.box(2699599,0,.152,.02,2.608,1.083,1.39),n.box(1123159,0,5.754,-.44,3.649,1.132,2.23),n.box(1585238,0,7.208,-.73,11.628,2.169,2.899),n.coat(1).box(r,0,6.368,.741,11.624,.061,.08).box(r,0,.539,.742,2.614,.071,.054).coat(0);for(let l=0;l<4;l++)n.beam(6181472,[-.678,1+l,.366],[.678,2+l,.361],.14,.149)}else n.box(ul,0,1.338,0,.2,3.612,.24),n.box(13901135,0,.109,0,.563,.433,.579),n.coat(1).box(r,0,.721,0,.128,.777,.317),n.coat(0);n.finish(i);let a=Di(ai(384,176,(l,h,u)=>{let f="#"+r.toString(16).padStart(6,"0");l.fillStyle="#0e0b2a",l.fillRect(0,0,h,u),l.strokeStyle=f,l.lineWidth=7,l.strokeRect(8,8,h-16,u-16),l.fillStyle=f,l.textAlign="center",l.font="134px Bang",l.shadowColor=f,l.shadowBlur=14,l.fillText(["412","\u203A\u203A\u203A","PGH","\u203A\u203A\u203A"][e],186,137)})),o=e%2?1.99:3.731;Ti(i,a,2.994,1.373,0,o,.721),Re(i,_e,0,o,.854,4.048,2.584,r,.283);let c=Re(i,_e,0,-.377,1.564,1.397,2.76,r,.618);t.push([i,c])}return(e,i)=>{for(let n=0;n<t.length;n++){let[r,a]=t[n],o=(n*14.616+69-e%58.464)%58.464;r.position.set(o-27.1,.1,n%2?-5.34:-8.215),r.visible=Yt(r.position.x)<19,a.scale.y=3+.22*Z(i*17+n)}}}var eh,$x,ul,$c,Qc,ih,hn,th,fl,pl=Ue(()=>{Pi();We();In();eh=10726848,$x=1644851,ul=1053475,$c=16765232,Qc=new Map;ih=class{constructor(t,e,i=1){this.obj=Se(t),Qc.has(e)||Qc.set(e,Qx(e)),this.core=Qn(Qc.get(e)),this.core.userData.keep=!0,this.obj.add(this.core),this.obj.scale.setScalar(i),this.jet=e==="jordan"?64255:e==="don"?11492351:16723560,this.trail=Re(this.obj,_e,-1.49,-.139,0,2.59,.548,this.jet,1.34),this.fire=Re(this.obj,_e,-1.55,-.132,-.036,2.813,.165,16055807,.947),this.splash=Ti(t,_e,3.65,1.685,0,.01,0,.774,{color:this.jet,blending:an}),this.splash.rotation.x=-_t/2,this.mirror=Re(t,_e,0,-.288,0,1.41,1.51,this.jet,.39),this.shadow=Rn(t,2.88,.98),this.scale=i}visible(t){this.obj.visible=this.splash.visible=this.shadow.visible=this.mirror.visible=t}at(t,e,i,n,r,a=.048,o=!0,c=1){this.obj.position.set(t,e,i),this.obj.rotation.set(.019*Z(r*7.84),n<0?_t-.078:-.084,a,"YXZ"),this.trail.scale.x=c*(3.41+.558*Z(r*47)),this.fire.scale.x=c*(2.746+.39*Wt(r*34)),this.trail.scale.y=.696,this.splash.position.set(t-.153*n,.023,i),this.splash.material.opacity=1.08*c,this.shadow.position.set(t,.01,i),this.shadow.material.opacity=.91/Qt(1,e+.44),this.mirror.visible=o&&this.obj.visible,this.mirror.position.set(t,-.23,i+.219),this.mirror.scale.x=1.896+.663*Z(r*22)}wake(t,e,i=1){let n=this.obj.position;if(!this.obj.visible)return;let r=t.effects.rng,a=mt(n.x-1.26*e,n.y-.155,n.z+.155);t.effects.trace(a,"#ebfcff",.683,e),a.y-=.054,t.effects.trace(a,"#6af2ff",1,e),n.y<1.33&&t.effects.burst(mt(n.x-.859*e,.104,n.z+.161),i,["#adfaff","#ffffff","#75dfff"],2.47,"jet",{x:-8.22*e,y:1.068,g:15.1,size:.077,life:.313})}},hn=class{constructor(t,e,i=1){this.g=t,this.actor=new Xe(t.stage,e,i),this.b=new ih(t.stage,e,i),this.actor.shadow.visible=!1,this.phase=0,this.dir=1,this.kind=e,this.scale=i,this.alive=!0}visible(t){this.actor.visible=t,this.b.visible(t)}at(t,e,i,n,r,a,o=0,c=0,l=0){let h=this.actor;this.x=t,this.y=i,this.z=e,this.dir=n;let u=i+.612+.053*Z(5.45*a+this.phase),f=c+.041+.018*Z(a*5.92);this.b.at(t,u,e,n,a,f);let d=n*(.439+(r==="punch"||r==="punch2"?.119:0)),g=Ge.tim.value,x=g-(this.lastAt||0);return this.yaw=!this.lastAt||x>.16?d:ee(this.yaw,d,1-Math.exp(-Math.max(x,0)*29)),this.lastAt=g,h.at(t,u+.061*this.scale,e,this.yaw,0).pose(r,a,o,l),h.anchor.rotation.z=n*f,h.anchor.rotation.x=n*this.b.obj.rotation.x,this}},th=null,fl=class{constructor(t){this.g=t;let e=this.obj=Se(t.stage);if(!th){let i=new Me(.011);i.coat(-.7,.012).ball(5132648,0,0,0,.559,.422,.41),i.coat(0,.009).ball(12306897,0,.174,0,.533,.297,.426),i.coat(-.7,.01).ball(ul,0,.031,.209,.497,.272,.251),i.coat(.96,.003).ball(16720719,0,.045,.419,.247,.119,.069),i.coat(1,0).ball(16775829,0,.047,.466,.089,.071,.061),i.coat(0,.015).cyl(3158866,0,-.388,0,.326,.228,.231),i.coat(1,.002).cyl(16737032,0,-.526,0,.194,.071,.21);for(let n of[-1,1])i.coat(-.23,.011).box(16751641,n*.519,.018,-.008,.262,.409,.415,[0,0,-n*.143],.056),i.span(ul,[n*.61,.181,0],[n*.831,.489,-.077],.083,.034),i.coat(1,0).ball(16733501,n*.831,.492,-.077,.057),i.coat(-.25,.008).span(eh,[n*.4,-.102,.114],[n*.61,-.387,.191],.068,.082),i.cyl(4341855,n*.603,-.457,.201,.112,.24,.089,[.165,0,-n*.276],8),i.cyl(15463167,n*.543,-.641,.229,.098,.277,.009,[0,0,-n*.541],8);th=i.bake()}this.m=Qn(th),this.m.userData.keep=!0,e.add(this.m),this.iris=Re(e,_e,0,.05,.486,1.219,.621,16724273,.79),Re(e,_e,0,-.61,.01,.656,.746,16750909,.849),this.shadow=Rn(t.stage,1.56,.759)}at(t,e,i,n,r,a){this.obj.position.set(t,e,i),this.obj.rotation.set(.056+.146*Z(r*4.8),n*.592,-n*(.088+.143*Z(r*9.2))),this.iris.scale.x=a==="wind"?2.28:1.226,this.shadow.position.set(t,.03,i),this.shadow.material.opacity=.587}visible(t){this.obj.visible=this.shadow.visible=t}}});function i1(s){let t=Se(s),e=new Me;e.box(3684181,-6,-.292,0,16.374,.611,5.043),e.box(5526390,-6,.035,0,16.374,.075,5.104);for(let i=0;i<12;i++){let n=2.153-1.36*i;e.box(1315629,n,.079,0,.031,.016,5.051),e.box(1315629,n-.259,-.328,2.454,.093,.62,.288)}e.coat(1).box(2086143,-6,-.195,2.544,16.374,.098,.045),e.box(2415871,2.201,-.198,0,.055,.097,5.186),e.coat(0).box(857394,-6,.102,2.52,16.374,.057,.135);for(let i=0;i<13;i++)e.box(16761150,2.076-i*.58,.116,2.53,.262,.039,.162,[0,.52,0]);return e.box(1381163,-6,.126,-2.42,16.31,.21,.235),e.coat(1).box(16068709,-6,.189,-2.28,16.317,.043,.064),e.finish(t),t}var t1,e1,ts,Ui,Lf,Uf,ml,Nf=Ue(()=>{We();In();Kc();pl();js();t1=[[[0,1,0,1],[1,1,-1.8,3.6],[0,-1,1.22,6.3],[0,1,-1.13,8.4]],[[1,1,.51,.81],[1,-1,-1.87,2.74],[0,1,1.31,4.16],[0,-1,-.22,6.41],[1,1,-1.01,8.78],[0,1,1.88,10.45]],[[0,1,-1.31,.74],[1,1,1.63,1.98],[0,-1,.38,3.62],[1,-1,-1.71,5.8],[0,1,1.24,7.4],[1,1,-.21,9.688],[0,-1,.876,11.41]]],e1=.541,ts=(s,t,e)=>s+Kt(t-s,-e,e),Ui=s=>s<0?-1:1,Lf=s=>s*s,Uf=["BAM!","POW!","SMACK!","CRACK!","WHACK!"];ml=class{constructor(t,e){this.g=t,this.story=e,t.newSet("river"),t.chapter("arrival"),this.J=new hn(t,"jordan",.965),this.D=new hn(t,"don",.93),this.F=new hn(t,"ace",.916),this.F.phase=1.23,this.D.phase=3.57,this.portal=new Zs(t.stage),this.pier=i1(t.stage),this.pylons=Df(t),this.distance=0,this.units=[],this.pool=[],this.r=ri(31240),this.combo=0,this.comboTimer=0,this.vx=0,this.vz=0,this.wave=-1,this.kills=0,this.swings=0,this.off=0,this.stop=0,this.allyOff=.33,this.alternate=0,this.recovery=0,this.allySafe=0,this.hurt=0,this.rescue=0,this.jump=0,this.rx=0,this.rz=0,this.cd=0,this.surge=0,this.jx=-2.66,this.jz=.73,this.dx=-4.326,this.dz=-1.322,this.J.phase=.361,this.D.phase=2.71,this.facing=1,this.hitOnce=!1,this.allyAt=0,this.slow=0,this.allyDir=1,this.angle=0;for(let[i,n]of[this.J,this.D,this.F].entries())n.actor.offset=i*1.44,n.actor.shadow.visible=!0;this.F.actor.visible=!0,this.g.audio.music("chase",1.372)}view(t,e=0,i=0,n=1.938,r=.242){let a=this.g;a.shot(i,n,t,r,0,-.031,e,14.75),a.backdrop("neon",{span:2.007+Z(this.distance*.018)*.054,shift:.064+this.distance*.00672+i*.012,horizon:e1+.01*Wt(this.distance*.0246),rush:a.effects.speed,tilt:e}),this.pylons(this.distance*.829,a.time)}update(t){let e=this.g;e.part==="arrival"?this.arrival(e.t,t):e.part==="dock"?this.exit(e.t,t):this.combat(t)}arrival(t,e){let{g:i,J:n,D:r,F:a}=this,o=i.audio,c=He(1.523,2.328,t),l=1.093+1.97*c+9*Qt(0,t-2.328),h=lt(7.828,9.616,t);this.distance+=e*16.2*h,i.effects.speed=h;let u=lt(2.68,3.597,t)*(1-lt(6.1,6.695,t));this.view(Qt(8.632,13.91/i.aspect)-u*2.299+h*1.221,h*(1-h)*-.095,-.271-1.175*u+.69*h,1.95-.334*u,.166+h*.109);let f=1-lt(1.437,2.375,t);this.portal.at(-4.662,.083,-.624,t,f),this.pier.position.x=-this.distance,this.pier.visible=this.distance<16,i.shade(1-lt(.01,.621,t),"#b8fcff"),a.b.at(l+1.97*(1-c),.55,-.19,1,t,.029),a.actor.at(Hi(t/1.523,1)*2.66-1.567+c*1.97,.091+1.335*Z(_t*c)+c*.505,-.193,1.264).pose(c?"jump":"run",t,c),c>=1&&a.at(l,-.19,.048,1,"ride",t,0,.118),a.actor.shadow.visible=c<1,t>3.876&&a.visible(!1),t<3.28&&c>=1&&i.at(t-t%.033)&&a.b.wake(i,1,2),i.at(1.54)&&o.fx("jump"),i.at(2.288)&&o.fx("engine");let d=t>3.209&&t<6.584;d?i.talk("don","Let's Hang 10! Radical!","ride"):i.talk(null,null);let g=t;for(let x=0;x<2;x++){let m=x?n:r,p=x?.876:.071,M=He(p,p+.988,g),y=x?-2.703:-.606,v=x?.72:-.687,A=x?7.3:6.638,E=He(A,A+.819,g),I=x?1.22:3.165,P=x?-.71:1.63,w=ee(P,x?this.jx:this.dx,h),S=x?this.jz:this.dz,R=lt(A-.877,A-.13,g);if(m.b.visible(g>A-.897),m.b.at(w+4.935*(1-R),.578+Z(6*g+x)*.045,S,1,t,.024),m.actor.visible=g>=p,m.actor.shadow.visible=E<1,!m.actor.visible)continue;m.actor.turn.scale.setScalar(m.scale*(.106+.894*lt(0,.508,M)));let D=ee(ee(-4.692,y,M),P,E),z=.091+(1-M)*.82+Z(_t*M)*.891+E*.535+Z(_t*E)*1.271,Y=x?1.02:1.141;x||(Y-=1.995*lt(2.823,3.29,t)*(1-lt(6.252,6.672,t)));let X=E?"jump":M<1?"leap":!x&&d?"talk":"idle";if(m.actor.at(D,z,ee(-.539,ee(v,S,E),M),Y).pose(X,g,E||M,x?-.276:-.13,d&&!x),i.at(p+.986)&&o.fx("land",.514),i.at(A)&&o.fx("jump"),i.at(A+.791)&&o.fx("engine"),E>=1){let G=x?0:2.05*Z(h*_t);m.at(w+G,S,0,1,"ride",t,0,.147*(1-h)),i.at(t-t%.033)&&m.b.wake(i,1,2)}}t>9.79&&(this.portal.group.visible=this.pier.visible=!1,a.visible(!1),i.chapter("river"),i.controls(2),i.hp=[16,16],this.waveStart())}waveStart(){this.wave++,this.wt=0,this.done=0,this.index=0,this.cleared=!1,this.g.audio.fx("go"),this.g.banner(["RIVER RUSH","BOT SWARM","LAST WAVE"][this.wave],"WAVE "+(this.wave+1)+" / 3"),this.wave>0&&(this.g.hp=this.g.hp.map(t=>Math.min(16,t+4)),this.g.audio.fx("spark",.54))}spawn([t,e,i],n){let r=this.pool.find(a=>a.bot===t&&!a.used);r||(r={bot:t,unit:t?new fl(this.g):new hn(this.g,"foot",.877)},this.pool.push(r)),Object.assign(r,{used:!0,dead:!1,phase:this.r()*oe,x:e*(n*.583+2),z:i,dir:-e,hp:t?this.wave===2?2:1:this.wave?3:2,state:"in",dt:0,hurt:0,cool:.33+this.r()*.57,v:0,side:e,target:this.units.filter(a=>!a.dead).length>=1&&this.r()>.46?1:0}),r.unit.visible(!0),this.units.push(r)}strike(t,e,i,n){if(t.dead||t.hurt>.054)return!1;let r=this.g;t.hp-=i,t.hurt=.322,t.v=n*(t.bot?5.873:4.505),t.dt=0,t.state="stun",t.cool=.702,t.hp<=0&&(t.dead=!0,t.state="out",t.hurt=0,this.kills++,t.v=n*5.9);let a=mt(t.x,1.988,t.z+.391);r.effects.val(a,t.bot?"bot":"hit"),r.score[e]+=t.dead?t.bot?150:200:40,e||(this.combo=this.comboTimer?this.combo+1:1,this.comboTimer=2.348,r.score[0]+=Math.min(10,this.combo)*5,this.stop=t.dead?.074:.043);let o=!e&&this.combo>1?this.combo+" HIT!":t.bot?"ZAP!":Uf[this.kills%Uf.length];return r.effects.pop(a.clone().add(mt(0,1.034,0)),o,e?"#c997ff":"#ffdf34",.614,.88),t.dead&&r.effects.burst(a,12,["#72eeff","#ef51ff","#feff8f"],4.734,"spark",{g:9}),!0}hurtHero(t,e){let i=this.g;if(t?this.allySafe>0:this.recovery>0||this.jump>.112&&this.jump<.694)return;let n=t?this.dx:this.jx,r=t?this.dz:this.jz;i.hp[t]=Qt(0,i.hp[t]-(e.bot?1:2)),i.effects.val(mt(n,1.75,r)),i.shake=.125,t?this.allySafe=1.64:(this.hurt=.416,this.recovery=1.443,this.vx=e.dir*6.5,this.comboTimer=0,this.off=0),i.hp[t]===0&&(this.rescue=1.605,i.audio.fx("spark"),i.hp[t]=16,i.banner("PIZZA POWER!",t?"DON IS BACK":"BACK IN ACTION"),i.effects.burst(mt(n,1.78,r),29,["#ffb419","#e93d44","#fff3d1"],4,"star",{size:.135}),t||(this.hurt=0,this.recovery=3.048))}nearest(t,e){let i=1/0,n=null;for(let r of this.units){if(r.dead)continue;let a=Lf(t-r.x)+Lf(e-r.z)*1.27;a<i&&(i=a,n=r)}return n}enemy(t,e){let{g:i}=this,n=t.unit;t.dt+=e,t.hurt=Qt(0,t.hurt-e);let r=t.dt,a=i.t+t.phase,o=t.bot,c=i.effects,l=t.target?this.dx:this.jx,h=t.target?this.dz:this.jz,u=l-t.x,f=h-t.z,d=0,g="ride",x=0,m=0;if(t.dead){if(d=.626*Z(r*_t/.669)-r*1.015,t.x+=t.v*e,g="flail",x=-t.v*.171*r,o||(n.actor.anchor.rotation.z=-t.v*.147*r,n.actor.turn.scale.setScalar(n.scale*Qt(1e-4,1-lt(.411,.568,r)))),r>.557){c.burst(mt(t.x,.246,t.z),17,["#fff","#6df5ff","#0ba9ff"],4.57,"jet",{y:2.33,g:12}),i.audio.fx("splash",.721),n.visible(!1),t.used=!1;return}}else if(t.hurt>0||t.state==="stun")t.x+=t.v*e,t.v*=Math.exp(-6.436*e),g="boardHit",m=r/.362,r>.382&&(t.state="in",t.dt=0);else if(t.state==="in"){t.dir=Ui(u);let p=(t.bot?4.99:3.75)+this.wave*.327,M=Yt(u)>2.457?p*1.447:p;t.x=ts(t.x,l-t.dir*(o?1.959:1.721),e*M),t.z=ts(t.z,h+Z(a*2)*.278,e*(o?2.347:1.718)),x=Kt((u-t.dir*2)*.034,-.121,.121),t.cool-=e;for(let y of this.units)y===t||y.dead||Yt(y.z-t.z)>1.06||Yt(y.x-t.x)<1.426&&(t.z=Kt(t.z+Ui(t.z-y.z)*e*2.13,-2.845,2.147));Yt(u)<(o?2.87:2.113)&&Yt(f)<.82&&t.cool<0&&(t.state="wind",t.dt=0,t.tx=l,t.tz=h,c.pop(mt(t.x,3.629,t.z),"!","#ff4746",.69,1.16),i.audio.fx("warn",.36))}else if(t.state==="wind")g="guard",x=-.147,r>(o?.853:.761)&&(t.state="rush",t.dt=0,t.hit=!1);else if(t.state==="rush"){g="punch",m=Kt(r/.395),t.x+=t.dir*(o?8.143:3.186)*e;let p=o?.915:1.68;!t.hit&&Yt(t.x-l)<p&&Yt(t.z-h)<.795&&(this.hurtHero(t.target,t),t.hit=!0),r>.437&&(t.dir=Ui(l-t.x),t.state="reset",t.dt=0)}else t.state==="reset"&&(t.x-=t.dir*1.128*e,x=.093,r>.788&&(t.state="in",t.dt=0,t.cool=.449));o?(n.m.params.flash.value=t.hurt>.19?.888:0,n.at(t.x,1.922+.336*Z(a*4.552)+d,t.z,t.dir,a,t.state),t.dead&&(n.obj.rotation.z=r*7)):(n.actor.flash=t.hurt>.184?.885:0,t.dead||n.actor.turn.scale.setScalar(n.scale),n.at(t.x,t.z,d,t.dir,g,a,m,x),t.dead&&(n.actor.anchor.rotation.z=t.v*-.274*r),this.spray&&!t.dead&&n.b.wake(i,t.dir))}player(t,e){let i=this.g,n=i.input,r=i.audio,a=n.x,o=n.z,c=Qt(1,Math.hypot(a,o));this.recovery=Qt(0,this.recovery-t),this.hurt=Qt(0,this.hurt-t),this.cd=Qt(0,this.cd-t),this.vx=ts(this.vx,a*6.76/c,t*39.2),this.vz=ts(this.vz,o*5.094/c,t*28.8);let l=this.nearest(this.jx,this.jz);n.jump&&this.jump===0&&!this.hurt&&(this.jump=.01,r.fx("jump")),this.jump&&(this.jump+=t,this.jump>=.807&&(this.jump=0,r.fx("splash",.69),i.effects.burst(mt(this.jx,.32,this.jz),14,["#ffffff","#41dfea"],3.5,"jet",{life:.34}))),this.attackBuffer=n.attack?.204:Qt(0,(this.attackBuffer||0)-t),(this.attackBuffer||n.attacking)&&this.cd<=0&&!this.off&&!this.hurt&&(this.attackBuffer=0,this.alternate=this.comboTimer?(this.alternate+1)%3:0,this.swings++,this.move=this.jump>0||this.alternate===2?"kick":this.alternate?"punch2":"punch",l&&Yt(l.x-this.jx)<3.954?this.facing=Ui(l.x-this.jx):Yt(a)>.118&&(this.facing=Ui(a)),this.off=.001,this.cd=this.move==="kick"?.474:.386,this.hitOnce=!1,r.fx("strike",.715),l&&Yt(l.x-this.jx)<3.6&&Yt(l.z-this.jz)<1.923&&(this.jz+=Kt(l.z-this.jz,-.365,.365),this.jx+=this.facing*Kt(Yt(l.x-this.jx)-1.85,0,.487))),this.jx=Kt(this.jx+this.vx*t,-e*.382,e*.379),this.jz=Kt(this.jz+this.vz*t,-2.792,2.062);let h=this.jump?1.734*4*(this.jump/.807)*(1-this.jump/.807):0;if(this.off){this.off+=t;let d=this.move==="kick";if(!this.hitOnce&&this.off>.105){this.hitOnce=!0;let g=!1;for(let x of this.units){let m=(x.x-this.jx)*this.facing;m<(d?2.92:2.561)&&m>(d?-1.765:-.904)&&Yt(x.z-this.jz)<(d?1.52:1.244)&&(g=this.strike(x,0,d?2:1,this.facing)||g)}g&&i.effects.trace(mt(this.jx+1.172*this.facing,h+2.341,this.jz+.647),"#ffed83",2.33,this.facing)}this.cd<.072&&(this.off=0)}else Yt(a)>.245?this.facing=Ui(a):l&&Yt(l.x-this.jx)<3.093&&(this.facing=Ui(l.x-this.jx));this.J.actor.flash=this.recovery&&Z(i.t*26)>0?.413:0;let u=this.hurt?"boardHit":this.off?this.move:this.jump?"air":"ride",f=this.hurt?1-this.hurt/.416:this.off/(this.move==="kick"?.417:.329);this.J.at(this.jx,this.jz,h,this.facing,u,i.t,f,this.jump?.173*Wt(_t*this.jump/.807):.017*this.vx,.069),this.J.b.obj.rotation.x+=this.vz*.049,this.J.actor.anchor.rotation.x=this.facing*this.J.b.obj.rotation.x,this.jump&&this.move==="kick"&&this.off&&(this.J.actor.turn.rotation.y+=oe*mi(f)*this.facing),this.spray&&this.J.b.wake(i,this.facing,2)}ally(t,e){let i=this.g,n=this.D;this.allySafe=Qt(0,this.allySafe-t),this.allyOff=Qt(0,this.allyOff-t);let r=this.units.filter(h=>!h.dead),a=r.find(h=>h.target===1)||r.find(h=>Yt(h.x-this.jx)>4.01)||r[0],o=a&&this.wt>3.51&&Yt(a.x)<e*.45,c=this.jx-2.13,l=this.jz>-.593?-1.46:1.19;if(o){let h=Ui(a.x-this.jx),u=a.x+h*2.166;Yt(u)>e*.375&&(u=a.x-h*2.458),c=u,l=a.z-.359,Yt(c-this.jx)<1.69&&(c=this.jx+1.815*Ui(c-this.jx))}if((Yt(c-this.jx)<1.87||Yt(this.dx-this.jx)<1.469)&&(l=this.jz>-.31?this.jz-2.269:this.jz+2.173),this.dx=ts(this.dx,Kt(c,-e*.412,e*.384),t*4.425),this.dz=ts(this.dz,Kt(l,-2.526,1.771),t*3.041),this.allyAt||(this.allyDir=o?Ui(a.x-this.dx):1),o&&!this.allyAt&&!this.allyOff&&Yt(a.x-this.dx)<3.068&&Yt(a.z-this.dz)<1.77&&(this.allyAt=.001,this.allyOff=this.wt>21?1.166:2.018,i.audio.fx("strike",.623)),this.allyAt){if(this.allyAt<.171&&this.allyAt+t>=.171)for(let h of r)Yt(h.x-this.dx)<3.432&&Yt(h.z-this.dz)<1.9&&this.strike(h,1,this.wt>24?2:1,Ui(h.x-this.dx));this.allyAt+=t,this.allyAt>.517&&(this.allyAt=0)}n.actor.flash=this.allySafe>1.33&&Z(i.t*28)>0?.653:0,n.at(this.dx,this.dz,0,this.allyDir,this.allyAt?"staff":"ride",i.t+.776,this.allyAt/.52,.033),this.spray&&n.b.wake(i,this.allyDir)}combat(t){let e=this.g,i=e.effects,n=e.t;if(this.stop>0){this.stop-=t;return}this.wt+=t,this.comboTimer=Qt(0,this.comboTimer-t),this.rescue=Qt(0,this.rescue-t),this.spray=Math.floor(n*32)!==Math.floor(e.old*32);let r=Math.max(9.85,15.562/e.aspect),a=r*e.aspect,o=t1[this.wave];for(;this.index<o.length&&this.wt>=o[this.index][3];)this.spawn(o[this.index++],a);this.surge=ts(this.surge,this.done?.59:.11,t*1.429),this.distance+=t*(15.36+this.surge*8),i.speed=.677+this.surge*.568,this.view(ee(Qt(9.85,13.91/e.aspect+1.22),r,lt(0,1,n)),-this.vz*.00256+.009*Z(n*.804),this.jx*.057,2.011,.283),this.wt>1.626&&!this.rescue&&!this.done&&e.banner(),Nt("meter").hidden=this.wt<1.46||!!this.done;let c="WAVE  "+(this.wave+1)+" / 3";Nt("meter").textContent!==c&&(Nt("meter").textContent=c),e.hint(this.wave===0&&this.wt>1.55&&this.wt<7.5&&this.swings<2?"Hold attack to combo":""),this.player(t,a),this.ally(t,a);for(let l of this.units)this.enemy(l,t);this.units=this.units.filter(l=>l.used),this.index>=o.length&&!this.units.length&&(this.done||(e.audio.fx("spark"),e.banner(this.wave<2?"WAVE CLEAR!":"ALL CLEAR!"),this.done=.001),this.done+=t,this.done>1.771&&(this.wave<2?this.waveStart():(e.chapter("dock"),this.finalJ=[this.jx,this.jz],this.finalD=[this.dx,this.dz],this.F.visible(!0),this.F.actor.shadow.visible=!1,e.audio.fx("engine",.462))))}exit(t,e){let i=this.g;this.distance+=e*19,i.effects.speed=1;let n=lt(0,1.269,t),r=lt(1.002,3.235,t),a=Qt(9.362,14.924/i.aspect);this.view(a,-.033*Z(n*_t),0,1.867,.221);let o=(c,l,h)=>{c.at(l,h,0,1,"ride",t,0,.039+.064*r),i.at(t-t%.033)&&c.b.wake(i,1,2)};o(this.F,ee(a*i.aspect*.67,3.174,n)+r*12,-.628),o(this.J,ee(this.finalJ[0],-.684,n)+r*8.36,ee(this.finalJ[1],.917,n)),o(this.D,ee(this.finalD[0],-3.497,n)+r*8.266,ee(this.finalD[1],-1.437,n)),t>1.027&&t<2.03?Nt("go").hidden=!1:Nt("go").hidden=!0,i.at(2.3)&&i.audio.music(null,.546),i.shade(lt(2.552,3.268,t)),t>3.29&&this.story.arrive()}}});function Bf(s){let t=Se(s),e=new Me;e.box(9585402,0,0,0,.688,.556,.634,null,.053),e.box(4395378,0,.183,0,.699,.066,.638),e.box(11492843,0,.26,0,.747,.139,.709,null,.029),e.coat(-.5).box(es,0,.026,0,.132,.627,.718).box(es,0,.026,0,.767,.627,.132);for(let i of[-1,1])e.ring(es,i*.133,.422,.005,.115,.036,[.292,.05,i*.485],[1.182,.692,1],16),e.box(16754715,i*.168,.346,.143,.124,.042,.244,[0,-i*.536,.072]);return e.ball(16772432,0,.383,0,.096,.077,.076),e.finish(t),Re(t,_e,0,.238,.301,1.641,1.81,16755250,.337),t}function Of(s,t,e,i){for(let n=0;n<i;n++){let r=oe*n/i,a=e*Z(r),o=e*Wt(r);s.ball(gl,a,t,o,.092,.069,.068,[0,r,.285],7,4)}}function s1(s,t){s.coat(-.756),s.cyl(15901208,0,t,0,.368,.169,.321,null,20),s.ring(16772469,0,t-.078,0,.329,.034,[_t/2,0,0]),s.ring(es,0,t+.079,0,.366,.044,[_t/2,0,0]);for(let e=0;e<8;e++){let i=e*oe/8,n=Z(i),r=Wt(i);s.cyl(es,.389*n,t+.168,r*.389,.035,.242,.151,[.238*Wt(i),i,0],5),s.ball(16770942,n*.41,t+.293,r*.41,.049,.049,.049,null,8),s.ball(nh[e%4],n*.371,t+.005,r*.371,.061,.084,.056,[0,i,0],6)}s.coat(0)}function kf(s,t,e){let i=Se(s,t,0,e),n=new Me,r=ri(8413);Rn(i,3.978,3.417),n.cyl(2629703,0,.116,0,.707,.232,.861,null,32),n.cyl(es,0,.211,0,.724,.044,.75,null,32),n.cyl(9647800,0,.504,0,.29,.645,.385,null,20),n.cyl(3743830,0,.745,0,.981,.288,.266,null,32),n.cyl(es,0,.93,0,1.303,.149,1.201,null,36),n.cyl(gl,0,1.015,0,1.27,.071,1.261,null,36);for(let l=0;l<2;l++){let h=1.433+.705*l,u=l?.807:1.146;n.cyl(n1,0,h,0,u,.754,u,null,40);for(let f=0;f<2;f++){let d=h-.169+f*.21;n.cyl(nh[l*2+f],0,d,0,u+.019,.137,u+.021,null,40),n.ring(gl,0,d+.062,0,u+.013,.014,[_t/2,0,0],[1,1,1],40)}n.cyl(Ff,0,h+.298,0,u+.024,.163,u+.046,null,40),Of(n,h-.345,u+.034,l?30:42),Of(n,h+.36,u,l?28:40);for(let f=0;f<22;f++){let d=oe*f/22;n.ball(Ff,u*Z(d),h+.244,u*Wt(d),.055,.064+.086*r(),.071,[0,d,.12],7,4)}}let a=[];for(let l=0;l<4;l++){let h=[-.627,-.536,.534,.614][l],u=l%2?.204:-.252,f=2.543+l%2*-.023;n.cyl(gl,h,f+.17,u,.049,.423,.048,null,9);for(let d=0;d<4;d++)n.cyl(nh[l],h,f+d*.092,u,.053,.047,.054,[0,0,.37],8);n.cyl(3283002,h,f+.39,u,.011,.093,.01,null,5),n.coat(1).ball(16759315,h,f+.492,u,.066,.123,.064,null,9),n.ball(16775900,h,f+.477,u+.031,.046,.081,.051,null,8),a.push(Re(i,_e,h,f+.487,u+.067,.89,.99,16751145,.927))}s1(n,2.617),n.finish(i);let o=Re(i,_e,0,2.828,.37,.797,.817,16771953,.905),c=r1(i);return{obj:i,update(l,h){c(l,h);for(let u=0;u<4;u++){let f=a[u];f.visible=h>.08,f.scale.set(.647+.194*Z(u*23.6+l*17),.987+.201*Z(u*28.6+l*27),1)}o.visible=h>.2,o.material.opacity=.495+.337*Z(l*6.11)}}}function r1(s){let t=[[.134,1.594],[.262,1.556],[.989,1.426],[1.593,1.346],[2.397,1.139],[2.921,.91],[3.179,.813],[3.247,.621],[3.25,.016]],e=new De,i=80,n=[],r=[],a=[];for(let h=0;h<t.length;h++){let[u,f]=t[h];for(let d=0;d<i;d++){let g=d*oe/i,x=h/(t.length-1),m=f+(1-x)*(.078*Z(g*13)+.081*Wt(g*7)),p=u+(1-x)*(.055*Wt(g*8)+.035*Z(g*13));if(r.push(m*Z(g),p,m*Wt(g)),a.push([m*Z(g),p,m*Wt(g),x,g]),h){let M=(h-1)*i+d,y=(h-1)*i+(d+1)%i;n.push(M,y,M+i,y,y+i,M+i)}}}e.setAttribute("position",new pe(r,3)),e.setIndex(n),e.computeVertexNormals();let o=new Me;o.put(e,14891361,mt());let c=o.finish(s);c.frustumCulled=!1,c.material.side=si;let l=c.geometry.attributes.inkColor;for(let h=0;h<i*2;h++)l.setXYZ(h,1,.684,.097);return(h,u)=>{if(c.visible=u<1,u>=1)return;let f=c.geometry.attributes.position;for(let d=0;d<a.length;d++){let[g,x,m,p,M]=a[d],y=lt(.04,.96,u),v=Z(u*_t);f.setXYZ(d,g*(1+v*.15-y*.84)+u*u*(3.357+1.934*p),x+v*(2.865+p*.64)+y*1.49+.26*v*Z(9*M+u*11)+.023*Z(M*4+h*3),m*(1+v*.31-y*.859)-u*u*1.51)}f.needsUpdate=!0,u>0&&c.geometry.computeVertexNormals()}}function zf(s){let t=Di(ai(1536,504,(e,i,n)=>{e.lineJoin="round",e.translate(i/2,14);function r(o,c,l=18,h="#190d33"){e.beginPath();for(let u of o)e.lineTo(...u);e.closePath(),e.lineWidth=l,e.strokeStyle=h,e.stroke(),e.fillStyle=c,e.fill()}for(let o of[-1,1])e.save(),e.scale(o,1),r([[438,122],[744,77],[699,183],[739,298],[428,258]],"#a11955"),r([[494,211],[634,232],[533,294]],"#651343",12),e.restore();r([[-632,75],[-252,36],[0,25],[245,32],[634,66],[604,264],[215,206],[0,212],[-610,266]],"#ef2644",32),r([[-617,82],[-233,47],[0,37],[241,44],[619,75],[594,253],[0,206],[-597,253]],"#ee3040",7,"#ffb940");for(let o of[-1,1])for(let c=0;c<5;c++)e.beginPath(),e.fillStyle="#fffccc",e.arc(o*(543+c*10),123+18*c,8,0,oe),e.fill();e.font="164px Bang",e.textAlign="center",e.lineJoin="round",e.textBaseline="middle";function a(o,c,l,h,u){e.font=l+"px Bang",e.letterSpacing="7px";let f=e.createLinearGradient(0,c-l*.37,0,c+l*.37);f.addColorStop(0,h),f.addColorStop(1,u),e.lineWidth=l*.125,e.strokeStyle="#220b33",e.strokeText(o,0,c+9),e.lineWidth=l*.054,e.strokeStyle="#110925",e.strokeText(o,0,c),e.fillStyle=f,e.fillText(o,0,c)}a("HAPPY BIRTHDAY",151,165,"#fffdef","#ffed87"),a("JORDAN!",335,287,"#eeff4b","#80ef21");for(let o of[-1,1])for(let c=0;c<2;c++){let l=[],h=c?27:55;for(let u=0;u<8;u++){let f=u*oe/8,d=u%2?h*.35:h;l.push([o*(512+c*74)+Wt(f)*d,335+c*48+Z(f)*d])}r(l,"#ffdf27",11)}}));return t.userData.stage=!0,Ti(s,t,10.221,3.353,0,5.265,-1.81)}var es,gl,Ff,n1,nh,Js,sh=Ue(()=>{Pi();We();In();es=16764704,gl=16774085,Ff=9436228,n1=3786806,nh=[16720706,1138941,16744986,9056511],Js=["#39ffff","#ffd735","#f74739","#acff44","#9663ff","#ffffff","#ff459d"]});function $r(s){let t=$n(s)*Qt(0,(Yt(s)-un)/ue);return[Kt(s,-un,un)+ue*Z(t),ue*(1-Wt(t)),t]}function a1(s){let t=new Me,e=[14190400,15112276,13927491,14716997,13530939,14914634,14718026,15113054],i=ri(17),n=26,r=ah/n;for(let o=-n;o<n;o++){let c=$r(o*r),l=$r((o+1)*r),[h,u,f]=$r((o+.5)*r),d=(c[0]+l[0])*.5,g=(c[1]+l[1])*.5,x=Math.hypot(c[0]-l[0],c[1]-l[1])+.018,m=(M,y,v,A,E,I=0,P=x)=>{t.box(M,d+y*Z(f)+I*Wt(f),g-y*Wt(f)+I*Z(f),A,P,v,E,[0,0,f])},p=Math.floor(i()*e.length);m(e[p],.136,.264,0,is),m(9650981,.019,.053,0,is,-x*.49,.015);for(let M of[-1,1]){m(7549752,.051,.126,M*2.561,.195),m(16764785,.037,.117,M*2.384,.054),m(3742513,.193,.294,M*2.662,.081,0,x+.028),m(16759101,.054,.071,M*2.702,.047,0,x+.029);let y=Math.floor((o+n)/2)%2;for(let v=0;v<2;v++)m(v===y?1380393:16763715,.16,.34,M*(2.065+v*.194),.194);o%2===0&&m(4736596,.188,.066,M*2.713,.047,0,.048)}for(let M=0;M<3;M++){let y=(i()-.5)*3.08;m(M?15575895:12281399,-.003,.011,y,i()*1.8+.293,i()*.224-.112,.009+i()*.008)}(o===-n||o===n-1)&&m(14103894,.017,.107,0,3.949)}for(let o of[-1,1]){let c=o*Kr;t.box(3022657,c+o*3.079,ue-1.322,0,6.12,2.583,is),t.box(1380646,c+o*3.079,ue-.15,0,6.33,.29,is+.112),t.box(4797524,c+o*3.079,ue-.054,0,6.08,.099,is+.132);for(let u=0;u<9;u++){let f=c+o*(.51+u*.72);t.box(2300212,f,ue+.001,0,.032,.018,is),t.box(2628668,f,ue-.522,2.68,.691,.425,.031);for(let d of[-1,1])t.ball(7955305,f+.216*d,ue-.526,2.71,.041,.041,.03,null,6)}for(let u=0;u<6;u++){let f=c+o*(.692+u*1.13);for(let d of[-1,1]){let g=.011+d*.573;t.box(2628162,f,ue+.003,g,.536,.015,1.529,[0,-d*o*.6,0]),t.box(u%2===0?9194638:7422582,f,ue+.015,g,.307,.018,1.49,[0,-d*o*.6,0])}}for(let u=0;u<3;u++){let f=o>0?[12727404,16737636,16763207][u]:[3426962,3768017,3657950][u],d=[[1.54,.843],[3.193,.843],[2.318,1.498],[4.34,1.328],[2.184,2.469],[2.847,1.76],[1.104,1.898]];t.flat(f,d.map(([g,x])=>[c+o*(g+u*1.756-.636),ue-x]),.025,2.712+.031*u)}t.coat(1).box(o===1?15941524:5106175,c+o*3.111,ue-.183,2.721,6.209,.074,.061).coat(-.87),t.cyl(11845077,c,ue,.023,.118,is+.32,.118,[_t/2,0,0],18),t.cyl(2826559,c,ue,2.871,.084,.053,.079,[_t/2,0,0],14),t.coat(0);let l=[[o*(Kr+6.2),ue-.232],[o*(Kr+.15),ue-.232]];for(let u=0;u<=18;u++){let f=(1-u/18)*_t*.5;l.push([o*(un+(ue+.193)*Z(f)),ue-(ue+.193)*Wt(f)])}l.push([o*un,-3.779],[o*(Kr+6.2),-3.779]),t.flat(3481656,l,.057,2.561);for(let u=0;u<7;u++){let f=(.531+u*.208)*o,d=un*o+(ue+.323)*Z(f),g=ue-(ue+.323)*Wt(f);t.beam(2496822,[d,g,2.579],[d+o,.78*g-1.299,2.579],.084,.12)}for(let u=0;u<5;u++){let f=c+o*(.262+u*1.319);t.cyl(2236986,f,ue+.723,-2.361,.064,1.54),t.cyl(16762155,f,ue+.398,-2.361,.069,.342)}for(let u=0;u<2;u++)t.span(2234678,[c,ue+.827+u*.609,-2.361],[c+o*8.593,ue+.827+u*.609,-2.361],.086);let h=o===1?16733337:3390207;for(let u=0;u<3;u++){let f=(8.115+u*.581)*o;t.box(2693949,f,4.628,-3.036,.621,.723,.672),t.coat(1).cyl(h,f,4.641,-2.692,.219,.158,.232,[_t/2,0,0],12).coat(0),Re(s,_e,f,4.647,-2.458,2.246,2.168,h,.92)}}t.box(2628664,0,-1.526,.025,7.69,2.592,5.173),t.box(1381674,0,.79,-4.049,13.694,1.87,2.653),t.box(3680067,0,1.739,-4.051,13.75,.134,2.706),t.coat(1).box(10504948,0,1.648,-2.693,13.7,.043,.031).coat(0);for(let o=-4;o<=4;o++){if(!o)continue;let c=o*1.23;t.box(3025733,c,.842,-2.67,1.156,1.236,.068),t.cyl(920611,c,.833,-2.601,.474,.095,.474,[_t/2,0,0],16),t.cyl(3090241,c,.833,-2.547,.341,.059,.342,[_t/2,0,0],16),t.cyl(1184547,c,.833,-2.509,.164,.065,.165,[_t/2,0,0],16)}t.finish(s);let a=Di(ai(266,179,(o,c,l)=>{o.fillStyle="#150e27",o.fillRect(0,0,c,l),o.textAlign="center",o.font="152px Bang",o.fillStyle="#ffdc27",o.fillText("412",126,148)}));a.userData.stage=!0,Ti(s,a,1.364,.919,0,.918,-2.64)}var ue,un,Kr,ah,rh,Vf,is,Hf,Pn,xl,Gf=Ue(()=>{We();In();pl();sh();js();ue=3.314,un=2.84,Kr=ue+un,ah=un+ue*_t*.5,rh=1.339,Vf=13.07,is=5.31,Hf=["KICKFLIP!","FRONTSIDE 360!","BACKFLIP!","HEELFLIP 360!","RODEO FLIP!","STEEL CITY 720!"],Pn=(s,t)=>{Nt(s).textContent!==t&&(Nt(s).textContent=t)};xl=class{constructor(t){this.g=t,t.newSet("pipe"),t.chapter("end"),Nt("end").hidden=!1,a1(t.stage),this.cast=["foot","leo","mike","jasmine","don","raph","ace"].map((e,i)=>{let n=new Xe(t.stage,e,.914);n.offset=i*3.471;let r=(i-3)*1.697;return n.at(r,0,-3.097,-.068*r,1.813),n}),this.heroPivot=Se(t.stage),this.turn=Se(this.heroPivot,0,-rh+.376,0),this.board=dl(this.turn),this.board.scale.setScalar(.937),this.hero=new Xe(this.turn,"ninja",.988),this.hero.shadow.visible=!1,this.floor=Se(t.stage),this.shadow=Rn(this.floor,3.18,1.158),this.q=-1.516,this.dir=1,this.air=!1,this.p=0,this.height=3.063,this.buffer=0,this.count=this.chain=this.total=this.notice=0,this.rotate=0,this.kind=0,this.done=!1,Pn("points","0 PTS"),Pn("trick",""),Pn("combo",""),t.audio.fx("skate",.76)}startTrick(){let{g:t}=this;this.kind=this.count%Hf.length,this.done=!0,this.chain++,this.count++;let e=Yt(this.p-.5)<.139,i=(e?300:100)*Hi(this.chain,10);this.total+=i,Pn("points",this.total.toLocaleString("en-US")+" PTS"),Pn("trick",Hf[this.kind]),Pn("combo",(e?"PERFECT!  ":"")+"+"+i+"   \xD7"+this.chain),this.notice=1.43,this.rotate=this.p,t.audio.fx("spin",.78),e&&t.audio.fx("spark");let n=this.heroPivot.position;if(t.effects.burst(n,19,Js,3.59,"star",{g:5,y:.362,life:.62,size:.126}),e||this.chain%4===0){t.audio.sample("cheer",.286);for(let r of[-1,1])t.effects.burst(mt(r*6,3.489,0),23,Js,3.393,"confetti",{life:1.84,y:4.312,g:6.815,size:.106,x:-r*1.331})}}update(t,e){let{g:i,hero:n,board:r}=this,a=Qt(12.017,16.353/i.aspect);i.shot(0,3.806,a,.164,0,0,0,24.928),i.backdrop("club",{zoom:1,offset:0,pulse:.142+.091*Z(t*7.653),night:.54}),i.shade(1-lt(.001,.68,t)),this.notice=Qt(0,this.notice-e),this.notice||(Pn("trick",this.count===0||this.chain===0?"TAP IN THE AIR!":""),Pn("combo","")),i.input.trick?this.buffer=.198:this.buffer=Qt(0,this.buffer-e);let[o,c,l]=$r(this.q);if(!this.air){let p=jr(2*Vf*(ue+this.height-c));this.q+=e*p*this.dir,Yt(this.q)>=ah&&(this.air=!0,this.q=ah*this.dir,this.p=0,this.done=!1,this.flight=jr(8*this.height/Vf),i.audio.fx("skate",.79),i.audio.fx("jump",.339),i.effects.burst(mt(this.dir*Kr,ue,0),9,["#ffd554","#fffeae"],3.679,"spark",{life:.464,y:1.42})),[o,c,l]=$r(this.q)}let h=o-Z(l)*rh,u=c+Wt(l)*rh,f=l,d=0,g=0,x=this.dir*.326,m=0;if(this.floor.position.set(o,c,.252),this.floor.rotation.z=l,this.shadow.material.opacity=.686,this.air){this.p=Kt(this.p+e/this.flight);let p=this.p,M=4*p*(1-p);if(this.buffer&&!this.done&&p<.948&&(this.buffer=0,this.startTrick()),this.shadow.material.opacity=.64*(1-M),u+=this.height*M,h-=.317*M*this.dir,f=l*(1-M*.978),x*=Wt(_t*p),this.done){m=lt(this.rotate,1,p);let y=oe*m*this.dir;switch(this.kind){case 0:g=y;break;case 1:d=y;break;case 2:f+=y;break;case 3:d=y,g=-y;break;case 4:f-=y,d=y;break;case 5:d=y*2,g=y;break}i.at(t-t%.055)&&m<.9&&i.effects.burst(this.heroPivot.position,2,["#fff7ad","#ffca20","#d264ff"],.945,"star",{life:.452,size:.095,g:2})}this.p>=1&&(this.air=!1,this.dir=-this.dir,this.done||(this.chain=0,this.notice=0),this.height=3.063+.164*Hi(1,this.chain/4),i.audio.fx("land",.62),i.effects.burst(mt(o,c,.321),8,["#ffb744","#fff681"],2.56,"spark",{life:.308}))}this.air?this.landing=1:this.landing=Qt(0,(this.landing||0)-e*3.86),this.heroPivot.position.set(h,u,.214),this.heroPivot.rotation.set(0,d,f,"ZXY"),r.rotation.x=g,r.position.y=-.246*Yt(Z(g*.5)),n.ramp={trick:this.kind,air:this.air?4*this.p*(1-this.p):0,impact:Z(_t*(this.landing||0))},n.at(0,.019,0,x).pose(this.air?this.done?"trick":"tuck":Yt(this.q)>un+.682?"tuck":"skate",t,m,-.288+this.dir*.142);for(let[p,M]of this.cast.entries()){let y=.088*Qt(0,Z(p*4.909+t*6.874))**1.64;M.at(M.x,y,M.z,-.038*M.x+.043*h,1.813).pose((p+Math.floor(t*.566))%3?"cheer":"pump",t+p*1.148,0,.024*(h-M.x))}}}});function Wf(s){return s.point("hand-1",0,-.025,.069).lerp(s.point("hand1",0,-.025,.069),.5)}function o1(s){let t=[],e=new Me;for(let r of[-1,1]){let a=r*3.562,o=-3.661;e.box(3090763,a,.645,o,2.269,1.29,1.866),e.box(1183522,a,1.314,o,2.331,.154,1.936);for(let c=0;c<2;c++){let l=a-.535+c*1.07;e.cyl(1118245,l,.69,o+.945,.474,.077,.474,[_t/2,0,0],18),e.cyl(2696260,l,.69,o+1,.363,.059,.363,[_t/2,0,0],18),e.cyl(1184039,l,.69,o+1.025,.209,.077,.209,[_t/2,0,0],18)}e.coat(1).box(r===1?2347007:16725385,a,1.315,o+.989,2.28,.031,.044).coat(0)}e.finish(s.stage);let i=[["guest",-7.43,-3.16,"drink"],["foot",7.477,-4.74,"pump"],["skater",6.433,-5.361,"smoke"],["foot",-6.277,-4.534,"cheer"],["guest",8.002,-.298,"dance"],["foot",-9.525,-.805,"dance"]];for(let[r,a,o,c]of i){let l=new Xe(s.stage,r,.771,!1);if(l.offset=a*3,l.at(a,0,o,-$n(a)*.924),Math.abs(a)>6){let u=new Me;u.box(2300982,a,-.541,o,1.59,1.082,1.346),u.box(3551821,a,-.057,o,1.613,.115,1.388),u.box(591395,a,-.506,o+.698,1.409,.712,.012);for(let f=-1;f<2;f++)u.box(3748949,a+f*.402,-.51,o+.711,.261,.467,.039);u.coat(1).box(a>0?15545991:3759560,a,-.075,o+.702,1.602,.041,.021),u.finish(s.stage)}let h=null;if(c==="drink"||c==="smoke"){let u=new Me;c==="drink"?(u.cyl(15940931,0,-.023,0,.115,.357,.096),u.cyl(16709073,0,.144,0,.119,.064,.115)):(u.cyl(16773070,0,.01,.101,.018,.34,.02,[_t/2,0,0],6),u.coat(1).ball(16729124,0,.01,.27,.031)),h=u.finish(s.stage)}t.push({a:l,action:c,prop:h,x:a})}let n=["skater","foot"].map((r,a)=>{let o=new Xe(s.stage,r,.67,!1),c=dl(s.stage);return c.scale.setScalar(.689),{a:o,b:c}});return r=>{for(let{a,action:o,prop:c,x:l}of t){let h=r+l*13.15;a.pose(c&&Z(h*1.37)<0?"idle":o,h),c&&(c.position.copy(a.point("hand-1",0,.064,.143)),c.rotation.y=a.dir,o==="smoke"&&Math.floor(r*8)!==Math.floor(s.old*8)&&s.effects.burst(a.point("hand-1",0,.073,.4),1,["#b9d2ff"],.267,"smoke",{y:.82,g:-.01,size:.069,life:1.46}))}for(let[a,{a:o,b:c}]of n.entries()){let l=r*(a?.758:.904)+4.14*a,h=Z(l)*9.12,u=-7.05-a*.785,f=.27+lt(6.01,9.124,Yt(h))*1.25;c.position.set(h,f,u),c.rotation.z=.802*$n(h)*lt(6.005,9.124,Yt(h)),o.at(h,f+.009,u,Wt(l)>.005?.427:-.479).pose("skate",l),o.anchor.rotation.z=c.rotation.z}}}var _l,Xf=Ue(()=>{We();In();pl();sh();Gf();_l=class{constructor(t,e){this.g=t,this.story=e,this.air=!1,t.newSet("denEntry"),t.chapter("door"),t.hud(0),this.visitors=["ace","don","jordan"].map((i,n)=>new hn(t,i,1)),this.light=Re(t.stage,_e,0,1,-1.5,5.53,4.25,15626751,.815),t.audio.fx("engine",.46)}update(t){let e=this.g.t;this.g.part==="door"?this.outside(e):this.g.part==="party"?this.surprise(e):(this.pipe.update(e,t),this.air=this.pipe.air)}outside(t){let{g:e,visitors:i}=this,n=lt(.599,5.937,t),r=1.044+.519*n,a=Hi(.5-e.aspect/4.6/r,.22-(.272-.163*n)*e.aspect/2.3/r),o=10.773/r,c=o*e.aspect/2,l=(.22-a)*2.3*r*o;e.shot(0,o*.186,o,0,0,0,0,25),e.backdrop("hideout",{zoom:r,shift:a,offset:-.201+.186/r}),this.light.position.x=l*1.06,this.light.material.opacity=.512+.123*Z(7*t),e.shade(1-lt(0,.576,t)+lt(5.477,6.127,t),t<2?"#06051d":"#ffcbff");for(let[h,u]of i.entries()){let f=[.048,1.089,1.641][h],d=t-f,g=He(0,1.019,d),x=He(1.019,1.843,d),m=He(1.843,3.839,d),p=1.225+1.783*lt(.162,.937,m),M=l-6.789,y=ee(-c-2.55,M-2.486,g),v=y+2.486*x+6.789*m,A=-.965-h*.353,E=ee(A,0,m),I=ee(1,.609,m);u.visible(d>0&&m<1),u.actor.visible&&(u.actor.turn.scale.setScalar(I*(1-lt(.938,1,m))),u.actor.flash=lt(.903,.995,m),x<=0?(u.at(v,0,A,1,"ride",d,0,.031),u.actor.shadow.visible=!1):(u.b.at(y-.824*x-5.429*m,A+.618-.493*x,0,1,t,.034,!1,.42),u.b.visible(m<.42),u.actor.shadow.visible=!0,u.actor.at(v,(1-x)*.614+1.565*Z(x*_t),0,p,E).pose(x<1?"leap":"run",d,x)),e.at(f+1.028)&&e.audio.fx("jump",.67),e.at(f+1.833)&&e.audio.fx("land",.61),e.at(f+3.719)&&(this.light.material.opacity=1,e.effects.burst(mt(l,.642,.344),16,["#ff9efe","#fff6b1","#854eff"],2.57,"star",{life:.581,size:.139,g:3.36})))}t>6.161&&this.inside()}inside(){let t=this.g;t.newSet("club"),t.chapter("party"),t.hud(0),t.audio.music("skate",.857),this.cake=kf(t.stage,.541,.431),this.sign=zf(t.stage),this.gift=Bf(t.stage),this.chorus=o1(t),this.cast={};for(let[e,i]of Object.entries({J:"jordan",N:"ninja",A:"jasmine",D:"don",L:"leo",R:"raph",M:"mike",F:"ace"})){let n=new Xe(t.stage,i,i==="jasmine"?1:i==="ninja"?1.073:.948,!0,["M","R","L"].includes(e));n.offset=Object.keys(this.cast).length*1.733,this.cast[e]=n}this.gift.visible=this.cast.N.visible=!1,this.random=ri(267),this.charm=Re(t.stage,_e,0,0,0,.965,.925,16768591,.91),this.sign.visible=!1}surprise(t){let{g:e,cast:i,sign:n,gift:r}=this,{J:a,N:o,A:c,D:l,F:h,L:u,M:f,R:d}=i,g=e.audio,x=e.effects,m=He(.134,3.176,t),p=He(.548,3.752,t),M=He(4.348,5.507,t),y=lt(4.615,5.292,t),v=lt(4.846,5.408,t),A=t>9.212&&t<10.993,E=He(10.461,11.229,t),I=He(10.834,11.956,t),P=lt(13.882,15.345,t),w=t>=14.616,S=t>15.427&&t<17.907,R=lt(8.279,9.393,t)*(1-lt(10.362,11.132,t)),D=lt(11.241,12.706,t),z=lt(2.669,4.549,t),Y=Qt(8.652,14.085/e.aspect),X=-1.286*(1-z)+R*2.63-D*(2.675+.259*Z(_t*P)),G=ee(Y+1.609*(1-z),6.328,R);G=ee(G,5.973+.432*Z(P*_t),D);let ot=ee(ee(2.454,3.146,z),1.69,Qt(D,R));e.shot(X,ot,G,.142-.051*D,0,.082*R-.117*D,-.035*Z(_t*P),19-R*4-D*6),e.backdrop("club",{zoom:1+.125*z+.314*Qt(D,R),shift:.034*X*z,offset:-.048*z-.078*Qt(D,R),pulse:.145+.111*Z(9*t)+.23*Z(P*_t),night:.164}),e.shade(1-lt(.002,.689,t)+lt(17.932,18.677,t),t<2?"#ffcbff":"#07031f"),this.chorus(t),this.cake.obj.scale.setScalar(1+.064*Z(v*_t)),this.cake.update(t,M),n.visible=v>.002,n.scale.setScalar(v*(1+.15*Z(v*_t))),n.rotation.z=.052*Z(2.78*t);let j=lt(8.109,8.973,t);n.position.y=5.527+.35*Z(v*_t)+.053*Wt(t*3)+j*4.75,j>=1&&(n.visible=!1);let gt=t>4.712,wt=-3.884-(1-m)*(e.aspect*Y*.67+1.616)+.517*D,Tt=.911,Ht=m<1,Bt=t>=11.737&&P<.395,ne=Ht?"run":Bt?"hold":P>.01&&P<.95?"cheer":S?"win":t>4.866&&t<6.836?"surprise":"idle",ie=w?o:a,V=1.105-.67*lt(4.128,5.528,t)+.42*lt(8.847,11.726,t)-.785*D+P*_t*6;a.visible=!w,o.visible=w;let $=.463*Z(_t*P);ie.at(wt,$,Tt,V).pose(ne,t,P,Ht?-.108:D?.051:.241,S),l.at(-5.534-(1-p)*Y*e.aspect*.601,0,-.373,1.097-.721*lt(4.188,5.185,t)).pose(p<1?"run":gt?"pump":"idle",t+.462,0,.316);let ut=lt(3.343,4.011,t)*(1-lt(4.581,5.039,t));c.at(-1.754+ut*.196,.019,.151,-.468+1.276*lt(3.243,4.076,t)*(1-y)).pose(t<3.59?"idle":t<4.768?"show":D>.1?"pump":"cheer",t-.363,M),u.at(5.068,0,-.191,-.624).pose(gt?"cheer":"idle",t+.674,0,-.269),f.at(-3.561,0,-3.788,.39,1.379).pose(gt?"pump":"idle",t+.453),d.at(3.571,0,-3.731,-.43,1.376).pose(gt?"cheer":"idle",t+1.282),h.at(2.904-ut*.237,0,.373,-.807+.427*R).pose(E>0&&E<1?"throw":t<3.65?"idle":t<4.8?"show":t>8.49&&t<10.45?"hold":"pump",t,E,-.136,A);let St=lt(3.713,4.227,t)*(1-lt(4.362,4.692,t));if(c.reach(1,mt(-.802,1.851+M*3.311,.905),St),h.reach(-1,mt(1.823,1.764+M*3.524,.911),St),this.charm.visible=t<4.459,this.charm.visible&&this.charm.position.copy(h.point("hand-1",0,0,.145)),e.at(4.396)&&g.fx("strike"),e.at(4.863)){g.sample("cheer",.693),g.fx("spark"),x.flash=.334,x.burst(mt(.549,3.01,1.292),15,["#ffe58a","#fffac2"],4.313,"star",{g:6,life:1.322,size:.136});for(let At of[-1,1])x.burst(mt(At*5.416,1.419,.963),54,Js,4.14,"confetti",{life:3.59,size:.109,y:6.39,g:6.47,x:-At*2.196})}if(t>4.953&&t<9.066&&e.at(t-t%.103)&&x.burst(mt(.54,2.811,.898),1,["#ffed4e","#fff1bf"],1.144,"star",{y:.43,g:.55,life:.753,size:.128}),A?e.talk("ace","Take this!","gift"):S?e.talk("ninja","Cowabunga!","win"):e.talk(null,null),r.visible=t>=8.514&&P<.501,r.visible){let At=h.point("hand-1",0,.112,.185),zt=Wf(a);zt.y+=.073,E<=0&&(At=Wf(h)),!this.from&&I>0&&(this.from=At.clone()),I>0&&I<1?(r.position.copy(this.from).lerp(mt(-3.045,1.78,1.608).lerp(zt,lt(.857,1,I)),I),r.position.y+=2.091*Z(_t*I),e.at(t-t%.033)&&x.burst(r.position,1,["#fbc520","#ff9fff"],1.159,"star",{g:3,size:.088})):r.position.copy(I>0?zt:At),r.rotation.y=I*oe+P*_t*6,r.rotation.z=I*oe,r.scale.setScalar(lt(8.514,8.871,t)*(1-lt(.083,.46,P)))}e.at(10.834)&&g.fx("strike"),e.at(11.968)&&(g.fx("land"),x.ring(r.position,"#ffec53",.946,.297)),e.at(13.864)&&g.fx("spin"),P>0&&P<1&&e.at(t-t%.064)&&x.burst(mt(wt+1.243*Z(P*oe*2),.65+2.527*P,Tt+.406),4,["#bb83ff","#fee242","#ffe6ff"],1.623,"star",{life:.489,g:2.9,size:.139}),e.at(14.618)&&(g.fx("spark"),x.flash=.608,x.ring(mt(wt,1.536,Tt),"#ffef72",3,.669),x.burst(mt(wt,1.535,Tt),43,Js,6.548,"confetti",{size:.143,g:6.382,life:1.548})),e.at(15.821)&&g.sample("cheer",.335),t>18.727&&(this.pipe=new xl(e))}}});var vl,l1,qf=Ue(()=>{We();In();Kc();Nf();Xf();js();vl=class{constructor(t){this.g=t}title(){let t=this.g;t.newSet("title"),t.chapter("title"),t.hp=[16,16],t.score=[0,0],t.audio.music(null,.26),Nt("title").hidden=!1,this.river=this.party=null,t.shot(0,1.7,8),this.run=0,this.jump=0,this.atk=0}begin(){let t=this.g;t.newSet("card"),t.chapter("card"),t.input.reset(),t.audio.fx("start"),Nt("card").hidden=!1,this.sil=new Xe(t.stage,"foot",1.013).color(8063187).ghost()}enterBridge(){let t=this.g;t.newSet("bridge"),t.chapter("bridge"),Pf(t.stage),this.portal=new Zs(t.stage),this.J=new Xe(t.stage,"jordan"),this.D=new Xe(t.stage,"don",.97),this.F=new Xe(t.stage,"ace",.97),this.D.offset=2,this.F.offset=.452,this.glint=Re(t.stage,_e,0,0,0,1.4,1.4,16767798,1),this.glint.visible=!1,this.portal.group.visible=!1,this.D.visible=this.F.visible=!1,t.audio.music("city",.865),this.jx=0,this.jz=0,this.dx=0,this.dy=0,this.cx=0,this.followTime=0}enterRiver(){this.river=new ml(this.g,this),this.portal=this.J=this.D=this.F=this.sil=this.glint=null}arrive(){this.party=new _l(this.g,this)}update(t){let e=this.g,i=e.t;switch(e.part){case"title":e.backdrop("steel",{shift:.035*Z(i*.123),span:2.145,horizon:.243,offset:.017,night:.362}),e.shade(1-lt(0,.526,i));break;case"card":{e.shot(0,3.782,8.316,0),e.backdrop("black"),e.shade(1-lt(0,.169,i)+lt(3.94,4.36,i),"#000000");let r=-.452+.234*i;this.sil.at(r,0,-.74,1.49).pose("walk",i+.131),Nt("card").style.setProperty("--on",i>1.04?1:0),e.at(.354)&&e.audio.sample("card",.88),i>4.36&&this.enterBridge();break}case"bridge":this.walk(i,t);break;case"follow":this.follow(i,t);break;case"rift":this.rift(i,t);break;case"through":this.through(i,t);break;case"arrival":case"river":case"dock":this.river.update(t);break;case"door":case"party":case"end":this.party.update(t);break}}city(t,e=1.68,i=7.85,n=.154,r=0,a=0){let o=this.g;o.shot(t,e,i,n,r,a),o.backdrop("steel",{shift:t*.0123+a*.095,span:1.493+Qt(0,8-i)*.094,horizon:.434+Hi(0,(e-1.7)*.051),offset:-.126})}walk(t){let e=this.g,i=e.audio,n=this.J,r=this.D,a=this.F,o=7.04,c=13.72,l=Kt(t/o),h=t-o,u=Kt(h/.53),f=He(9.662,10.93,t),d=c*l,g=.049+.125*Z(t*.958);this.jx=d-ee(0,.334,mi(u)),this.jz=t>o?.091:g,this.dx=this.jx+1.63;let x=lt(7.443,9.873,t),m=1-lt(.001,4.54,t);if(this.cx=d+.666+.9*Z(l*_t)-.626*Z(u*_t),this.city(this.cx,1.528+.876*m-.159*x,7.828+1.469*m-1.824*x,.113+.092*m+.038*x,0,-.11*m-.054*x),e.shade(1-lt(0,.789,t),"#010114"),n.at(this.jx,h>0?.49*Z(u*_t):0,this.jz,ee(1.002,.636,x)+.149*Z(l*_t)),t<o?(n.pose("walk",t*.909,0,.774*lt(1.42,2.9,t)*(1-lt(4.04,5.63,t))-.299),Math.floor(t*1.854)!==Math.floor(e.old*1.854)&&i.fx("step",.63)):(n.flash=h<1.75&&h>.195&&Z(h*20)>0?.714:0,n.pose(h<.53?"fall":t<9.662?"down":f<1?"rise":"idle",t,h<.53?u:f,.159)),t>5.82&&h<1.16?(a.visible=!0,a.at(c+h*10.66,.033,.38,1.242).pose("run",t*1.473),e.at(6.14)&&i.fx("strike",.58)):a.visible=!1,e.at(o)&&(e.hp[0]=13,e.effects.val(mt(c-.13,1.62,.3)),e.effects.pop(mt(c-.388,2.45,.56),"WHAM!","#ffde34",.821,1.414),e.shake=.185),e.at(7.521)&&i.fx("land"),t>7.723){let p=1-lt(7.72,9.172,t),M=lt(9.1,9.726,t);if(r.visible=!0,r.at(this.dx-p*12.6-.583*M*(1-mi(f)),.01,-.299-.315*p,ee(1.213,-.793,lt(8.874,9.199,t))),p>.014?r.pose("run",t*1.43):t<10.94?r.pose("lift",t,1-M+f,-.143):r.pose(t>11.353?"talk":"idle",t,0,-.146,t>11.366&&t<15.259),t>9.193&&t<10.845){let y=lt(9.255,9.672,t)*(1-lt(10.553,10.814,t)),v=n.point("arm1").lerp(r.point("arm-1"),.526).add(mt(0,.022+.165*Z(_t*f),.294));n.reach(1,v,y),r.reach(-1,v,y)}e.at(10.73)&&(i.fx("spark"),e.hp[0]=16,e.effects.burst(mt(this.jx,1.41,.097),9,["#fff1ad","#ffbf16"],1.81,"star",{g:1,y:1.98,size:.086}))}t>11.24&&e.hud(2),t>11.368&&e.talk("don","Hey dude! The Clan stole the CROWN JEWELS. We need your help!","help"),t>15.942&&(e.chapter("follow"),e.controls(2),i.fx("go"),this.dx=this.jx+1.63,this.camX=this.cx,this.facing=1.065,this.jump=0,this.atk=0,this.walktime=0)}follow(t,e){let i=this.g,n=i.input,r=i.audio,a=n.x,o=n.z,c=Qt(1,Math.hypot(a,o));this.dx=Math.min(31.567,this.dx+5.958*e),this.jx=Kt(this.jx+a*5.85*e/c,12.5,29.82),this.jz=Kt(this.jz+o*3.414*e/c,-1.22,1.19);let l=lt(26.8,29.81,this.jx);this.jz=ee(this.jz,.12,l);let h=lt(0,.674,t);this.camX=ee(14.361,this.jx+1.641+2.012*l,h),this.city(this.camX,1.421+.33*h,6.02+1.983*h+l*(Qt(8.25,12.3/i.aspect)-8),.161),this.D.at(this.dx,0,-.48,1.142).pose(this.dx<31.55?"run":"idle",t,0,-.2),this.portal.at(36.924,0,-.4,i.time,1),this.F.visible=!0,this.F.at(35.68,0,.113,-1.015).pose("idle",t),this.playerMotion(a,o,e),Nt("go").hidden=a>.16||l>.67,i.hint(t>2.9&&this.jx<14.6?"Move right to follow Don":""),this.jx>=29.819&&(i.chapter("rift"),this.J.at(29.82,0,.12,1.12),this.jump=this.atk=0,r.fx("rift",.353))}playerMotion(t,e,i){let n=this.g,r=n.t,a=n.input,o=n.audio,c=this.J,l=Yt(t)+Yt(e)>.116;a.jump&&!this.jump&&(this.jump=.001,o.fx("jump")),a.attack&&!this.atk&&(this.atk=.001,o.fx("strike")),this.jump=this.jump>0&&this.jump<=.704?this.jump+i:0,this.atk=this.atk>0&&this.atk<=.347?this.atk+i:0,Yt(t)>.15&&(this.facing=l1(t)*1.111),this.walktime+=i*Hi(1.154,Math.hypot(t,e)*1.231);let h=Kt(this.jump/.704);c.at(this.jx,4*h*(1-h)*1.199,this.jz,this.facing-.171*e),this.jump?c.pose("jump",n.time,h):this.atk?c.pose("punch",n.time,this.atk/.347):c.pose(l?"run":"idle",l?this.walktime:r,0,-.183),this.jump>.7&&this.jump-i<.7&&o.fx("land",.548),l&&!this.jump&&Math.floor(r*3.47)!==Math.floor(n.old*3.47)&&o.fx("step",.574)}rift(t){let{J:e,D:i,F:n,portal:r,glint:a}=this,o=this.g,c=o.audio,l=He(2.37,3.24,t),h=He(6.812,7.697,t),u=lt(.333,1.096,t)*(1-lt(2.156,3.27,t));if(this.city(33.48+.705*u,1.797,Qt((11.91+1.16*u)/o.aspect,8.255-1.24*u),.138),r.at(36.924,0,-.4,o.time),e.at(29.82,0,.12,1.171).pose("idle",t,0,-.176),n.visible=l<1,n.visible){if(n.at(35.67+l*1.347,.127*l+1.477*Z(l*_t)+.758*l,.11-l*.559,-.8+2.17*lt(2.003,2.52,t)),n.turn.scale.setScalar(.97*(1-lt(.46,1,l))),n.pose(l?"jump":t>.379?"show":"idle",t,l),a.visible=t>.42&&l<.85,a.visible){a.position.copy(n.point("hand-1",0,-.054,.068));let f=.966+.373*Z(t*16);a.scale.set(f,f,1),t<2.12&&Math.floor(18*t)!==Math.floor(18*o.old)&&o.effects.burst(a.position,1,["#ffea5b","#ffffff"],.906,"star",{g:1.141,y:.292,size:.144})}}else a.visible=!1;if(o.at(.48)&&c.fx("spark"),o.at(2.359)&&c.fx("jump"),(o.at(3.088)||o.at(7.498))&&(c.fx("warp"),o.effects.flash=.354,o.effects.ring(mt(36.85,2.145,-.18),"#b6ecff",2.73,.58)),t>3.32&&t<6.563?o.talk("don","After him dude! Cowabunga!","go"):o.talk(null,null),i.visible=h<1,i.visible){let f=He(6.348,6.82,t),d=t>=3.32&&t<6.39;i.at(31.564+f*2.76+h*2.618,1.457*Z(h*_t)+h*.906,-.48,1.109-2.062*lt(3.1,3.42,t)*(1-lt(6.026,6.343,t))),i.turn.scale.setScalar(.97*(1-lt(.442,1,h))),i.pose(h?"jump":f?"run":d?"talk":"idle",t,h,-.107,d)}o.at(6.81)&&c.fx("jump"),t>7.89&&(o.chapter("through"),o.controls(1),c.fx("go"),this.facing=1.103,this.jump=0,this.atk=0,this.launch=0)}through(t,e){let i=this.g,n=Qt(0,i.input.x),r=this.J;this.launch||(this.jx=Math.min(34.07,this.jx+n*5.954*e),this.playerMotion(n,0,e),this.jx>=34.07&&(this.launch=.001,i.audio.fx("jump"),i.controls(0)));let a=Kt(this.launch/.87);this.launch&&(this.launch+=e,r.at(34.07+2.93*a,1.651*Z(a*_t)+a*.87,.1-.511*a,1.187).pose("leap",t,a),r.turn.scale.setScalar(Qt(1e-4,1-lt(.458,1,a))),this.launch-e<.61&&this.launch>=.61&&(i.audio.fx("warp"),i.audio.music(null,.33))),this.portal.at(36.924,0,-.4,i.time,1+1.985*lt(.51,1,a)),Nt("go").hidden=n>.17||!!this.launch,i.hint(t>2.43&&this.jx<30.34?"Move right into the portal":""),this.city(33.48+1.242*lt(29.82,34.07,this.jx)+2.107*mi(a),1.797+.41*a,Qt(8.255,12.3/i.aspect)-2.75*mi(a),.138),i.shade(lt(.571,1,a),"#b8fcff"),this.launch>1.047&&this.enterRiver()}},l1=s=>s<0?-1:1});var yl,Yf=Ue(()=>{We();js();yl=class{constructor(t){this.g=t,this.el=Nt("fx"),this.ctx=this.el.getContext("2d"),this.clear(),this.rng=ri(5420)}resize(){this.dpi=Math.min(devicePixelRatio,2,1430/this.g.width),this.el.width=Math.round(this.g.width*this.dpi),this.el.height=Math.round(this.g.height*this.dpi),this.ctx.setTransform(this.dpi,0,0,this.dpi,0,0)}clear(){this.particles=[],this.words=[],this.rings=[],this.trails=[],this.flash=0,this.speed=0}tick(t){for(let e of this.particles)e.t+=t,!(e.t>e.life)&&(e.v.y-=e.g*t,e.pos.addScaledVector(e.v,t),e.type==="confetti"&&(e.pos.x+=.78*t*Z(e.t*6+e.spin)));this.particles=this.particles.filter(e=>e.t<e.life);for(let e of[this.words,this.rings,this.trails])for(let i of e)i.t+=t;this.words=this.words.filter(e=>e.t<e.life),this.rings=this.rings.filter(e=>e.t<e.life),this.trails=this.trails.filter(e=>e.t<e.life),this.flash=Math.max(0,this.flash-t*3.58)}burst(t,e=22,i=["#ffda34","#ff6422","#fffae8"],n=4,r="spark",a={}){let o=this.rng;for(let c=0;c<e&&this.particles.length<280;c++){let l=o()*oe,h=n*(.21+o()*.98),u=(a.life||.47)*(.54+o()*.75);this.particles.push({pos:t.clone(),v:mt(Wt(l)*h+(a.x||0),Z(l)*h+(a.y??.84),n*(o()-.5)),color:i[c%i.length],t:0,life:u,type:r,spin:o()*oe,size:(a.size||.067)*(.41+o()),g:a.g??10})}}pop(t,e,i="#ffe72e",n=.72,r=1){this.words.push({pos:t.clone(),text:e,c:i,life:n,t:0,scale:r})}ring(t,e="#fff7b6",i=1.62,n=.386){this.rings.push({pos:t.clone(),c:e,r:i,t:0,life:n})}trace(t,e,i=1,n=1){this.trails.push({pos:t.clone(),wide:i,c:e,dir:n,t:0,life:.22})}val(t,e="punch"){this.g.shake=e==="bot"?.13:.086,this.g.audio.fx(e==="bot"?"bot":"hit"),this.ring(t),this.burst(t,20,["#ffc324","#fffdd9","#fc6841"],6,"spark",{g:12}),this.burst(t,5,["#fffac2","#ffee22"],4,"star",{life:.518,size:.116})}draw(){let t=this.g,e=this.ctx,i=t.width,n=t.height,r=t.time,a=n/t.frame;if(e.clearRect(0,0,i,n),t.part==="title"){for(let c=0;c<51;c++){let l=(.16+c*.618+r*.024)%1*i,h=n*(1-(c*.477+r*.052)%1),u=n*(.0015+c%5*66e-5);e.globalAlpha=.24+.75*(.5+.5*Z(r*2.4+c*13.6)),e.fillStyle=c%4?"#ffaf5a":"#fffdec",e.fillRect(l,h,u,u*1.38)}let o=r%5*.9;o<1&&(e.strokeStyle="#ffeeaf",e.lineWidth=1.7,e.globalAlpha=Z(o*_t),e.beginPath(),e.moveTo(i*(1-.46*o),n*(.04+o*.3)),e.lineTo(i*(1.069-.46*o),n*(-.005+o*.3)),e.stroke()),e.globalAlpha=1}if(this.speed>0){e.lineCap="round";for(let o=0;o<35;o++){let c=i*(1.1-(o*.8927+r*(.65+o%5*.377))%1*1.6),l=(o%2?.74:.016)+.24*(o*1.756%1);e.globalAlpha=(.1+.076*(o%4))*this.speed,e.strokeStyle=o%3?"#9dddff":"#ffc7ed",e.lineWidth=n*(.001+.001*(o%3)),e.beginPath(),e.moveTo(c,l*n),e.lineTo(c+i*.098*(1+o%3),l*n),e.stroke()}e.globalAlpha=1}for(let o of this.trails){let[c,l]=t.project(o.pos),h=o.t/o.life;e.globalAlpha=(1-h)*.74,e.fillStyle=o.c,e.beginPath(),e.moveTo(c,l),e.lineTo(c-a*(.6+h*3.6)*o.dir,l+a*.083),e.lineTo(c-a*.43*o.dir,l+a*o.wide*.066),e.fill()}for(let o of this.particles){let[c,l]=t.project(o.pos),h=o.t/o.life,u=o.size*a*(1-.58*h);if(!(c<0||c>i||l<0||l>n)){if(e.globalAlpha=1-lt(.56,1,h),e.fillStyle=o.color,e.strokeStyle=o.color,o.type==="spark"||o.type==="jet"){e.lineWidth=Math.max(.74,u*.497),e.beginPath(),e.moveTo(c,l),e.lineTo(c-a*o.v.x*.064,l+a*o.v.y*.064),e.stroke();continue}if(e.save(),e.translate(c,l),e.rotate(o.spin+o.t*7.58),o.type==="confetti"&&e.fillRect(-u,-.58*u,2*u,1.28*u*Wt(o.spin+o.t*10)),o.type==="star"){e.beginPath();for(let f=0;f<8;f++){let d=f*oe/8,g=f%2?.301:1.438;e.lineTo(g*u*Wt(d),g*u*Z(d))}e.closePath(),e.fill()}o.type==="smoke"&&(e.globalAlpha*=.154,e.beginPath(),e.arc(0,0,u*(1+4*h),0,oe),e.fill()),e.restore()}}for(let o of this.rings){let[c,l]=t.project(o.pos),h=o.t/o.life;e.globalAlpha=(1-h)**1.6,e.strokeStyle=o.c,e.lineWidth=1+a*.063*(1-h),e.beginPath(),e.arc(c,l,a*o.r*(.11+.89*h**.654),0,oe),e.stroke()}e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";for(let o of this.words){let[c,l]=t.project(o.pos),h=o.t/o.life,u=o.scale*n*.081*(1+.38*Z(h*3*_t)*Math.max(0,1-1.68*h));e.save(),e.globalAlpha=1-lt(.62,1,h),e.translate(Kt(c,n*.19,i-n*.19),Kt(l-h*n*.121,.195*n,.84*n)),e.rotate(-.133),e.fillStyle=o.c,e.strokeStyle="#190d2a",e.lineWidth=u*.169,e.font=u+"px Bang",e.strokeText(o.text,0,0),e.fillText(o.text,0,0),e.restore()}e.globalAlpha=1,this.flash>0&&(e.fillStyle="rgba(223,251,255,"+this.flash+")",e.fillRect(0,0,i,n))}}});var u1=$f(()=>{Pi();We();In();Cf();qc();rl();If();js();qf();Yf();var c1={don:"Donatello",jordan:"Jordan",foot:"Foot Soldier",ace:"Foot Soldier",jasmine:"Jasmine",ninja:"Jordan"},h1={don:"#bd83ff",jordan:"#ffda2b",foot:"#ff7bc5",ace:"#ff7bc5",jasmine:"#ffd2bd",ninja:"#ffda2b"},Wi=(s,t)=>{s.hidden!==t&&(s.hidden=t)},bl=(s,t)=>{s.textContent!==t&&(s.textContent=t)},oh=class{constructor(){this.scene=new Ps,this.camera=new Ze(32,1,.05,150),this.renderer=new Qo({canvas:Nt("world"),antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(591142),this.bg=new ll(this.scene),this.stage=Se(this.scene),this.audio=new cl,this.effects=new yl(this),this.part="boot",this.time=0,this.shake=0,this.pads=0,this.input=new hl(this),this.ram=new Map,this.faces={},this.ready=!1,this.players=[Nt("hp1"),Nt("hp2")].map(t=>{let e=t.querySelector(".bar");return{panel:t,score:t.querySelector("small"),bars:Array.from({length:16},()=>e.appendChild(document.createElement("i")))}}),this.story=new vl(this),this.scale=1,this.slow=0,this.manual=!1,this.raf=this.raf.bind(this),this.resize=()=>this.fit(),addEventListener("resize",this.resize),window.visualViewport?.addEventListener("resize",this.resize),document.addEventListener("visibilitychange",()=>this.fit()),Nt("world").addEventListener("webglcontextlost",t=>{t.preventDefault(),this.paused=!0,lh("The graphics paused. Reload to start over.")}),Nt("world").addEventListener("webglcontextrestored",()=>{Nt("failure").hidden=!0,this.fit()}),this.fit()}fit(){let t=Math.round(window.visualViewport?.width||innerWidth),e=Math.round(window.visualViewport?.height||innerHeight),i=t<e;this.paused=i||document.hidden,this.paused&&this.input.reset(),this.audio.pause(this.paused),Nt("rotate").hidden=!i,this.last=performance.now();let n=Math.min(t,Math.round(e*20/9)),r=Math.min(e,Math.round(t*.75));this.width=n,this.height=r,this.aspect=n/r,Object.assign(Nt("stage").style,{width:n+"px",height:r+"px",top:Math.round((e-r)/2)+"px",left:Math.round((t-n)/2)+"px"}),Nt("stage").style.setProperty("--h",r/100+"px"),Nt("stage").style.setProperty("--w",n/100+"px"),this.setPixels(),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix(),this.effects.resize()}setPixels(){this.ratio=Math.min(window.devicePixelRatio||1,2.6,Math.sqrt(19e5/(this.width*this.height)))*this.scale,this.renderer.setSize(Math.max(1,Math.round(this.width*this.ratio)),Math.max(1,Math.round(this.height*this.ratio)),!1)}async boot(){await Promise.all([...["jordan","ninja","shell","jasmine"].map(bf),this.bg.ready,Nt("mark").decode(),...["40px Bang","40px Pixel","italic 800 40px Barlow","40px Round"].map(t=>document.fonts.load(t))]),this.portraits(),this.hp=[16,16],this.score=[0,0],this.story.title(),this.tick(.001),this.draw(),this.ready=!0,Nt("startload").hidden=!0,this.last=performance.now(),requestAnimationFrame(this.raf)}portraits(){let t=new Ps,e=new Bs(-.622,.622,.622,-.622,.05,10);this.renderer.setClearColor(0,0),this.renderer.setSize(220,220,!1);let i=new bi(220,220,{samples:0});this.renderer.setRenderTarget(i);let n=new Uint8Array(48400*4);for(let r of["jordan","don","ace","ninja","jasmine"]){let a=new Xe(t,r);a.at(0,0,0,r==="don"?-.36:.31),a.pose("idle",1.97);let o=a.point("head",...mt(...a.def.info.focus).multiplyScalar(a.size).sub(a.def.byKey.head.at).toArray()),c=a.size*a.def.info.face*.5;e.left=e.bottom=-c,e.right=e.top=c,e.updateProjectionMatrix(),e.position.set(o.x,o.y+.038,5),e.lookAt(o),this.renderer.render(t,e),this.renderer.setRenderTarget(null),this.renderer.readRenderTargetPixels(i,0,0,220,220,n);let l=document.createElement("canvas");l.width=l.height=220;let h=l.getContext("2d"),u=h.createImageData(220,220);for(let f=0;f<220;f++)u.data.set(n.subarray(f*880,(f+1)*880),(219-f)*880);h.putImageData(u,0,0),this.faces[r]=l,this.renderer.setRenderTarget(i),t.remove(a.group),Xc(a.group)}i.dispose(),this.renderer.setRenderTarget(null),this.renderer.setClearColor(591142,1),this.faces.foot=this.faces.ace,this.avatar("jordan",Nt("hp1")),this.avatar("don",Nt("hp2")),this.setPixels()}avatar(t,e){let i=e.querySelector("canvas"),n=i.getContext("2d");n.clearRect(0,0,160,160),n.drawImage(this.faces[t],0,0,160,160)}newSet(t){this.setName!==t&&(Xc(this.stage),this.setName=t,this.effects.clear(),this.shake=0)}chapter(t){this.part=t,Nt("stage").dataset.scene=t;for(let e of["title","card","end","dialog","go","hint","banner","meter"])Wi(Nt(e),!0);this.t=0,this.old=-.1,this.dialogue=null,this.controls(0),this.shade(0),this.effects.flash=0,this.hud(t==="card"||t==="bridge"?1:t==="title"||t==="end"?0:2)}controls(t){this.pads!==t&&this.input.reset(),this.pads=t,Wi(Nt("controls"),!t),Wi(Nt("jump"),t!==2),Wi(Nt("attack"),t!==2)}hud(t){Wi(Nt("hud"),!t),Wi(Nt("sound"),t===0&&this.part==="title"),Wi(Nt("hp2"),t<2)}health(){for(let t=0;t<2;t++){let e=this.players[t];bl(e.score,String(this.score[t])),e.last!==this.hp[t]&&(e.bars.forEach((i,n)=>i.classList.toggle("empty",n>=this.hp[t])),e.last=this.hp[t])}}talk(t,e,i){let n=Nt("dialog");this.dialogue!==e&&(this.dialogue=e,Wi(n,!e),e&&(this.avatar(t,n),n.style.setProperty("--accent",h1[t]),n.querySelector("h2").textContent=c1[t],n.querySelector("p").innerHTML=e.replace("CROWN JEWELS","<b>CROWN JEWELS</b>"),n.classList.toggle("single",e.length<29),i&&(df(t,i),this.audio.sample(i,.88))))}hint(t=""){Wi(Nt("hint"),!t),bl(Nt("hint"),t)}banner(t="",e=""){Wi(Nt("banner"),!t),bl(Nt("banner").querySelector("small"),e),bl(Nt("banner").querySelector("b"),t)}shade(t,e="#040218"){let i=Nt("shade");i.style.opacity=Kt(t),this.shadeColor!==e&&(i.style.backgroundColor=e,this.shadeColor=e)}shot(t,e,i,n=.157,r=0,a=0,o=0,c=13){let l=this.camera,h=Math.max(i,5.38);this.frame=h,l.fov=2*Math.atan(h/(2*c))*180/_t,l.position.set(t+c*Z(a)*Wt(n),e+c*Z(n),r+c*Wt(a)*Wt(n)),l.lookAt(t,e,r),l.rotateZ(o),this.shake>0&&(l.position.x+=Z(this.time*173.54)*this.shake,l.position.y+=Wt(this.time*154.11)*this.shake),l.updateProjectionMatrix(),l.updateMatrixWorld(),this.focus=t}backdrop(t,e){this.bg.set(t,this.aspect,e)}project(t){let e=t.clone().project(this.camera);return[(e.x+1)*this.width/2,(1-e.y)*this.height/2]}start(){this.part!=="title"||this.paused||!this.ready||(this.audio.unlock(),this.story.begin(),this.story.update(0))}resetGame(){this.part==="end"&&(this.input.reset(),this.audio.fx("start"),this.story.title(),this.story.update(0))}at(t){return this.old<t&&this.t>=t}tick(t){this.old=this.t,this.t+=t,this.time+=t,Ge.tim.value=this.time,this.shake=Math.max(0,this.shake-t*.84);let e=this.part;this.effects.tick(t),this.story.update(t),this.input.drain(),e!==this.part&&this.story.update(0),this.health()}draw(){this.renderer.render(this.scene,this.camera),this.effects.draw()}raf(t){requestAnimationFrame(this.raf);let e=(t-this.last)*.001;if(this.last=t,this.paused||this.manual||e<.001)return;e>.036&&e<.18?this.slow++:e<.027&&(this.slow=Math.max(0,this.slow-1)),this.slow>36&&this.scale>.73&&(this.slow=0,this.scale*=.85,this.setPixels()),e=Math.min(.091,e);let i=Math.ceil(e*60);for(let n=0;n<i;n++)this.tick(e/i);this.draw()}};function lh(s){Nt("startload").hidden=!0,Nt("failure").hidden=!1,Nt("failure").querySelector("p").textContent=s}try{new oh().boot().catch(t=>{console.error(t),lh("The game could not finish loading. Check your connection and reload.")})}catch(s){console.error(s),lh("Please open the link in a WebGL-enabled browser, such as Safari or Chrome.")}});u1();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
