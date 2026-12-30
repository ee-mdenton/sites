var Sp=1,Fh=2,gn=3,Wn=0,Zt=1,Ra=2;var fl=2;var wp=5,yn=100;var Tp=201;var Vc=204,ma=205;var Ep=0,Pm=1,Lm=2,Vn=0,Im=1,Um=2,Dm=3,Nm=4,zh=5,Om=6;var Ap=300,cs=301,hs=302,Hc=303,Wc=304,ml=306,Si=1e3,xn=1001,Xc=1002,ni=1003,Ju=1004;var rc=1005;var Oi=1006,Bm=1007;var zo=1008;var fr=1009;var kh=1012,Rp=1013,zn=1014,kn=1015,yr=1016,Cp=1017,Pp=1018,mr=1020;var qi=1023;var gr=1026,us=1027;var Lp=1029;var Ip=1031,Up=1033,sc=33776,ac=33777,oc=33778,lc=33779,Ku=35840,$u=35841,Qu=35842,ed=35843,Dp=36196,td=37492,id=37496,nd=37808,rd=37809,sd=37810,ad=37811,od=37812,ld=37813,cd=37814,hd=37815,ud=37816,dd=37817,pd=37818,fd=37819,md=37820,gd=37821,cc=36492,vd=36494,yd=36495;var xd=36284,_d=36285,bd=36286;var ko=2300,Go=2301,hc=2302,Md=2400,Sd=2401,wd=2402;var Np=3e3,vr=3001;var Op=3201;var ji="",yt="srgb",Mn="srgb-linear",Gh="display-p3",gl="display-p3-linear",Vo="linear",ut="srgb",Ho="rec709",Wo="p3";var zr=7680;var qc=35044,Bp=35048;var Td="300 es",jc=1035,ds=2e3,Xo=2001,Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,Yc=180/Math.PI;function bn(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(jt[255&n]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]+"-"+jt[255&e]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[63&t|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[255&i]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Fm(n,e){return(n%e+e)%e}function uc(n,e,t){return(1-t)*n+t*e}function Ed(n){return(n&n-1)==0&&n!==0}function Zc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function lt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class n{constructor(e,t,i,r,s,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h)}set(e,t,i,r,s,a,o,c,h){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=s,l[5]=c,l[6]=i,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],l=i[4],p=i[7],d=i[2],u=i[5],f=i[8],v=r[0],g=r[3],x=r[6],y=r[1],m=r[4],_=r[7],M=r[2],b=r[5],w=r[8];return s[0]=a*v+o*y+c*M,s[3]=a*g+o*m+c*b,s[6]=a*x+o*_+c*w,s[1]=h*v+l*y+p*M,s[4]=h*g+l*m+p*b,s[7]=h*x+l*_+p*w,s[2]=d*v+u*y+f*M,s[5]=d*g+u*m+f*b,s[8]=d*x+u*_+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8];return t*a*l-t*o*h-i*s*l+i*o*c+r*s*h-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],p=l*a-o*h,d=o*c-l*s,u=h*s-a*c,f=t*p+i*d+r*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=p*v,e[1]=(r*h-l*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(l*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=u*v,e[7]=(i*c-h*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-r*h,r*c,-r*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(dc.makeScale(e,t)),this}rotate(e){return this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dc=new Ge;function Fp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zm(){let n=qo("canvas");return n.style.display="block",n}var Ad={};function ha(n){n in Ad||(Ad[n]=!0,console.warn(n))}var Rd=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cd=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ro={[Mn]:{transfer:Vo,primaries:Ho,toReference:n=>n,fromReference:n=>n},[yt]:{transfer:ut,primaries:Ho,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[gl]:{transfer:Vo,primaries:Wo,toReference:n=>n.applyMatrix3(Cd),fromReference:n=>n.applyMatrix3(Rd)},[Gh]:{transfer:ut,primaries:Wo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Cd),fromReference:n=>n.applyMatrix3(Rd).convertLinearToSRGB()}},km=new Set([Mn,gl]),st={enabled:!0,_workingColorSpace:Mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!km.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=ro[e].toReference;return(0,ro[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ro[n].primaries},getTransfer:function(n){return n===ji?Vo:ro[n].transfer}};function os(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function pc(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var kr,jo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kr===void 0&&(kr=qo("canvas")),kr.width=e.width,kr.height=e.height;let i=kr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=kr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*os(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*os(t[i]/255)):t[i]=os(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,Yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=bn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(fc(r[a].image)):s.push(fc(r[a]))}else s=fc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vm=0,Mi=class n extends Xn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,c=1009,h=n.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=bn(),this.name="",this.source=new Yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===vr?yt:ji),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===yt?vr:Np}set encoding(e){ha("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===vr?yt:ji}};Mi.DEFAULT_IMAGE=null,Mi.DEFAULT_MAPPING=Ap,Mi.DEFAULT_ANISOTROPY=1;var et=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],l=c[4],p=c[8],d=c[1],u=c[5],f=c[9],v=c[2],g=c[6],x=c[10];if(Math.abs(l-d)<.01&&Math.abs(p-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(l+d)<.1&&Math.abs(p+v)<.1&&Math.abs(f+g)<.1&&Math.abs(h+u+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let m=(h+1)/2,_=(u+1)/2,M=(x+1)/2,b=(l+d)/4,w=(p+v)/4,L=(f+g)/4;return m>_&&m>M?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=b/i,s=w/i):_>M?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=L/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=L/s),this.set(i,r,s,t),this}let y=Math.sqrt((g-f)*(g-f)+(p-v)*(p-v)+(d-l)*(d-l));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(p-v)/y,this.z=(d-l)/y,this.w=Math.acos((h+u+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends Xn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(ha("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===vr?yt:ji),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Mi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Yo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kc=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ni,this.minFilter=ni,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],h=i[r+1],l=i[r+2],p=i[r+3],d=s[a+0],u=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=h,e[t+2]=l,void(e[t+3]=p);if(o===1)return e[t+0]=d,e[t+1]=u,e[t+2]=f,void(e[t+3]=v);if(p!==v||c!==d||h!==u||l!==f){let g=1-o,x=c*d+h*u+l*f+p*v,y=x>=0?1:-1,m=1-x*x;if(m>Number.EPSILON){let M=Math.sqrt(m),b=Math.atan2(M,x*y);g=Math.sin(g*b)/M,o=Math.sin(o*b)/M}let _=o*y;if(c=c*g+d*_,h=h*g+u*_,l=l*g+f*_,p=p*g+v*_,g===1-o){let M=1/Math.sqrt(c*c+h*h+l*l+p*p);c*=M,h*=M,l*=M,p*=M}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],h=i[r+2],l=i[r+3],p=s[a],d=s[a+1],u=s[a+2],f=s[a+3];return e[t]=o*f+l*p+c*u-h*d,e[t+1]=c*f+l*d+h*p-o*u,e[t+2]=h*f+l*u+o*d-c*p,e[t+3]=l*f-o*p-c*d-h*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),l=o(r/2),p=o(s/2),d=c(i/2),u=c(r/2),f=c(s/2);switch(a){case"XYZ":this._x=d*l*p+h*u*f,this._y=h*u*p-d*l*f,this._z=h*l*f+d*u*p,this._w=h*l*p-d*u*f;break;case"YXZ":this._x=d*l*p+h*u*f,this._y=h*u*p-d*l*f,this._z=h*l*f-d*u*p,this._w=h*l*p+d*u*f;break;case"ZXY":this._x=d*l*p-h*u*f,this._y=h*u*p+d*l*f,this._z=h*l*f+d*u*p,this._w=h*l*p-d*u*f;break;case"ZYX":this._x=d*l*p-h*u*f,this._y=h*u*p+d*l*f,this._z=h*l*f-d*u*p,this._w=h*l*p+d*u*f;break;case"YZX":this._x=d*l*p+h*u*f,this._y=h*u*p+d*l*f,this._z=h*l*f-d*u*p,this._w=h*l*p-d*u*f;break;case"XZY":this._x=d*l*p-h*u*f,this._y=h*u*p-d*l*f,this._z=h*l*f+d*u*p,this._w=h*l*p+d*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],l=t[6],p=t[10],d=i+o+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-c)*u,this._y=(s-h)*u,this._z=(a-r)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(l-c)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+h)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(s-h)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(c+l)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-r)/u,this._x=(s+h)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,l=t._w;return this._x=i*l+a*o+r*h-s*c,this._y=r*l+a*c+s*o-i*h,this._z=s*l+a*h+i*c-r*o,this._w=a*l-i*o-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,o),p=Math.sin((1-t)*l)/h,d=Math.sin(t*l)/h;return this._w=a*p+this._w*d,this._x=i*p+this._x*d,this._y=r*p+this._y*d,this._z=s*p+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*r-o*i),l=2*(o*t-s*r),p=2*(s*i-a*t);return this.x=t+c*h+a*p-o*l,this.y=i+c*l+o*h-s*p,this.z=r+c*p+s*l-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new A,Pd=new Yi,Fi=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(s,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),so.copy(i.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qs),ao.subVectors(this.max,Qs),Gr.subVectors(e.a,Qs),Vr.subVectors(e.b,Qs),Hr.subVectors(e.c,Qs),Dn.subVectors(Vr,Gr),Nn.subVectors(Hr,Vr),or.subVectors(Gr,Hr);let t=[0,-Dn.z,Dn.y,0,-Nn.z,Nn.y,0,-or.z,or.y,Dn.z,0,-Dn.x,Nn.z,0,-Nn.x,or.z,0,-or.x,-Dn.y,Dn.x,0,-Nn.y,Nn.x,0,-or.y,or.x,0];return!!gc(t,Gr,Vr,Hr,ao)&&(t=[1,0,0,0,1,0,0,0,1],!!gc(t,Gr,Vr,Hr,ao)&&(oo.crossVectors(Dn,Nn),t=[oo.x,oo.y,oo.z],gc(t,Gr,Vr,Hr,ao)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ui).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},un=[new A,new A,new A,new A,new A,new A,new A,new A],Ui=new A,so=new Fi,Gr=new A,Vr=new A,Hr=new A,Dn=new A,Nn=new A,or=new A,Qs=new A,ao=new A,oo=new A,lr=new A;function gc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){lr.fromArray(n,s);let o=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),c=e.dot(lr),h=t.dot(lr),l=i.dot(lr);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var Hm=new Fi,ea=new A,vc=new A,gi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(vc)),this.expandByPoint(ea.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},dn=new A,yc=new A,lo=new A,On=new A,xc=new A,co=new A,_c=new A,ps=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dn.copy(this.origin).addScaledVector(this.direction,t),dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),On.copy(this.origin).sub(yc);let s=.5*e.distanceTo(t),a=-this.direction.dot(lo),o=On.dot(this.direction),c=-On.dot(lo),h=On.lengthSq(),l=Math.abs(1-a*a),p,d,u,f;if(l>0)if(p=a*c-o,d=a*o-c,f=s*l,p>=0)if(d>=-f)if(d<=f){let v=1/l;p*=v,d*=v,u=p*(p+a*d+2*o)+d*(a*p+d+2*c)+h}else d=s,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*c)+h;else d=-s,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*c)+h;else d<=-f?(p=Math.max(0,-(-a*s+o)),d=p>0?-s:Math.min(Math.max(-s,-c),s),u=-p*p+d*(d+2*c)+h):d<=f?(p=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+h):(p=Math.max(0,-(a*s+o)),d=p>0?s:Math.min(Math.max(-s,-c),s),u=-p*p+d*(d+2*c)+h);else d=a>0?-s:s,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(yc).addScaledVector(lo,d),u}intersectSphere(e,t){dn.subVectors(e.center,this.origin);let i=dn.dot(this.direction),r=dn.dot(dn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,h=1/this.direction.x,l=1/this.direction.y,p=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),l>=0?(s=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(s=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-d.z)*p,c=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,c=(e.min.z-d.z)*p),i>c||o>r?null:((o>i||i!=i)&&(i=o),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,dn)!==null}intersectTriangle(e,t,i,r,s){xc.subVectors(t,e),co.subVectors(i,e),_c.crossVectors(xc,co);let a,o=this.direction.dot(_c);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}On.subVectors(this.origin,e);let c=a*this.direction.dot(co.crossVectors(On,co));if(c<0)return null;let h=a*this.direction.dot(xc.cross(On));if(h<0||c+h>o)return null;let l=-a*On.dot(_c);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(e,t,i,r,s,a,o,c,h,l,p,d,u,f,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h,l,p,d,u,f,v,g)}set(e,t,i,r,s,a,o,c,h,l,p,d,u,f,v,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=a,x[9]=o,x[13]=c,x[2]=h,x[6]=l,x[10]=p,x[14]=d,x[3]=u,x[7]=f,x[11]=v,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Wr.setFromMatrixColumn(e,0).length(),s=1/Wr.setFromMatrixColumn(e,1).length(),a=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),h=Math.sin(r),l=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let d=a*l,u=a*p,f=o*l,v=o*p;t[0]=c*l,t[4]=-c*p,t[8]=h,t[1]=u+f*h,t[5]=d-v*h,t[9]=-o*c,t[2]=v-d*h,t[6]=f+u*h,t[10]=a*c}else if(e.order==="YXZ"){let d=c*l,u=c*p,f=h*l,v=h*p;t[0]=d+v*o,t[4]=f*o-u,t[8]=a*h,t[1]=a*p,t[5]=a*l,t[9]=-o,t[2]=u*o-f,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*l,u=c*p,f=h*l,v=h*p;t[0]=d-v*o,t[4]=-a*p,t[8]=f+u*o,t[1]=u+f*o,t[5]=a*l,t[9]=v-d*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*l,u=a*p,f=o*l,v=o*p;t[0]=c*l,t[4]=f*h-u,t[8]=d*h+v,t[1]=c*p,t[5]=v*h+d,t[9]=u*h-f,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,u=a*h,f=o*c,v=o*h;t[0]=c*l,t[4]=v-d*p,t[8]=f*p+u,t[1]=p,t[5]=a*l,t[9]=-o*l,t[2]=-h*l,t[6]=u*p+f,t[10]=d-v*p}else if(e.order==="XZY"){let d=a*c,u=a*h,f=o*c,v=o*h;t[0]=c*l,t[4]=-p,t[8]=h*l,t[1]=d*p+v,t[5]=a*l,t[9]=u*p-f,t[2]=f*p-u,t[6]=o*l,t[10]=v*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,i){let r=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Bn.crossVectors(i,fi),Bn.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Bn.crossVectors(i,fi)),Bn.normalize(),ho.crossVectors(fi,Bn),r[0]=Bn.x,r[4]=ho.x,r[8]=fi.x,r[1]=Bn.y,r[5]=ho.y,r[9]=fi.y,r[2]=Bn.z,r[6]=ho.z,r[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],l=i[1],p=i[5],d=i[9],u=i[13],f=i[2],v=i[6],g=i[10],x=i[14],y=i[3],m=i[7],_=i[11],M=i[15],b=r[0],w=r[4],L=r[8],I=r[12],D=r[1],z=r[5],R=r[9],P=r[13],B=r[2],Z=r[6],de=r[10],K=r[14],X=r[3],ie=r[7],V=r[11],$=r[15];return s[0]=a*b+o*D+c*B+h*X,s[4]=a*w+o*z+c*Z+h*ie,s[8]=a*L+o*R+c*de+h*V,s[12]=a*I+o*P+c*K+h*$,s[1]=l*b+p*D+d*B+u*X,s[5]=l*w+p*z+d*Z+u*ie,s[9]=l*L+p*R+d*de+u*V,s[13]=l*I+p*P+d*K+u*$,s[2]=f*b+v*D+g*B+x*X,s[6]=f*w+v*z+g*Z+x*ie,s[10]=f*L+v*R+g*de+x*V,s[14]=f*I+v*P+g*K+x*$,s[3]=y*b+m*D+_*B+M*X,s[7]=y*w+m*z+_*Z+M*ie,s[11]=y*L+m*R+_*de+M*V,s[15]=y*I+m*P+_*K+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],l=e[2],p=e[6],d=e[10],u=e[14];return e[3]*(+s*c*p-r*h*p-s*o*d+i*h*d+r*o*u-i*c*u)+e[7]*(+t*c*u-t*h*d+s*a*d-r*a*u+r*h*l-s*c*l)+e[11]*(+t*h*p-t*o*u-s*a*p+i*a*u+s*o*l-i*h*l)+e[15]*(-r*o*l-t*c*p+t*o*d+r*a*p-i*a*d+i*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],l=e[8],p=e[9],d=e[10],u=e[11],f=e[12],v=e[13],g=e[14],x=e[15],y=p*g*h-v*d*h+v*c*u-o*g*u-p*c*x+o*d*x,m=f*d*h-l*g*h-f*c*u+a*g*u+l*c*x-a*d*x,_=l*v*h-f*p*h+f*o*u-a*v*u-l*o*x+a*p*x,M=f*p*c-l*v*c-f*o*d+a*v*d+l*o*g-a*p*g,b=t*y+i*m+r*_+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return e[0]=y*w,e[1]=(v*d*s-p*g*s-v*r*u+i*g*u+p*r*x-i*d*x)*w,e[2]=(o*g*s-v*c*s+v*r*h-i*g*h-o*r*x+i*c*x)*w,e[3]=(p*c*s-o*d*s-p*r*h+i*d*h+o*r*u-i*c*u)*w,e[4]=m*w,e[5]=(l*g*s-f*d*s+f*r*u-t*g*u-l*r*x+t*d*x)*w,e[6]=(f*c*s-a*g*s-f*r*h+t*g*h+a*r*x-t*c*x)*w,e[7]=(a*d*s-l*c*s+l*r*h-t*d*h-a*r*u+t*c*u)*w,e[8]=_*w,e[9]=(f*p*s-l*v*s-f*i*u+t*v*u+l*i*x-t*p*x)*w,e[10]=(a*v*s-f*o*s+f*i*h-t*v*h-a*i*x+t*o*x)*w,e[11]=(l*o*s-a*p*s-l*i*h+t*p*h+a*i*u-t*o*u)*w,e[12]=M*w,e[13]=(l*v*r-f*p*r+f*i*d-t*v*d-l*i*g+t*p*g)*w,e[14]=(f*o*r-a*v*r-f*i*c+t*v*c+a*i*g-t*o*g)*w,e[15]=(a*p*r-l*o*r+l*i*c-t*p*c-a*i*d+t*o*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,h=s*a,l=s*o;return this.set(h*a+i,h*o-r*c,h*c+r*o,0,h*o+r*c,l*o+i,l*c-r*a,0,h*c-r*o,l*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,l=a+a,p=o+o,d=s*h,u=s*l,f=s*p,v=a*l,g=a*p,x=o*p,y=c*h,m=c*l,_=c*p,M=i.x,b=i.y,w=i.z;return r[0]=(1-(v+x))*M,r[1]=(u+_)*M,r[2]=(f-m)*M,r[3]=0,r[4]=(u-_)*b,r[5]=(1-(d+x))*b,r[6]=(g+y)*b,r[7]=0,r[8]=(f+m)*w,r[9]=(g-y)*w,r[10]=(1-(d+v))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Wr.set(r[0],r[1],r[2]).length(),a=Wr.set(r[4],r[5],r[6]).length(),o=Wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Di.copy(this);let c=1/s,h=1/a,l=1/o;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=l,Di.elements[9]*=l,Di.elements[10]*=l,t.setFromRotationMatrix(Di),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let c=this.elements,h=2*s/(t-e),l=2*s/(i-r),p=(t+e)/(t-e),d=(i+r)/(i-r),u,f;if(o===ds)u=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Xo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);u=-a/(a-s),f=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let c=this.elements,h=1/(t-e),l=1/(i-r),p=1/(a-s),d=(t+e)*h,u=(i+r)*l,f,v;if(o===ds)f=(a+s)*p,v=-2*p;else{if(o!==Xo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*p,v=-1*p}return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Wr=new A,Di=new Be,Wm=new A(0,0,0),Xm=new A(1,1,1),Bn=new A,ho=new A,fi=new A,Ld=new Be,Id=new Yi,Jo=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],h=r[5],l=r[9],p=r[2],d=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Vt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jo.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},qm=0,Ud=new A,Xr=new Yi,pn=new Be,uo=new A,ta=new A,jm=new A,Ym=new Yi,Dd=new A(1,0,0),Nd=new A(0,1,0),Od=new A(0,0,1),Zm={type:"added"},Jm={type:"removed"},Bt=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new Jo,i=new Yi,r=new A(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ge}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uo.copy(e):uo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(ta,uo,this.up):pn.lookAt(uo,ta,this.up),this.quaternion.setFromRotationMatrix(pn),r&&(pn.extractRotation(r.matrixWorld),Xr.setFromRotationMatrix(pn),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Zm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(pn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let p=c[h];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),l=a(e.images),p=a(e.shapes),d=a(e.skeletons),u=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Bt.DEFAULT_UP=new A(0,1,0),Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new A,fn=new A,bc=new A,mn=new A,qr=new A,jr=new A,Bd=new A,Mc=new A,Sc=new A,wc=new A,po=!1,Gn=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ni.subVectors(e,t),r.cross(Ni);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ni.subVectors(r,t),fn.subVectors(i,t),bc.subVectors(e,t);let a=Ni.dot(Ni),o=Ni.dot(fn),c=Ni.dot(bc),h=fn.dot(fn),l=fn.dot(bc),p=a*h-o*o;if(p===0)return s.set(0,0,0),null;let d=1/p,u=(h*c-o*l)*d,f=(a*l-o*c)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mn)!==null&&mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getUV(e,t,i,r,s,a,o,c){return po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),po=!0),this.getInterpolation(e,t,i,r,s,a,o,c)}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,mn.x),c.addScaledVector(a,mn.y),c.addScaledVector(o,mn.z),c)}static isFrontFacing(e,t,i,r){return Ni.subVectors(i,t),fn.subVectors(e,t),Ni.cross(fn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),.5*Ni.cross(fn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return po===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),po=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;qr.subVectors(r,i),jr.subVectors(s,i),Mc.subVectors(e,i);let c=qr.dot(Mc),h=jr.dot(Mc);if(c<=0&&h<=0)return t.copy(i);Sc.subVectors(e,r);let l=qr.dot(Sc),p=jr.dot(Sc);if(l>=0&&p<=l)return t.copy(r);let d=c*p-l*h;if(d<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(i).addScaledVector(qr,a);wc.subVectors(e,s);let u=qr.dot(wc),f=jr.dot(wc);if(f>=0&&u<=f)return t.copy(s);let v=u*h-c*f;if(v<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(i).addScaledVector(jr,o);let g=l*f-u*p;if(g<=0&&p-l>=0&&u-f>=0)return Bd.subVectors(s,r),o=(p-l)/(p-l+(u-f)),t.copy(r).addScaledVector(Bd,o);let x=1/(g+v+d);return a=v*x,o=d*x,t.copy(i).addScaledVector(qr,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Tc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var Re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Fm(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Tc(a,s,e+1/3),this.g=Tc(a,s,e),this.b=Tc(a,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=zp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=pc(e.r),this.g=pc(e.g),this.b=pc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return st.fromWorkingColorSpace(Yt.copy(this),e),65536*Math.round(Vt(255*Yt.r,0,255))+256*Math.round(Vt(255*Yt.g,0,255))+Math.round(Vt(255*Yt.b,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Yt.copy(this),t);let i=Yt.r,r=Yt.g,s=Yt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=l<=.5?p/(a+o):p/(2-a-o),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=yt){st.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,i=Yt.g,r=Yt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(fo);let i=uc(Fn.h,fo.h,t),r=uc(Fn.s,fo.s,t),s=uc(Fn.l,fo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new Re;Re.NAMES=zp;var Km=0,qn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=1,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=ma,this.blendEquation=yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Wn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vc&&(i.blendSrc=this.blendSrc),this.blendDst!==ma&&(i.blendDst=this.blendDst),this.blendEquation!==yn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},q1=$m();function $m(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):h<-14?(i[c]=1024>>-h-14,i[256|c]=1024>>-h-14|32768,r[c]=-h-1,r[256|c]=-h-1):h<=15?(i[c]=h+15<<10,i[256|c]=h+15<<10|32768,r[c]=13,r[256|c]=13):h<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,l=0;for(;(8388608&h)==0;)h<<=1,l-=8388608;h&=-8388609,l+=947912704,s[c]=h|l}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var St=new A,mo=new oe,_t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_n(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_n(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_n(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qc&&(e.usage=this.usage),e}};var $o=class extends _t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends _t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Oe=class extends _t{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Qm=0,bi=new Be,Ec=new Bt,Yr=new A,mi=new Fi,ia=new Fi,Nt=new A,pt=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fp(e)?Qo:$o)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Oe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ia.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(mi.min,ia.min),mi.expandByPoint(Nt),Nt.addVectors(mi.max,ia.max),mi.expandByPoint(Nt)):(mi.expandByPoint(ia.min),mi.expandByPoint(ia.max))}mi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Nt.fromBufferAttribute(o,h),c&&(Yr.fromBufferAttribute(e,h),Nt.add(Yr)),r=Math.max(r,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,s=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],l=[];for(let D=0;D<o;D++)h[D]=new A,l[D]=new A;let p=new A,d=new A,u=new A,f=new oe,v=new oe,g=new oe,x=new A,y=new A;function m(D,z,R){p.fromArray(r,3*D),d.fromArray(r,3*z),u.fromArray(r,3*R),f.fromArray(a,2*D),v.fromArray(a,2*z),g.fromArray(a,2*R),d.sub(p),u.sub(p),v.sub(f),g.sub(f);let P=1/(v.x*g.y-g.x*v.y);isFinite(P)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-v.y).multiplyScalar(P),y.copy(u).multiplyScalar(v.x).addScaledVector(d,-g.x).multiplyScalar(P),h[D].add(x),h[z].add(x),h[R].add(x),l[D].add(y),l[z].add(y),l[R].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:i.length}]);for(let D=0,z=_.length;D<z;++D){let R=_[D],P=R.start;for(let B=P,Z=P+R.count;B<Z;B+=3)m(i[B+0],i[B+1],i[B+2])}let M=new A,b=new A,w=new A,L=new A;function I(D){w.fromArray(s,3*D),L.copy(w);let z=h[D];M.copy(z),M.sub(w.multiplyScalar(w.dot(z))).normalize(),b.crossVectors(L,z);let R=b.dot(l[D])<0?-1:1;c[4*D]=M.x,c[4*D+1]=M.y,c[4*D+2]=M.z,c[4*D+3]=R}for(let D=0,z=_.length;D<z;++D){let R=_[D],P=R.start;for(let B=P,Z=P+R.count;B<Z;B+=3)I(i[B+0]),I(i[B+1]),I(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _t(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new A,s=new A,a=new A,o=new A,c=new A,h=new A,l=new A,p=new A;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),l.subVectors(a,s),p.subVectors(r,s),l.cross(p),o.fromBufferAttribute(i,f),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(l),c.add(l),h.add(l),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,u=t.count;d<u;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,s),p.subVectors(r,s),l.cross(p),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){let h=o.array,l=o.itemSize,p=o.normalized,d=new h.constructor(c.length*l),u=0,f=0;for(let v=0,g=c.length;v<g;v++){u=o.isInterleavedBufferAttribute?c[v]*o.data.stride+o.offset:c[v]*l;for(let x=0;x<l;x++)d[f++]=h[u++]}return new _t(d,l,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=e(r[o],i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],h=s[o];for(let l=0,p=h.length;l<p;l++){let d=e(h[l],i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let p=0,d=h.length;p<d;p++){let u=h[p];l.push(u.toJSON(e.data))}l.length>0&&(r[c]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let l=r[h];this.setAttribute(h,l.clone(t))}let s=e.morphAttributes;for(let h in s){let l=[],p=s[h];for(let d=0,u=p.length;d<u;d++)l.push(p[d].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,l=a.length;h<l;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fd=new Be,cr=new ps,go=new gi,zd=new A,Zr=new A,Jr=new A,Kr=new A,Ac=new A,vo=new A,yo=new oe,xo=new oe,_o=new oe,kd=new A,Gd=new A,Vd=new A,bo=new A,Mo=new A,Le=class extends Bt{constructor(e=new pt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){vo.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let l=o[c],p=s[c];l!==0&&(Ac.fromBufferAttribute(p,e),a?vo.addScaledVector(Ac,l):vo.addScaledVector(Ac.sub(t),l))}t.add(vo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(s),cr.copy(e.ray).recast(e.near),go.containsPoint(cr.origin)===!1&&(cr.intersectSphere(go,zd)===null||cr.origin.distanceToSquared(zd)>(e.far-e.near)**2))return;Fd.copy(s).invert(),cr.copy(e.ray).applyMatrix4(Fd),i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,cr)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,p=s.attributes.normal,d=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let g=d[f],x=a[g.materialIndex];for(let y=Math.max(g.start,u.start),m=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));y<m;y+=3)r=So(this,x,e,i,h,l,p,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);f<v;f+=3)r=So(this,a,e,i,h,l,p,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(c!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let g=d[f],x=a[g.materialIndex];for(let y=Math.max(g.start,u.start),m=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));y<m;y+=3)r=So(this,x,e,i,h,l,p,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}else for(let f=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);f<v;f+=3)r=So(this,a,e,i,h,l,p,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};function So(n,e,t,i,r,s,a,o,c,h){n.getVertexPosition(o,Zr),n.getVertexPosition(c,Jr),n.getVertexPosition(h,Kr);let l=(function(p,d,u,f,v,g,x,y){let m;if(m=d.side===Zt?f.intersectTriangle(x,g,v,!0,y):f.intersectTriangle(v,g,x,d.side===Wn,y),m===null)return null;Mo.copy(y),Mo.applyMatrix4(p.matrixWorld);let _=u.ray.origin.distanceTo(Mo);return _<u.near||_>u.far?null:{distance:_,point:Mo.clone(),object:p}})(n,e,t,i,Zr,Jr,Kr,bo);if(l){r&&(yo.fromBufferAttribute(r,o),xo.fromBufferAttribute(r,c),_o.fromBufferAttribute(r,h),l.uv=Gn.getInterpolation(bo,Zr,Jr,Kr,yo,xo,_o,new oe)),s&&(yo.fromBufferAttribute(s,o),xo.fromBufferAttribute(s,c),_o.fromBufferAttribute(s,h),l.uv1=Gn.getInterpolation(bo,Zr,Jr,Kr,yo,xo,_o,new oe),l.uv2=l.uv1),a&&(kd.fromBufferAttribute(a,o),Gd.fromBufferAttribute(a,c),Vd.fromBufferAttribute(a,h),l.normal=Gn.getInterpolation(bo,Zr,Jr,Kr,kd,Gd,Vd,new A),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new A,materialIndex:0};Gn.getNormal(Zr,Jr,Kr,p.normal),l.face=p}return l}var Ti=class n extends pt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],l=[],p=[],d=0,u=0;function f(v,g,x,y,m,_,M,b,w,L,I){let D=_/w,z=M/L,R=_/2,P=M/2,B=b/2,Z=w+1,de=L+1,K=0,X=0,ie=new A;for(let V=0;V<de;V++){let $=V*z-P;for(let ue=0;ue<Z;ue++){let E=ue*D-R;ie[v]=E*y,ie[g]=$*m,ie[x]=B,h.push(ie.x,ie.y,ie.z),ie[v]=0,ie[g]=0,ie[x]=b>0?1:-1,l.push(ie.x,ie.y,ie.z),p.push(ue/w),p.push(1-V/L),K+=1}}for(let V=0;V<L;V++)for(let $=0;$<w;$++){let ue=d+$+Z*V,E=d+$+Z*(V+1),S=d+($+1)+Z*(V+1),F=d+($+1)+Z*V;c.push(ue,E,F),c.push(E,S,F),X+=6}o.addGroup(u,X,I),u+=X,d+=K}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Oe(h,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ii(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let r in i)e[r]=i[r]}return e}function kp(n){return n.getRenderTarget()===null?n.outputColorSpace:st.workingColorSpace}var e0={clone:fs,merge:ii},Wt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ga=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=ds}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ot=class extends ga{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Yc*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Fo*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Yc*Math.atan(Math.tan(.5*Fo*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Fo*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,$c=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot($r,1,e,t);r.layers=this.layers,this.add(r);let s=new Ot($r,1,e,t);s.layers=this.layers,this.add(s);let a=new Ot($r,1,e,t);a.layers=this.layers,this.add(a);let o=new Ot($r,1,e,t);o.layers=this.layers,this.add(o);let c=new Ot($r,1,e,t);c.layers=this.layers,this.add(c);let h=new Ot($r,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let h of t)this.remove(h);if(e===ds)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Xo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,h,l]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,l),e.setRenderTarget(p,d,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},el=class extends Mi{constructor(e,t,i,r,s,a,o,c,h,l){super(e=e!==void 0?e:[],t=t!==void 0?t:cs,i,r,s,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qc=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(ha("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===vr?yt:ji),this.texture=new el(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Oi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zt,blending:0});s.uniforms.tEquirect.value=t;let a=new Le(r,s),o=t.minFilter;return t.minFilter===zo&&(t.minFilter=Oi),new $c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Rc=new A,t0=new A,i0=new Ge,vn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Rc.subVectors(i,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||i0.getNormalMatrix(e),r=this.coplanarPoint(Rc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new gi,wo=new A,ms=class{constructor(e=new vn,t=new vn,i=new vn,r=new vn,s=new vn,a=new vn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],h=r[4],l=r[5],p=r[6],d=r[7],u=r[8],f=r[9],v=r[10],g=r[11],x=r[12],y=r[13],m=r[14],_=r[15];if(i[0].setComponents(c-s,d-h,g-u,_-x).normalize(),i[1].setComponents(c+s,d+h,g+u,_+x).normalize(),i[2].setComponents(c+a,d+l,g+f,_+y).normalize(),i[3].setComponents(c-a,d-l,g-f,_-y).normalize(),i[4].setComponents(c-o,d-p,g-v,_-m).normalize(),t===ds)i[5].setComponents(c+o,d+p,g+v,_+m).normalize();else{if(t!==Xo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,p,v,m).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){return hr.center.set(0,0,0),hr.radius=.7071067811865476,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(wo.x=r.normal.x>0?e.max.x:e.min.x,wo.y=r.normal.y>0?e.max.y:e.min.y,wo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gp(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function n0(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);s&&(n.deleteBuffer(s.buffer),i.delete(r))},update:function(r,s){if(r.isGLBufferAttribute){let o=i.get(r);return void((!o||o.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);if(a===void 0)i.set(r,(function(o,c){let h=o.array,l=o.usage,p=h.byteLength,d=n.createBuffer(),u;if(n.bindBuffer(c,d),n.bufferData(c,h,l),o.onUploadCallback(),h instanceof Float32Array)u=n.FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");u=n.HALF_FLOAT}else u=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=n.SHORT;else if(h instanceof Uint32Array)u=n.UNSIGNED_INT;else if(h instanceof Int32Array)u=n.INT;else if(h instanceof Int8Array)u=n.BYTE;else if(h instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(h instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);u=n.UNSIGNED_BYTE}return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}})(r,s));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,c,h){let l=c.array,p=c._updateRange,d=c.updateRanges;if(n.bindBuffer(h,o),p.count===-1&&d.length===0&&n.bufferSubData(h,0,l),d.length!==0){for(let u=0,f=d.length;u<f;u++){let v=d[u];t?n.bufferSubData(h,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count):n.bufferSubData(h,v.start*l.BYTES_PER_ELEMENT,l.subarray(v.start,v.start+v.count))}c.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*l.BYTES_PER_ELEMENT,l,p.offset,p.count):n.bufferSubData(h,p.offset*l.BYTES_PER_ELEMENT,l.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()})(a.buffer,r,s),a.version=r.version}}}}var bt=class n extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),h=o+1,l=c+1,p=e/o,d=t/c,u=[],f=[],v=[],g=[];for(let x=0;x<l;x++){let y=x*d-a;for(let m=0;m<h;m++){let _=m*p-s;f.push(_,-y,0),v.push(0,0,1),g.push(m/o),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<o;y++){let m=y+h*x,_=y+h*(x+1),M=y+1+h*(x+1),b=y+1+h*x;u.push(m,_,b),u.push(_,M,b)}this.setIndex(u),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ne={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},pe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Xi={basic:{uniforms:ii([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:ii([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:ii([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:ii([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:ii([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:ii([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:ii([pe.points,pe.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:ii([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:ii([pe.common,pe.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:ii([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:ii([pe.sprite,pe.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:ii([pe.common,pe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:ii([pe.lights,pe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Xi.physical={uniforms:ii([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var To={r:0,b:0,g:0};function r0(n,e,t,i,r,s,a){let o=new Re(0),c,h,l=s===!0?0:1,p=null,d=0,u=null;function f(v,g){v.getRGB(To,kp(n)),i.buffers.color.setClear(To.r,To.g,To.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(v,g=1){o.set(v),l=g,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(o,l)},render:function(v,g){let x=!1,y=g.isScene===!0?g.background:null;y&&y.isTexture&&(y=(g.backgroundBlurriness>0?t:e).get(y)),y===null?f(o,l):y&&y.isColor&&(f(y,1),x=!0);let m=n.xr.getEnvironmentBlendMode();m==="additive"?i.buffers.color.setClear(0,0,0,1,a):m==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ml)?(h===void 0&&(h=new Le(new Ti(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:fs(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=st.getTransfer(y.colorSpace)!==ut,p===y&&d===y.version&&u===n.toneMapping||(h.material.needsUpdate=!0,p=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Le(new bt(2,2),new Wt({name:"BackgroundMaterial",uniforms:fs(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=st.getTransfer(y.colorSpace)!==ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),p===y&&d===y.version&&u===n.toneMapping||(c.material.needsUpdate=!0,p=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}}}function s0(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},c=u(null),h=c,l=!1;function p(M){return i.isWebGL2?n.bindVertexArray(M):s.bindVertexArrayOES(M)}function d(M){return i.isWebGL2?n.deleteVertexArray(M):s.deleteVertexArrayOES(M)}function u(M){let b=[],w=[],L=[];for(let I=0;I<r;I++)b[I]=0,w[I]=0,L[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:w,attributeDivisors:L,object:M,attributes:{},index:null}}function f(){let M=h.newAttributes;for(let b=0,w=M.length;b<w;b++)M[b]=0}function v(M){g(M,0)}function g(M,b){let w=h.newAttributes,L=h.enabledAttributes,I=h.attributeDivisors;w[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),I[M]!==b&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](M,b),I[M]=b)}function x(){let M=h.newAttributes,b=h.enabledAttributes;for(let w=0,L=b.length;w<L;w++)b[w]!==M[w]&&(n.disableVertexAttribArray(w),b[w]=0)}function y(M,b,w,L,I,D,z){z===!0?n.vertexAttribIPointer(M,b,w,I,D):n.vertexAttribPointer(M,b,w,L,I,D)}function m(){_(),l=!0,h!==c&&(h=c,p(h.object))}function _(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(M,b,w,L,I){let D=!1;if(a){let z=(function(R,P,B){let Z=B.wireframe===!0,de=o[R.id];de===void 0&&(de={},o[R.id]=de);let K=de[P.id];K===void 0&&(K={},de[P.id]=K);let X=K[Z];return X===void 0&&(X=u(i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()),K[Z]=X),X})(L,w,b);h!==z&&(h=z,p(h.object)),D=(function(R,P,B,Z){let de=h.attributes,K=P.attributes,X=0,ie=B.getAttributes();for(let V in ie)if(ie[V].location>=0){let $=de[V],ue=K[V];if(ue===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor)),$===void 0||$.attribute!==ue||ue&&$.data!==ue.data)return!0;X++}return h.attributesNum!==X||h.index!==Z})(M,L,w,I),D&&(function(R,P,B,Z){let de={},K=P.attributes,X=0,ie=B.getAttributes();for(let V in ie)if(ie[V].location>=0){let $=K[V];$===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let ue={};ue.attribute=$,$&&$.data&&(ue.data=$.data),de[V]=ue,X++}h.attributes=de,h.attributesNum=X,h.index=Z})(M,L,w,I)}else{let z=b.wireframe===!0;h.geometry===L.id&&h.program===w.id&&h.wireframe===z||(h.geometry=L.id,h.program=w.id,h.wireframe=z,D=!0)}I!==null&&t.update(I,n.ELEMENT_ARRAY_BUFFER),(D||l)&&(l=!1,(function(z,R,P,B){if(i.isWebGL2===!1&&(z.isInstancedMesh||B.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let Z=B.attributes,de=P.getAttributes(),K=R.defaultAttributeValues;for(let X in de){let ie=de[X];if(ie.location>=0){let V=Z[X];if(V===void 0&&(X==="instanceMatrix"&&z.instanceMatrix&&(V=z.instanceMatrix),X==="instanceColor"&&z.instanceColor&&(V=z.instanceColor)),V!==void 0){let $=V.normalized,ue=V.itemSize,E=t.get(V);if(E===void 0)continue;let S=E.buffer,F=E.type,Q=E.bytesPerElement,U=i.isWebGL2===!0&&(F===n.INT||F===n.UNSIGNED_INT||V.gpuType===Rp);if(V.isInterleavedBufferAttribute){let Y=V.data,O=Y.stride,N=V.offset;if(Y.isInstancedInterleavedBuffer){for(let H=0;H<ie.locationSize;H++)g(ie.location+H,Y.meshPerAttribute);z.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let H=0;H<ie.locationSize;H++)v(ie.location+H);n.bindBuffer(n.ARRAY_BUFFER,S);for(let H=0;H<ie.locationSize;H++)y(ie.location+H,ue/ie.locationSize,F,$,O*Q,(N+ue/ie.locationSize*H)*Q,U)}else{if(V.isInstancedBufferAttribute){for(let Y=0;Y<ie.locationSize;Y++)g(ie.location+Y,V.meshPerAttribute);z.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Y=0;Y<ie.locationSize;Y++)v(ie.location+Y);n.bindBuffer(n.ARRAY_BUFFER,S);for(let Y=0;Y<ie.locationSize;Y++)y(ie.location+Y,ue/ie.locationSize,F,$,ue*Q,ue/ie.locationSize*Y*Q,U)}}else if(K!==void 0){let $=K[X];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(ie.location,$);break;case 3:n.vertexAttrib3fv(ie.location,$);break;case 4:n.vertexAttrib4fv(ie.location,$);break;default:n.vertexAttrib1fv(ie.location,$)}}}}x()})(M,b,w,L),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))},reset:m,resetDefaultState:_,dispose:function(){m();for(let M in o){let b=o[M];for(let w in b){let L=b[w];for(let I in L)d(L[I].object),delete L[I];delete b[w]}delete o[M]}},releaseStatesOfGeometry:function(M){if(o[M.id]===void 0)return;let b=o[M.id];for(let w in b){let L=b[w];for(let I in L)d(L[I].object),delete L[I];delete b[w]}delete o[M.id]},releaseStatesOfProgram:function(M){for(let b in o){let w=o[b];if(w[M.id]===void 0)continue;let L=w[M.id];for(let I in L)d(L[I].object),delete L[I];delete w[M.id]}},initAttributes:f,enableAttribute:v,disableUnusedAttributes:x}}function a0(n,e,t,i){let r=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){n.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,c){if(c===0)return;let h,l;if(r)h=n,l="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),l="drawArraysInstancedANGLE",h===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[l](s,a,o,c),t.update(o,s,c)},this.renderMultiDraw=function(a,o,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let l=0;l<c;l++)this.render(a[l],o[l]);else{h.multiDrawArraysWEBGL(s,a,0,o,0,c);let l=0;for(let p=0;p<c;p++)l+=o[p];t.update(l,s,1)}}}function o0(n,e,t){let i;function r(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=s||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,l=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=p>0,m=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:l,maxVertexTextures:p,maxTextureSize:d,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:v,maxVaryings:g,maxFragmentUniforms:x,vertexTextures:y,floatFragmentTextures:m,floatVertexTextures:y&&m,maxSamples:s?n.getParameter(n.MAX_SAMPLES):0}}function l0(n){let e=this,t=null,i=0,r=!1,s=!1,a=new vn,o=new Ge,c={value:null,needsUpdate:!1};function h(l,p,d,u){let f=l!==null?l.length:0,v=null;if(f!==0){if(v=c.value,u!==!0||v===null){let g=d+4*f,x=p.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<g)&&(v=new Float32Array(g));for(let y=0,m=d;y!==f;++y,m+=4)a.copy(l[y]).applyMatrix4(x,o),a.normal.toArray(v,m),v[m+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,p){let d=l.length!==0||p||i!==0||r;return r=p,i=l.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,p){t=h(l,p,0)},this.setState=function(l,p,d){let u=l.clippingPlanes,f=l.clipIntersection,v=l.clipShadows,g=n.get(l);if(!r||u===null||u.length===0||s&&!v)s?h(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let x=s?0:i,y=4*x,m=g.clippingState||null;c.value=m,m=h(u,p,y,d);for(let _=0;_!==y;++_)m[_]=t[_];g.clippingState=m,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=x}}}function c0(n){let e=new WeakMap;function t(r,s){return s===Hc?r.mapping=cs:s===Wc&&(r.mapping=hs),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Hc||s===Wc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Qc(a.height/2);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var gs=class extends ga{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hd=[.125,.215,.35,.446,.526,.582],na=20,Cc=new gs,Wd=new Re,Pc=null,Lc=0,Ic=0,ur=(1+Math.sqrt(5))/2,Qr=1/ur,Xd=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,ur,Qr),new A(0,ur,-Qr),new A(Qr,0,ur),new A(-Qr,0,ur),new A(ur,Qr,0),new A(-ur,Qr,0)],vs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pc,Lc,Ic),e.scissorTest=!1,Eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pc=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:yr,format:qi,colorSpace:Mn,depthBuffer:!1},r=qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],h=[],l=a,p=a-4+1+Hd.length;for(let d=0;d<p;d++){let u=Math.pow(2,l);c.push(u);let f=1/u;d>a-4?f=Hd[d-a+4-1]:d===0&&(f=0),h.push(f);let v=1/(u-2),g=-v,x=1+v,y=[g,g,x,g,x,x,g,g,x,x,g,x],m=6,_=6,M=3,b=2,w=1,L=new Float32Array(M*_*m),I=new Float32Array(b*_*m),D=new Float32Array(w*_*m);for(let R=0;R<m;R++){let P=R%3*2/3-1,B=R>2?0:-1,Z=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];L.set(Z,M*_*R),I.set(y,b*_*R);let de=[R,R,R,R,R,R];D.set(de,w*_*R)}let z=new pt;z.setAttribute("position",new _t(L,M)),z.setAttribute("uv",new _t(I,b)),z.setAttribute("faceIndex",new _t(D,w)),o.push(z),l>4&&l--}return{lodPlanes:o,sizeLods:c,sigmas:h}})(s)),this._blurMaterial=(function(a,o,c){let h=new Float32Array(na),l=new A(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:na,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new Le(this._lodPlanes[0],e);this._renderer.compile(t,Cc)}_sceneToCubeUV(e,t,i,r){let s=new Ot(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,l=c.toneMapping;c.getClearColor(Wd),c.toneMapping=Vn,c.autoClear=!1;let p=new ri({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),d=new Le(new Ti,p),u=!1,f=e.background;f?f.isColor&&(p.color.copy(f),e.background=null,u=!0):(p.color.copy(Wd),u=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):g===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let x=this._cubeSize;Eo(r,g*x,v>2?x:0,x,x),c.setRenderTarget(r),u&&c.render(d,s),c.render(e,s)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=l,c.autoClear=h,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===cs||e.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Le(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Eo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Cc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xd[(r-1)%Xd.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=new Le(this._lodPlanes[r],h),p=h.uniforms,d=this._sizeLods[i]-1,u=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/u,v=isFinite(s)?1+Math.floor(3*f):na;v>na&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let g=[],x=0;for(let _=0;_<na;++_){let M=_/f,b=Math.exp(-M*M/2);g.push(b),_===0?x+=b:_<v&&(x+=2*b)}for(let _=0;_<g.length;_++)g[_]=g[_]/x;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=u,p.mipInt.value=y-i;let m=this._sizeLods[r];Eo(t,3*m*(r>y-4?r-y+4:0),4*(this._cubeSize-m),3*m,2*m),c.setRenderTarget(t),c.render(l,Cc)}};function qd(n,e,t){let i=new wi(n,e,t);return i.texture.mapping=ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Eo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function jd(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yd(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function h0(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Hc||s===Wc,o=s===cs||s===hs;if(a||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let c=e.get(r);return t===null&&(t=new vs(n)),c=a?t.fromEquirectangular(r,c):t.fromCubemap(r,c),e.set(r,c),c.texture}if(e.has(r))return e.get(r).texture;{let c=r.image;if(a&&c&&c.height>0||o&&c&&(function(h){let l=0,p=6;for(let d=0;d<p;d++)h[d]!==void 0&&l++;return l===p})(c)){t===null&&(t=new vs(n));let h=a?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,h),r.addEventListener("dispose",i),h.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function u0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function d0(n,e,t,i){let r={},s=new WeakMap;function a(c){let h=c.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let d=h.morphAttributes[p];for(let u=0,f=d.length;u<f;u++)e.remove(d[u])}h.removeEventListener("dispose",a),delete r[h.id];let l=s.get(h);l&&(e.remove(l),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(c){let h=[],l=c.index,p=c.attributes.position,d=0;if(l!==null){let v=l.array;d=l.version;for(let g=0,x=v.length;g<x;g+=3){let y=v[g+0],m=v[g+1],_=v[g+2];h.push(y,m,m,_,_,y)}}else{if(p===void 0)return;{let v=p.array;d=p.version;for(let g=0,x=v.length/3-1;g<x;g+=3){let y=g+0,m=g+1,_=g+2;h.push(y,m,m,_,_,y)}}}let u=new(Fp(h)?Qo:$o)(h,1);u.version=d;let f=s.get(c);f&&e.remove(f),s.set(c,u)}return{get:function(c,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h},update:function(c){let h=c.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER);let l=c.morphAttributes;for(let p in l){let d=l[p];for(let u=0,f=d.length;u<f;u++)e.update(d[u],n.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let h=s.get(c);if(h){let l=c.index;l!==null&&h.version<l.version&&o(c)}else o(c);return s.get(c)}}}function p0(n,e,t,i){let r=i.isWebGL2,s,a,o;this.setMode=function(c){s=c},this.setIndex=function(c){a=c.type,o=c.bytesPerElement},this.render=function(c,h){n.drawElements(s,h,a,c*o),t.update(h,s,1)},this.renderInstances=function(c,h,l){if(l===0)return;let p,d;if(r)p=n,d="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[d](s,h,a,c*o,l),t.update(h,s,l)},this.renderMultiDraw=function(c,h,l){if(l===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<l;d++)this.render(c[d]/o,h[d]);else{p.multiDrawElementsWEBGL(s,h,0,a,c,0,l);let d=0;for(let u=0;u<l;u++)d+=h[u];t.update(d,s,1)}}}function f0(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function m0(n,e){return n[0]-e[0]}function g0(n,e){return Math.abs(e[1])-Math.abs(n[1])}function v0(n,e,t){let i={},r=new Float32Array(8),s=new WeakMap,a=new et,o=[];for(let c=0;c<8;c++)o[c]=[c,0];return{update:function(c,h,l){let p=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,u=d!==void 0?d.length:0,f=s.get(h);if(f===void 0||f.count!==u){let P=function(){z.dispose(),s.delete(h),h.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,m=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],b=h.morphAttributes.color||[],w=0;x===!0&&(w=1),y===!0&&(w=2),m===!0&&(w=3);let L=h.attributes.position.count*w,I=1;L>e.maxTextureSize&&(I=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let D=new Float32Array(L*I*4*u),z=new Zo(D,L,I,u);z.type=kn,z.needsUpdate=!0;let R=4*w;for(let B=0;B<u;B++){let Z=_[B],de=M[B],K=b[B],X=L*I*4*B;for(let ie=0;ie<Z.count;ie++){let V=ie*R;x===!0&&(a.fromBufferAttribute(Z,ie),D[X+V+0]=a.x,D[X+V+1]=a.y,D[X+V+2]=a.z,D[X+V+3]=0),y===!0&&(a.fromBufferAttribute(de,ie),D[X+V+4]=a.x,D[X+V+5]=a.y,D[X+V+6]=a.z,D[X+V+7]=0),m===!0&&(a.fromBufferAttribute(K,ie),D[X+V+8]=a.x,D[X+V+9]=a.y,D[X+V+10]=a.z,D[X+V+11]=K.itemSize===4?a.w:1)}}f={count:u,texture:z,size:new oe(L,I)},s.set(h,f),h.addEventListener("dispose",P)}let v=0;for(let x=0;x<p.length;x++)v+=p[x];let g=h.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",p),l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}else{let d=p===void 0?0:p.length,u=i[h.id];if(u===void 0||u.length!==d){u=[];for(let y=0;y<d;y++)u[y]=[y,0];i[h.id]=u}for(let y=0;y<d;y++){let m=u[y];m[0]=y,m[1]=p[y]}u.sort(g0);for(let y=0;y<8;y++)y<d&&u[y][1]?(o[y][0]=u[y][0],o[y][1]=u[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(m0);let f=h.morphAttributes.position,v=h.morphAttributes.normal,g=0;for(let y=0;y<8;y++){let m=o[y],_=m[0],M=m[1];_!==Number.MAX_SAFE_INTEGER&&M?(f&&h.getAttribute("morphTarget"+y)!==f[_]&&h.setAttribute("morphTarget"+y,f[_]),v&&h.getAttribute("morphNormal"+y)!==v[_]&&h.setAttribute("morphNormal"+y,v[_]),r[y]=M,g+=M):(f&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),v&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),r[y]=0)}let x=h.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function y0(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,c=a.geometry,h=e.get(a,c);if(r.get(h)!==o&&(e.update(h),r.set(h,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let l=a.skeleton;r.get(l)!==o&&(l.update(),r.set(l,o))}return h},dispose:function(){r=new WeakMap}}}var tl=class extends Mi{constructor(e,t,i,r,s,a,o,c,h,l){if((l=l!==void 0?l:gr)!==gr&&l!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===gr&&(i=zn),i===void 0&&l===us&&(i=mr),super(null,r,s,a,o,c,l,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ni,this.minFilter=c!==void 0?c:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vp=new Mi,Hp=new tl(1,1);Hp.compareFunction=515;var Wp=new Zo,Xp=new Kc,qp=new el,Zd=[],Jd=[],Kd=new Float32Array(16),$d=new Float32Array(9),Qd=new Float32Array(4);function Es(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Zd[r];if(s===void 0&&(s=new Float32Array(r),Zd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vl(n,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function x0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function b0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function M0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function S0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Qd.set(i),n.uniformMatrix2fv(this.addr,!1,Qd),Rt(t,i)}}function w0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;$d.set(i),n.uniformMatrix3fv(this.addr,!1,$d),Rt(t,i)}}function T0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;Kd.set(i),n.uniformMatrix4fv(this.addr,!1,Kd),Rt(t,i)}}function E0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function A0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function C0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function P0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function L0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function I0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function U0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function D0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?Hp:Vp;t.setTexture2D(e||s,r)}function N0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xp,r)}function O0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||qp,r)}function B0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wp,r)}function F0(n,e){n.uniform1fv(this.addr,e)}function z0(n,e){let t=Es(e,this.size,2);n.uniform2fv(this.addr,t)}function k0(n,e){let t=Es(e,this.size,3);n.uniform3fv(this.addr,t)}function G0(n,e){let t=Es(e,this.size,4);n.uniform4fv(this.addr,t)}function V0(n,e){let t=Es(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function H0(n,e){let t=Es(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function W0(n,e){let t=Es(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X0(n,e){n.uniform1iv(this.addr,e)}function q0(n,e){n.uniform2iv(this.addr,e)}function j0(n,e){n.uniform3iv(this.addr,e)}function Y0(n,e){n.uniform4iv(this.addr,e)}function Z0(n,e){n.uniform1uiv(this.addr,e)}function J0(n,e){n.uniform2uiv(this.addr,e)}function K0(n,e){n.uniform3uiv(this.addr,e)}function $0(n,e){n.uniform4uiv(this.addr,e)}function Q0(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Vp,s[a])}function eg(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Xp,s[a])}function tg(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||qp,s[a])}function ig(n,e,t){let i=this.cache,r=e.length,s=vl(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Wp,s[a])}var eh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return x0;case 35664:return _0;case 35665:return b0;case 35666:return M0;case 35674:return S0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return L0;case 36295:return I0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}})(t.type)}},th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return F0;case 35664:return z0;case 35665:return k0;case 35666:return G0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return j0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ig}})(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function ep(n,e){n.seq.push(e),n.map[e.id]=e}function ng(n,e,t){let i=n.name,r=i.length;for(Uc.lastIndex=0;;){let s=Uc.exec(i),a=Uc.lastIndex,o=s[1],c=s[2]==="]",h=s[3];if(c&&(o|=0),h===void 0||h==="["&&a+2===r){ep(t,h===void 0?new eh(o,n,e):new th(o,n,e));break}{let l=t.map[o];l===void 0&&(l=new ih(o),ep(t,l)),t=l}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);ng(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function tp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var rg=37297,sg=0;function ip(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,c){let h=o.split(`
`),l=[],p=Math.max(c-6,0),d=Math.min(c+6,h.length);for(let u=p;u<d;u++){let f=u+1;l.push(`${f===c?">":" "} ${f}: ${h[u]}`)}return l.join(`
`)})(n.getShaderSource(e),a)}return r}function ag(n,e){let t=(function(i){let r=st.getPrimaries(st.workingColorSpace),s=st.getPrimaries(i),a;switch(r===s?a="":r===Wo&&s===Ho?a="LinearDisplayP3ToLinearSRGB":r===Ho&&s===Wo&&(a="LinearSRGBToLinearDisplayP3"),i){case Mn:case gl:return[a,"LinearTransferOETF"];case yt:case Gh:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function og(n,e){let t;switch(e){case Im:t="Linear";break;case Um:t="Reinhard";break;case Dm:t="OptimizedCineon";break;case Nm:t="ACESFilmic";break;case Om:t="AgX";break;case zh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function es(n){return n!==""}function np(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(lg,hg)}var cg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hg(n,e){let t=Ne[e];if(t===void 0){let i=cg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return nh(t)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(ug,dg)}function dg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ap(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function pg(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(R){let P="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Sp?P="SHADOWMAP_TYPE_PCF":R.shadowMapType===Fh?P="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===gn&&(P="SHADOWMAP_TYPE_VSM"),P})(t),h=(function(R){let P="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case cs:case hs:P="ENVMAP_TYPE_CUBE";break;case ml:P="ENVMAP_TYPE_CUBE_UV"}return P})(t),l=(function(R){let P="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===hs&&(P="ENVMAP_MODE_REFRACTION"),P})(t),p=(function(R){let P="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Ep:P="ENVMAP_BLENDING_MULTIPLY";break;case Pm:P="ENVMAP_BLENDING_MIX";break;case Lm:P="ENVMAP_BLENDING_ADD"}return P})(t),d=(function(R){let P=R.envMapCubeUVHeight;if(P===null)return null;let B=Math.log2(P)-2,Z=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,B),112)),texelHeight:Z,maxMip:B}})(t),u=t.isWebGL2?"":(function(R){return[R.extensionDerivatives||R.envMapCubeUVHeight||R.bumpMap||R.normalMapTangentSpace||R.clearcoatNormalMap||R.flatShading||R.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(R.extensionFragDepth||R.logarithmicDepthBuffer)&&R.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",R.extensionDrawBuffers&&R.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(R.extensionShaderTextureLOD||R.envMap||R.transmission)&&R.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(es).join(`
`)})(t),f=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(es).join(`
`)})(t),v=(function(R){let P=[];for(let B in R){let Z=R[B];Z!==!1&&P.push("#define "+B+" "+Z)}return P.join(`
`)})(s),g=r.createProgram(),x,y,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(es).join(`
`),x.length>0&&(x+=`
`),y=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(es).join(`
`),y.length>0&&(y+=`
`)):(x=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),y=[u,ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+p:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ne.tonemapping_pars_fragment:"",t.toneMapping!==Vn?og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,ag("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),a=nh(a),a=np(a,t),a=rp(a,t),o=nh(o),o=np(o,t),o=rp(o,t),a=sp(a),o=sp(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=m+x+a,M=m+y+o,b=tp(r,r.VERTEX_SHADER,_),w=tp(r,r.FRAGMENT_SHADER,M);function L(R){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(g).trim(),B=r.getShaderInfoLog(b).trim(),Z=r.getShaderInfoLog(w).trim(),de=!0,K=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(de=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,b,w);else{let X=ip(r,b,"vertex"),ie=ip(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+P+`
`+X+`
`+ie)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):B!==""&&Z!==""||(K=!1);K&&(R.diagnostics={runnable:de,programLog:P,vertexShader:{log:B,prefix:x},fragmentShader:{log:Z,prefix:y}})}r.deleteShader(b),r.deleteShader(w),I=new ls(r,g),D=(function(P,B){let Z={},de=P.getProgramParameter(B,P.ACTIVE_ATTRIBUTES);for(let K=0;K<de;K++){let X=P.getActiveAttrib(B,K),ie=X.name,V=1;X.type===P.FLOAT_MAT2&&(V=2),X.type===P.FLOAT_MAT3&&(V=3),X.type===P.FLOAT_MAT4&&(V=4),Z[ie]={type:X.type,location:P.getAttribLocation(B,ie),locationSize:V}}return Z})(r,g)}let I,D;r.attachShader(g,b),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return I===void 0&&L(this),I},this.getAttributes=function(){return D===void 0&&L(this),D};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(g,rg)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var fg=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sh(e),t.set(e,i)),i}},sh=class{constructor(e){this.id=fg++,this.code=e,this.usedTimes=0}};function mg(n,e,t,i,r,s,a){let o=new Ko,c=new rh,h=[],l=r.isWebGL2,p=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(g){return g===0?"uv":`uv${g}`}return{getParameters:function(g,x,y,m,_){let M=m.fog,b=_.geometry,w=g.isMeshStandardMaterial?m.environment:null,L=(g.isMeshStandardMaterial?t:e).get(g.envMap||w),I=L&&L.mapping===ml?L.image.height:null,D=f[g.type];g.precision!==null&&(u=r.getMaxPrecision(g.precision),u!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",u,"instead."));let z=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,R=z!==void 0?z.length:0,P,B,Z,de,K=0;if(b.morphAttributes.position!==void 0&&(K=1),b.morphAttributes.normal!==void 0&&(K=2),b.morphAttributes.color!==void 0&&(K=3),D){let Xt=Xi[D];P=Xt.vertexShader,B=Xt.fragmentShader}else P=g.vertexShader,B=g.fragmentShader,c.update(g),Z=c.getVertexShaderID(g),de=c.getFragmentShaderID(g);let X=n.getRenderTarget(),ie=_.isInstancedMesh===!0,V=_.isBatchedMesh===!0,$=!!g.map,ue=!!g.matcap,E=!!L,S=!!g.aoMap,F=!!g.lightMap,Q=!!g.bumpMap,U=!!g.normalMap,Y=!!g.displacementMap,O=!!g.emissiveMap,N=!!g.metalnessMap,H=!!g.roughnessMap,ne=g.anisotropy>0,te=g.clearcoat>0,T=g.iridescence>0,se=g.sheen>0,W=g.transmission>0,q=ne&&!!g.anisotropyMap,ae=te&&!!g.clearcoatMap,me=te&&!!g.clearcoatNormalMap,Me=te&&!!g.clearcoatRoughnessMap,Se=T&&!!g.iridescenceMap,Ue=T&&!!g.iridescenceThicknessMap,we=se&&!!g.sheenColorMap,Ee=se&&!!g.sheenRoughnessMap,ze=!!g.specularMap,Dt=!!g.specularColorMap,Ae=!!g.specularIntensityMap,Je=W&&!!g.transmissionMap,Xe=W&&!!g.thicknessMap,$a=!!g.gradientMap,Br=!!g.alphaMap,Qa=g.alphaTest>0,yi=!!g.alphaHash,pi=!!g.extensions,Fr=!!b.attributes.uv1,J=!!b.attributes.uv2,eo=!!b.attributes.uv3,Js=Vn;return g.toneMapped&&(X!==null&&X.isXRRenderTarget!==!0||(Js=n.toneMapping)),{isWebGL2:l,shaderID:D,shaderType:g.type,shaderName:g.name,vertexShader:P,fragmentShader:B,defines:g.defines,customVertexShaderID:Z,customFragmentShaderID:de,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:u,batching:V,instancing:ie,instancingColor:ie&&_.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Mn,map:$,matcap:ue,envMap:E,envMapMode:E&&L.mapping,envMapCubeUVHeight:I,aoMap:S,lightMap:F,bumpMap:Q,normalMap:U,displacementMap:d&&Y,emissiveMap:O,normalMapObjectSpace:U&&g.normalMapType===1,normalMapTangentSpace:U&&g.normalMapType===0,metalnessMap:N,roughnessMap:H,anisotropy:ne,anisotropyMap:q,clearcoat:te,clearcoatMap:ae,clearcoatNormalMap:me,clearcoatRoughnessMap:Me,iridescence:T,iridescenceMap:Se,iridescenceThicknessMap:Ue,sheen:se,sheenColorMap:we,sheenRoughnessMap:Ee,specularMap:ze,specularColorMap:Dt,specularIntensityMap:Ae,transmission:W,transmissionMap:Je,thicknessMap:Xe,gradientMap:$a,opaque:g.transparent===!1&&g.blending===1,alphaMap:Br,alphaTest:Qa,alphaHash:yi,combine:g.combine,mapUv:$&&v(g.map.channel),aoMapUv:S&&v(g.aoMap.channel),lightMapUv:F&&v(g.lightMap.channel),bumpMapUv:Q&&v(g.bumpMap.channel),normalMapUv:U&&v(g.normalMap.channel),displacementMapUv:Y&&v(g.displacementMap.channel),emissiveMapUv:O&&v(g.emissiveMap.channel),metalnessMapUv:N&&v(g.metalnessMap.channel),roughnessMapUv:H&&v(g.roughnessMap.channel),anisotropyMapUv:q&&v(g.anisotropyMap.channel),clearcoatMapUv:ae&&v(g.clearcoatMap.channel),clearcoatNormalMapUv:me&&v(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(g.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(g.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(g.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(g.sheenRoughnessMap.channel),specularMapUv:ze&&v(g.specularMap.channel),specularColorMapUv:Dt&&v(g.specularColorMap.channel),specularIntensityMapUv:Ae&&v(g.specularIntensityMap.channel),transmissionMapUv:Je&&v(g.transmissionMap.channel),thicknessMapUv:Xe&&v(g.thicknessMap.channel),alphaMapUv:Br&&v(g.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(U||ne),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,vertexUv1s:Fr,vertexUv2s:J,vertexUv3s:eo,pointsUvs:_.isPoints===!0&&!!b.attributes.uv&&($||Br),fog:!!M,useFog:g.fog===!0,fogExp2:M&&M.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:_.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:K,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&y.length>0,shadowMapType:n.shadowMap.type,toneMapping:Js,useLegacyLights:n._useLegacyLights,decodeVideoTexture:$&&g.map.isVideoTexture===!0&&st.getTransfer(g.map.colorSpace)===ut,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===2,flipSided:g.side===Zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionDerivatives:pi&&g.extensions.derivatives===!0,extensionFragDepth:pi&&g.extensions.fragDepth===!0,extensionDrawBuffers:pi&&g.extensions.drawBuffers===!0,extensionShaderTextureLOD:pi&&g.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pi&&g.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()}},getProgramCacheKey:function(g){let x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(let y in g.defines)x.push(y),x.push(g.defines[y]);return g.isRawShaderMaterial===!1&&((function(y,m){y.push(m.precision),y.push(m.outputColorSpace),y.push(m.envMapMode),y.push(m.envMapCubeUVHeight),y.push(m.mapUv),y.push(m.alphaMapUv),y.push(m.lightMapUv),y.push(m.aoMapUv),y.push(m.bumpMapUv),y.push(m.normalMapUv),y.push(m.displacementMapUv),y.push(m.emissiveMapUv),y.push(m.metalnessMapUv),y.push(m.roughnessMapUv),y.push(m.anisotropyMapUv),y.push(m.clearcoatMapUv),y.push(m.clearcoatNormalMapUv),y.push(m.clearcoatRoughnessMapUv),y.push(m.iridescenceMapUv),y.push(m.iridescenceThicknessMapUv),y.push(m.sheenColorMapUv),y.push(m.sheenRoughnessMapUv),y.push(m.specularMapUv),y.push(m.specularColorMapUv),y.push(m.specularIntensityMapUv),y.push(m.transmissionMapUv),y.push(m.thicknessMapUv),y.push(m.combine),y.push(m.fogExp2),y.push(m.sizeAttenuation),y.push(m.morphTargetsCount),y.push(m.morphAttributeCount),y.push(m.numDirLights),y.push(m.numPointLights),y.push(m.numSpotLights),y.push(m.numSpotLightMaps),y.push(m.numHemiLights),y.push(m.numRectAreaLights),y.push(m.numDirLightShadows),y.push(m.numPointLightShadows),y.push(m.numSpotLightShadows),y.push(m.numSpotLightShadowsWithMaps),y.push(m.numLightProbes),y.push(m.shadowMapType),y.push(m.toneMapping),y.push(m.numClippingPlanes),y.push(m.numClipIntersection),y.push(m.depthPacking)})(x,g),(function(y,m){o.disableAll(),m.isWebGL2&&o.enable(0),m.supportsVertexTextures&&o.enable(1),m.instancing&&o.enable(2),m.instancingColor&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),y.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.skinning&&o.enable(4),m.morphTargets&&o.enable(5),m.morphNormals&&o.enable(6),m.morphColors&&o.enable(7),m.premultipliedAlpha&&o.enable(8),m.shadowMapEnabled&&o.enable(9),m.useLegacyLights&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),y.push(o.mask)})(x,g),x.push(n.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()},getUniforms:function(g){let x=f[g.type],y;if(x){let m=Xi[x];y=e0.clone(m.uniforms)}else y=g.uniforms;return y},acquireProgram:function(g,x){let y;for(let m=0,_=h.length;m<_;m++){let M=h[m];if(M.cacheKey===x){y=M,++y.usedTimes;break}}return y===void 0&&(y=new pg(n,x,g,s),h.push(y)),y},releaseProgram:function(g){if(--g.usedTimes==0){let x=h.indexOf(g);h[x]=h[h.length-1],h.pop(),g.destroy()}},releaseShaderCache:function(g){c.remove(g)},programs:h,dispose:function(){c.dispose()}}}function gg(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function vg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function op(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lp(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,c,h,l,p){let d=n[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:h,renderOrder:a.renderOrder,z:l,group:p},n[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=h,d.renderOrder=a.renderOrder,d.z=l,d.group=p),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,c,h,l,p){let d=s(a,o,c,h,l,p);c.transmission>0?i.push(d):c.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,c,h,l,p){let d=s(a,o,c,h,l,p);c.transmission>0?i.unshift(d):c.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=n.length;a<o;a++){let c=n[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||vg),i.length>1&&i.sort(o||op),r.length>1&&r.sort(o||op)}}}function yg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new lp,n.set(e,[r])):t>=i.length?(r=new lp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function xg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Re};break;case"SpotLight":t={position:new A,direction:new A,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new A,halfWidth:new A,halfHeight:new A}}return n[e.id]=t,t}}}var _g=0;function bg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Mg(n,e){let t=new xg,i=(function(){let c={};return{get:function(h){if(c[h.id]!==void 0)return c[h.id];let l;switch(h.type){case"DirectionalLight":case"SpotLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":l={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3}}return c[h.id]=l,l}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new A);let s=new A,a=new Be,o=new Be;return{setup:function(c,h){let l=0,p=0,d=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let u=0,f=0,v=0,g=0,x=0,y=0,m=0,_=0,M=0,b=0,w=0;c.sort(bg);let L=h===!0?Math.PI:1;for(let D=0,z=c.length;D<z;D++){let R=c[D],P=R.color,B=R.intensity,Z=R.distance,de=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=P.r*B*L,p+=P.g*B*L,d+=P.b*B*L;else if(R.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(R.sh.coefficients[K],B);w++}else if(R.isDirectionalLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity*L),R.castShadow){let X=R.shadow,ie=i.get(R);ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,r.directionalShadow[u]=ie,r.directionalShadowMap[u]=de,r.directionalShadowMatrix[u]=R.shadow.matrix,y++}r.directional[u]=K,u++}else if(R.isSpotLight){let K=t.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(P).multiplyScalar(B*L),K.distance=Z,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,r.spot[v]=K;let X=R.shadow;if(R.map&&(r.spotLightMap[M]=R.map,M++,X.updateMatrices(R),R.castShadow&&b++),r.spotLightMatrix[v]=X.matrix,R.castShadow){let ie=i.get(R);ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,r.spotShadow[v]=ie,r.spotShadowMap[v]=de,_++}v++}else if(R.isRectAreaLight){let K=t.get(R);K.color.copy(P).multiplyScalar(B),K.halfWidth.set(.5*R.width,0,0),K.halfHeight.set(0,.5*R.height,0),r.rectArea[g]=K,g++}else if(R.isPointLight){let K=t.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity*L),K.distance=R.distance,K.decay=R.decay,R.castShadow){let X=R.shadow,ie=i.get(R);ie.shadowBias=X.bias,ie.shadowNormalBias=X.normalBias,ie.shadowRadius=X.radius,ie.shadowMapSize=X.mapSize,ie.shadowCameraNear=X.camera.near,ie.shadowCameraFar=X.camera.far,r.pointShadow[f]=ie,r.pointShadowMap[f]=de,r.pointShadowMatrix[f]=R.shadow.matrix,m++}r.point[f]=K,f++}else if(R.isHemisphereLight){let K=t.get(R);K.skyColor.copy(R.color).multiplyScalar(B*L),K.groundColor.copy(R.groundColor).multiplyScalar(B*L),r.hemi[x]=K,x++}}g>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pe.LTC_FLOAT_1,r.rectAreaLTC2=pe.LTC_FLOAT_2):(r.rectAreaLTC1=pe.LTC_HALF_1,r.rectAreaLTC2=pe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pe.LTC_FLOAT_1,r.rectAreaLTC2=pe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=pe.LTC_HALF_1,r.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=l,r.ambient[1]=p,r.ambient[2]=d;let I=r.hash;I.directionalLength===u&&I.pointLength===f&&I.spotLength===v&&I.rectAreaLength===g&&I.hemiLength===x&&I.numDirectionalShadows===y&&I.numPointShadows===m&&I.numSpotShadows===_&&I.numSpotMaps===M&&I.numLightProbes===w||(r.directional.length=u,r.spot.length=v,r.rectArea.length=g,r.point.length=f,r.hemi.length=x,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=_+M-b,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=w,I.directionalLength=u,I.pointLength=f,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=x,I.numDirectionalShadows=y,I.numPointShadows=m,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=w,r.version=_g++)},setupView:function(c,h){let l=0,p=0,d=0,u=0,f=0,v=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){let y=c[g];if(y.isDirectionalLight){let m=r.directional[l];m.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(v),l++}else if(y.isSpotLight){let m=r.spot[d];m.position.setFromMatrixPosition(y.matrixWorld),m.position.applyMatrix4(v),m.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(v),d++}else if(y.isRectAreaLight){let m=r.rectArea[u];m.position.setFromMatrixPosition(y.matrixWorld),m.position.applyMatrix4(v),o.identity(),a.copy(y.matrixWorld),a.premultiply(v),o.extractRotation(a),m.halfWidth.set(.5*y.width,0,0),m.halfHeight.set(0,.5*y.height,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),u++}else if(y.isPointLight){let m=r.point[p];m.position.setFromMatrixPosition(y.matrixWorld),m.position.applyMatrix4(v),p++}else if(y.isHemisphereLight){let m=r.hemi[f];m.direction.setFromMatrixPosition(y.matrixWorld),m.direction.transformDirection(v),f++}}},state:r}}function cp(n,e){let t=new Mg(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){r.push(s)}}}function Sg(n,e){let t=new WeakMap;return{get:function(i,r=0){let s=t.get(i),a;return s===void 0?(a=new cp(n,e),t.set(i,[a])):r>=s.length?(a=new cp(n,e),s.push(a)):a=s[r],a},dispose:function(){t=new WeakMap}}}var va=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wg(n,e,t){let i=new ms,r=new oe,s=new oe,a=new et,o=new va({depthPacking:3201}),c=new ah,h={},l=t.maxTextureSize,p={[Wn]:Zt,[Zt]:Wn,2:2},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new pt;f.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Le(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sp;let x=this.type;function y(b,w){let L=e.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new wi(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,L,d,v,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,L,u,v,null)}function m(b,w,L,I){let D=null,z=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(z!==void 0)D=z;else if(D=L.isPointLight===!0?c:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let R=D.uuid,P=w.uuid,B=h[R];B===void 0&&(B={},h[R]=B);let Z=B[P];Z===void 0&&(Z=D.clone(),B[P]=Z,w.addEventListener("dispose",M)),D=Z}return D.visible=w.visible,D.wireframe=w.wireframe,D.side=I===gn?w.shadowSide!==null?w.shadowSide:w.side:w.shadowSide!==null?w.shadowSide:p[w.side],D.alphaMap=w.alphaMap,D.alphaTest=w.alphaTest,D.map=w.map,D.clipShadows=w.clipShadows,D.clippingPlanes=w.clippingPlanes,D.clipIntersection=w.clipIntersection,D.displacementMap=w.displacementMap,D.displacementScale=w.displacementScale,D.displacementBias=w.displacementBias,D.wireframeLinewidth=w.wireframeLinewidth,D.linewidth=w.linewidth,L.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(n.properties.get(D).light=L),D}function _(b,w,L,I,D){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===gn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let R=e.update(b),P=b.material;if(Array.isArray(P)){let B=R.groups;for(let Z=0,de=B.length;Z<de;Z++){let K=B[Z],X=P[K.materialIndex];if(X&&X.visible){let ie=m(b,X,I,D);b.onBeforeShadow(n,b,w,L,R,ie,K),n.renderBufferDirect(L,null,R,ie,b,K),b.onAfterShadow(n,b,w,L,R,ie,K)}}}else if(P.visible){let B=m(b,P,I,D);b.onBeforeShadow(n,b,w,L,R,B,null),n.renderBufferDirect(L,null,R,B,b,null),b.onAfterShadow(n,b,w,L,R,B,null)}}let z=b.children;for(let R=0,P=z.length;R<P;R++)_(z[R],w,L,I,D)}function M(b){b.target.removeEventListener("dispose",M);for(let w in h){let L=h[w],I=b.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}this.render=function(b,w,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let I=n.getRenderTarget(),D=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),R=n.state;R.setBlending(0),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=x!==gn&&this.type===gn,B=x===gn&&this.type!==gn;for(let Z=0,de=b.length;Z<de;Z++){let K=b[Z],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ie=X.getFrameExtents();if(r.multiply(ie),s.copy(X.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/ie.x),r.x=s.x*ie.x,X.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/ie.y),r.y=s.y*ie.y,X.mapSize.y=s.y)),X.map===null||P===!0||B===!0){let $=this.type!==gn?{minFilter:ni,magFilter:ni}:{};X.map!==null&&X.map.dispose(),X.map=new wi(r.x,r.y,$),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let V=X.getViewportCount();for(let $=0;$<V;$++){let ue=X.getViewport($);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),R.viewport(a),X.updateMatrices(K,$),i=X.getFrustum(),_(w,L,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===gn&&y(X,L),X.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(I,D,z)}}function Tg(n,e,t){let i=t.isWebGL2,r=new function(){let T=!1,se=new et,W=null,q=new et(0,0,0,0);return{setMask:function(ae){W===ae||T||(n.colorMask(ae,ae,ae,ae),W=ae)},setLocked:function(ae){T=ae},setClear:function(ae,me,Me,Se,Ue){Ue===!0&&(ae*=Se,me*=Se,Me*=Se),se.set(ae,me,Me,Se),q.equals(se)===!1&&(n.clearColor(ae,me,Me,Se),q.copy(se))},reset:function(){T=!1,W=null,q.set(-1,0,0,0)}}},s=new function(){let T=!1,se=null,W=null,q=null;return{setTest:function(ae){ae?Q(n.DEPTH_TEST):U(n.DEPTH_TEST)},setMask:function(ae){se===ae||T||(n.depthMask(ae),se=ae)},setFunc:function(ae){if(W!==ae){switch(ae){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}W=ae}},setLocked:function(ae){T=ae},setClear:function(ae){q!==ae&&(n.clearDepth(ae),q=ae)},reset:function(){T=!1,se=null,W=null,q=null}}},a=new function(){let T=!1,se=null,W=null,q=null,ae=null,me=null,Me=null,Se=null,Ue=null;return{setTest:function(we){T||(we?Q(n.STENCIL_TEST):U(n.STENCIL_TEST))},setMask:function(we){se===we||T||(n.stencilMask(we),se=we)},setFunc:function(we,Ee,ze){W===we&&q===Ee&&ae===ze||(n.stencilFunc(we,Ee,ze),W=we,q=Ee,ae=ze)},setOp:function(we,Ee,ze){me===we&&Me===Ee&&Se===ze||(n.stencilOp(we,Ee,ze),me=we,Me=Ee,Se=ze)},setLocked:function(we){T=we},setClear:function(we){Ue!==we&&(n.clearStencil(we),Ue=we)},reset:function(){T=!1,se=null,W=null,q=null,ae=null,me=null,Me=null,Se=null,Ue=null}}},o=new WeakMap,c=new WeakMap,h={},l={},p=new WeakMap,d=[],u=null,f=!1,v=null,g=null,x=null,y=null,m=null,_=null,M=null,b=new Re(0,0,0),w=0,L=!1,I=null,D=null,z=null,R=null,P=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,de=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(K)[1]),Z=de>=1):K.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Z=de>=2);let X=null,ie={},V=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),ue=new et().fromArray(V),E=new et().fromArray($);function S(T,se,W,q){let ae=new Uint8Array(4),me=n.createTexture();n.bindTexture(T,me),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<W;Me++)!i||T!==n.TEXTURE_3D&&T!==n.TEXTURE_2D_ARRAY?n.texImage2D(se+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage3D(se,0,n.RGBA,1,1,q,0,n.RGBA,n.UNSIGNED_BYTE,ae);return me}let F={};function Q(T){h[T]!==!0&&(n.enable(T),h[T]=!0)}function U(T){h[T]!==!1&&(n.disable(T),h[T]=!1)}F[n.TEXTURE_2D]=S(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=S(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(F[n.TEXTURE_2D_ARRAY]=S(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=S(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),s.setFunc(3),H(!1),ne(1),Q(n.CULL_FACE),N(0);let Y={[yn]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)Y[103]=n.MIN,Y[104]=n.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(Y[103]=T.MIN_EXT,Y[104]=T.MAX_EXT)}let O={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[Vc]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[ma]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function N(T,se,W,q,ae,me,Me,Se,Ue,we){if(T!==0){if(f===!1&&(Q(n.BLEND),f=!0),T===5)ae=ae||se,me=me||W,Me=Me||q,se===g&&ae===m||(n.blendEquationSeparate(Y[se],Y[ae]),g=se,m=ae),W===x&&q===y&&me===_&&Me===M||(n.blendFuncSeparate(O[W],O[q],O[me],O[Me]),x=W,y=q,_=me,M=Me),Se.equals(b)!==!1&&Ue===w||(n.blendColor(Se.r,Se.g,Se.b,Ue),b.copy(Se),w=Ue),v=T,L=!1;else if(T!==v||we!==L){if(g===yn&&m===yn||(n.blendEquation(n.FUNC_ADD),g=yn,m=yn),we)switch(T){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}x=null,y=null,_=null,M=null,b.set(0,0,0),w=0,v=T,L=we}}else f===!0&&(U(n.BLEND),f=!1)}function H(T){I!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),I=T)}function ne(T){T!==0?(Q(n.CULL_FACE),T!==D&&(T===1?n.cullFace(n.BACK):T===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):U(n.CULL_FACE),D=T}function te(T,se,W){T?(Q(n.POLYGON_OFFSET_FILL),R===se&&P===W||(n.polygonOffset(se,W),R=se,P=W)):U(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:a},enable:Q,disable:U,bindFramebuffer:function(T,se){return l[T]!==se&&(n.bindFramebuffer(T,se),l[T]=se,i&&(T===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=se),T===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=se)),!0)},drawBuffers:function(T,se){let W=d,q=!1;if(T)if(W=p.get(se),W===void 0&&(W=[],p.set(se,W)),T.isWebGLMultipleRenderTargets){let ae=T.texture;if(W.length!==ae.length||W[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Me=ae.length;me<Me;me++)W[me]=n.COLOR_ATTACHMENT0+me;W.length=ae.length,q=!0}}else W[0]!==n.COLOR_ATTACHMENT0&&(W[0]=n.COLOR_ATTACHMENT0,q=!0);else W[0]!==n.BACK&&(W[0]=n.BACK,q=!0);q&&(t.isWebGL2?n.drawBuffers(W):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(W))},useProgram:function(T){return u!==T&&(n.useProgram(T),u=T,!0)},setBlending:N,setMaterial:function(T,se){T.side===2?U(n.CULL_FACE):Q(n.CULL_FACE);let W=T.side===Zt;se&&(W=!W),H(W),T.blending===1&&T.transparent===!1?N(0):N(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),s.setFunc(T.depthFunc),s.setTest(T.depthTest),s.setMask(T.depthWrite),r.setMask(T.colorWrite);let q=T.stencilWrite;a.setTest(q),q&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),te(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):U(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:H,setCullFace:ne,setLineWidth:function(T){T!==z&&(Z&&n.lineWidth(T),z=T)},setPolygonOffset:te,setScissorTest:function(T){T?Q(n.SCISSOR_TEST):U(n.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=n.TEXTURE0+B-1),X!==T&&(n.activeTexture(T),X=T)},bindTexture:function(T,se,W){W===void 0&&(W=X===null?n.TEXTURE0+B-1:X);let q=ie[W];q===void 0&&(q={type:void 0,texture:void 0},ie[W]=q),q.type===T&&q.texture===se||(X!==W&&(n.activeTexture(W),X=W),n.bindTexture(T,se||F[T]),q.type=T,q.texture=se)},unbindTexture:function(){let T=ie[X];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,se){let W=c.get(se);W===void 0&&(W=new WeakMap,c.set(se,W));let q=W.get(T);q===void 0&&(q=n.getUniformBlockIndex(se,T.name),W.set(T,q))},uniformBlockBinding:function(T,se){let W=c.get(se).get(T);o.get(se)!==W&&(n.uniformBlockBinding(se,W,T.__bindingPointIndex),o.set(se,W))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){ue.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),ue.copy(T))},viewport:function(T){E.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),E.copy(T))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,ie={},l={},p=new WeakMap,d=[],u=null,f=!1,v=null,g=null,x=null,y=null,m=null,_=null,M=null,b=new Re(0,0,0),w=0,L=!1,I=null,D=null,z=null,R=null,P=null,ue.set(0,0,n.canvas.width,n.canvas.height),E.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}}}function Eg(n,e,t,i,r,s,a){let o=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,p,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,S){return u?new OffscreenCanvas(E,S):qo("canvas")}function v(E,S,F,Q){let U=1;if((E.width>Q||E.height>Q)&&(U=Q/Math.max(E.width,E.height)),U<1||S===!0){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let Y=S?Zc:Math.floor,O=Y(U*E.width),N=Y(U*E.height);p===void 0&&(p=f(O,N));let H=F?f(O,N):p;return H.width=O,H.height=N,H.getContext("2d").drawImage(E,0,0,O,N),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+O+"x"+N+")."),H}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E}return E}function g(E){return Ed(E.width)&&Ed(E.height)}function x(E,S){return E.generateMipmaps&&S&&E.minFilter!==ni&&E.minFilter!==Oi}function y(E){n.generateMipmap(E)}function m(E,S,F,Q,U=!1){if(o===!1)return S;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=S;if(S===n.RED&&(F===n.FLOAT&&(Y=n.R32F),F===n.HALF_FLOAT&&(Y=n.R16F),F===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.R8UI),F===n.UNSIGNED_SHORT&&(Y=n.R16UI),F===n.UNSIGNED_INT&&(Y=n.R32UI),F===n.BYTE&&(Y=n.R8I),F===n.SHORT&&(Y=n.R16I),F===n.INT&&(Y=n.R32I)),S===n.RG&&(F===n.FLOAT&&(Y=n.RG32F),F===n.HALF_FLOAT&&(Y=n.RG16F),F===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RGBA){let O=U?Vo:st.getTransfer(Q);F===n.FLOAT&&(Y=n.RGBA32F),F===n.HALF_FLOAT&&(Y=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Y=O===ut?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return Y!==n.R16F&&Y!==n.R32F&&Y!==n.RG16F&&Y!==n.RG32F&&Y!==n.RGBA16F&&Y!==n.RGBA32F||e.get("EXT_color_buffer_float"),Y}function _(E,S,F){return x(E,F)===!0||E.isFramebufferTexture&&E.minFilter!==ni&&E.minFilter!==Oi?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function M(E){return E===ni||E===Ju||E===rc?n.NEAREST:n.LINEAR}function b(E){let S=E.target;S.removeEventListener("dispose",b),(function(F){let Q=i.get(F);if(Q.__webglInit===void 0)return;let U=F.source,Y=d.get(U);if(Y){let O=Y[Q.__cacheKey];O.usedTimes--,O.usedTimes===0&&L(F),Object.keys(Y).length===0&&d.delete(U)}i.remove(F)})(S),S.isVideoTexture&&l.delete(S)}function w(E){let S=E.target;S.removeEventListener("dispose",w),(function(F){let Q=F.texture,U=i.get(F),Y=i.get(Q);if(Y.__webglTexture!==void 0&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(U.__webglFramebuffer[O]))for(let N=0;N<U.__webglFramebuffer[O].length;N++)n.deleteFramebuffer(U.__webglFramebuffer[O][N]);else n.deleteFramebuffer(U.__webglFramebuffer[O]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[O])}else{if(Array.isArray(U.__webglFramebuffer))for(let O=0;O<U.__webglFramebuffer.length;O++)n.deleteFramebuffer(U.__webglFramebuffer[O]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let O=0;O<U.__webglColorRenderbuffer.length;O++)U.__webglColorRenderbuffer[O]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[O]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let O=0,N=Q.length;O<N;O++){let H=i.get(Q[O]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),a.memory.textures--),i.remove(Q[O])}i.remove(Q),i.remove(F)})(S)}function L(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let F=E.source;delete d.get(F)[S.__cacheKey],a.memory.textures--}let I=0;function D(E,S){let F=i.get(E);if(E.isVideoTexture&&(function(Q){let U=a.render.frame;l.get(Q)!==U&&(l.set(Q,U),Q.update())})(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(Q.complete!==!1)return void de(F,E,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+S)}let z={[Si]:n.REPEAT,[xn]:n.CLAMP_TO_EDGE,[Xc]:n.MIRRORED_REPEAT},R={[ni]:n.NEAREST,[Ju]:n.NEAREST_MIPMAP_NEAREST,[rc]:n.NEAREST_MIPMAP_LINEAR,[Oi]:n.LINEAR,[Bm]:n.LINEAR_MIPMAP_NEAREST,[zo]:n.LINEAR_MIPMAP_LINEAR},P={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function B(E,S,F){if(F?(n.texParameteri(E,n.TEXTURE_WRAP_S,z[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,z[S.wrapT]),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,z[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,R[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,R[S.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),E!==n.TEXTURE_3D&&E!==n.TEXTURE_2D_ARRAY||n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),S.wrapS===xn&&S.wrapT===xn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,M(S.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,M(S.minFilter)),S.minFilter!==ni&&S.minFilter!==Oi&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,P[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===ni||S.minFilter!==rc&&S.minFilter!==zo||S.type===kn&&e.has("OES_texture_float_linear")===!1||o===!1&&S.type===yr&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(n.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function Z(E,S){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",b));let Q=S.source,U=d.get(Q);U===void 0&&(U={},d.set(Q,U));let Y=(function(O){let N=[];return N.push(O.wrapS),N.push(O.wrapT),N.push(O.wrapR||0),N.push(O.magFilter),N.push(O.minFilter),N.push(O.anisotropy),N.push(O.internalFormat),N.push(O.format),N.push(O.type),N.push(O.generateMipmaps),N.push(O.premultiplyAlpha),N.push(O.flipY),N.push(O.unpackAlignment),N.push(O.colorSpace),N.join()})(S);if(Y!==E.__cacheKey){U[Y]===void 0&&(U[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),U[Y].usedTimes++;let O=U[E.__cacheKey];O!==void 0&&(U[E.__cacheKey].usedTimes--,O.usedTimes===0&&L(S)),E.__cacheKey=Y,E.__webglTexture=U[Y].texture}return F}function de(E,S,F){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let U=Z(E,S),Y=S.source;t.bindTexture(Q,E.__webglTexture,n.TEXTURE0+F);let O=i.get(Y);if(Y.version!==O.__version||U===!0){t.activeTexture(n.TEXTURE0+F);let N=st.getPrimaries(st.workingColorSpace),H=S.colorSpace===ji?null:st.getPrimaries(S.colorSpace),ne=S.colorSpace===ji||N===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=(function(Ee){return!o&&(Ee.wrapS!==xn||Ee.wrapT!==xn||Ee.minFilter!==ni&&Ee.minFilter!==Oi)})(S)&&g(S.image)===!1,T=v(S.image,te,!1,r.maxTextureSize);T=ue(S,T);let se=g(T)||o,W=s.convert(S.format,S.colorSpace),q,ae=s.convert(S.type),me=m(S.internalFormat,W,ae,S.colorSpace,S.isVideoTexture);B(Q,S,se);let Me=S.mipmaps,Se=o&&S.isVideoTexture!==!0&&me!==Dp,Ue=O.__version===void 0||U===!0,we=_(S,T,se);if(S.isDepthTexture)me=n.DEPTH_COMPONENT,o?me=S.type===kn?n.DEPTH_COMPONENT32F:S.type===zn?n.DEPTH_COMPONENT24:S.type===mr?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:S.type===kn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===gr&&me===n.DEPTH_COMPONENT&&S.type!==kh&&S.type!==zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=zn,ae=s.convert(S.type)),S.format===us&&me===n.DEPTH_COMPONENT&&(me=n.DEPTH_STENCIL,S.type!==mr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=mr,ae=s.convert(S.type))),Ue&&(Se?t.texStorage2D(n.TEXTURE_2D,1,me,T.width,T.height):t.texImage2D(n.TEXTURE_2D,0,me,T.width,T.height,0,W,ae,null));else if(S.isDataTexture)if(Me.length>0&&se){Se&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,me,Me[0].width,Me[0].height);for(let Ee=0,ze=Me.length;Ee<ze;Ee++)q=Me[Ee],Se?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,q.width,q.height,W,ae,q.data):t.texImage2D(n.TEXTURE_2D,Ee,me,q.width,q.height,0,W,ae,q.data);S.generateMipmaps=!1}else Se?(Ue&&t.texStorage2D(n.TEXTURE_2D,we,me,T.width,T.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,W,ae,T.data)):t.texImage2D(n.TEXTURE_2D,0,me,T.width,T.height,0,W,ae,T.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Se&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,me,Me[0].width,Me[0].height,T.depth);for(let Ee=0,ze=Me.length;Ee<ze;Ee++)q=Me[Ee],S.format!==qi?W!==null?Se?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,q.width,q.height,T.depth,W,q.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ee,me,q.width,q.height,T.depth,0,q.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ee,0,0,0,q.width,q.height,T.depth,W,ae,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ee,me,q.width,q.height,T.depth,0,W,ae,q.data)}else{Se&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,me,Me[0].width,Me[0].height);for(let Ee=0,ze=Me.length;Ee<ze;Ee++)q=Me[Ee],S.format!==qi?W!==null?Se?t.compressedTexSubImage2D(n.TEXTURE_2D,Ee,0,0,q.width,q.height,W,q.data):t.compressedTexImage2D(n.TEXTURE_2D,Ee,me,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,q.width,q.height,W,ae,q.data):t.texImage2D(n.TEXTURE_2D,Ee,me,q.width,q.height,0,W,ae,q.data)}else if(S.isDataArrayTexture)Se?(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,me,T.width,T.height,T.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,W,ae,T.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,T.width,T.height,T.depth,0,W,ae,T.data);else if(S.isData3DTexture)Se?(Ue&&t.texStorage3D(n.TEXTURE_3D,we,me,T.width,T.height,T.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,W,ae,T.data)):t.texImage3D(n.TEXTURE_3D,0,me,T.width,T.height,T.depth,0,W,ae,T.data);else if(S.isFramebufferTexture){if(Ue)if(Se)t.texStorage2D(n.TEXTURE_2D,we,me,T.width,T.height);else{let Ee=T.width,ze=T.height;for(let Dt=0;Dt<we;Dt++)t.texImage2D(n.TEXTURE_2D,Dt,me,Ee,ze,0,W,ae,null),Ee>>=1,ze>>=1}}else if(Me.length>0&&se){Se&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,me,Me[0].width,Me[0].height);for(let Ee=0,ze=Me.length;Ee<ze;Ee++)q=Me[Ee],Se?t.texSubImage2D(n.TEXTURE_2D,Ee,0,0,W,ae,q):t.texImage2D(n.TEXTURE_2D,Ee,me,W,ae,q);S.generateMipmaps=!1}else Se?(Ue&&t.texStorage2D(n.TEXTURE_2D,we,me,T.width,T.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,W,ae,T)):t.texImage2D(n.TEXTURE_2D,0,me,W,ae,T);x(S,se)&&y(Q),O.__version=Y.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function K(E,S,F,Q,U,Y){let O=s.convert(F.format,F.colorSpace),N=s.convert(F.type),H=m(F.internalFormat,O,N,F.colorSpace);if(!i.get(S).__hasExternalTextures){let ne=Math.max(1,S.width>>Y),te=Math.max(1,S.height>>Y);U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?t.texImage3D(U,Y,H,ne,te,S.depth,0,O,N,null):t.texImage2D(U,Y,H,ne,te,0,O,N,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),$(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,U,i.get(F).__webglTexture,0,V(S)):(U===n.TEXTURE_2D||U>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,U,i.get(F).__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function X(E,S,F){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer&&!S.stencilBuffer){let Q=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(F||$(S)){let U=S.depthTexture;U&&U.isDepthTexture&&(U.type===kn?Q=n.DEPTH_COMPONENT32F:U.type===zn&&(Q=n.DEPTH_COMPONENT24));let Y=V(S);$(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Y,Q,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,Q,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(S.depthBuffer&&S.stencilBuffer){let Q=V(S);F&&$(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,n.DEPTH24_STENCIL8,S.width,S.height):$(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let Q=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let U=0;U<Q.length;U++){let Y=Q[U],O=s.convert(Y.format,Y.colorSpace),N=s.convert(Y.type),H=m(Y.internalFormat,O,N,Y.colorSpace),ne=V(S);F&&$(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,H,S.width,S.height):$(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,H,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,H,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(E){let S=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(Q,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,Q),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(U.depthTexture).__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),D(U.depthTexture,0);let Y=i.get(U.depthTexture).__webglTexture,O=V(U);if(U.depthTexture.format===gr)$(U)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Y,0);else{if(U.depthTexture.format!==us)throw new Error("Unknown depthTexture format");$(U)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Y,0)}})(S.__webglFramebuffer,E)}else if(F){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]=n.createRenderbuffer(),X(S.__webglDepthbuffer[Q],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),X(S.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function V(E){return Math.min(r.maxSamples,E.samples)}function $(E){let S=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(E,S){let F=E.colorSpace,Q=E.format,U=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===jc||F!==Mn&&F!==ji&&(st.getTransfer(F)===ut?o===!1?e.has("EXT_sRGB")===!0&&Q===qi?(E.format=jc,E.minFilter=Oi,E.generateMipmaps=!1):S=jo.sRGBToLinear(S):Q===qi&&U===fr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}this.allocateTextureUnit=function(){let E=I;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),I+=1,E},this.resetTextureUnits=function(){I=0},this.setTexture2D=D,this.setTexture2DArray=function(E,S){let F=i.get(E);E.version>0&&F.__version!==E.version?de(F,E,S):t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+S)},this.setTexture3D=function(E,S){let F=i.get(E);E.version>0&&F.__version!==E.version?de(F,E,S):t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+S)},this.setTextureCube=function(E,S){let F=i.get(E);E.version>0&&F.__version!==E.version?(function(Q,U,Y){if(U.image.length!==6)return;let O=Z(Q,U),N=U.source;t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+Y);let H=i.get(N);if(N.version!==H.__version||O===!0){t.activeTexture(n.TEXTURE0+Y);let ne=st.getPrimaries(st.workingColorSpace),te=U.colorSpace===ji?null:st.getPrimaries(U.colorSpace),T=U.colorSpace===ji||ne===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let se=U.isCompressedTexture||U.image[0].isCompressedTexture,W=U.image[0]&&U.image[0].isDataTexture,q=[];for(let Ae=0;Ae<6;Ae++)q[Ae]=se||W?W?U.image[Ae].image:U.image[Ae]:v(U.image[Ae],!1,!0,r.maxCubemapSize),q[Ae]=ue(U,q[Ae]);let ae=q[0],me=g(ae)||o,Me=s.convert(U.format,U.colorSpace),Se=s.convert(U.type),Ue=m(U.internalFormat,Me,Se,U.colorSpace),we=o&&U.isVideoTexture!==!0,Ee=H.__version===void 0||O===!0,ze,Dt=_(U,ae,me);if(B(n.TEXTURE_CUBE_MAP,U,me),se){we&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Ue,ae.width,ae.height);for(let Ae=0;Ae<6;Ae++){ze=q[Ae].mipmaps;for(let Je=0;Je<ze.length;Je++){let Xe=ze[Je];U.format!==qi?Me!==null?we?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,0,0,Xe.width,Xe.height,Me,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,Ue,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,0,0,Xe.width,Xe.height,Me,Se,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je,Ue,Xe.width,Xe.height,0,Me,Se,Xe.data)}}}else{ze=U.mipmaps,we&&Ee&&(ze.length>0&&Dt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,Ue,q[0].width,q[0].height));for(let Ae=0;Ae<6;Ae++)if(W){we?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,q[Ae].width,q[Ae].height,Me,Se,q[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ue,q[Ae].width,q[Ae].height,0,Me,Se,q[Ae].data);for(let Je=0;Je<ze.length;Je++){let Xe=ze[Je].image[Ae].image;we?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,0,0,Xe.width,Xe.height,Me,Se,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,Ue,Xe.width,Xe.height,0,Me,Se,Xe.data)}}else{we?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Me,Se,q[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ue,Me,Se,q[Ae]);for(let Je=0;Je<ze.length;Je++){let Xe=ze[Je];we?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,0,0,Me,Se,Xe.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Je+1,Ue,Me,Se,Xe.image[Ae])}}}x(U,me)&&y(n.TEXTURE_CUBE_MAP),H.__version=N.version,U.onUpdate&&U.onUpdate(U)}Q.__version=U.version})(F,E,S):t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+S)},this.rebindTextures=function(E,S,F){let Q=i.get(E);S!==void 0&&K(Q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&ie(E)},this.setupRenderTarget=function(E){let S=E.texture,F=i.get(E),Q=i.get(S);E.addEventListener("dispose",w),E.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,a.memory.textures++);let U=E.isWebGLCubeRenderTarget===!0,Y=E.isWebGLMultipleRenderTargets===!0,O=g(E)||o;if(U){F.__webglFramebuffer=[];for(let N=0;N<6;N++)if(o&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[N]=[];for(let H=0;H<S.mipmaps.length;H++)F.__webglFramebuffer[N][H]=n.createFramebuffer()}else F.__webglFramebuffer[N]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let N=0;N<S.mipmaps.length;N++)F.__webglFramebuffer[N]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Y)if(r.drawBuffers){let N=E.texture;for(let H=0,ne=N.length;H<ne;H++){let te=i.get(N[H]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&$(E)===!1){let N=Y?S:[S];F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let H=0;H<N.length;H++){let ne=N[H];F.__webglColorRenderbuffer[H]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[H]);let te=s.convert(ne.format,ne.colorSpace),T=s.convert(ne.type),se=m(ne.internalFormat,te,T,ne.colorSpace,E.isXRRenderTarget===!0),W=V(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,se,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,F.__webglColorRenderbuffer[H])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),X(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(U){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),B(n.TEXTURE_CUBE_MAP,S,O);for(let N=0;N<6;N++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let H=0;H<S.mipmaps.length;H++)K(F.__webglFramebuffer[N][H],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,H);else K(F.__webglFramebuffer[N],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);x(S,O)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){let N=E.texture;for(let H=0,ne=N.length;H<ne;H++){let te=N[H],T=i.get(te);t.bindTexture(n.TEXTURE_2D,T.__webglTexture),B(n.TEXTURE_2D,te,O),K(F.__webglFramebuffer,E,te,n.COLOR_ATTACHMENT0+H,n.TEXTURE_2D,0),x(te,O)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let N=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?N=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(N,Q.__webglTexture),B(N,S,O),o&&S.mipmaps&&S.mipmaps.length>0)for(let H=0;H<S.mipmaps.length;H++)K(F.__webglFramebuffer[H],E,S,n.COLOR_ATTACHMENT0,N,H);else K(F.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,N,0);x(S,O)&&y(N),t.unbindTexture()}E.depthBuffer&&ie(E)},this.updateRenderTargetMipmap=function(E){let S=g(E)||o,F=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let Q=0,U=F.length;Q<U;Q++){let Y=F[Q];if(x(Y,S)){let O=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,N=i.get(Y).__webglTexture;t.bindTexture(O,N),y(O),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(o&&E.samples>0&&$(E)===!1){let S=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],F=E.width,Q=E.height,U=n.COLOR_BUFFER_BIT,Y=[],O=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=i.get(E),H=E.isWebGLMultipleRenderTargets===!0;if(H)for(let ne=0;ne<S.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let ne=0;ne<S.length;ne++){Y.push(n.COLOR_ATTACHMENT0+ne),E.depthBuffer&&Y.push(O);let te=N.__ignoreDepthValues!==void 0&&N.__ignoreDepthValues;if(te===!1&&(E.depthBuffer&&(U|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(U|=n.STENCIL_BUFFER_BIT)),H&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,N.__webglColorRenderbuffer[ne]),te===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[O]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[O])),H){let T=i.get(S[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,T,0)}n.blitFramebuffer(0,0,F,Q,0,0,F,Q,U,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),H)for(let ne=0;ne<S.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,N.__webglColorRenderbuffer[ne]);let te=i.get(S[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=K,this.useMultisampledRTT=$}function Ag(n,e,t){let i=t.isWebGL2;return{convert:function(r,s=""){let a,o=st.getTransfer(s);if(r===fr)return n.UNSIGNED_BYTE;if(r===Cp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Pp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===kh)return n.UNSIGNED_SHORT;if(r===Rp)return n.INT;if(r===zn)return n.UNSIGNED_INT;if(r===kn)return n.FLOAT;if(r===yr)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===qi)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===gr)return n.DEPTH_COMPONENT;if(r===us)return n.DEPTH_STENCIL;if(r===jc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===Lp)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===Ip)return n.RG_INTEGER;if(r===Up)return n.RGBA_INTEGER;if(r===sc||r===ac||r===oc||r===lc)if(o===ut){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(r===sc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(r===sc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ac)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Ku||r===$u||r===Qu||r===ed){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(r===Ku)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$u)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Qu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ed)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Dp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===td||r===id){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(r===td)return o===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===id)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(r===nd||r===rd||r===sd||r===ad||r===od||r===ld||r===cd||r===hd||r===ud||r===dd||r===pd||r===fd||r===md||r===gd){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(r===nd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===sd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ad)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===od)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ld)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===cd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===hd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ud)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===md)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gd)return o===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===cc||r===vd||r===yd){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(r===cc)return o===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===xd||r===_d||r===bd){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(r===cc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===xd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_d)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===mr?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var oh=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ht=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),x=this._getHandJoint(h,v);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let l=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],d=l.position.distanceTo(p.position),u=.02,f=.005;h.inputState.pinching&&d>u+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=u-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},lh=class extends Xn{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,h=null,l=null,p=null,d=null,u=null,f=null,v=t.getContextAttributes(),g=null,x=null,y=[],m=[],_=new oe,M=null,b=new Ot;b.layers.enable(1),b.viewport=new et;let w=new Ot;w.layers.enable(2),w.viewport=new et;let L=[b,w],I=new oh;I.layers.enable(1),I.layers.enable(2);let D=null,z=null;function R(V){let $=m.indexOf(V.inputSource);if($===-1)return;let ue=y[$];ue!==void 0&&(ue.update(V.inputSource,V.frame,h||a),ue.dispatchEvent({type:V.type,data:V.inputSource}))}function P(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",B);for(let V=0;V<y.length;V++){let $=m[V];$!==null&&(m[V]=null,y[V].disconnect($))}D=null,z=null,e.setRenderTarget(g),u=null,d=null,p=null,r=null,x=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}function B(V){for(let $=0;$<V.removed.length;$++){let ue=V.removed[$],E=m.indexOf(ue);E>=0&&(m[E]=null,y[E].disconnect(ue))}for(let $=0;$<V.added.length;$++){let ue=V.added[$],E=m.indexOf(ue);if(E===-1){for(let F=0;F<y.length;F++){if(F>=m.length){m.push(ue),E=F;break}if(m[F]===null){m[F]=ue,E=F;break}}if(E===-1)break}let S=y[E];S&&S.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=y[V];return $===void 0&&($=new ua,y[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=y[V];return $===void 0&&($=new ua,y[V]=$),$.getGripSpace()},this.getHand=function(V){let $=y[V];return $===void 0&&($=new ua,y[V]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",P),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let $={antialias:r.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new wi(u.framebufferWidth,u.framebufferHeight,{format:qi,type:fr,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let $=null,ue=null,E=null;v.depth&&(E=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?us:gr,ue=v.stencil?mr:zn);let S={colorFormat:t.RGBA8,depthFormat:E,scaleFactor:s};p=new XRWebGLBinding(r,t),d=p.createProjectionLayer(S),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new wi(d.textureWidth,d.textureHeight,{format:qi,type:fr,depthTexture:new tl(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let Z=new A,de=new A;function K(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;I.near=w.near=b.near=V.near,I.far=w.far=b.far=V.far,D===I.near&&z===I.far||(r.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,z=I.far);let $=V.parent,ue=I.cameras;K(I,$);for(let E=0;E<ue.length;E++)K(ue[E],$);ue.length===2?(function(E,S,F){Z.setFromMatrixPosition(S.matrixWorld),de.setFromMatrixPosition(F.matrixWorld);let Q=Z.distanceTo(de),U=S.projectionMatrix.elements,Y=F.projectionMatrix.elements,O=U[14]/(U[10]-1),N=U[14]/(U[10]+1),H=(U[9]+1)/U[5],ne=(U[9]-1)/U[5],te=(U[8]-1)/U[0],T=(Y[8]+1)/Y[0],se=O*te,W=O*T,q=Q/(-te+T),ae=q*-te;S.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(ae),E.translateZ(q),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert();let me=O+q,Me=N+q,Se=se-ae,Ue=W+(Q-ae),we=H*N/Me*me,Ee=ne*N/Me*me;E.projectionMatrix.makePerspective(Se,Ue,we,Ee,me,Me),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()})(I,b,w):I.projectionMatrix.copy(b.projectionMatrix),(function(E,S,F){F===null?E.matrix.copy(S.matrixWorld):(E.matrix.copy(F.matrixWorld),E.matrix.invert(),E.matrix.multiply(S.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(S.projectionMatrix),E.projectionMatrixInverse.copy(S.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Yc*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(V,I,$)},this.getCamera=function(){return I},this.getFoveation=function(){if(d!==null||u!==null)return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)};let X=null,ie=new Gp;ie.setAnimationLoop((function(V,$){if(l=$.getViewerPose(h||a),f=$,l!==null){let ue=l.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let E=!1;ue.length!==I.cameras.length&&(I.cameras.length=0,E=!0);for(let S=0;S<ue.length;S++){let F=ue[S],Q=null;if(u!==null)Q=u.getViewport(F);else{let Y=p.getViewSubImage(d,F);Q=Y.viewport,S===0&&(e.setRenderTargetTextures(x,Y.colorTexture,d.ignoreDepthValues?void 0:Y.depthStencilTexture),e.setRenderTarget(x))}let U=L[S];U===void 0&&(U=new Ot,U.layers.enable(S),U.viewport=new et,L[S]=U),U.matrix.fromArray(F.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(F.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(Q.x,Q.y,Q.width,Q.height),S===0&&(I.matrix.copy(U.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),E===!0&&I.cameras.push(U)}}for(let ue=0;ue<y.length;ue++){let E=m[ue],S=y[ue];E!==null&&S!==void 0&&S.update(E,$,h||a)}X&&X(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),f=null})),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}};function Cg(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Zt&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Zt&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap){r.lightMap.value=s.lightMap;let o=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,r.lightMapTransform)}s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,kp(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(h,l){l.gradientMap&&(h.gradientMap.value=l.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(h,l){h.specular.value.copy(l.specular),h.shininess.value=Math.max(l.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(h,l){h.metalness.value=l.metalness,l.metalnessMap&&(h.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,h.metalnessMapTransform)),h.roughness.value=l.roughness,l.roughnessMap&&(h.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,h.roughnessMapTransform)),e.get(l).envMap&&(h.envMapIntensity.value=l.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(h,l,p){h.ior.value=l.ior,l.sheen>0&&(h.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),h.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(h.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,h.sheenColorMapTransform)),l.sheenRoughnessMap&&(h.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,h.sheenRoughnessMapTransform))),l.clearcoat>0&&(h.clearcoat.value=l.clearcoat,h.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(h.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,h.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(h.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Zt&&h.clearcoatNormalScale.value.negate())),l.iridescence>0&&(h.iridescence.value=l.iridescence,h.iridescenceIOR.value=l.iridescenceIOR,h.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(h.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,h.iridescenceMapTransform)),l.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),l.transmission>0&&(h.transmission.value=l.transmission,h.transmissionSamplerMap.value=p.texture,h.transmissionSamplerSize.value.set(p.width,p.height),l.transmissionMap&&(h.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,h.transmissionMapTransform)),h.thickness.value=l.thickness,l.thicknessMap&&(h.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=l.attenuationDistance,h.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(h.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(h.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=l.specularIntensity,h.specularColor.value.copy(l.specularColor),l.specularColorMap&&(h.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,h.specularColorMapTransform)),l.specularIntensityMap&&(h.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,h.specularIntensityMapTransform))})(r,s,c)):s.isMeshMatcapMaterial?(i(r,s),(function(h,l){l.matcap&&(h.matcap.value=l.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(h,l){let p=e.get(l).light;h.referencePosition.value.setFromMatrixPosition(p.matrixWorld),h.nearDistance.value=p.shadow.camera.near,h.farDistance.value=p.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(h,l){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,l.map&&(h.map.value=l.map,t(l.map,h.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(h,l){h.dashSize.value=l.dashSize,h.totalSize.value=l.dashSize+l.gapSize,h.scale.value=l.scale})(r,s)):s.isPointsMaterial?(function(h,l,p,d){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,h.size.value=l.size*p,h.scale.value=.5*d,l.map&&(h.map.value=l.map,t(l.map,h.uvTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,t(l.alphaMap,h.alphaMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(h,l){h.diffuse.value.copy(l.color),h.opacity.value=l.opacity,h.rotation.value=l.rotation,l.map&&(h.map.value=l.map,t(l.map,h.mapTransform)),l.alphaMap&&(h.alphaMap.value=l.alphaMap,t(l.alphaMap,h.alphaMapTransform)),l.alphaTest>0&&(h.alphaTest.value=l.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Pg(n,e,t,i){let r={},s={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(p,d,u,f){let v=p.value,g=d+"_"+u;if(f[g]===void 0)return f[g]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let x=f[g];if(typeof v=="number"||typeof v=="boolean"){if(x!==v)return f[g]=v,!0}else if(x.equals(v)===!1)return x.copy(v),!0}return!1}function h(p){let d={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(d.boundary=4,d.storage=4):p.isVector2?(d.boundary=8,d.storage=8):p.isVector3||p.isColor?(d.boundary=16,d.storage=12):p.isVector4?(d.boundary=16,d.storage=16):p.isMatrix3?(d.boundary=48,d.storage=48):p.isMatrix4?(d.boundary=64,d.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),d}function l(p){let d=p.target;d.removeEventListener("dispose",l);let u=a.indexOf(d.__bindingPointIndex);a.splice(u,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(p,d){let u=d.program;i.uniformBlockBinding(p,u)},update:function(p,d){let u=r[p.id];u===void 0&&((function(g){let x=g.uniforms,y=0,m=16;for(let M=0,b=x.length;M<b;M++){let w=Array.isArray(x[M])?x[M]:[x[M]];for(let L=0,I=w.length;L<I;L++){let D=w[L],z=Array.isArray(D.value)?D.value:[D.value];for(let R=0,P=z.length;R<P;R++){let B=h(z[R]),Z=y%m;Z!==0&&m-Z<B.boundary&&(y+=m-Z),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=B.storage}}}let _=y%m;_>0&&(y+=m-_),g.__size=y,g.__cache={}})(p),u=(function(g){let x=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=x;let y=n.createBuffer(),m=g.__size,_=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,m,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y})(p),r[p.id]=u,p.addEventListener("dispose",l));let f=d.program;i.updateUBOMapping(p,f);let v=e.render.frame;s[p.id]!==v&&((function(g){let x=r[g.id],y=g.uniforms,m=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let _=0,M=y.length;_<M;_++){let b=Array.isArray(y[_])?y[_]:[y[_]];for(let w=0,L=b.length;w<L;w++){let I=b[w];if(c(I,_,w,m)===!0){let D=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],R=0;for(let P=0;P<z.length;P++){let B=z[P],Z=h(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,D+R,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,R),R+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),s[p.id]=v)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);a=[],r={},s={}}}}var ya=class{constructor(e={}){let{canvas:t=zm(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:p=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:a;let u=new Uint32Array(4),f=new Int32Array(4),v=null,g=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this._useLegacyLights=!1,this.toneMapping=Vn,this.toneMappingExposure=1;let m=this,_=!1,M=0,b=0,w=null,L=-1,I=null,D=new et,z=new et,R=null,P=new Re(0),B=0,Z=t.width,de=t.height,K=1,X=null,ie=null,V=new et(0,0,Z,de),$=new et(0,0,Z,de),ue=!1,E=new ms,S=!1,F=!1,Q=null,U=new Be,Y=new oe,O=new A,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function H(){return w===null?K:1}let ne,te,T,se,W,q,ae,me,Me,Se,Ue,we,Ee,ze,Dt,Ae,Je,Xe,$a,Br,Qa,yi,pi,Fr,J=i;function eo(C,j){for(let ee=0;ee<C.length;ee++){let le=C[ee],re=t.getContext(le,j);if(re!==null)return re}return null}try{let C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Du,!1),t.addEventListener("webglcontextrestored",Nu,!1),t.addEventListener("webglcontextcreationerror",Ou,!1),J===null){let j=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&j.shift(),J=eo(j,C),J===null)throw eo(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&J instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),J.getShaderPrecisionFormat===void 0&&(J.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function Js(){ne=new u0(J),te=new o0(J,ne,e),ne.init(te),yi=new Ag(J,ne,te),T=new Tg(J,ne,te),se=new f0(J),W=new gg,q=new Eg(J,ne,T,W,te,yi,se),ae=new c0(m),me=new h0(m),Me=new n0(J,te),pi=new s0(J,ne,Me,te),Se=new d0(J,Me,se,pi),Ue=new y0(J,Se,Me,se),$a=new v0(J,te,q),Ae=new l0(W),we=new mg(m,ae,me,ne,te,pi,Ae),Ee=new Cg(m,W),ze=new yg,Dt=new Sg(ne,te),Xe=new r0(m,ae,me,T,Ue,d,c),Je=new wg(m,Ue,te),Fr=new Pg(J,se,te,T),Br=new a0(J,ne,se,te),Qa=new p0(J,ne,se,te),se.programs=we.programs,m.capabilities=te,m.extensions=ne,m.properties=W,m.renderLists=ze,m.shadowMap=Je,m.state=T,m.info=se}Js();let Xt=new lh(m,J);function Du(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Nu(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=se.autoReset,j=Je.enabled,ee=Je.autoUpdate,le=Je.needsUpdate,re=Je.type;Js(),se.autoReset=C,Je.enabled=j,Je.autoUpdate=ee,Je.needsUpdate=le,Je.type=re}function Ou(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Bu(C){let j=C.target;j.removeEventListener("dispose",Bu),(function(ee){(function(le){let re=W.get(le).programs;re!==void 0&&(re.forEach((function(ge){we.releaseProgram(ge)})),le.isShaderMaterial&&we.releaseShaderCache(le))})(ee),W.remove(ee)})(j)}function Fu(C,j,ee){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,io(C,j,ee),C.side=Wn,C.needsUpdate=!0,io(C,j,ee),C.side=2):io(C,j,ee)}this.xr=Xt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let C=ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(C){C!==void 0&&(K=C,this.setSize(Z,de,!1))},this.getSize=function(C){return C.set(Z,de)},this.setSize=function(C,j,ee=!0){Xt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=C,de=j,t.width=Math.floor(C*K),t.height=Math.floor(j*K),ee===!0&&(t.style.width=C+"px",t.style.height=j+"px"),this.setViewport(0,0,C,j))},this.getDrawingBufferSize=function(C){return C.set(Z*K,de*K).floor()},this.setDrawingBufferSize=function(C,j,ee){Z=C,de=j,K=ee,t.width=Math.floor(C*ee),t.height=Math.floor(j*ee),this.setViewport(0,0,C,j)},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(V)},this.setViewport=function(C,j,ee,le){C.isVector4?V.set(C.x,C.y,C.z,C.w):V.set(C,j,ee,le),T.viewport(D.copy(V).multiplyScalar(K).floor())},this.getScissor=function(C){return C.copy($)},this.setScissor=function(C,j,ee,le){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,j,ee,le),T.scissor(z.copy($).multiplyScalar(K).floor())},this.getScissorTest=function(){return ue},this.setScissorTest=function(C){T.setScissorTest(ue=C)},this.setOpaqueSort=function(C){X=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(C=!0,j=!0,ee=!0){let le=0;if(C){let re=!1;if(w!==null){let ge=w.texture.format;re=ge===Up||ge===Ip||ge===Lp}if(re){let ge=w.texture.type,Ce=ge===fr||ge===zn||ge===kh||ge===mr||ge===Cp||ge===Pp,Pe=Xe.getClearColor(),ke=Xe.getClearAlpha(),He=Pe.r,qe=Pe.g,Ye=Pe.b;Ce?(u[0]=He,u[1]=qe,u[2]=Ye,u[3]=ke,J.clearBufferuiv(J.COLOR,0,u)):(f[0]=He,f[1]=qe,f[2]=Ye,f[3]=ke,J.clearBufferiv(J.COLOR,0,f))}else le|=J.COLOR_BUFFER_BIT}j&&(le|=J.DEPTH_BUFFER_BIT),ee&&(le|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Du,!1),t.removeEventListener("webglcontextrestored",Nu,!1),t.removeEventListener("webglcontextcreationerror",Ou,!1),ze.dispose(),Dt.dispose(),W.dispose(),ae.dispose(),me.dispose(),Ue.dispose(),pi.dispose(),Fr.dispose(),we.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",zu),Xt.removeEventListener("sessionend",ku),Q&&(Q.dispose(),Q=null),nr.stop()},this.renderBufferDirect=function(C,j,ee,le,re,ge){j===null&&(j=N);let Ce=re.isMesh&&re.matrixWorld.determinant()<0,Pe=(function(Et,xi,li,Ze,Ke){xi.isScene!==!0&&(xi=N),q.resetTextureUnits();let Ks=xi.fog,ec=Ze.isMeshStandardMaterial?xi.environment:null,bm=w===null?m.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Mn,no=(Ze.isMeshStandardMaterial?me:ae).get(Ze.envMap||ec),Mm=Ze.vertexColors===!0&&!!li.attributes.color&&li.attributes.color.itemSize===4,Sm=!!li.attributes.tangent&&(!!Ze.normalMap||Ze.anisotropy>0),wm=!!li.morphAttributes.position,Tm=!!li.morphAttributes.normal,Em=!!li.morphAttributes.color,qu=Vn;Ze.toneMapped&&(w!==null&&w.isXRRenderTarget!==!0||(qu=m.toneMapping));let ju=li.morphAttributes.position||li.morphAttributes.normal||li.morphAttributes.color,Am=ju!==void 0?ju.length:0,Qe=W.get(Ze),Rm=g.state.lights;if(S===!0&&(F===!0||Et!==I)){let _i=Et===I&&Ze.id===L;Ae.setState(Ze,Et,_i)}let Li=!1;Ze.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Rm.state.version||Qe.outputColorSpace!==bm||Ke.isBatchedMesh&&Qe.batching===!1?Li=!0:Ke.isBatchedMesh||Qe.batching!==!0?Ke.isInstancedMesh&&Qe.instancing===!1?Li=!0:Ke.isInstancedMesh||Qe.instancing!==!0?Ke.isSkinnedMesh&&Qe.skinning===!1?Li=!0:Ke.isSkinnedMesh||Qe.skinning!==!0?Ke.isInstancedMesh&&Qe.instancingColor===!0&&Ke.instanceColor===null||Ke.isInstancedMesh&&Qe.instancingColor===!1&&Ke.instanceColor!==null||Qe.envMap!==no||Ze.fog===!0&&Qe.fog!==Ks?Li=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===Ae.numPlanes&&Qe.numIntersection===Ae.numIntersection?(Qe.vertexAlphas!==Mm||Qe.vertexTangents!==Sm||Qe.morphTargets!==wm||Qe.morphNormals!==Tm||Qe.morphColors!==Em||Qe.toneMapping!==qu||te.isWebGL2===!0&&Qe.morphTargetsCount!==Am)&&(Li=!0):Li=!0:Li=!0:Li=!0:Li=!0:(Li=!0,Qe.__version=Ze.version);let sr=Qe.currentProgram;Li===!0&&(sr=io(Ze,xi,Ke));let Yu=!1,$s=!1,tc=!1,qt=sr.getUniforms(),ar=Qe.uniforms;if(T.useProgram(sr.program)&&(Yu=!0,$s=!0,tc=!0),Ze.id!==L&&(L=Ze.id,$s=!0),Yu||I!==Et){qt.setValue(J,"projectionMatrix",Et.projectionMatrix),qt.setValue(J,"viewMatrix",Et.matrixWorldInverse);let _i=qt.map.cameraPosition;_i!==void 0&&_i.setValue(J,O.setFromMatrixPosition(Et.matrixWorld)),te.logarithmicDepthBuffer&&qt.setValue(J,"logDepthBufFC",2/(Math.log(Et.far+1)/Math.LN2)),(Ze.isMeshPhongMaterial||Ze.isMeshToonMaterial||Ze.isMeshLambertMaterial||Ze.isMeshBasicMaterial||Ze.isMeshStandardMaterial||Ze.isShaderMaterial)&&qt.setValue(J,"isOrthographic",Et.isOrthographicCamera===!0),I!==Et&&(I=Et,$s=!0,tc=!0)}if(Ke.isSkinnedMesh){qt.setOptional(J,Ke,"bindMatrix"),qt.setOptional(J,Ke,"bindMatrixInverse");let _i=Ke.skeleton;_i&&(te.floatVertexTextures?(_i.boneTexture===null&&_i.computeBoneTexture(),qt.setValue(J,"boneTexture",_i.boneTexture,q)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ke.isBatchedMesh&&(qt.setOptional(J,Ke,"batchingTexture"),qt.setValue(J,"batchingTexture",Ke._matricesTexture,q));let ic=li.morphAttributes;(ic.position!==void 0||ic.normal!==void 0||ic.color!==void 0&&te.isWebGL2===!0)&&$a.update(Ke,li,sr),($s||Qe.receiveShadow!==Ke.receiveShadow)&&(Qe.receiveShadow=Ke.receiveShadow,qt.setValue(J,"receiveShadow",Ke.receiveShadow)),Ze.isMeshGouraudMaterial&&Ze.envMap!==null&&(ar.envMap.value=no,ar.flipEnvMap.value=no.isCubeTexture&&no.isRenderTargetTexture===!1?-1:1),$s&&(qt.setValue(J,"toneMappingExposure",m.toneMappingExposure),Qe.needsLights&&(Ii=tc,(Wi=ar).ambientLightColor.needsUpdate=Ii,Wi.lightProbe.needsUpdate=Ii,Wi.directionalLights.needsUpdate=Ii,Wi.directionalLightShadows.needsUpdate=Ii,Wi.pointLights.needsUpdate=Ii,Wi.pointLightShadows.needsUpdate=Ii,Wi.spotLights.needsUpdate=Ii,Wi.spotLightShadows.needsUpdate=Ii,Wi.rectAreaLights.needsUpdate=Ii,Wi.hemisphereLights.needsUpdate=Ii),Ks&&Ze.fog===!0&&Ee.refreshFogUniforms(ar,Ks),Ee.refreshMaterialUniforms(ar,Ze,K,de,Q),ls.upload(J,Wu(Qe),ar,q));var Wi,Ii;if(Ze.isShaderMaterial&&Ze.uniformsNeedUpdate===!0&&(ls.upload(J,Wu(Qe),ar,q),Ze.uniformsNeedUpdate=!1),Ze.isSpriteMaterial&&qt.setValue(J,"center",Ke.center),qt.setValue(J,"modelViewMatrix",Ke.modelViewMatrix),qt.setValue(J,"normalMatrix",Ke.normalMatrix),qt.setValue(J,"modelMatrix",Ke.matrixWorld),Ze.isShaderMaterial||Ze.isRawShaderMaterial){let _i=Ze.uniformsGroups;for(let nc=0,Cm=_i.length;nc<Cm;nc++)if(te.isWebGL2){let Zu=_i[nc];Fr.update(Zu,sr),Fr.bind(Zu,sr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return sr})(C,j,ee,le,re);T.setMaterial(le,Ce);let ke=ee.index,He=1;if(le.wireframe===!0){if(ke=Se.getWireframeAttribute(ee),ke===void 0)return;He=2}let qe=ee.drawRange,Ye=ee.attributes.position,gt=qe.start*He,Pi=(qe.start+qe.count)*He;ge!==null&&(gt=Math.max(gt,ge.start*He),Pi=Math.min(Pi,(ge.start+ge.count)*He)),ke!==null?(gt=Math.max(gt,0),Pi=Math.min(Pi,ke.count)):Ye!=null&&(gt=Math.max(gt,0),Pi=Math.min(Pi,Ye.count));let hn=Pi-gt;if(hn<0||hn===1/0)return;let rr;pi.setup(re,le,Pe,ee,ke);let vt=Br;if(ke!==null&&(rr=Me.get(ke),vt=Qa,vt.setIndex(rr)),re.isMesh)le.wireframe===!0?(T.setLineWidth(le.wireframeLinewidth*H()),vt.setMode(J.LINES)):vt.setMode(J.TRIANGLES);else if(re.isLine){let Et=le.linewidth;Et===void 0&&(Et=1),T.setLineWidth(Et*H()),re.isLineSegments?vt.setMode(J.LINES):re.isLineLoop?vt.setMode(J.LINE_LOOP):vt.setMode(J.LINE_STRIP)}else re.isPoints?vt.setMode(J.POINTS):re.isSprite&&vt.setMode(J.TRIANGLES);if(re.isBatchedMesh)vt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else if(re.isInstancedMesh)vt.renderInstances(gt,hn,re.count);else if(ee.isInstancedBufferGeometry){let Et=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,xi=Math.min(ee.instanceCount,Et);vt.renderInstances(gt,hn,xi)}else vt.render(gt,hn)},this.compile=function(C,j,ee=null){ee===null&&(ee=C),g=Dt.get(ee),g.init(),y.push(g),ee.traverseVisible((function(re){re.isLight&&re.layers.test(j.layers)&&(g.pushLight(re),re.castShadow&&g.pushShadow(re))})),C!==ee&&C.traverseVisible((function(re){re.isLight&&re.layers.test(j.layers)&&(g.pushLight(re),re.castShadow&&g.pushShadow(re))})),g.setupLights(m._useLegacyLights);let le=new Set;return C.traverse((function(re){let ge=re.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let Pe=ge[Ce];Fu(Pe,ee,re),le.add(Pe)}else Fu(ge,ee,re),le.add(ge)})),y.pop(),g=null,le},this.compileAsync=function(C,j,ee=null){let le=this.compile(C,j,ee);return new Promise((re=>{function ge(){le.forEach((function(Ce){W.get(Ce).currentProgram.isReady()&&le.delete(Ce)})),le.size!==0?setTimeout(ge,10):re(C)}ne.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)}))};let Ql=null;function zu(){nr.stop()}function ku(){nr.start()}let nr=new Gp;function Gu(C,j,ee,le){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)ee=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||E.intersectsSprite(C)){le&&O.setFromMatrixPosition(C.matrixWorld).applyMatrix4(U);let ge=Ue.update(C),Ce=C.material;Ce.visible&&v.push(C,ge,Ce,ee,O.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||E.intersectsObject(C))){let ge=Ue.update(C),Ce=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),O.copy(C.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),O.copy(ge.boundingSphere.center)),O.applyMatrix4(C.matrixWorld).applyMatrix4(U)),Array.isArray(Ce)){let Pe=ge.groups;for(let ke=0,He=Pe.length;ke<He;ke++){let qe=Pe[ke],Ye=Ce[qe.materialIndex];Ye&&Ye.visible&&v.push(C,ge,Ye,ee,O.z,qe)}}else Ce.visible&&v.push(C,ge,Ce,ee,O.z,null)}}let re=C.children;for(let ge=0,Ce=re.length;ge<Ce;ge++)Gu(re[ge],j,ee,le)}function Vu(C,j,ee,le){let re=C.opaque,ge=C.transmissive,Ce=C.transparent;g.setupLightsView(ee),S===!0&&Ae.setGlobalState(m.clippingPlanes,ee),ge.length>0&&(function(Pe,ke,He,qe){if((He.isScene===!0?He.overrideMaterial:null)!==null)return;let gt=te.isWebGL2;Q===null&&(Q=new wi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")?yr:fr,minFilter:zo,samples:gt?4:0})),m.getDrawingBufferSize(Y),gt?Q.setSize(Y.x,Y.y):Q.setSize(Zc(Y.x),Zc(Y.y));let Pi=m.getRenderTarget();m.setRenderTarget(Q),m.getClearColor(P),B=m.getClearAlpha(),B<1&&m.setClearColor(16777215,.5),m.clear();let hn=m.toneMapping;m.toneMapping=Vn,to(Pe,He,qe),q.updateMultisampleRenderTarget(Q),q.updateRenderTargetMipmap(Q);let rr=!1;for(let vt=0,Et=ke.length;vt<Et;vt++){let xi=ke[vt],li=xi.object,Ze=xi.geometry,Ke=xi.material,Ks=xi.group;if(Ke.side===2&&li.layers.test(qe.layers)){let ec=Ke.side;Ke.side=Zt,Ke.needsUpdate=!0,Hu(li,He,qe,Ze,Ke,Ks),Ke.side=ec,Ke.needsUpdate=!0,rr=!0}}rr===!0&&(q.updateMultisampleRenderTarget(Q),q.updateRenderTargetMipmap(Q)),m.setRenderTarget(Pi),m.setClearColor(P,B),m.toneMapping=hn})(re,ge,j,ee),le&&T.viewport(D.copy(le)),re.length>0&&to(re,j,ee),ge.length>0&&to(ge,j,ee),Ce.length>0&&to(Ce,j,ee),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function to(C,j,ee){let le=j.isScene===!0?j.overrideMaterial:null;for(let re=0,ge=C.length;re<ge;re++){let Ce=C[re],Pe=Ce.object,ke=Ce.geometry,He=le===null?Ce.material:le,qe=Ce.group;Pe.layers.test(ee.layers)&&Hu(Pe,j,ee,ke,He,qe)}}function Hu(C,j,ee,le,re,ge){C.onBeforeRender(m,j,ee,le,re,ge),C.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(m,j,ee,le,C,ge),re.transparent===!0&&re.side===2&&re.forceSinglePass===!1?(re.side=Zt,re.needsUpdate=!0,m.renderBufferDirect(ee,j,le,re,C,ge),re.side=Wn,re.needsUpdate=!0,m.renderBufferDirect(ee,j,le,re,C,ge),re.side=2):m.renderBufferDirect(ee,j,le,re,C,ge),C.onAfterRender(m,j,ee,le,re,ge)}function io(C,j,ee){j.isScene!==!0&&(j=N);let le=W.get(C),re=g.state.lights,ge=g.state.shadowsArray,Ce=re.state.version,Pe=we.getParameters(C,re.state,ge,j,ee),ke=we.getProgramCacheKey(Pe),He=le.programs;le.environment=C.isMeshStandardMaterial?j.environment:null,le.fog=j.fog,le.envMap=(C.isMeshStandardMaterial?me:ae).get(C.envMap||le.environment),He===void 0&&(C.addEventListener("dispose",Bu),He=new Map,le.programs=He);let qe=He.get(ke);if(qe!==void 0){if(le.currentProgram===qe&&le.lightsStateVersion===Ce)return Xu(C,Pe),qe}else Pe.uniforms=we.getUniforms(C),C.onBuild(ee,Pe,m),C.onBeforeCompile(Pe,m),qe=we.acquireProgram(Pe,ke),He.set(ke,qe),le.uniforms=Pe.uniforms;let Ye=le.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ye.clippingPlanes=Ae.uniform),Xu(C,Pe),le.needsLights=(function(gt){return gt.isMeshLambertMaterial||gt.isMeshToonMaterial||gt.isMeshPhongMaterial||gt.isMeshStandardMaterial||gt.isShadowMaterial||gt.isShaderMaterial&&gt.lights===!0})(C),le.lightsStateVersion=Ce,le.needsLights&&(Ye.ambientLightColor.value=re.state.ambient,Ye.lightProbe.value=re.state.probe,Ye.directionalLights.value=re.state.directional,Ye.directionalLightShadows.value=re.state.directionalShadow,Ye.spotLights.value=re.state.spot,Ye.spotLightShadows.value=re.state.spotShadow,Ye.rectAreaLights.value=re.state.rectArea,Ye.ltc_1.value=re.state.rectAreaLTC1,Ye.ltc_2.value=re.state.rectAreaLTC2,Ye.pointLights.value=re.state.point,Ye.pointLightShadows.value=re.state.pointShadow,Ye.hemisphereLights.value=re.state.hemi,Ye.directionalShadowMap.value=re.state.directionalShadowMap,Ye.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ye.spotShadowMap.value=re.state.spotShadowMap,Ye.spotLightMatrix.value=re.state.spotLightMatrix,Ye.spotLightMap.value=re.state.spotLightMap,Ye.pointShadowMap.value=re.state.pointShadowMap,Ye.pointShadowMatrix.value=re.state.pointShadowMatrix),le.currentProgram=qe,le.uniformsList=null,qe}function Wu(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=ls.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Xu(C,j){let ee=W.get(C);ee.outputColorSpace=j.outputColorSpace,ee.batching=j.batching,ee.instancing=j.instancing,ee.instancingColor=j.instancingColor,ee.skinning=j.skinning,ee.morphTargets=j.morphTargets,ee.morphNormals=j.morphNormals,ee.morphColors=j.morphColors,ee.morphTargetsCount=j.morphTargetsCount,ee.numClippingPlanes=j.numClippingPlanes,ee.numIntersection=j.numClipIntersection,ee.vertexAlphas=j.vertexAlphas,ee.vertexTangents=j.vertexTangents,ee.toneMapping=j.toneMapping}nr.setAnimationLoop((function(C){Ql&&Ql(C)})),typeof self<"u"&&nr.setContext(self),this.setAnimationLoop=function(C){Ql=C,Xt.setAnimationLoop(C),C===null?nr.stop():nr.start()},Xt.addEventListener("sessionstart",zu),Xt.addEventListener("sessionend",ku),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(j),j=Xt.getCamera()),C.isScene===!0&&C.onBeforeRender(m,C,j,w),g=Dt.get(C,y.length),g.init(),y.push(g),U.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),E.setFromProjectionMatrix(U),F=this.localClippingEnabled,S=Ae.init(this.clippingPlanes,F),v=ze.get(C,x.length),v.init(),x.push(v),Gu(C,j,0,m.sortObjects),v.finish(),m.sortObjects===!0&&v.sort(X,ie),this.info.render.frame++,S===!0&&Ae.beginShadows();let ee=g.state.shadowsArray;if(Je.render(ee,C,j),S===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset(),Xe.render(v,C),g.setupLights(m._useLegacyLights),j.isArrayCamera){let le=j.cameras;for(let re=0,ge=le.length;re<ge;re++){let Ce=le[re];Vu(v,C,Ce,Ce.viewport)}}else Vu(v,C,j);w!==null&&(q.updateMultisampleRenderTarget(w),q.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(m,C,j),pi.resetDefaultState(),L=-1,I=null,y.pop(),g=y.length>0?y[y.length-1]:null,x.pop(),v=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,j,ee){W.get(C.texture).__webglTexture=j,W.get(C.depthTexture).__webglTexture=ee;let le=W.get(C);le.__hasExternalTextures=!0,le.__hasExternalTextures&&(le.__autoAllocateDepthBuffer=ee===void 0,le.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,j){let ee=W.get(C);ee.__webglFramebuffer=j,ee.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,ee=0){w=C,M=j,b=ee;let le=!0,re=null,ge=!1,Ce=!1;if(C){let Pe=W.get(C);Pe.__useDefaultFramebuffer!==void 0?(T.bindFramebuffer(J.FRAMEBUFFER,null),le=!1):Pe.__webglFramebuffer===void 0?q.setupRenderTarget(C):Pe.__hasExternalTextures&&q.rebindTextures(C,W.get(C.texture).__webglTexture,W.get(C.depthTexture).__webglTexture);let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ce=!0);let He=W.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(re=Array.isArray(He[j])?He[j][ee]:He[j],ge=!0):re=te.isWebGL2&&C.samples>0&&q.useMultisampledRTT(C)===!1?W.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?He[ee]:He,D.copy(C.viewport),z.copy(C.scissor),R=C.scissorTest}else D.copy(V).multiplyScalar(K).floor(),z.copy($).multiplyScalar(K).floor(),R=ue;if(T.bindFramebuffer(J.FRAMEBUFFER,re)&&te.drawBuffers&&le&&T.drawBuffers(C,re),T.viewport(D),T.scissor(z),T.setScissorTest(R),ge){let Pe=W.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+j,Pe.__webglTexture,ee)}else if(Ce){let Pe=W.get(C.texture),ke=j||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,Pe.__webglTexture,ee||0,ke)}L=-1},this.readRenderTargetPixels=function(C,j,ee,le,re,ge,Ce){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=W.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){T.bindFramebuffer(J.FRAMEBUFFER,Pe);try{let ke=C.texture,He=ke.format,qe=ke.type;if(He!==qi&&yi.convert(He)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ye=qe===yr&&(ne.has("EXT_color_buffer_half_float")||te.isWebGL2&&ne.has("EXT_color_buffer_float"));if(!(qe===fr||yi.convert(qe)===J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)||qe===kn&&(te.isWebGL2||ne.has("OES_texture_float")||ne.has("WEBGL_color_buffer_float"))||Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=C.width-le&&ee>=0&&ee<=C.height-re&&J.readPixels(j,ee,le,re,yi.convert(He),yi.convert(qe),ge)}finally{let ke=w!==null?W.get(w).__webglFramebuffer:null;T.bindFramebuffer(J.FRAMEBUFFER,ke)}}},this.copyFramebufferToTexture=function(C,j,ee=0){let le=Math.pow(2,-ee),re=Math.floor(j.image.width*le),ge=Math.floor(j.image.height*le);q.setTexture2D(j,0),J.copyTexSubImage2D(J.TEXTURE_2D,ee,0,0,C.x,C.y,re,ge),T.unbindTexture()},this.copyTextureToTexture=function(C,j,ee,le=0){let re=j.image.width,ge=j.image.height,Ce=yi.convert(ee.format),Pe=yi.convert(ee.type);q.setTexture2D(ee,0),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ee.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,ee.unpackAlignment),j.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,le,C.x,C.y,re,ge,Ce,Pe,j.image.data):j.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,le,C.x,C.y,j.mipmaps[0].width,j.mipmaps[0].height,Ce,j.mipmaps[0].data):J.texSubImage2D(J.TEXTURE_2D,le,C.x,C.y,Ce,Pe,j.image),le===0&&ee.generateMipmaps&&J.generateMipmap(J.TEXTURE_2D),T.unbindTexture()},this.copyTextureToTexture3D=function(C,j,ee,le,re=0){if(m.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ge=C.max.x-C.min.x+1,Ce=C.max.y-C.min.y+1,Pe=C.max.z-C.min.z+1,ke=yi.convert(le.format),He=yi.convert(le.type),qe;if(le.isData3DTexture)q.setTexture3D(le,0),qe=J.TEXTURE_3D;else{if(!le.isDataArrayTexture&&!le.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");q.setTexture2DArray(le,0),qe=J.TEXTURE_2D_ARRAY}J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,le.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,le.unpackAlignment);let Ye=J.getParameter(J.UNPACK_ROW_LENGTH),gt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Pi=J.getParameter(J.UNPACK_SKIP_PIXELS),hn=J.getParameter(J.UNPACK_SKIP_ROWS),rr=J.getParameter(J.UNPACK_SKIP_IMAGES),vt=ee.isCompressedTexture?ee.mipmaps[re]:ee.image;J.pixelStorei(J.UNPACK_ROW_LENGTH,vt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,vt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,C.min.x),J.pixelStorei(J.UNPACK_SKIP_ROWS,C.min.y),J.pixelStorei(J.UNPACK_SKIP_IMAGES,C.min.z),ee.isDataTexture||ee.isData3DTexture?J.texSubImage3D(qe,re,j.x,j.y,j.z,ge,Ce,Pe,ke,He,vt.data):ee.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),J.compressedTexSubImage3D(qe,re,j.x,j.y,j.z,ge,Ce,Pe,ke,vt.data)):J.texSubImage3D(qe,re,j.x,j.y,j.z,ge,Ce,Pe,ke,He,vt),J.pixelStorei(J.UNPACK_ROW_LENGTH,Ye),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,gt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Pi),J.pixelStorei(J.UNPACK_SKIP_ROWS,hn),J.pixelStorei(J.UNPACK_SKIP_IMAGES,rr),re===0&&le.generateMipmaps&&J.generateMipmap(qe),T.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?q.setTextureCube(C,0):C.isData3DTexture?q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?q.setTexture2DArray(C,0):q.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){M=0,b=0,w=null,T.reset(),pi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Gh?"display-p3":"srgb",t.unpackColorSpace=st.workingColorSpace===gl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===yt?vr:Np}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===vr?yt:Mn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ch=class extends ya{};ch.prototype.isWebGL1Renderer=!0;var Zi=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},hh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ti=new A,il=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),r=lt(r,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xa=class extends qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ts,ra=new A,is=new A,ns=new A,rs=new oe,sa=new oe,jp=new Be,Ao=new A,aa=new A,Ro=new A,hp=new oe,Dc=new oe,up=new oe,nl=class extends Bt{constructor(e=new xa){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new hh(t,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new il(i,3,0,!1)),ts.setAttribute("uv",new il(i,2,3,!1))}this.geometry=ts,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),is.setFromMatrixScale(this.matrixWorld),jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-ns.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;Co(Ao.set(-.5,-.5,0),ns,a,is,r,s),Co(aa.set(.5,-.5,0),ns,a,is,r,s),Co(Ro.set(.5,.5,0),ns,a,is,r,s),hp.set(0,0),Dc.set(1,0),up.set(1,1);let o=e.ray.intersectTriangle(Ao,aa,Ro,!1,ra);if(o===null&&(Co(aa.set(-.5,.5,0),ns,a,is,r,s),Dc.set(0,1),o=e.ray.intersectTriangle(Ao,Ro,aa,!1,ra),o===null))return;let c=e.ray.origin.distanceTo(ra);c<e.near||c>e.far||t.push({distance:c,point:ra.clone(),uv:Gn.getInterpolation(ra,Ao,aa,Ro,hp,Dc,up,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Co(n,e,t,i,r,s){rs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(sa.x=s*rs.x-r*rs.y,sa.y=r*rs.x+s*rs.y):sa.copy(rs),n.copy(e),n.x+=sa.x,n.y+=sa.y,n.applyMatrix4(jp)}var j1=new A,Y1=new A;var Z1=new A,J1=new et,K1=new et,$1=new A,Q1=new Be,ev=new A,tv=new gi,iv=new Be,nv=new ps;var rv=new Be,sv=new Be;var Sn=class extends _t{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new Be,dp=new Be,Po=[],pp=new Fi,Lg=new Be,oa=new Le,la=new gi,ys=class extends Le{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),pp.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),la.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ss),dp.multiplyMatrices(i,ss),oa.matrixWorld=dp,oa.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let c=Po[a];c.instanceId=s,c.object=this,t.push(c)}Po.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var uh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];r.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var av=new Be,ov=new Be,lv=new Be,cv=new Be,hv=new ms,uv=new Fi,dv=new gi,pv=new A,fv=new uh,mv=new Le;var gv=new A,vv=new A,yv=new Be,xv=new ps,_v=new gi;var bv=new A,Mv=new A;var Sv=new Be,wv=new ps,Tv=new gi,Ev=new A;var xs=class extends Mi{constructor(e,t,i,r,s,a,o,c,h){super(e,t,i,r,s,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,c=0,h=s-1;for(;c<=h;)if(r=Math.floor(c+(h-c)/2),o=i[r]-a,o<0)c=r+1;else{if(!(o>0)){h=r;break}h=r-1}if(r=h,i[r]===a)return r/(s-1);let l=i[r];return(r+(a-l)/(i[r+1]-l))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new oe:new A);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,r=[],s=[],a=[],o=new A,c=new Be;for(let u=0;u<=e;u++){let f=u/e;r[u]=this.getTangentAt(f,new A)}s[0]=new A,a[0]=new A;let h=Number.MAX_VALUE,l=Math.abs(r[0].x),p=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=h&&(h=l,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Vt(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(o,f))}a[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(Vt(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(u=-u);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(r[f],u*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_a=class extends Ei{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new oe,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=c-this.aX,u=h-this.aY;c=d*l-u*p+this.aX,h=d*p+u*l+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dh=class extends _a{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let n=0,e=0,t=0,i=0;function r(s,a,o,c){n=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,h){r(a,o,h*(o-s),h*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,h,l,p){let d=(a-s)/h-(o-s)/(h+l)+(o-a)/l,u=(o-a)/l-(c-a)/(l+p)+(c-o)/p;d*=l,u*=l,r(a,o,d,u)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}var Lo=new A,Nc=new Hh,Oc=new Hh,Bc=new Hh,_s=class extends Ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,c,h=Math.floor(a),l=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/s)+1)*s:l===0&&h===s-1&&(h=s-2,l=1),this.closed||h>0?o=r[(h-1)%s]:(Lo.subVectors(r[0],r[1]).add(r[0]),o=Lo);let p=r[h%s],d=r[(h+1)%s];if(this.closed||h+2<s?c=r[(h+2)%s]:(Lo.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(p),u),v=Math.pow(p.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(c),u);v<1e-4&&(v=1),f<1e-4&&(f=v),g<1e-4&&(g=v),Nc.initNonuniformCatmullRom(o.x,p.x,d.x,c.x,f,v,g),Oc.initNonuniformCatmullRom(o.y,p.y,d.y,c.y,f,v,g),Bc.initNonuniformCatmullRom(o.z,p.z,d.z,c.z,f,v,g)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(o.x,p.x,d.x,c.x,this.tension),Oc.initCatmullRom(o.y,p.y,d.y,c.y,this.tension),Bc.initCatmullRom(o.z,p.z,d.z,c.z,this.tension));return i.set(Nc.calc(l),Oc.calc(l),Bc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fp(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function da(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function pa(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}var rl=class extends Ei{constructor(e=new oe,t=new oe,i=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,r.x,s.x,a.x,o.x),pa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ph=class extends Ei{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,r.x,s.x,a.x,o.x),pa(e,r.y,s.y,a.y,o.y),pa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends Ei{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends Ei{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends Ei{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(da(e,r.x,s.x,a.x),da(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends Ei{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(da(e,r.x,s.x,a.x),da(e,r.y,s.y,a.y),da(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],h=r[a],l=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return i.set(fp(o,c.x,h.x,l.x,p.x),fp(o,c.y,h.y,l.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:_s,CubicBezierCurve:rl,CubicBezierCurve3:ph,EllipseCurve:_a,LineCurve:sl,LineCurve3:fh,QuadraticBezierCurve:al,QuadraticBezierCurve3:ol,SplineCurve:ll}),mh=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let h=0;h<c.length;h++){let l=c[h];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new cl[r.type]().fromJSON(r))}return this}},ba=class extends mh{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new sl(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new al(this.currentPoint.clone(),new oe(e,t),new oe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new rl(this.currentPoint.clone(),new oe(e,t),new oe(i,r),new oe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ll(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+h,t+l,i,r,s,a,o,c),this}absellipse(e,t,i,r,s,a,o,c){let h=new _a(e,t,i,r,s,a,o,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bs=class n extends pt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Vt(r,0,2*Math.PI);let s=[],a=[],o=[],c=[],h=[],l=1/t,p=new A,d=new oe,u=new A,f=new A,v=new A,g=0,x=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,u.x=1*x,u.y=-g,u.z=0*x,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,x=e[y+1].y-e[y].y,u.x=1*x,u.y=-g,u.z=0*x,f.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(f)}for(let y=0;y<=t;y++){let m=i+y*l*r,_=Math.sin(m),M=Math.cos(m);for(let b=0;b<=e.length-1;b++){p.x=e[b].x*_,p.y=e[b].y,p.z=e[b].x*M,a.push(p.x,p.y,p.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let w=c[3*b+0]*_,L=c[3*b+1],I=c[3*b+0]*M;h.push(w,L,I)}}for(let y=0;y<t;y++)for(let m=0;m<e.length-1;m++){let _=m+y*e.length,M=_,b=_+e.length,w=_+e.length+1,L=_+1;s.push(M,b,L),s.push(w,L,b)}this.setIndex(s),this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(o,2)),this.setAttribute("normal",new Oe(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ma=class n extends bs{constructor(e=1,t=1,i=4,r=8){let s=new ba;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Sa=class n extends pt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],c=[],h=new A,l=new oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let u=i+p/t*r;h.x=e*Math.cos(u),h.y=e*Math.sin(u),a.push(h.x,h.y,h.z),o.push(0,0,1),l.x=(a[d]/e+1)/2,l.y=(a[d+1]/e+1)/2,c.push(l.x,l.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wt=class n extends pt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let h=this;r=Math.floor(r),s=Math.floor(s);let l=[],p=[],d=[],u=[],f=0,v=[],g=i/2,x=0;function y(m){let _=f,M=new oe,b=new A,w=0,L=m===!0?e:t,I=m===!0?1:-1;for(let z=1;z<=r;z++)p.push(0,g*I,0),d.push(0,I,0),u.push(.5,.5),f++;let D=f;for(let z=0;z<=r;z++){let R=z/r*c+o,P=Math.cos(R),B=Math.sin(R);b.x=L*B,b.y=g*I,b.z=L*P,p.push(b.x,b.y,b.z),d.push(0,I,0),M.x=.5*P+.5,M.y=.5*B*I+.5,u.push(M.x,M.y),f++}for(let z=0;z<r;z++){let R=_+z,P=D+z;m===!0?l.push(P,P+1,R):l.push(P+1,P,R),w+=3}h.addGroup(x,w,m===!0?1:2),x+=w}(function(){let m=new A,_=new A,M=0,b=(t-e)/i;for(let w=0;w<=s;w++){let L=[],I=w/s,D=I*(t-e)+e;for(let z=0;z<=r;z++){let R=z/r,P=R*c+o,B=Math.sin(P),Z=Math.cos(P);_.x=D*B,_.y=-I*i+g,_.z=D*Z,p.push(_.x,_.y,_.z),m.set(B,b,Z).normalize(),d.push(m.x,m.y,m.z),u.push(R,1-I),L.push(f++)}v.push(L)}for(let w=0;w<r;w++)for(let L=0;L<s;L++){let I=v[L][w],D=v[L+1][w],z=v[L+1][w+1],R=v[L][w+1];l.push(I,D,R),l.push(D,z,R),M+=6}h.addGroup(x,M,0),x+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ms=class n extends wt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class n extends pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(d,u,f,v){let g=v+1,x=[];for(let y=0;y<=g;y++){x[y]=[];let m=d.clone().lerp(f,y/g),_=u.clone().lerp(f,y/g),M=g-y;for(let b=0;b<=M;b++)x[y][b]=b===0&&y===g?m:m.clone().lerp(_,b/M)}for(let y=0;y<g;y++)for(let m=0;m<2*(g-y)-1;m++){let _=Math.floor(m/2);m%2==0?(c(x[y][_+1]),c(x[y+1][_]),c(x[y][_])):(c(x[y][_+1]),c(x[y+1][_+1]),c(x[y+1][_]))}}function c(d){s.push(d.x,d.y,d.z)}function h(d,u){let f=3*d;u.x=e[f+0],u.y=e[f+1],u.z=e[f+2]}function l(d,u,f,v){v<0&&d.x===1&&(a[u]=d.x-1),f.x===0&&f.z===0&&(a[u]=v/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}(function(d){let u=new A,f=new A,v=new A;for(let g=0;g<t.length;g+=3)h(t[g+0],u),h(t[g+1],f),h(t[g+2],v),o(u,f,v,d)})(r),(function(d){let u=new A;for(let f=0;f<s.length;f+=3)u.x=s[f+0],u.y=s[f+1],u.z=s[f+2],u.normalize().multiplyScalar(d),s[f+0]=u.x,s[f+1]=u.y,s[f+2]=u.z})(i),(function(){let d=new A;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=p(d)/2/Math.PI+.5,g=(u=d,Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))/Math.PI+.5);a.push(v,1-g)}var u;(function(){let f=new A,v=new A,g=new A,x=new A,y=new oe,m=new oe,_=new oe;for(let M=0,b=0;M<s.length;M+=9,b+=6){f.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),g.set(s[M+6],s[M+7],s[M+8]),y.set(a[b+0],a[b+1]),m.set(a[b+2],a[b+3]),_.set(a[b+4],a[b+5]),x.copy(f).add(v).add(g).divideScalar(3);let w=p(x);l(y,b+0,f,w),l(m,b+2,v,w),l(_,b+4,g,w)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],g=a[f+2],x=a[f+4],y=Math.max(v,g,x),m=Math.min(v,g,x);y>.9&&m<.1&&(v<.2&&(a[f+0]+=1),g<.2&&(a[f+2]+=1),x<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(s.slice(),3)),this.setAttribute("uv",new Oe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},gh=class n extends xr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Io=new A,Uo=new A,Fc=new A,Do=new Gn,vh=class extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Fo*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,h=[0,0,0],l=["a","b","c"],p=new Array(3),d={},u=[];for(let f=0;f<c;f+=3){a?(h[0]=a.getX(f),h[1]=a.getX(f+1),h[2]=a.getX(f+2)):(h[0]=f,h[1]=f+1,h[2]=f+2);let{a:v,b:g,c:x}=Do;if(v.fromBufferAttribute(o,h[0]),g.fromBufferAttribute(o,h[1]),x.fromBufferAttribute(o,h[2]),Do.getNormal(Fc),p[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,p[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,p[2]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let y=0;y<3;y++){let m=(y+1)%3,_=p[y],M=p[m],b=Do[l[y]],w=Do[l[m]],L=`${_}_${M}`,I=`${M}_${_}`;I in d&&d[I]?(Fc.dot(d[I].normal)<=s&&(u.push(b.x,b.y,b.z),u.push(w.x,w.y,w.z)),d[I]=null):L in d||(d[L]={index0:h[y],index1:h[m],normal:Fc.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:g}=d[f];Io.fromBufferAttribute(o,v),Uo.fromBufferAttribute(o,g),u.push(Io.x,Io.y,Io.z),u.push(Uo.x,Uo.y,Uo.z)}this.setAttribute("position",new Oe(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},_r=class extends ba{constructor(e){super(e),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ba().fromJSON(r))}return this}},Ig=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=mp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,h,l,p,d,u;if(i&&(s=(function(f,v,g,x){let y=[],m,_,M,b,w;for(m=0,_=v.length;m<_;m++)M=v[m]*x,b=m<_-1?v[m+1]*x:f.length,w=mp(f,M,b,x,!1),w===w.next&&(w.steiner=!0),y.push(kg(w));for(y.sort(Bg),m=0;m<y.length;m++)g=Fg(y[m],g);return g})(n,e,s,t)),n.length>80*t){o=h=n[0],c=l=n[1];for(let f=t;f<r;f+=t)p=n[f],d=n[f+1],p<o&&(o=p),d<c&&(c=d),p>h&&(h=p),d>l&&(l=d);u=Math.max(h-o,l-c),u=u!==0?32767/u:0}return wa(s,a,t,o,c,u,0),a};function mp(n,e,t,i,r){let s,a;if(r===(function(o,c,h,l){let p=0;for(let d=c,u=h-l;d<h;d+=l)p+=(o[u]-o[d])*(o[d+1]+o[u+1]),u=d;return p})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=gp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=gp(s,n[s],n[s+1],a);return a&&yl(a,a.next)&&(Ea(a),a=a.next),a}function br(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!yl(i,i.next)&&xt(i.prev,i,i.next)!==0)i=i.next;else{if(Ea(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function wa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(l,p,d,u){let f=l;do f.z===0&&(f.z=yh(f.x,f.y,p,d,u)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==l);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let g,x,y,m,_,M,b,w,L=1;do{for(x=v,v=null,_=null,M=0;x;){for(M++,y=x,b=0,g=0;g<L&&(b++,y=y.nextZ,y);g++);for(w=L;b>0||w>0&&y;)b!==0&&(w===0||!y||x.z<=y.z)?(m=x,x=x.nextZ,b--):(m=y,y=y.nextZ,w--),_?_.nextZ=m:v=m,m.prevZ=_,_=m;x=y}_.nextZ=null,L*=2}while(M>1)})(f)})(n,i,r,s);let o,c,h=n;for(;n.prev!==n.next;)if(o=n.prev,c=n.next,s?Dg(n,i,r,s):Ug(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Ea(n),n=c.next,h=c.next;else if((n=c)===h){a?a===1?wa(n=Ng(br(n),e,t),e,t,i,r,s,2):a===2&&Og(n,e,t,i,r,s):wa(br(n),e,t,i,r,s,1);break}}function Ug(n){let e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,c=t.y,h=i.y,l=r<s?r<a?r:a:s<a?s:a,p=o<c?o<h?o:h:c<h?c:h,d=r>s?r>a?r:a:s>a?s:a,u=o>c?o>h?o:h:c>h?c:h,f=i.next;for(;f!==e;){if(f.x>=l&&f.x<=d&&f.y>=p&&f.y<=u&&as(r,o,s,c,a,h,f.x,f.y)&&xt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Dg(n,e,t,i){let r=n.prev,s=n,a=n.next;if(xt(r,s,a)>=0)return!1;let o=r.x,c=s.x,h=a.x,l=r.y,p=s.y,d=a.y,u=o<c?o<h?o:h:c<h?c:h,f=l<p?l<d?l:d:p<d?p:d,v=o>c?o>h?o:h:c>h?c:h,g=l>p?l>d?l:d:p>d?p:d,x=yh(u,f,e,t,i),y=yh(v,g,e,t,i),m=n.prevZ,_=n.nextZ;for(;m&&m.z>=x&&_&&_.z<=y;){if(m.x>=u&&m.x<=v&&m.y>=f&&m.y<=g&&m!==r&&m!==a&&as(o,l,c,p,h,d,m.x,m.y)&&xt(m.prev,m,m.next)>=0||(m=m.prevZ,_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==r&&_!==a&&as(o,l,c,p,h,d,_.x,_.y)&&xt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;m&&m.z>=x;){if(m.x>=u&&m.x<=v&&m.y>=f&&m.y<=g&&m!==r&&m!==a&&as(o,l,c,p,h,d,m.x,m.y)&&xt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=v&&_.y>=f&&_.y<=g&&_!==r&&_!==a&&as(o,l,c,p,h,d,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ng(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!yl(r,s)&&Yp(r,i,i.next,s)&&Ta(r,s)&&Ta(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ea(i),Ea(i.next),i=n=s),i=i.next}while(i!==n);return br(i)}function Og(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gg(a,o)){let c=Zp(a,o);return a=br(a,a.next),c=br(c,c.next),wa(a,e,t,i,r,s,0),void wa(c,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function Bg(n,e){return n.x-e.x}function Fg(n,e){let t=(function(r,s){let a,o=s,c=-1/0,h=r.x,l=r.y;do{if(l<=o.y&&l>=o.next.y&&o.next.y!==o.y){let g=o.x+(l-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(g<=h&&g>c&&(c=g,a=o.x<o.next.x?o:o.next,g===h))return a}o=o.next}while(o!==s);if(!a)return null;let p=a,d=a.x,u=a.y,f,v=1/0;o=a;do h>=o.x&&o.x>=d&&h!==o.x&&as(l<u?h:c,l,d,u,l<u?c:h,l,o.x,o.y)&&(f=Math.abs(l-o.y)/(h-o.x),Ta(o,r)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&zg(a,o)))&&(a=o,v=f)),o=o.next;while(o!==p);return a})(n,e);if(!t)return e;let i=Zp(t,n);return br(i,i.next),br(t,t.next)}function zg(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function yh(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function kg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function as(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Gg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Yp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Ta(n,e)&&Ta(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||yl(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function yl(n,e){return n.x===e.x&&n.y===e.y}function Yp(n,e,t,i){let r=Oo(xt(n,e,t)),s=Oo(xt(n,e,i)),a=Oo(xt(t,i,n)),o=Oo(xt(t,i,e));return r!==s&&a!==o||!(r!==0||!No(n,t,e))||!(s!==0||!No(n,i,e))||!(a!==0||!No(t,n,i))||!(o!==0||!No(t,e,i))}function No(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Oo(n){return n>0?1:n<0?-1:0}function Ta(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function Zp(n,e){let t=new xh(n.i,n.x,n.y),i=new xh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function gp(n,e,t,i){let r=new xh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Hn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];vp(e),yp(i,e);let a=e.length;t.forEach(vp);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,yp(i,t[c]);let o=Ig(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function vp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function yp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ss=class n extends pt{constructor(e=new _r([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Vg,m,_,M,b,w,L=!1;x&&(m=x.getSpacedPoints(l),L=!0,d=!1,_=x.computeFrenetFrames(l,!1),M=new A,b=new A,w=new A),d||(g=0,u=0,f=0,v=0);let I=o.extractPoints(h),D=I.shape,z=I.holes;if(!Hn.isClockWise(D)){D=D.reverse();for(let O=0,N=z.length;O<N;O++){let H=z[O];Hn.isClockWise(H)&&(z[O]=H.reverse())}}let R=Hn.triangulateShape(D,z),P=D;for(let O=0,N=z.length;O<N;O++){let H=z[O];D=D.concat(H)}function B(O,N,H){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(N,H)}let Z=D.length,de=R.length;function K(O,N,H){let ne,te,T,se=O.x-N.x,W=O.y-N.y,q=H.x-O.x,ae=H.y-O.y,me=se*se+W*W,Me=se*ae-W*q;if(Math.abs(Me)>Number.EPSILON){let Se=Math.sqrt(me),Ue=Math.sqrt(q*q+ae*ae),we=N.x-W/Se,Ee=N.y+se/Se,ze=((H.x-ae/Ue-we)*ae-(H.y+q/Ue-Ee)*q)/(se*ae-W*q);ne=we+se*ze-O.x,te=Ee+W*ze-O.y;let Dt=ne*ne+te*te;if(Dt<=2)return new oe(ne,te);T=Math.sqrt(Dt/2)}else{let Se=!1;se>Number.EPSILON?q>Number.EPSILON&&(Se=!0):se<-Number.EPSILON?q<-Number.EPSILON&&(Se=!0):Math.sign(W)===Math.sign(ae)&&(Se=!0),Se?(ne=-W,te=se,T=Math.sqrt(me)):(ne=se,te=W,T=Math.sqrt(me/2))}return new oe(ne/T,te/T)}let X=[];for(let O=0,N=P.length,H=N-1,ne=O+1;O<N;O++,H++,ne++)H===N&&(H=0),ne===N&&(ne=0),X[O]=K(P[O],P[H],P[ne]);let ie=[],V,$=X.concat();for(let O=0,N=z.length;O<N;O++){let H=z[O];V=[];for(let ne=0,te=H.length,T=te-1,se=ne+1;ne<te;ne++,T++,se++)T===te&&(T=0),se===te&&(se=0),V[ne]=K(H[ne],H[T],H[se]);ie.push(V),$=$.concat(V)}for(let O=0;O<g;O++){let N=O/g,H=u*Math.cos(N*Math.PI/2),ne=f*Math.sin(N*Math.PI/2)+v;for(let te=0,T=P.length;te<T;te++){let se=B(P[te],X[te],ne);S(se.x,se.y,-H)}for(let te=0,T=z.length;te<T;te++){let se=z[te];V=ie[te];for(let W=0,q=se.length;W<q;W++){let ae=B(se[W],V[W],ne);S(ae.x,ae.y,-H)}}}let ue=f+v;for(let O=0;O<Z;O++){let N=d?B(D[O],$[O],ue):D[O];L?(b.copy(_.normals[0]).multiplyScalar(N.x),M.copy(_.binormals[0]).multiplyScalar(N.y),w.copy(m[0]).add(b).add(M),S(w.x,w.y,w.z)):S(N.x,N.y,0)}for(let O=1;O<=l;O++)for(let N=0;N<Z;N++){let H=d?B(D[N],$[N],ue):D[N];L?(b.copy(_.normals[O]).multiplyScalar(H.x),M.copy(_.binormals[O]).multiplyScalar(H.y),w.copy(m[O]).add(b).add(M),S(w.x,w.y,w.z)):S(H.x,H.y,p/l*O)}for(let O=g-1;O>=0;O--){let N=O/g,H=u*Math.cos(N*Math.PI/2),ne=f*Math.sin(N*Math.PI/2)+v;for(let te=0,T=P.length;te<T;te++){let se=B(P[te],X[te],ne);S(se.x,se.y,p+H)}for(let te=0,T=z.length;te<T;te++){let se=z[te];V=ie[te];for(let W=0,q=se.length;W<q;W++){let ae=B(se[W],V[W],ne);L?S(ae.x,ae.y+m[l-1].y,m[l-1].x+H):S(ae.x,ae.y,p+H)}}}function E(O,N){let H=O.length;for(;--H>=0;){let ne=H,te=H-1;te<0&&(te=O.length-1);for(let T=0,se=l+2*g;T<se;T++){let W=Z*T,q=Z*(T+1);Q(N+ne+W,N+te+W,N+te+q,N+ne+q)}}}function S(O,N,H){c.push(O),c.push(N),c.push(H)}function F(O,N,H){U(O),U(N),U(H);let ne=r.length/3,te=y.generateTopUV(i,r,ne-3,ne-2,ne-1);Y(te[0]),Y(te[1]),Y(te[2])}function Q(O,N,H,ne){U(O),U(N),U(ne),U(N),U(H),U(ne);let te=r.length/3,T=y.generateSideWallUV(i,r,te-6,te-3,te-2,te-1);Y(T[0]),Y(T[1]),Y(T[3]),Y(T[1]),Y(T[2]),Y(T[3])}function U(O){r.push(c[3*O+0]),r.push(c[3*O+1]),r.push(c[3*O+2])}function Y(O){s.push(O.x),s.push(O.y)}(function(){let O=r.length/3;if(d){let N=0,H=Z*N;for(let ne=0;ne<de;ne++){let te=R[ne];F(te[2]+H,te[1]+H,te[0]+H)}N=l+2*g,H=Z*N;for(let ne=0;ne<de;ne++){let te=R[ne];F(te[0]+H,te[1]+H,te[2]+H)}}else{for(let N=0;N<de;N++){let H=R[N];F(H[2],H[1],H[0])}for(let N=0;N<de;N++){let H=R[N];F(H[0]+Z*l,H[1]+Z*l,H[2]+Z*l)}}i.addGroup(O,r.length/3-O,0)})(),(function(){let O=r.length/3,N=0;E(P,N),N+=P.length;for(let H=0,ne=z.length;H<ne;H++){let te=z[H];E(te,N),N+=te.length}i.addGroup(O,r.length/3-O,1)})()}this.setAttribute("position",new Oe(r,3)),this.setAttribute("uv",new Oe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new cl[r.type]().fromJSON(r)),new n(i,e.options)}},Vg={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],c=e[3*i+1],h=e[3*r],l=e[3*r+1];return[new oe(s,a),new oe(o,c),new oe(h,l)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],h=e[3*i],l=e[3*i+1],p=e[3*i+2],d=e[3*r],u=e[3*r+1],f=e[3*r+2],v=e[3*s],g=e[3*s+1],x=e[3*s+2];return Math.abs(o-l)<Math.abs(a-h)?[new oe(a,1-c),new oe(h,1-p),new oe(d,1-f),new oe(v,1-x)]:[new oe(o,1-c),new oe(l,1-p),new oe(u,1-f),new oe(g,1-x)]}},_h=class n extends xr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bh=class n extends xr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mh=class n extends pt{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],c=[],h=[],l=[],p=e,d=(t-e)/(r=Math.max(1,r)),u=new A,f=new oe;for(let v=0;v<=r;v++){for(let g=0;g<=i;g++){let x=s+g/i*a;u.x=p*Math.cos(x),u.y=p*Math.sin(x),c.push(u.x,u.y,u.z),h.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,l.push(f.x,f.y)}p+=d}for(let v=0;v<r;v++){let g=v*(i+1);for(let x=0;x<i;x++){let y=x+g,m=y,_=y+i+1,M=y+i+2,b=y+1;o.push(m,_,b),o.push(_,M,b)}}this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Sh=class n extends pt{constructor(e=new _r([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)h(e);else for(let l=0;l<e.length;l++)h(e[l]),this.addGroup(o,c,l),o+=c,c=0;function h(l){let p=r.length/3,d=l.extractPoints(t),u=d.shape,f=d.holes;Hn.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=f.length;g<x;g++){let y=f[g];Hn.isClockWise(y)===!0&&(f[g]=y.reverse())}let v=Hn.triangulateShape(u,f);for(let g=0,x=f.length;g<x;g++){let y=f[g];u=u.concat(y)}for(let g=0,x=u.length;g<x;g++){let y=u[g];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let g=0,x=v.length;g<x;g++){let y=v[g],m=y[0]+p,_=y[1]+p,M=y[2]+p;i.push(m,_,M),c+=3}}this.setIndex(i),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(s,3)),this.setAttribute("uv",new Oe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},Ft=class n extends pt{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),h=0,l=[],p=new A,d=new A,u=[],f=[],v=[],g=[];for(let x=0;x<=i;x++){let y=[],m=x/i,_=0;x===0&&a===0?_=.5/t:x===i&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let b=M/t;p.x=-e*Math.cos(r+b*s)*Math.sin(a+m*o),p.y=e*Math.cos(a+m*o),p.z=e*Math.sin(r+b*s)*Math.sin(a+m*o),f.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),g.push(b+_,1-m),y.push(h++)}l.push(y)}for(let x=0;x<i;x++)for(let y=0;y<t;y++){let m=l[x][y+1],_=l[x][y],M=l[x+1][y],b=l[x+1][y+1];(x!==0||a>0)&&u.push(m,_,b),(x!==i-1||c<Math.PI)&&u.push(_,M,b)}this.setIndex(u),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wh=class n extends xr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},wn=class n extends pt{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],c=[],h=[],l=new A,p=new A,d=new A;for(let u=0;u<=i;u++)for(let f=0;f<=r;f++){let v=f/r*s,g=u/i*Math.PI*2;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),o.push(p.x,p.y,p.z),l.x=e*Math.cos(v),l.y=e*Math.sin(v),d.subVectors(p,l).normalize(),c.push(d.x,d.y,d.z),h.push(f/r),h.push(u/i)}for(let u=1;u<=i;u++)for(let f=1;f<=r;f++){let v=(r+1)*u+f-1,g=(r+1)*(u-1)+f-1,x=(r+1)*(u-1)+f,y=(r+1)*u+f;a.push(v,g,y),a.push(g,x,y)}this.setIndex(a),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Th=class n extends pt{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],c=[],h=[],l=[],p=new A,d=new A,u=new A,f=new A,v=new A,g=new A,x=new A;for(let m=0;m<=i;++m){let _=m/i*s*Math.PI*2;y(_,s,a,e,u),y(_+.01,s,a,e,f),g.subVectors(f,u),x.addVectors(f,u),v.crossVectors(g,x),x.crossVectors(v,g),v.normalize(),x.normalize();for(let M=0;M<=r;++M){let b=M/r*Math.PI*2,w=-t*Math.cos(b),L=t*Math.sin(b);p.x=u.x+(w*x.x+L*v.x),p.y=u.y+(w*x.y+L*v.y),p.z=u.z+(w*x.z+L*v.z),c.push(p.x,p.y,p.z),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),l.push(m/i),l.push(M/r)}}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){let M=(r+1)*(m-1)+(_-1),b=(r+1)*m+(_-1),w=(r+1)*m+_,L=(r+1)*(m-1)+_;o.push(M,b,L),o.push(b,w,L)}function y(m,_,M,b,w){let L=Math.cos(m),I=Math.sin(m),D=M/_*m,z=Math.cos(D);w.x=b*(2+z)*.5*L,w.y=b*(2+z)*I*.5,w.z=b*Math.sin(D)*.5}this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ws=class n extends pt{constructor(e=new ol(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,c=new A,h=new oe,l=new A,p=[],d=[],u=[],f=[];function v(g){l=e.getPointAt(g/t,l);let x=a.normals[g],y=a.binormals[g];for(let m=0;m<=r;m++){let _=m/r*Math.PI*2,M=Math.sin(_),b=-Math.cos(_);c.x=b*x.x+M*y.x,c.y=b*x.y+M*y.y,c.z=b*x.z+M*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=l.x+i*c.x,o.y=l.y+i*c.y,o.z=l.z+i*c.z,p.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)v(g);v(s===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let x=0;x<=r;x++)h.x=g/t,h.y=x/r,u.push(h.x,h.y)})(),(function(){for(let g=1;g<=t;g++)for(let x=1;x<=r;x++){let y=(r+1)*(g-1)+(x-1),m=(r+1)*g+(x-1),_=(r+1)*g+x,M=(r+1)*(g-1)+x;f.push(y,m,M),f.push(m,_,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Eh=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new A,s=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,l=c.length;h<l;++h){let p=c[h],d=p.start;for(let u=d,f=d+p.count;u<f;u+=3)for(let v=0;v<3;v++){let g=o.getX(u+v),x=o.getX(u+(v+1)%3);r.fromBufferAttribute(a,g),s.fromBufferAttribute(a,x),xp(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let h=0;h<3;h++){let l=3*o+h,p=3*o+(h+1)%3;r.fromBufferAttribute(a,l),s.fromBufferAttribute(a,p),xp(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Oe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xp(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var Av=Object.freeze({__proto__:null,BoxGeometry:Ti,CapsuleGeometry:Ma,CircleGeometry:Sa,ConeGeometry:Ms,CylinderGeometry:wt,DodecahedronGeometry:gh,EdgesGeometry:vh,ExtrudeGeometry:Ss,IcosahedronGeometry:_h,LatheGeometry:bs,OctahedronGeometry:bh,PlaneGeometry:bt,PolyhedronGeometry:xr,RingGeometry:Mh,ShapeGeometry:Sh,SphereGeometry:Ft,TetrahedronGeometry:wh,TorusGeometry:wn,TorusKnotGeometry:Th,TubeGeometry:ws,WireframeGeometry:Eh});var Ct=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Bo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Hg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ts=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ah=class extends Ts{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sd:s=e,o=2*t-i;break;case wd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Sd:a=e,c=2*i-t;break;case wd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let h=.5*(i-t),l=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=s*l,this._offsetNext=a*l}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(i-t)/(r-t),v=f*f,g=v*f,x=-d*g+2*d*v-d*f,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*f+1,m=(-1-u)*g+(1.5+u)*v+.5*f,_=u*g-u*v;for(let M=0;M!==o;++M)s[M]=x*a[l+M]+y*a[h+M]+m*a[c+M]+_*a[p+M];return s}},Rh=class extends Ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,l=(i-t)/(r-t),p=1-l;for(let d=0;d!==o;++d)s[d]=a[h+d]*p+a[c+d]*l;return s}},Ch=class extends Ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ah(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ko:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Hg(r))for(let o=0,c=r.length;o!==c;++o){let h=r[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===hc,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,h=e[o];if(h!==e[o+1]&&(o!==1||h!==e[0]))if(r)c=!0;else{let l=o*i,p=l-i,d=l+i;for(let u=0;u!==i;++u){let f=t[l+u];if(f!==t[p+u]||f!==t[d+u]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let l=o*i,p=a*i;for(let d=0;d!==i;++d)t[p+d]=t[l+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Bi.prototype.TimeBufferType=Float32Array,Bi.prototype.ValueBufferType=Float32Array,Bi.prototype.DefaultInterpolation=Go;var dr=class extends Bi{};dr.prototype.ValueTypeName="bool",dr.prototype.ValueBufferType=Array,dr.prototype.DefaultInterpolation=ko,dr.prototype.InterpolantFactoryMethodLinear=void 0,dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends Bi{};Ph.prototype.ValueTypeName="color";var Lh=class extends Bi{};Lh.prototype.ValueTypeName="number";var Ih=class extends Ts{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),h=e*o;for(let l=h+o;h!==l;h+=4)Yi.slerpFlat(s,0,a,h-o,a,h,c);return s}},fa=class extends Bi{InterpolantFactoryMethodLinear(e){return new Ih(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion",fa.prototype.DefaultInterpolation=Go,fa.prototype.InterpolantFactoryMethodSmooth=void 0;var pr=class extends Bi{};pr.prototype.ValueTypeName="string",pr.prototype.ValueBufferType=Array,pr.prototype.DefaultInterpolation=ko,pr.prototype.InterpolantFactoryMethodLinear=void 0,pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends Bi{};Uh.prototype.ValueTypeName="vector";var Dh=class{constructor(e,t,i){let r=this,s,a=!1,o=0,c=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(l){c++,a===!1&&r.onStart!==void 0&&r.onStart(l,o,c),a=!0},this.itemEnd=function(l){o++,r.onProgress!==void 0&&r.onProgress(l,o,c),o===c&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return s?s(l):l},this.setURLModifier=function(l){return s=l,this},this.addHandler=function(l,p){return h.push(l,p),this},this.removeHandler=function(l){let p=h.indexOf(l);return p!==-1&&h.splice(p,2),this},this.getHandler=function(l){for(let p=0,d=h.length;p<d;p+=2){let u=h[p],f=h[p+1];if(u.global&&(u.lastIndex=0),u.test(l))return f}return null}}},Wg=new Dh,Nh=class{constructor(e){this.manager=e!==void 0?e:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},hl=class extends Aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zc=new Be,_p=new A,bp=new A,ul=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mp=new Be,ca=new A,kc=new A,Oh=class extends ul{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ca.setFromMatrixPosition(e.matrixWorld),i.position.copy(ca),kc.copy(i.position),kc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kc),i.updateMatrixWorld(),r.makeTranslation(-ca.x,-ca.y,-ca.z),Mp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mp)}},dl=class extends Aa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Oh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bh=class extends ul{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Bh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pl=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rv=new Be,Cv=new Be,Pv=new Be;var Lv=new A,Iv=new Yi,Uv=new A,Dv=new A;var Nv=new A,Ov=new Yi,Bv=new A,Fv=new A;var Wh="\\[\\]\\.:\\/",Xg=new RegExp("["+Wh+"]","g"),Gc="[^"+Wh+"]",qg="[^"+Wh.replace("\\.","")+"]",jg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Gc)+/(WCOD+)?/.source.replace("WCOD",qg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc)+"$"),Yg=["material","materials","bones","map"],dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=jg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Yg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(n,e,t){let i=t||dt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zv=new Float32Array(1);var kv=new oe;var Gv=new A,Vv=new A;var Hv=new A;var Wv=new A,Xv=new Be,qv=new Be;var jv=new A,Yv=new Re,Zv=new Re;var Jv=new A,Kv=new A,$v=new A;var Qv=new A,ey=new ga;var ty=new Fi;var iy=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Jp=[17,23,29,36,44,53,63,74,86,100],Zg=[2,6,14,28,52,95,165,280,460,880],Xh=9,Ca=[8e3,2e4,35e3],xl=10.5,Rs=2.6,_l=1/60,qh=[{id:"moon",name:"Moon Box",mult:.2},{id:"pinball",name:"Pinball",mult:.25},{id:"magnet",name:"Magnet",mult:.1},{id:"quake",name:"Quake",mult:.35},{id:"wild",name:"Wildcards",mult:.35},{id:"ice",name:"Slippery",mult:.2},{id:"rush",name:"Fever Rush",mult:.25},{id:"mystery",name:"Mystery",mult:.3}],Pa=[{id:"shake",name:"Shake",cost:40},{id:"laser",name:"Zap",cost:50},{id:"swap",name:"Swap",cost:30},{id:"rainbow",name:"Wildcard",cost:70},{id:"wand",name:"Grow",cost:80},{id:"vacuum",name:"Vacuum",cost:90}],Kp=6,Jg=1750,at={half:64,h:17};at.R=(at.half**2+at.h**2)/(2*at.h);at.y=at.h-at.R;var Jt=(n,e,t)=>n<e?e:n>t?t:n,Kg=(n,e=14)=>{let t=[],i=r=>n[Jt(r,0,n.length-1)];for(let r=0;r<n.length-1;r++)for(let s=0;s<e;s++){let a=s/e,o=[0,1].map(c=>{let[h,l,p,d]=[i(r-1)[c],i(r)[c],i(r+1)[c],i(r+2)[c]];return .5*(2*l+(p-h)*a+(2*h-5*l+4*p-d)*a*a+(3*l-h-3*p+d)*a**3)});t.push(o)}return t.push(n[n.length-1]),t},jh=n=>{let e=t=>(t=Jt(t,0,1),t*t*(3-2*t));return e(n/.2)*(1-e((n-.8)/.2))},Sr=class{constructor({mods:e=[],rnd:t=Math.random,level:i=null}={}){this.level=i,this.W=i?.box||208,this.size=i?.size||1,this.cush=i?!!i.cush:!0,this.posts=(i?.post||[]).map(([r,s,a])=>({x:r,y:s,r:a})),this.made=0,this.won=!1,this.build(i||{}),i&&(e=i.mods||[]),this.rnd=t,this.mods=new Set(e),this.mult=Math.round((1+qh.filter(r=>this.mods.has(r.id)).reduce((r,s)=>r+s.mult,0))*100)/100,this.cats=[],this.merges=[],this.ev=[],this.id=1,this.score=0,this.coins=0,this.drops=0,this.best=0,this.stars=0,this.time=0,this.combo=0,this.comboT=0,this.topCombo=0,this.fever=0,this.feverT=0,this.event=null,this.goldLeft=0,this.quake=18,this.overT=0,this.over=!1,this.cool=0,this.x=0,this.rolls=0,this.now=this.roll(),this.next=this.roll();for(let[r,s,a]of i?.start||[])typeof r=="number"?this.add(r,s,a,{age:2}):this.block(r,s,a)}build(e){this.H=e.h||522,this.LINE=this.H-62,this.rise=0,this.climb=!!e.climb,this.tanks=e.tanks||[{x:0,w:this.W,y:0,h:this.H}],this.multi=!!e.tanks;let t=this.solids=[],i=this.tanks[0],r=(s,a,o,c,h={})=>{let l={x:s,y:a,hw:o,hh:c,...h};return t.push(l),l};if(this.multi)for(let s of this.tanks){s.y||=0,s.h||=this.H,r(s.x,s.y-40,s.w+17,40,{hide:1});for(let a of[-1,1]){let o=(a<0?s.hl:s.hr)||s.h;r(s.x+a*(s.w+8.5),s.y+o/2-40,8.5,o/2+40,{hide:1})}}for(let[s,a,o,c,h]of e.blocks||[])r(s,a,o,c,h);this.bars=(e.bars||[]).map(([s,a,o,c,h=8])=>({ax:s,ay:a,bx:o,by:c,r:h})),this.beds=(e.beds||[]).map(([s,a,o,c=130])=>({x:s,y:a,w:o,h:c})),this.tubes=(e.tubes||[]).map(({r:s,path:a,v:o})=>{let c=Kg(a),h=0,l=[0];for(let p=1;p<c.length;p++)l.push(h+=Math.hypot(c[p][0]-c[p-1][0],c[p][1]-c[p-1][1]));return{r:s,pts:c,at:l,len:h,v:o}}),this.lifts=(e.lifts||[]).map(({a:s,b:a,range:o=70,k:c=1})=>({s:0,range:o,k:(Jp[(e.goal||3)-1]*this.size)**2*c,a:{...s,b:r(s.x,s.y-9,s.w,9,{move:1,v:0})},b:{...a,b:r(a.x,a.y-9,a.w,9,{move:1,v:0,belt:90})}})),this.gates=(e.gates||[]).map(({tier:s,block:a,dx:o=0,dy:c=0})=>({tier:s,open:0,on:!1,dx:o,dy:c,x0:a[0],y0:a[1],b:r(a[0],a[1],a[2],a[3],{move:1,gate:1})})),this.span=e.paw||[i.x-i.w,i.x+i.w],this.dropY=this.H+58,this.climb&&(this.dropY=580)}contacts(e){let t=[],i=e.r,r=(s,a,o=0)=>{let c=Math.hypot(s,a)||.01;c-o<i*1.5&&t.push([c-o-i,s/c,a/c,c-o])};this.multi||(r((Math.sign(e.x)||1)*(this.W-Math.abs(e.x)),0),r(0,-e.y));for(let s of this.solids){let a=Jt(e.x,s.x-s.hw,s.x+s.hw)-e.x,o=Jt(e.y,s.y-s.hh,s.y+s.hh)-e.y;(a||o)&&r(a,o)}for(let s of this.bars){let a=s.bx-s.ax,o=s.by-s.ay,c=Jt(((e.x-s.ax)*a+(e.y-s.ay)*o)/(a*a+o*o),0,1);r(s.ax+a*c-e.x,s.ay+o*c-e.y,s.r)}for(let s of this.posts)r(s.x-e.x,s.y-e.y,s.r);return t}inTube(e,t){let i=this.tubes[e.tube.i];if(e.tube.d+=t*760,e.tube.d>=i.len){[e.x,e.y]=i.pts[i.pts.length-1],[e.vx,e.vy]=i.v,e.busy=!1,e.tube=null,e.z=0,e.out=.5,this.emit("spit",{c:e});return}let r=1;for(;i.at[r]<e.tube.d;)r++;e.z=jh(e.tube.d/i.len)*(122+i.r);let s=(e.tube.d-i.at[r-1])/(i.at[r]-i.at[r-1]||1);e.x=i.pts[r-1][0]+(i.pts[r][0]-i.pts[r-1][0])*s,e.y=i.pts[r-1][1]+(i.pts[r][1]-i.pts[r-1][1])*s}works(e){for(let t of this.lifts){let i=a=>{let o=0;for(let c of this.cats)!c.tube&&Math.abs(c.x-a.x)<a.w+2&&c.y>a.b.y&&(o+=c.m);return o},r=Jt((i(t.a)-i(t.b))/t.k,-1,1),s=Jt(r-t.s,-e*80/t.range,e*80/t.range);t.s+=s,t.a.b.v=-s*t.range/e,t.b.b.v=s*t.range/e,t.a.b.y=t.a.y-9-t.s*t.range,t.b.b.y=t.b.y-9+t.s*t.range}for(let t of this.gates){if(!t.on){for(let i of this.cats)if(!i.busy&&!i.kind&&i.tier>=t.tier&&Math.hypot(Math.max(0,Math.abs(i.x-t.b.x)-t.b.hw),Math.max(0,Math.abs(i.y-t.b.y)-t.b.hh))<i.r+24){t.on=!0,this.emit("open",{q:t});break}}if(t.on&&t.open<1){t.open=Math.min(1,t.open+e*1.3);let i=t.open*t.open*(3-2*t.open);t.b.x=t.x0+t.dx*i,t.b.y=t.y0+t.dy*i}}for(let t of this.cats){if(t.tube){this.inTube(t,e);continue}if(t.out>0&&(t.out-=e),t.busy)continue;if(!t.out||t.out<=0)for(let r=0;r<this.tubes.length;r++){let s=this.tubes[r],[a,o]=s.pts[0],c=a-t.x,h=o-t.y,l=Math.hypot(c,h);if(!(t.r>s.r+1)){if(l<s.r*.95){t.busy=!0,t.tube={i:r,d:0},this.emit("gulp",{c:t});break}l<s.r*2.6&&(t.vx+=c/l*900*e,t.vy+=h/l*900*e)}}if(this.multi&&t.y<-150){this.cats=this.cats.filter(r=>r!==t),this.emit("escape",{c:t});continue}let i=null;if(!t.kind&&this.level&&t.tier>=this.level.goal)for(let r of this.beds)Math.abs(t.x-r.x)<r.w&&t.y>r.y&&t.y<r.y+Math.max(r.h,t.r+12)&&(i=r);t.bedT=i?(t.bedT||0)+e:0,t.bedT>.3&&!this.won&&this.count(t,i)}if(this.climb){let t=0;for(let r of this.cats)!r.busy&&r.land&&r.age>.5&&(t=Math.max(t,r.y+r.r));let i=Jt(t-250,0,this.H-522);this.rise+=Jt(i-this.rise,-e*90,e*90),this.dropY=580+this.rise}}rad(e){return Jp[e]*this.size}block(e,t,i){let r={yarn:24,ball:21,ice:27}[e]*Math.max(1,this.size*.95),s={id:this.id++,kind:e,tier:-1,x:t,y:i,vx:0,vy:0,a:0,w:0,R:r,r,m:r*r*(e==="ball"?.45:e==="ice"?1.3:.8),rest:e==="ball"?.72:0,age:2,wild:!1,gold:!1,busy:!1,grow:1,hot:!1,land:0};return this.cats.push(s),s}emit(e,t={}){this.ev.push({type:e,...t})}has(e){return this.mods.has(e)}roll(){if(this.level){let c=this.level,h=this.rolls++,l=0,p=c.pool[0][0];for(let v of c.pool)l+=v[1];let d=this.rnd()*l;for(let v of c.pool)if((d-=v[1])<=0){p=v[0];break}c.seq&&h<c.seq.length&&(p=c.seq[h]);let u=h>2&&this.rnd()<(c.wild||0),f=!u&&h>0&&(c.gold&&h===1&&c.new==="gold"||this.rnd()<(c.gold||0));return{tier:p,wild:u,gold:f,hid:!!c.hide&&h>0&&!u&&!f&&this.rnd()<c.hide}}let e=this.drops<2?1:this.drops<5?2:this.drops<10?3:4,t=[33,28,20,13,6],i=0;for(let c=0;c<=e;c++)i+=t[c];let r=this.rnd()*i,s=0;for(;s<e&&(r-=t[s])>0;)s++;let a=this.has("wild")&&this.drops>0&&(this.drops+1)%6===0||this.drops>=8&&this.rnd()<.025,o=!a&&this.rnd()<(this.feverT>0?.16:.075);return!a&&this.goldLeft>0&&(o=!0,this.goldLeft--),{tier:s,wild:a,gold:o}}add(e,t,i,r={}){let s=this.rad(e),a={id:this.id++,tier:e,x:t,y:i,vx:0,vy:0,a:0,w:0,R:s,r:s,m:s*s,age:0,wild:!1,gold:!1,busy:!1,grow:1,hot:!1,land:0,...r};return a.grow<1&&(a.r=s*a.grow),this.cats.push(a),e>this.best&&(this.best=e),a}reach(e){let t=this.rad(e)+.5,[i,r]=this.span;return[i+t,r-t]}aim(e){let[t,i]=this.reach(this.now.tier);this.x=Jt(e,t,Math.max(t,i))}drop(){if(this.cool>0||this.over||this.won)return null;let e=this.now;this.aim(this.x);let t=this.add(e.tier,this.x+(this.rnd()-.5)*.6,this.dropY,{wild:e.wild,gold:e.gold,hid:e.hid,vy:-160,w:(this.rnd()-.5)*1.5});return this.drops++,this.cool=.36,this.now=this.next,this.next=this.roll(),this.emit("drop",{c:t}),!this.level&&this.drops%20===0&&this.surprise(),t}surprise(e){e||=["gold","float","cuddle","wild"][this.rnd()*4|0],e==="gold"?this.goldLeft=3:e==="wild"?this.now={tier:this.now.tier,wild:!0,gold:!1}:this.event={id:e,t:10},this.emit("surprise",{kind:e})}points(e,t,i,r={}){if(this.level)return;let s=Math.round(e*this.mult*(this.feverT>0?2:1));for(this.score+=s,this.emit("points",{n:s,x:t,y:i,...r});this.stars<3&&this.score>=Ca[this.stars];)this.stars++,this.earn(this.stars*10),this.emit("star",{n:this.stars})}earn(e,t,i){this.level&&this.feverT>0&&(e*=2),this.coins+=e,this.emit("coins",{n:e,x:t,y:i})}heat(e){this.feverT>0||this.level&&!this.level.fever||(this.fever=Math.min(100,this.fever+e*(this.has("rush")?2:1)),this.fever>=100&&(this.feverT=xl,this.emit("fever")))}finish(e,t){this.cats=this.cats.filter(f=>f!==e&&f!==t);let i=(e.x+t.x)/2,r=(e.y+t.y)/2,s=e.wild||t.wild,a=e.gold||t.gold,o=s?Math.max(e.tier,t.tier):e.tier,c=o===Xh,h=Math.min(Xh,o+1);this.combo=this.comboT>0?this.combo+1:1,this.comboT=this.has("rush")?2.6:1.55,this.topCombo=Math.max(this.topCombo,this.combo);let l=Zg[h]*(1+(Math.min(this.combo,8)-1)*.35)*(a?3:1);c&&(l=s?1500:2500);let p=null,d=this.rad(h),u=this.W;(!c||s)&&(p=this.add(h,Jt(i,-u+d,u-d),Math.max(r,d*.8),{vx:(e.vx+t.vx)*.2,vy:Math.max(70,(e.vy+t.vy)*.2+70),grow:.74,a:(e.a+t.a)/2*.5}));for(let f of this.cats)if(f!==p&&!f.busy){let v=f.x-i,g=f.y-r,x=Math.hypot(v,g)||1,y=d*2.4*(c?3:1);if(x<y){let m=(1-x/y)*(70+h*13)*(c?4:1);f.vx+=v/x*m,f.vy+=g/x*m+15,this.emit("nudge",{c:f,x:v/x,y:g/x,k:1-x/y})}}this.emit("merge",{x:i,y:r,tier:h,made:p,wild:s,gold:a,end:c,combo:this.combo});for(let f of this.cats)f.kind&&Math.hypot(f.x-i,f.y-r)<f.r+d+14&&(this.cats=this.cats.filter(v=>v!==f),this.emit("crack",{c:f}),this.level&&this.earn(2,f.x,f.y));if(p&&this.check(p),this.points(l,i,r,{combo:this.combo,gold:a,big:h>=6||c}),this.level){let f=(this.combo>1?Math.min(this.combo,8)-1:0)+(a?12:0)+(this.feverT>0?2:0);f&&this.earn(f,i,r)}else{let f=Math.max(0,h-3)+(this.combo>2?Math.min(this.combo,8)-1:0)+(a?5:0)+(c?50:0);f&&this.earn(f,i,r)}this.heat(5+h*1.8+(Math.min(this.combo,8)-1)*4+(a?18:0))}check(e){!this.level||this.won||this.beds.length||e.tier<this.level.goal||this.count(e)}count(e,t){this.made++;let i=(this.level.n||1)-this.made;i<=0?(this.won=!0,this.emit("win",{c:e,bed:t})):(this.cats=this.cats.filter(r=>r!==e),this.emit("goal",{c:e,left:i,bed:t}))}shake(e=1){if(!this.cats.length)return!1;for(let t of this.cats)t.vy+=(260+this.rnd()*240)*e,t.vx+=(this.rnd()-.5)*420*e,t.w+=(this.rnd()-.5)*9*e;return this.overT=0,this.emit("shake",{k:e}),!0}swap(){return[this.now,this.next]=[this.next,this.now],this.emit("swap"),!0}wildcard(){return this.now.wild?!1:(this.now={tier:this.now.tier,wild:!0,gold:!1},this.emit("wildcard"),!0)}get low(){return this.level?this.level.pool[0][0]:0}vacuum(){let e=this.cats.filter(t=>t.tier<this.low+2&&!t.kind&&!t.busy);return e.length?(this.cats=this.cats.filter(t=>!e.includes(t)),this.emit("vacuum",{list:e}),!0):!1}canHit(e,t){return!t.busy&&(e==="laser"?t.tier<(this.level?this.level.goal:6):!t.kind&&t.tier<Xh)}zap(e){this.cats=this.cats.filter(t=>t!==e),this.emit("zap",{c:e})}growUp(e){this.cats=this.cats.filter(s=>s!==e);let t=this.rad(e.tier+1),i=this.W,r=this.add(e.tier+1,Jt(e.x,-i+t,i-t),Math.max(e.y,t*.8),{grow:.74,a:e.a,vy:60,gold:e.gold,wild:e.wild});this.emit("grow",{c:e,made:r}),this.check(r)}rescue(){let e=this.LINE*.6,t=this.cats.filter(i=>i.y+i.r>e);this.cats=this.cats.filter(i=>!t.includes(i)),this.merges=[];for(let i of this.cats)i.busy=!1;this.over=!1,this.overT=0,this.combo=this.comboT=0,this.emit("rescue",{list:t})}step(){if(this.over)return;let e=this.W,t=this.posts,i=_l,r=i/Kp,s=this.cats,a=this.has("ice"),o=this.has("pinball"),c=o?.62:.14,h=a?.02:.34;if(this.time+=i,this.cool=Math.max(0,this.cool-i),this.comboT>0&&(this.comboT-=i)<=0&&(this.combo=0),this.feverT>0&&(this.feverT-=i)<=0&&(this.fever=0,this.feverT=0,this.emit("feverEnd")),this.event&&(this.event.t-=i)<=0&&(this.event=null,this.emit("surpriseEnd")),this.has("quake")){let x=this.quake;this.quake-=i,x>3&&this.quake<=3&&this.emit("quakeSoon"),this.quake<=0&&(this.quake=this.level?11:18,this.shake(.8))}let l=Jg*(this.has("moon")?.5:1);this.event?.id==="float"&&(l*=.55);let p=this.feverT>0||this.has("magnet")||this.event?.id==="cuddle",d=[];for(let x=0;x<s.length;x++){let y=s[x];if(!y.busy)for(let m=x+1;m<s.length;m++){let _=s[m];if(_.busy)continue;let M=_.x-y.x,b=_.y-y.y,w=y.R+_.R,L=M*M+b*b,I=!y.kind&&!_.kind&&(y.tier===_.tier||y.wild||_.wild)&&!this.won;if(p&&I&&L<w*w*4.8){let z=Math.sqrt(L)||1,R=(1-z/(w*2.2))*420*i;y.vx+=M/z*R,y.vy+=b/z*R,_.vx-=M/z*R,_.vy-=b/z*R,y.age>.5&&_.age>.5&&this.emit("pull",{a:y,b:_})}let D=w+14+Math.hypot(y.vx-_.vx,y.vy-_.vy)*i;L<D*D&&d.push(y,_,I)}}for(let x of s)x.age+=i,x.grow<1&&(x.grow=Math.min(1,x.grow+i*1.9),x.r=x.R*x.grow);let u=this.solids,f=this.bars,v=this.dropY+40;this.works(i);for(let x=0;x<Kp;x++){for(let m of s)m.busy||(m.vy-=l*r,m.vx*=1-.35*r,m.w+=(-Math.sin(m.a)*26-m.w*2.2)*r,m.px=m.x,m.py=m.y,m.x+=m.vx*r,m.y+=m.vy*r,m.a+=m.w*r);let y=[];for(let m=0;m<d.length;m+=3){let _=d[m],M=d[m+1];if(_.busy||M.busy)continue;let b=M.x-_.x,w=M.y-_.y,L=_.r+M.r,I=b*b+w*w;if(I>=L*L)continue;if(d[m+2]){_.busy=M.busy=!0,this.merges.push({a:_,b:M,t:0,ax:_.x,ay:_.y,bx:M.x,by:M.y}),this.emit("kiss",{a:_,b:M});continue}let D=Math.sqrt(I)||.001,z=b/D,R=w/D,P=L-D,B=M.m/(_.m+M.m),Z=(M.vx-_.vx)*z+(M.vy-_.vy)*R;_.x-=z*P*B,_.y-=R*P*B,M.x+=z*P*(1-B),M.y+=R*P*(1-B),y.push([_,M,z,R,Z,P])}for(let m of s){if(m.busy)continue;let _=m.vx,M=-e+m.r-m.x;M>0&&(m.x+=M,y.push([m,null,1,0,_,M])),M=m.x+m.r-e,M>0&&(m.x-=M,y.push([m,null,-1,0,-m.vx,M]));let b=m.x,w=m.y-at.y;if(this.cush&&Math.abs(b)<at.half+6&&m.y<at.h+m.r+2){let L=Math.hypot(b,w),I=at.R+m.r-L;if(I>0){let D=b/L,z=w/L;_=m.vx*D+m.vy*z,m.x+=D*I,m.y+=z*I,y.push([m,null,D,z,_,I,1])}}for(let L of t){let I=m.x-L.x,D=m.y-L.y,z=Math.hypot(I,D)||.01,R=L.r+m.r-z;if(R>0){let P=I/z||.01,B=D/z;_=m.vx*P+m.vy*B,m.x+=P*R,m.y+=B*R,y.push([m,null,P,B,_,R])}}for(let L of u){let I=m.x-L.x,D=m.y-L.y,z=Math.abs(I)-L.hw,R=Math.abs(D)-L.hh;if(z>=m.r||R>=m.r)continue;let P,B,Z;if(z<=0&&R<=0)z>R?(P=I<0?-1:1,B=0,Z=m.r-z):(P=0,B=D<0?-1:1,Z=m.r-R);else{let de=Math.max(z,0),K=Math.max(R,0),X=Math.hypot(de,K);if(X>=m.r)continue;P=de/X*(I<0?-1:1),B=K/X*(D<0?-1:1),Z=m.r-X}_=m.vx*P+(m.vy-(L.v||0))*B,m.x+=P*Z,m.y+=B*Z,y.push([m,null,P,B,_,Z,0,B>.6&&L.belt||0])}for(let L of f){let I=L.bx-L.ax,D=L.by-L.ay,z=Jt(((m.x-L.ax)*I+(m.y-L.ay)*D)/(I*I+D*D),0,1),R=m.x-L.ax-I*z,P=m.y-L.ay-D*z,B=Math.hypot(R,P)||.01,Z=L.r+m.r-B;if(Z>0){let de=R/B,K=P/B;_=m.vx*de+m.vy*K,m.x+=de*Z,m.y+=K*Z,y.push([m,null,de,K,_,Z])}}m.y>v&&(m.y=v,m.vy>0&&(m.py=m.y)),M=m.r-m.y,M>0&&!this.multi&&(_=m.vy,m.y+=M,y.push([m,null,0,1,_,M]))}for(let m of s)m.busy||(m.vx=(m.x-m.px)/r,m.vy=(m.y-m.py)/r);for(let[m,_,M,b,w,L,I,D]of y){let z=1/m.m,R=_?1/_.m:0,P=-b,B=M,Z,de,K;_?(Z=(_.vx-m.vx)*M+(_.vy-m.vy)*b,de=(_.vx-m.vx)*P+(_.vy-m.vy)*B-_.w*_.r-m.w*m.r):(Z=m.vx*M+m.vy*b,de=m.vx*P+m.vy*B-m.w*m.r-(D||0)*P);let X=-w>70?-w*Math.max(c,m.rest||0,_?.rest||0):0;I&&-w>170&&(X=Math.min(540,-w*.82+200),this.emit("boing",{c:m,v:-w}));let ie=X+40;(Z<X||Z>ie&&L>.02)&&(K=((Z<X?X:ie)-Z)/(z+R),_?(m.vx-=M*K*z,m.vy-=b*K*z,_.vx+=M*K*R,_.vy+=b*K*R):(m.vx+=M*K*z,m.vy+=b*K*z));{let ue=Math.hypot(m.vx,m.vy);ue>1500&&(m.vx*=1500/ue,m.vy*=1500/ue)}let V=h*(L/r+Math.max(0,-w)),$=Jt(-de/3,-V,V);if(_){let ue=$/(z+R);m.vx-=P*ue*z,m.vy-=B*ue*z,_.vx+=P*ue*R,_.vy+=B*ue*R,m.w-=2*ue*z/m.r,_.w-=2*ue*R/_.r}else m.vx+=P*$,m.vy+=B*$,m.w-=2*$/m.r;m.w=Jt(m.w,-14,14),_&&(_.w=Jt(_.w,-14,14)),-w>130&&this.emit("hit",{a:m,b:_,nx:M,ny:b,v:-w,floor:!_&&b>.5}),!(!_&&b<.5)&&(m.land=1,_&&(_.land=1))}}if(this.merges.length){let x=[];for(let y of this.merges){y.t+=i/.085;let m=Math.min(1,y.t)**2*.5,{a:_,b:M}=y;_.x=y.ax+(y.bx-y.ax)*m,_.y=y.ay+(y.by-y.ay)*m,M.x=y.bx+(y.ax-y.bx)*m,M.y=y.by+(y.ay-y.by)*m,y.t>=1&&x.push(y)}if(x.length){this.merges=this.merges.filter(y=>!x.includes(y));for(let y of x)this.finish(y.a,y.b)}}if(this.won){this.overT=0;return}let g=!1;for(let x of this.cats)x.hid&&(x.land||x.busy)&&x.age>.1&&(x.hid=!1,this.emit("unhide",{c:x})),x.hot=x.age>.9&&x.land&&!x.busy&&x.y+x.r>this.LINE&&x.vy<150,g||=x.hot;if(g){let x=Math.ceil(Rs-this.overT);this.overT+=i,(Math.ceil(Rs-this.overT)!==x||this.overT<=i*1.5)&&this.emit("tick",{left:Rs-this.overT}),this.overT>=Rs&&(this.over=!0,this.emit("over"))}else this.overT=Math.max(0,this.overT-i*2.5)}landing(){let e=this.rad(this.now.tier),t=this.x,i=this.dropY-e,r=this.multi?-60:e;for(let s of this.solids){let a=Math.abs(t-s.x)-s.hw,o=s.y+s.hh;a<e&&o<i&&(r=Math.max(r,o+(a<=0?e:Math.sqrt(e*e-a*a))))}for(let s of this.bars)for(let a=0;a<=14;a++){let o=s.ax+(s.bx-s.ax)*a/14,c=s.ay+(s.by-s.ay)*a/14,h=s.r+e,l=Math.abs(o-t);l<h&&c<i&&(r=Math.max(r,c+Math.sqrt(h*h-l*l)))}for(let s of this.posts){let a=s.r+e,o=Math.abs(s.x-t);o<a&&(r=Math.max(r,s.y+Math.sqrt(a*a-o*o)))}this.cush&&Math.abs(t)<at.half&&(r=Math.max(r,at.y+Math.sqrt(Math.max(0,(at.R+e)**2-t*t))));for(let s of this.cats){let a=s.r+e,o=Math.abs(s.x-t);o<a&&!s.busy&&s.y<this.dropY-60&&(r=Math.max(r,s.y+Math.sqrt(a*a-o*o)))}return Math.min(r,this.dropY)}};var Cs=(n,e=34)=>{let t=0,i=n.map((r,s)=>{t+=(s?e:0)+r.w;let a={...r,x:t};return t+=r.w,a});for(let r of i)r.x-=t/2;return{box:t/2+17,tanks:i}},Ps=(n,e=522)=>n.map(t=>({...t,h:e-(t.y||0)})),$g=(n,e,t)=>({box:n,blocks:[[(e-n)/2,t/2,(e+n)/2,t/2]],post:[[e-12,t,15]],paw:[-n,e+6],beds:[[(e+n)/2,0,(n-e)/2-6,t]]}),La=(n,e,t,i=1,r=522)=>{let s=n.length,a=Ps(n.map((l,p)=>({w:l,y:(s-1-p)*e,...p<s-1?{hr:t}:{},...p?{hl:e+t}:{}})),r);if(i<0){a.reverse();for(let l of a)[l.hl,l.hr]=[l.hr,l.hl]}let o=Cs(a),c=o.tanks[i>0?0:s-1],h=o.tanks[i>0?s-1:0];return{...o,paw:[c.x-c.w,c.x+c.w],beds:[[h.x,0,h.w-8]]}},$p=(n,e,t,i={})=>{let r=Cs(Ps([{w:n},{w:e,y:i.y||0}],i.h)),[s,a]=r.tanks,o=(i.h||522)-70,c=s.x+s.w;return{...r,paw:[s.x-n,s.x+n],tubes:[{r:t,path:[[c-t*.7,t],[c+17,t+30],[c+17,o-60],[c+17+t,o],[a.x-e*.35,o-10],[a.x-e*.2,o-50]],v:[40,-200]}],beds:[[a.x,a.y||0,e-8]]}},Qp=(n,e,t,i,r,s={})=>{let a=Cs(Ps([{w:n,hr:s.lip||300},{w:e,y:s.y||0,hl:(s.lip||300)-(s.y||0)-60}],s.h),s.gap||34),[o,c]=a.tanks,h=o.x+o.w,l=s.lip||300;return{...a,paw:[o.x-n,o.x+n-t],tubes:[{r:t,path:[[h-t*.8,t],[h+12,t+24],[h+12,l-60],[h+20,l+24]],v:[i,r]}],beds:[[c.x,c.y||0,e-8]]}},Yh=(n,e,t={})=>{let i=n*.42,r=t.b||n*.26,s=-n+i*2,a=s+20+r*2;return{box:n,h:t.h,blocks:[[s+10,(e+190)/2,10,(e+190)/2],[(a+n)/2,e/2,(n-a)/2,e/2]],lifts:[{a:{x:-n+i,w:i-1,y:e+50},b:{x:s+20+r,w:r-1,y:e-150},range:165,k:t.k||5}],paw:[-n,a],beds:[[(a+n)/2,e,(n-a)/2-4]],start:(t.rider||[]).map((o,c)=>[o,s+20+r,e-100+c*80])}},Zh=(n,e,t={})=>{let i=t.edge??30,r=t.slope||80,s=t.gap||120;return{box:n,bars:[[-n,r+14,i-46,2,9]],blocks:[[i,s+170,11,170]],gates:[{tier:e,block:[i,s/2,9,s/2],dy:s}],paw:[-n,i-12],beds:[[(i+12+n)/2,0,(n-i)/2-10]],post:t.post||[]}},Qg=(n,e,t,i,r={})=>{let s=r.gap||110,a=[];for(let o=0;o<t;o++){let c=o%2?1:-1,h=e-190-o*(e-260)/t;a.push([c*s/2,h,n-s/2,10,{belt:-c*i}])}return{box:n,h:e,blocks:a,beds:r.bed===0?[]:[[0,0,n-6]],paw:[-n,n-s*1.4]}},bl=(n,e,t,i)=>({box:n,h:e,climb:1,blocks:[[(i+n)/2,t/2,(n-i)/2,t/2]],paw:[-n,i],beds:[[(i+n)/2,t,(n-i)/2-4]]}),e1=(n,e,t,i,r,s=170)=>{let a=[];for(let o=0;o<i;o++)for(let c=0;c<t-o%2;c++)a.push([(c-(t-1-o%2)/2)*n*2/t,s+o*(e-s-150)/Math.max(1,i-1),r]);return a},t1=[{goal:1,box:62,size:2,pool:[[0,1]],seq:[0,0],pay:25},{goal:2,box:70,size:1.9,pool:[[0,3],[1,1]],seq:[0,0,1],pay:35},{goal:3,box:56,size:1.5,pool:[[0,2],[1,2]],seq:[0,1],start:[[2,-8,45],[1,18,112],[2,-8,182]],new:"zap",lesson:"laser",pay:40},{goal:4,box:92,size:1.55,pool:[[0,3],[1,3],[2,1]],gold:.2,new:"gold",pay:45},{goal:5,box:112,size:1.4,pool:[[0,2],[1,3],[2,2]],gold:.08,start:[["yarn",-66,40],["yarn",0,40],["yarn",66,40]],new:"yarn",pay:50},{goal:6,box:130,size:1.25,pool:[[1,2],[2,3],[3,2]],gold:.07,cush:1,new:"cush",pay:55},{goal:7,box:150,size:1.12,pool:[[2,3],[3,3],[4,2]],gold:.06,wild:.1,new:"wild",pay:60},{goal:8,...$g(200,20,130),size:.66,pool:[[4,2],[5,3],[6,2]],gold:.06,wild:.04,new:"bed",pay:80},{goal:9,box:215,h:560,size:.98,pool:[[3,2],[4,3],[5,3]],gold:.08,wild:.04,cush:1,fever:1,new:"fever",pay:110}],i1=[{goal:1,n:3,box:84,size:1.8,pool:[[0,1]],start:[["ball",-40,40],["ball",40,40],["ball",0,110]],new:"ball",pay:45},{goal:2,n:2,box:104,size:1.6,pool:[[0,3],[1,1]],gold:.08,post:[[0,46,40]],new:"post",pay:50},{goal:3,box:110,size:1.5,pool:[[0,3],[1,2]],gold:.08,hide:1,new:"hide",pay:55},{goal:4,...La([72,104],180,46),size:1.1,pool:[[1,3],[2,2]],gold:.08,new:"spill",pay:60},{goal:5,box:140,size:1.4,pool:[[1,3],[2,2]],gold:.08,wild:.04,start:[["ice",-80,45],["ice",80,45],["ice",0,45]],new:"ice",pay:65},{goal:6,box:170,h:560,size:1.2,pool:[[1,2],[2,3],[3,2]],gold:.08,wild:.04,mods:["quake"],fever:1,new:"quake",pay:70},{goal:7,...bl(150,900,380,10),size:.8,pool:[[3,1],[4,2],[5,2],[6,1]],gold:.08,wild:.03,new:"climb",pay:85},{goal:8,...$p(100,104,41),size:.7,pool:[[4,2],[5,3]],gold:.08,wild:.04,new:"tube",pay:90},{goal:9,n:2,...(()=>{let n=Cs(Ps([{w:92,hr:216},{w:64,y:170,hl:46,hr:46},{w:92,hl:216}],560)),[e,t,i]=n.tanks;return{...n,paw:[t.x-t.w,t.x+t.w],beds:[[e.x,0,84],[i.x,0,84]]}})(),h:560,size:.62,pool:[[6,3],[7,3]],gold:.1,wild:.05,fever:1,pay:140}],n1=[{goal:1,n:3,box:160,blocks:[[-50,40,110,40,{belt:150}]],paw:[-160,0],beds:[[110,0,44]],size:1.35,pool:[[0,3],[1,1]],new:"belt",pay:60},{goal:2,n:3,box:170,h:640,size:1.2,pool:[[0,1]],post:e1(170,640,4,3,17,210),gold:.1,new:"pegs",pay:65},{goal:3,n:2,...La([62,66,84],130,40,-1),size:.95,pool:[[0,1],[1,3]],gold:.1,pay:70},{goal:4,n:2,...Qp(92,104,37,210,560,{lip:250}),size:1.05,pool:[[1,2],[2,3]],gold:.08,new:"cannon",pay:75},{goal:5,n:3,box:360,h:620,size:1.15,pool:[[1,1],[2,3],[3,2]],post:[[-180,10,60],[0,10,60],[180,10,60]],gold:.08,wild:.04,new:"wide",pay:85},{goal:6,...Qg(180,760,3,130),size:.85,pool:[[2,1],[3,3],[4,2]],gold:.08,wild:.04,fever:1,pay:90},{goal:7,n:2,...bl(135,1050,520,20),size:.74,pool:[[4,2],[5,2],[6,1]],post:[[-135,260,34]],gold:.08,wild:.04,pay:100},{goal:8,n:2,...(()=>{let n=Cs(Ps([{w:120,hr:280},{w:118,hl:220,hr:330},{w:130,hl:220}])),[e,t,i]=n.tanks,r=e.x+e.w,s=t.x+t.w;return{...n,paw:[e.x-e.w,e.x+80],tubes:[{r:48,path:[[r-38,48],[r+12,72],[r+12,220],[r+20,304]],v:[210,520]},{r:57,path:[[s-45,57],[s+12,82],[s+12,270],[s+20,354]],v:[230,480]}],beds:[[i.x,0,122]]}})(),size:.74,pool:[[4,2],[5,3]],gold:.08,wild:.05,fever:1,pay:120},{goal:9,n:2,box:460,h:680,size:.95,pool:[[4,1],[5,3],[6,2]],blocks:[[-330,60,130,60,{belt:130}],[330,60,130,60,{belt:-130}]],beds:[[0,0,190]],start:[["ball",-120,40],["ball",120,40],["ball",0,40]],gold:.1,wild:.05,fever:1,pay:170}],r1=[{goal:1,...Yh(170,240,{rider:[1],k:4}),size:1.45,pool:[[0,3],[1,1]],new:"lift",pay:70},{goal:2,n:2,...Zh(180,1),size:1.35,pool:[[0,2],[1,3]],new:"gate",pay:75},{goal:3,n:4,box:200,h:600,size:1.2,pool:[[0,2],[1,3]],post:[[-100,60,44],[100,60,44],[0,170,30]],cush:1,hide:.3,gold:.1,pay:80},{goal:4,n:2,...La([66,70,76,104],110,14,1,700),h:700,size:.92,pool:[[2,3],[3,2]],gold:.1,pay:90},{goal:5,n:2,...Yh(205,260,{rider:[4],b:60,k:3,h:640}),size:.78,pool:[[2,2],[3,3],[4,2]],gold:.08,wild:.04,pay:95},{goal:6,n:2,...Zh(400,5,{edge:120,slope:110,gap:170,post:[[-250,130,36],[-80,90,36]]}),size:1,pool:[[2,1],[3,3],[4,3]],gold:.08,wild:.04,fever:1,pay:105},{goal:7,n:2,...bl(150,1250,700,30),size:.82,pool:[[4,2],[5,2],[6,1]],post:[[-150,240,36],[30,430,26]],gold:.08,wild:.05,pay:125},{goal:8,n:2,...$p(150,160,48,{h:620,y:60}),h:620,size:.84,pool:[[4,2],[5,3]],mods:["quake"],gold:.08,wild:.05,fever:1,pay:135},{goal:9,n:3,box:520,h:740,size:.96,pool:[[5,3],[6,2]],blocks:[[-335,100,185,100,{belt:120}],[355,80,165,80,{belt:-120}]],post:[[-260,330,40],[300,300,40]],beds:[[20,0,170,170]],gold:.1,wild:.06,fever:1,pay:200}],s1=[{goal:1,n:4,box:190,h:620,bars:[[-190,430,70,340,9],[190,270,-70,180,9]],beds:[[-100,0,84]],paw:[-190,60],size:1.2,pool:[[0,1]],mods:["ice"],new:"slip",pay:80},{goal:2,n:3,...La([84,120],170,44),size:1.25,pool:[[0,1],[1,3]],start:[["ice",-120,215],["ice",100,50],["ice",40,50]],mods:["ice"],gold:.1,pay:85},{goal:3,n:3,...Zh(230,2),size:1.08,pool:[[0,1],[1,3],[2,2]],mods:["ice"],gold:.1,pay:90},{goal:4,n:3,...Qp(110,130,40,260,580,{lip:280,h:560}),h:560,size:1.05,pool:[[1,2],[2,3]],mods:["moon"],gold:.08,new:"moon",pay:100},{goal:5,n:5,box:430,h:660,size:1.15,pool:[[2,3],[3,3]],post:[[-290,0,80],[-95,0,70],[95,0,70],[290,0,80]],mods:["ice"],gold:.1,wild:.05,fever:1,pay:115},{goal:6,n:2,...Yh(215,280,{rider:[5],b:66,k:3,h:690}),size:.77,pool:[[3,2],[4,3],[5,1]],mods:["ice"],gold:.08,wild:.04,pay:125},{goal:7,n:2,...bl(172,1400,820,40),size:.82,pool:[[4,2],[5,3],[6,1]],post:[[-160,260,36],[36,470,28],[-160,680,36]],gold:.1,wild:.05,fever:1,pay:150},{goal:8,n:2,...La([92,96,104,150],130,12,-1,820),h:820,size:.88,pool:[[5,3],[6,2]],mods:["ice"],gold:.1,wild:.05,fever:1,pay:170},{goal:9,n:2,...(()=>{let n=Cs(Ps([{w:170,hr:330},{w:150,y:210,hl:70,hr:70},{w:170,hl:330}],700)),[e,t,i]=n.tanks;return{...n,paw:[t.x-t.w,t.x+t.w],beds:[[e.x,0,160],[i.x,0,160]]}})(),h:700,size:.94,pool:[[6,3],[7,2]],gold:.12,wild:.07,fever:1,pay:300}],ef=[{id:"cat",levels:t1},{id:"dog",levels:i1},{id:"pond",levels:n1},{id:"forest",levels:r1},{id:"ice",levels:s1}],tf={zap:["laser","ZAP!","POP ONE CAT"],gold:["coin","GOLD!","PAYS COINS"],yarn:["yarn","YARN!","MERGE BESIDE IT"],cush:["trampoline","BOING!",""],wild:["wild","RAINBOW!","MATCHES ANYTHING"],moon:["moon","FLOATY!",""],fever:["rush","FEVER!","MERGE FAST: COINS \xD72"],ball:["ball","BALLS!","MERGE BESIDE THEM"],post:["hydrant","IN THE WAY!",""],hide:["mystery","SURPRISE!","OPENS WHEN IT LANDS"],magnet:["magnet","MAGNET!","MATCHES PULL TOGETHER"],ice:["cube","ICE!","MERGE BESIDE IT"],quake:["quake","SHAKY!","HOLD ON"],bed:["bed","BEDTIME!","GET IT INTO BED"],spill:["spill","SPILL!","PILE UP, ROLL OVER"],climb:["up","GOING UP!","PILE UP TO THE BED"],tube:["tube","WHOOSH!","SMALL ONES FIT"],belt:["belt","ROLLING!",""],pegs:["pinball","BONK!",""],cannon:["tube","POOMP!","SMALL ONES FLY"],wide:["wide","BIG BOX!","DRAG TO THE EDGE"],lift:["lift","HEAVY!","FILL ONE, LIFT THE OTHER"],gate:["button","PRESS!","A BIG ONE OPENS IT"],slip:["ice","SLIPPERY!",""]},Ia={2:"laser",4:"swap",5:"shake",6:"rainbow",7:"wand",8:"vacuum"};var Ji=(n,e,t,i,r=.27,s=.07,a={})=>[{t:"cap",a:[n,e,-.04],b:[t,i,-.06],r:[r,s],fz:1.5,k:.12,flex:1,m:1,...a},{t:"cap",a:[n*.97,e-.02,.2],b:[t*.97,i-.1,.1],r:[r*.55,s*.5],op:"-",k:.06,m:1}],je=(n,e,t,i=1)=>({t:"ell",c:[n,e,t],r:[.22*i,.14*i,.27*i],k:.06,m:1}),tt=(n,e,t,i=1)=>({t:"ell",c:[n,e,t],r:[.17*i,.19*i,.16*i],k:.07,m:1}),si=(n,e)=>n.slice(1).map((t,i)=>({t:"cap",a:n[i],b:t,r:[e,e],k:.08,flex:.8,from:i/(n.length-1),to:(i+1)/(n.length-1)})),Ki=(n,e,t=1)=>({t:"ell",c:[.12*t,n,e],r:[.17*t,.13*t,.13*t],k:.09,m:1}),$i=(n,e=1,t="#ff7f96")=>({col:t,rough:.18,cell:.022,blobs:[{t:"ell",f:[0,n,0],r:[.062*e,.042*e,.045*e]}]}),Qi=(n,e,t,i="#5b3b34")=>({col:i,rough:.5,tubes:[1,-1].flatMap(r=>[-1,0,1].map(s=>({f:[r*n,e+s*.055],to:[r*(n+t),e+s*.15+.02,-.12],r:.013})))}),nf=[{body:[{t:"ell",c:[0,.12,0],r:[.98,.86,.86]},{t:"ell",c:[0,-.42,.06],r:[.74,.56,.7],k:.25},...Ji(.54,.62,.76,1.13,.3,.11),je(.36,-.88,.4,1.1),tt(.36,-.5,.7,1.05),...si([[.45,-.6,-.5],[.95,-.55,-.55],[1.1,-.15,-.5]],.13),{t:"cap",a:[0,.9,.1],b:[.1,1.16,.12],r:[.1,.04],k:.06,flex:1},{t:"cap",a:[-.05,.9,.1],b:[-.13,1.08,.12],r:[.08,.035],k:.05,flex:1},Ki(-.14,.82,1.1)],parts:[$i(-.06,1.35),Qi(.55,-.12,.5)]},{body:[{t:"ell",c:[0,0,0],r:[.95,.9,.88]},{t:"cap",a:[0,.72,.05],b:[.05,1.12,.1],r:[.3,.05],k:.2,flex:.8},...Ji(.6,.58,.84,1.04,.27,.08),{t:"cap",a:[.72,-.05,.25],b:[1.08,-.2,.2],r:[.24,.05],k:.1,m:1,flex:.7},{t:"cap",a:[.7,-.25,.25],b:[.98,-.48,.2],r:[.24,.05],k:.08,m:1,flex:.7},{t:"cap",a:[0,-.42,.72],b:[0,-.72,.9],r:[.26,.07],k:.12},{t:"cap",a:[.2,-.4,.7],b:[.26,-.62,.86],r:[.2,.06],k:.08,m:1},je(.42,-.86,.38,1.1),Ki(-.14,.8),{t:"ell",c:[-.85,-.45,-.45],r:[.34,.3,.28],k:.1,flex:.4},{t:"ell",c:[-1,-.12,-.45],r:[.25,.27,.23],k:.1,flex:.8}],parts:[$i(-.07,1.2),Qi(.55,-.12,.55,"#8a97ad")]},{body:[{t:"ell",c:[0,.1,0],r:[1,.86,.88]},{t:"ell",c:[0,-.4,.05],r:[.84,.58,.78],k:.2},...Ji(.6,.6,.92,1.16,.3,.05),{t:"cap",a:[.78,.02,.2],b:[1.12,-.04,.16],r:[.2,.04],k:.08,m:1,flex:.6},{t:"cap",a:[.76,-.18,.2],b:[1.05,-.32,.16],r:[.19,.04],k:.07,m:1,flex:.6},{t:"cap",a:[0,.86,.1],b:[.04,1.22,.06],r:[.13,.03],k:.06,flex:1},{t:"cap",a:[-.12,.85,.1],b:[-.22,1.1,.06],r:[.11,.03],k:.05,flex:1},{t:"cap",a:[.12,.85,.1],b:[.25,1.08,.06],r:[.11,.03],k:.05,flex:1},je(.42,-.86,.42,1.15),tt(.42,-.45,.78,1.05),Ki(-.12,.84,1.15),...si([[-.5,-.6,-.5],[-1,-.5,-.5],[-1.12,-.05,-.45],[-.95,.22,-.45]],.13)],parts:[$i(-.03,1.2,"#e8574f"),Qi(.55,-.1,.55,"#7a3414"),{col:"#ffffff",rough:.15,cell:.018,blobs:[{t:"cap",f:[.1,-.25,0],d:[0,-.09,.02],r:[.034,.008]}]}]},{body:[{t:"sup",c:[0,.2,0],r:[1.06,.62,.9],n:2.7},{t:"sup",c:[0,-.34,0],r:[.96,.56,.84],n:3.2,k:.1},...Ji(.6,.64,.82,1.1,.27,.08),Ki(-.08,.84,1.05),{t:"ell",c:[.3,-.6,.74],r:[.25,.15,.2],k:.07,m:1},...si([[.7,-.7,.2],[.5,-.78,.62],[.1,-.82,.8]],.1).map(n=>({...n,flex:0}))],parts:[$i(0,1.1,"#5c2f1e"),Qi(.55,-.06,.5,"#4a2413")]},{body:[{t:"ell",c:[0,.22,0],r:[.93,.74,.82]},{t:"ell",c:[0,-.34,0],r:[.95,.64,.84],k:.16},...Ji(.55,.7,.76,1.2,.27,.05),je(.42,-.88,.42,1.15),tt(.6,-.42,.66,1.05),Ki(.02,.77,1.1),...si([[-.5,-.6,-.5],[-1,-.6,-.5],[-1.14,-.15,-.45]],.12)],parts:[$i(.11,1.1),Qi(.5,.06,.55,"#f4f1ea"),{col:"#e22f45",rough:.3,cell:.028,blobs:[{t:"cap",f:[.12,-.3,.06],d:[.24,.02,0],r:[.06,.16],fz:1.7,m:1,k:.03},{t:"ell",f:[0,-.3,.07],r:[.085,.095,.08],k:.015}]},{col:"#f5b72e",rough:.2,metal:1,cell:.022,blobs:[{t:"tor",f:[.36,.27,.015],R:.225,r:.028}]}]},{body:[{t:"ell",c:[0,0,0],r:[1,.92,.9]},{t:"ell",c:[0,-.42,.05],r:[.9,.54,.8],k:.15},...Ji(.72,.46,1.02,.9,.25,.06),je(.42,-.86,.44,1.15),tt(.46,-.48,.78,1.05),Ki(-.18,.84,1.1),...si([[.5,-.6,-.5],[1,-.55,-.5],[1.1,-.1,-.45],[.92,.1,-.42]],.12)],parts:[$i(-.09,1.1),Qi(.52,-.14,.55,"#4a3391"),{col:"#3d2496",rough:.42,cell:.04,blobs:[{t:"ell",c:[0,.68,.02],r:[.84,.1,.78],rot:[.1,0,-.06]},{t:"cap",a:[0,.72,0],b:[.06,1.14,0],r:[.5,.28],k:.1,flex:.5,from:0,to:.4},{t:"cap",a:[.06,1.14,0],b:[.36,1.42,.04],r:[.27,.1],k:.05,flex:1,from:.4,to:1}]},{col:"#ffc531",rough:.25,metal:.6,cell:.032,blobs:[{t:"tor",c:[0,.86,0],R:.5,r:.055,rot:[Math.PI/2+.1,-.06,0]},{t:"ell",c:[.44,1.44,.04],r:[.115,.115,.115],flexAll:1}]},{star:{c:[.02,1,.47],R:.17,depth:.05},col:"#ffd84a",rough:.2,metal:.5}]},{body:[{t:"ell",c:[0,.16,0],r:[.98,.82,.86]},{t:"ell",c:[0,-.34,.08],r:[1.06,.64,.92],k:.1},{t:"ell",c:[.46,-.06,.5],r:[.36,.27,.32],k:.1,m:1},...Ji(.55,.7,.76,1.14,.25,.07),je(.5,-.88,.5,1.1),Ki(0,.82,.9),{t:"cap",a:[.86,-.16,.42],b:[.42,-.4,.94],r:[.17,.13],k:.05,m:1},...si([[-.5,-.7,-.5],[-1.05,-.6,-.5],[-1.2,-.2,-.45]],.15)],parts:[$i(.07,1),Qi(.48,0,.55,"#8c6248")]},{body:[{t:"ell",c:[0,.4,0],r:[.78,.58,.7]},{t:"ell",c:[0,-.26,.02],r:[1.05,.74,.94],k:.14},{t:"ell",c:[.4,.2,.4],r:[.36,.26,.3],k:.1,m:1},...Ji(.5,.76,.74,1.1,.22,.07),je(.52,-.88,.46,1.35),Ki(.24,.7,.9),{t:"cap",a:[.86,.02,.2],b:[1.04,-.34,.42],r:[.21,.17],k:.08,m:1},{t:"ell",c:[.98,-.42,.5],r:[.18,.17,.18],k:.05,m:1}],parts:[$i(.33,.9),Qi(.42,.26,.5,"#9b5d4a"),{col:"#2b2430",rough:.28,cell:.035,blobs:[{t:"ell",c:[0,.82,-.04],r:[.44,.21,.4]},{t:"cap",a:[0,.96,-.04],b:[0,1.13,-.02],r:[.1,.13],k:.06}]},{col:"#f3f0ea",rough:.4,cell:.03,blobs:[{t:"tor",c:[0,1.04,-.03],R:.095,r:.035,rot:[Math.PI/2,0,0]}]},{col:"#d8283c",rough:.38,cell:.04,blobs:[{t:"shell",y:-.6,h:.13,off:.05,e:{t:"ell",c:[0,-.26,.02],r:[1.05,.74,.94]}},{t:"sup",f:[0,-.62,.05],r:[.19,.2,.09],n:4,k:.04}]},{col:"#ffc531",rough:.25,metal:.7,cell:.025,blobs:[-.42,-.27,.27,.42].map(n=>({t:"cap",f:[n,-.78,.06],d:[n*.06,-.17,.05],r:[.036,.046],flex:1}))}]},{body:[{t:"ell",c:[0,0,0],r:[.9,.8,.82]},...[[.78,.22,.32],[.86,-.2,.33],[.62,-.55,.36],[.42,.6,.34]].flatMap(([n,e,t])=>[{t:"ell",c:[n,e,.02],r:[t,t,t*1.2],k:.06,m:1}]),{t:"ell",c:[0,.7,0],r:[.36,.32,.4],k:.06},{t:"ell",c:[0,-.68,.1],r:[.42,.33,.5],k:.06},{t:"ell",c:[.42,-.42,.62],r:[.36,.3,.28],k:.07,m:1},{t:"ell",c:[0,-.42,.7],r:[.32,.28,.26],k:.07},...Ji(.62,.72,.86,1.12,.22,.07),Ki(.02,.74,.85),{t:"ell",c:[-1.02,-.5,-.35],r:[.27,.26,.25],k:.06,flex:.5},{t:"ell",c:[-1.16,-.2,-.35],r:[.19,.19,.18],k:.06,flex:.9}],parts:[$i(.09,.95),Qi(.45,.02,.5,"#7b93bd"),{col:"#ffc42e",rough:.18,metal:.9,cell:.032,blobs:[{t:"tor",c:[0,.97,.04],R:.3,r:.06,rot:[Math.PI/2+.08,0,0]},...[0,1,2,3,4].map(n=>{let e=n/5*6.283+Math.PI/2,t=Math.cos(e),i=Math.sin(e);return{t:"cap",a:[t*.3,.99,.04+i*.3],b:[t*.38,1.26,.04+i*.38],r:[.085,.028],k:.04}})]},{col:"#ff4f76",rough:.1,cell:.025,blobs:[0,1,2,3,4].map(n=>{let e=n/5*6.283+Math.PI/2,t=Math.cos(e),i=Math.sin(e);return{t:"ell",c:[t*.395,1.3,.04+i*.395],r:[.055,.055,.055]}})}]},{body:[{t:"ell",c:[0,.04,0],r:[1.02,.94,.92]},{t:"ell",c:[0,-.4,.06],r:[.98,.58,.88],k:.14},{t:"ell",c:[.44,-.08,.56],r:[.34,.24,.3],k:.12,m:1},...Ji(.55,.68,.84,1.26,.29,.04),je(.46,-.88,.5,1.1),tt(.5,-.48,.84,.95),Ki(-.06,.86,.9),...si([[.5,-.6,-.5],[1.05,-.5,-.5],[1.2,-.05,-.45],[1,.2,-.42]],.13)],parts:[$i(.02,.95,"#ff9bea"),Qi(.48,-.03,.55,"#c9a8ff"),{col:"#ffcf4d",rough:.22,metal:.8,glow:.25,cell:.032,blobs:[{t:"tor",c:[0,-.14,0],R:1.27,r:.045,rot:[Math.PI/2+.34,-.14,0]}]},{star:{c:[0,.62,.8],R:.17,depth:.07,rx:-.55},col:"#ffe27a",rough:.2,metal:.3,glow:.8}]}],ce=(n,e,t={})=>({col:n,rough:.3,cell:.05,blobs:e,...t}),Ls={rough:.2,metal:.85},Tn=(n,e,t,i,r,s,a=9,o=0)=>Array.from({length:a},(c,h)=>{let l=p=>{let d=r+(s-r)*p;return[n+Math.cos(d)*t,e+Math.sin(d)*t,o]};return{t:"cap",a:l(h/a),b:l((h+1)/a),r:[i,i],k:1e-4}}),Ua=(n,e,t=0,i=0,r=0)=>[{t:"str",c:[r,i,t],R:n,r:n*.3}],xe=(n,e,t,i=t,r=.03)=>({t:"cap",a:n,b:e,r:[t,i],k:r}),Ml=(n,e,t,i)=>[{t:"ell",c:[n,e-.1*i,t],r:[.3*i,.24*i,.12*i],k:.02},...[-.36,-.13,.13,.36].map((r,s)=>({t:"ell",c:[n+r*i,e+(s%3?.34:.16)*i,t],r:[.115*i,.145*i,.1*i],k:.02}))],a1=(n,e,t,i,r)=>[xe([n-.5*i,e+.6*i,t],[n-.5*i,e-.6*i,t],r),xe([n-.5*i,e-.6*i,t],[n+.6*i,e,t],r),xe([n+.6*i,e,t],[n-.5*i,e+.6*i,t],r),{t:"ell",c:[n-.15*i,e,t],r:[.42*i,.42*i,r],k:.1}],Jh=(n,e,t)=>[ce(n,[{t:"ell",c:[0,.12,0],r:t?[.6,.46,.4]:[.66,.56,.52]},xe([0,.3,0],[0,1.05,0],t?.3:.44,.4,.15),...[-.4,0,.4].map(i=>t?{t:"cap",a:[i*.6,0,.05],b:[i*1.5,-.42+Math.abs(i)*.3,.12],r:[.2,.15],k:.1}:{t:"ell",c:[i,-.3+Math.abs(i)*.22,.14],r:[.25,.28,.3],k:.05})]),ce(e,[0,1,2].map(i=>({t:"tor",c:[0,.98+i*.15,0],R:.4,r:.115,rot:[Math.PI/2,0,0],k:.03})).concat({t:"ell",c:[0,1.2,0],r:[.42,.24,.42],k:.05})),ce("#ffc531",[{t:"tor",c:[0,1.52,0],R:.13,r:.05}],Ls)],o1={paw:[ce("#fff3e2",[{t:"ell",c:[0,.12,0],r:[.66,.56,.52]},xe([0,.3,0],[0,1.05,0],.44,.4,.15),...[-.4,0,.4].map(n=>({t:"ell",c:[n,-.3+Math.abs(n)*.22,.14],r:[.25,.28,.3],k:.05}))]),ce("#e8414f",[0,1,2].map(n=>({t:"tor",c:[0,.98+n*.15,0],R:.4,r:.115,rot:[Math.PI/2,0,0],k:.03})).concat({t:"ell",c:[0,1.2,0],r:[.42,.24,.42],k:.05})),ce("#ffc531",[{t:"tor",c:[0,1.52,0],R:.13,r:.05}],Ls)],dogpaw:[ce("#b5713c",[{t:"ell",c:[0,.12,0],r:[.66,.56,.52]},xe([0,.3,0],[0,1.05,0],.44,.4,.15),...[-.4,0,.4].map(n=>({t:"ell",c:[n,-.3+Math.abs(n)*.22,.14],r:[.25,.28,.3],k:.05}))]),ce("#2f7fd6",[0,1,2].map(n=>({t:"tor",c:[0,.98+n*.15,0],R:.4,r:.115,rot:[Math.PI/2,0,0],k:.03})).concat({t:"ell",c:[0,1.2,0],r:[.42,.24,.42],k:.05})),ce("#ffc531",[{t:"tor",c:[0,1.52,0],R:.13,r:.05}],Ls)],pondpaw:Jh("#ff9a2e","#1f9d8a",1),forestpaw:Jh("#9aa0b0","#b5562a"),icepaw:Jh("#ffffff","#4a63c9"),bed:[ce("#b9603a",[{t:"sup",c:[0,.1,-.3],r:[.9,.62,.12],n:4},{t:"sup",c:[0,-.62,.1],r:[.9,.14,.5],n:5}],{rough:.4}),ce("#ffffff",[{t:"ell",c:[0,-.06,-.02],r:[.56,.24,.2],rot:[-.5,0,0]}]),ce("#ff8fb0",[{t:"sup",c:[0,-.36,.24],r:[.84,.2,.42],n:3.4}]),ce("#ffd23a",Ua(.24,.1,0,.38,-.12))],up:[ce("#3ecb6b",[xe([0,-.8,0],[0,.3,0],.26,.26),xe([0,.78,0],[-.58,.16,0],.22,.22,.04),xe([0,.78,0],[.58,.16,0],.22,.22,.04)],{rough:.2})],wide:[ce("#3a9cf0",[xe([-.6,0,0],[.6,0,0],.2,.2),...[-1,1].flatMap(n=>[xe([.86*n,0,0],[.44*n,.44,0],.19,.19,.04),xe([.86*n,0,0],[.44*n,-.44,0],.19,.19,.04)])],{rough:.2})],spill:[ce("#d99a5b",[{t:"sup",c:[-.42,-.22,0],r:[.44,.6,.4],n:7},{t:"sup",c:[.5,-.55,0],r:[.42,.28,.4],n:7}],{rough:.7}),ce("#ff5a4f",[...Tn(.02,.32,.46,.1,.5,Math.PI-.3,9),xe([.5,.14,0],[.24,.3,0],.1),xe([.5,.14,0],[.62,.42,0],.1)])],tube:[ce("#8fdcff",[...Tn(0,-.1,.56,.3,0,Math.PI,12),xe([-.56,-.1,0],[-.56,-.5,0],.3),xe([.56,-.1,0],[.56,-.5,0],.3)],{rough:.08,glow:.1}),ce("#ff5a4f",[-1,1].map(n=>({t:"tor",c:[.56*n,-.62,0],R:.3,r:.1,rot:[Math.PI/2-.25,0,0]})))],belt:[ce("#3c2440",[{t:"sup",c:[0,-.42,0],r:[.96,.26,.5],n:4}]),ce("#ff5a4f",[-.6,0,.6].map(n=>({t:"ell",c:[n,-.42,.42],r:[.17,.17,.14]}))),ce("#ffd23a",[xe([-.6,.3,0],[.4,.3,0],.13),xe([.66,.3,0],[.34,.62,0],.13,.13,.03),xe([.66,.3,0],[.34,-.02,0],.13,.13,.03)],{glow:.15})],lift:[ce("#ff5a4f",[{t:"sup",c:[-.55,-.42,0],r:[.42,.1,.36],n:4},{t:"sup",c:[.55,.12,0],r:[.42,.1,.36],n:4}]),ce("#fff1d8",[xe([-.55,-.5,0],[-.55,-.85,0],.09),xe([.55,0,0],[.55,-.85,0],.09)]),ce("#3b3f58",[{t:"ell",c:[-.55,-.04,0],r:[.32,.3,.3]},{t:"tor",c:[-.55,.32,0],R:.12,r:.055}]),ce("#3ecb6b",[xe([.55,.42,0],[.55,.78,0],.1),xe([.55,.92,0],[.32,.64,0],.1),xe([.55,.92,0],[.78,.64,0],.1)])],button:[ce("#ffc531",[{t:"sup",c:[0,-.05,0],r:[.6,.86,.16],n:5}],{rough:.3}),ce("#fff3dc",[{t:"sup",c:[0,.2,.13],r:[.36,.36,.08],n:2}]),ce("#ff5a4f",Ml(0,.2,.2,.75),{cell:.035}),ce("#7a3d12",[{t:"ell",c:[.4,-.3,.16],r:[.08,.08,.08]}])],yarn:[ce("#ff6f9c",[{t:"ell",c:[0,0,0],r:[.9,.9,.9]},...[[.5,.3,0],[-.6,.2,0],[1.2,.5,0]].flatMap(n=>[0,.3,-.3].map(e=>{let t=n;return{t:"tor",c:[Math.sin(t[1])*Math.cos(t[0])*e,-Math.sin(t[0])*e,Math.cos(t[0])*Math.cos(t[1])*e],R:Math.sqrt(.82-e*e),r:.085,rot:n,k:.015}}))],{rough:.75,cell:.042}),ce("#ff9dbd",[xe([.5,-.72,.3],[.95,-.95,.25],.06),xe([.95,-.95,.25],[1.15,-.78,.2],.06)],{rough:.75})],ball:[ce("#cfe92f",[{t:"ell",c:[0,0,0],r:[1,1,1]}],{rough:.75}),ce("#ffffff",[1,-1].map(n=>({t:"tor",c:[.62*n,.26*n,.14],R:.74,r:.055,rot:[0,Math.PI/2+.3*n,.4]})),{rough:.6,cell:.04})],cube:[ce("#8fdcff",[{t:"sup",c:[0,0,0],r:[.92,.92,.88],n:4.2}],{rough:.06,glow:.12}),ce("#ffffff",[xe([-.6,.3,.8],[-.6,.6,.74],.06),xe([-.36,.62,.8],[-.42,.62,.8],.06),xe([.35,-.5,.86],[.58,-.27,.82],.045),xe([.5,-.6,.82],[.64,-.46,.8],.035)],{glow:.5,cell:.035})],hydrant:[ce("#f0394b",[xe([0,-.75,0],[0,.3,0],.5,.46,.02),{t:"ell",c:[0,.42,0],r:[.5,.4,.5],k:.04},{t:"sup",c:[0,-.88,0],r:[.68,.13,.6],n:5,k:.04},{t:"tor",c:[0,.36,0],R:.5,r:.08,rot:[Math.PI/2,0,0],k:.02},xe([-.75,-.1,0],[.75,-.1,0],.2)],{rough:.2}),ce("#ffd23a",[xe([-.86,-.1,0],[-.76,-.1,0],.22),xe([.76,-.1,0],[.86,-.1,0],.22),xe([0,.78,0],[0,.92,0],.13),{t:"ell",c:[0,-.1,.5],r:[.24,.24,.12]}],Ls),ce("#ffffff",[{t:"ell",c:[0,-.1,.62],r:[.1,.1,.05]}])],trampoline:[ce("#ff7f9c",[{t:"ell",c:[0,-.3,0],r:[.86,.3,.8]}],{rough:.4}),ce("#fff0dd",[{t:"tor",c:[0,-.38,0],R:.88,r:.13,rot:[Math.PI/2-.12,0,0]}]),ce("#ffd23a",[xe([0,.1,0],[0,.62,0],.1),xe([0,.85,0],[-.26,.52,0],.1),xe([0,.85,0],[.26,.52,0],.1)],{glow:.3})],coin:[ce("#ffb51f",[{t:"sup",c:[0,0,0],r:[1,1,.22],n:2},{t:"tor",c:[0,0,0],R:.88,r:.2,k:.05}],{rough:.24,metal:.55}),ce("#fff0b0",Ml(0,-.02,.2,1.05),{rough:.2,metal:.3,cell:.035})],star:[ce("#ffc21f",Ua(.88,.34),{rough:.2,metal:.3})],heart:[ce("#ff4867",[xe([-.36,.3,0],[0,-.75,0],.5,.12,.12),xe([.36,.3,0],[0,-.75,0],.5,.12,.12)],{rough:.2})],shake:[ce("#d99a5b",[{t:"sup",c:[0,-.12,0],r:[.68,.56,.6],n:9,rot:[.35,.5,0]}],{rough:.7}),ce("#ff5d5d",[{t:"sup",c:[0,-.12,0],r:[.17,.585,.625],n:9,rot:[.35,.5,0]}]),ce("#ffffff",[-1,1].flatMap(n=>[0,1].flatMap(e=>Tn(0,-.05,.98+e*.2,.055,n>0?-.45+e*.1:Math.PI-.45+e*.1,n>0?.45-e*.1:Math.PI+.45-e*.1,5))))],laser:[ce("#3b3f58",[xe([.75,.75,0],[.02,.02,0],.2,.2)],{rough:.25}),ce("#ff3b4e",[xe([.5,.5,.17],[.42,.42,.17],.09)]),ce("#d5dbea",[xe([0,0,0],[-.12,-.12,0],.2,.15)],{metal:.9,rough:.2}),ce("#ff2a44",[{t:"ell",c:[-.62,-.62,0],r:[.27,.27,.27]},xe([-.2,-.2,0],[-.6,-.6,0],.045,.06)],{glow:1}),ce("#ffc9cf",[0,1,2].map(n=>{let e=Math.PI*(.95+n*.3);return xe([-.62+Math.cos(e)*.4,-.62+Math.sin(e)*.4,0],[-.62+Math.cos(e)*.55,-.62+Math.sin(e)*.55,0],.05)}),{glow:.4})],swap:[ce("#27c3f3",[...Tn(0,0,.68,.17,.35,2.6),xe([-.98,.42,0],[-.6,.36,0],.12,.22,.05),xe([-.32,.26,0],[-.6,.36,0],.12,.2,.05),xe([-.72,-.02,0],[-.6,.36,0],.06,.26,.05)]),ce("#ff8a1f",[...Tn(0,0,.68,.17,.35+Math.PI,2.6+Math.PI),xe([.98,-.42,0],[.6,-.36,0],.12,.22,.05),xe([.32,-.26,0],[.6,-.36,0],.12,.2,.05),xe([.72,.02,0],[.6,-.36,0],.06,.26,.05)])],rainbow:[["#ff4d5e",.92],["#ffab1f",.72],["#3fd06d",.52],["#3aa8ff",.32]].map(([n,e])=>ce(n,Tn(0,-.32,e,.115,0,Math.PI,14))).concat(ce("#ffffff",[-1,1].flatMap(n=>[[.62,-.42,.26],[.92,-.46,.2],[.36,-.48,.19],[.66,-.26,.2]].map(([e,t,i])=>({t:"ell",c:[e*n,t,.08],r:[i,i,i],k:.04}))))),wand:[ce("#5b3bd1",[xe([-.78,-.78,0],[.2,.2,0],.115,.1)]),ce("#fff3d6",[xe([-.84,-.84,0],[-.66,-.66,0],.13,.125)]),ce("#ffc21f",Ua(.52,.21,.05,.4,.4),{rough:.2,metal:.3}),ce("#ff8fd0",[[-.35,.55,.09],[.5,-.35,.08],[-.05,.85,.07]].map(([n,e,t])=>({t:"ell",c:[n,e,0],r:[t,t,t]})),{glow:.5})],vacuum:[ce("#ff5d6c",[xe([-.2,-.45,0],[.16,.28,0],.36,.27)]),ce("#3cc8f0",[{t:"sup",c:[-.3,-.72,.08],r:[.62,.2,.34],n:4}]),ce("#fff6ea",[{t:"ell",c:[0,-.05,.28],r:[.15,.2,.1],rot:[0,0,-.46]}]),ce("#3b3f66",[xe([.24,.42,0],[.46,.86,0],.085),xe([.46,.86,0],[.7,.9,0],.1,.12)]),ce("#ffd23a",[[-.98,-.42,.08],[-.8,-.18,.06],[.62,-.62,.07]].map(([n,e,t])=>({t:"ell",c:[n,e,.1],r:[t,t,t]})))],lock:[ce("#ffb51f",[{t:"sup",c:[0,-.3,0],r:[.68,.54,.32],n:5}],{rough:.25,metal:.4}),ce("#e7ecf7",[...Tn(0,.25,.4,.115,0,Math.PI,10),xe([-.4,.25,0],[-.4,0,0],.115),xe([.4,.25,0],[.4,0,0],.115)],{metal:.8,rough:.2}),ce("#7a3d12",[{t:"ell",c:[0,-.22,.3],r:[.13,.13,.08]},xe([0,-.25,.3],[0,-.5,.3],.06)])],video:[ce("#8b3ff0",[{t:"sup",c:[0,0,0],r:[.95,.7,.24],n:5}]),ce("#ffffff",a1(.02,0,.23,.5,.085))],moon:[ce("#ffd95a",[{t:"ell",c:[0,0,0],r:[.86,.86,.4]},{t:"ell",c:[.42,.24,.12],r:[.72,.72,.9],op:"-",k:.06}],{rough:.25}),ce("#ffffff",Ua(.24,.1,0,.35,.45))],pinball:[ce("#dfe6f5",[{t:"ell",c:[.12,.3,0],r:[.52,.52,.52]}],{metal:1,rough:.1}),ce("#ff4d6d",[xe([-.75,-.35,0],[.55,-.72,0],.24,.12)]),ce("#ffffff",[{t:"ell",c:[-.75,-.35,.2],r:[.1,.1,.1]}])],magnet:[ce("#ff3f55",[...Tn(0,.1,.56,.25,0,Math.PI,12),xe([-.56,.1,0],[-.56,-.28,0],.25),xe([.56,.1,0],[.56,-.28,0],.25)]),ce("#e8edf7",[-1,1].map(n=>xe([.56*n,-.4,0],[.56*n,-.62,0],.255)),{metal:.8,rough:.2})],quake:[ce("#4cc3ff",[[0,.62,.62,.17],[-.08,.28,.5,.16],[.08,-.04,.38,.15],[-.04,-.34,.26,.14],[.06,-.62,.13,.13]].map(([n,e,t,i])=>({t:"tor",c:[n,e,0],R:t,r:i,rot:[Math.PI/2-.25,0,.1],k:.03})),{rough:.25})],wild:[ce("#ff5fae",Ua(.86,.34),{rough:.15}),ce("#ffffff",[{t:"ell",c:[-.18,.1,.5],r:[.09,.14,.08]},{t:"ell",c:[.18,.1,.5],r:[.09,.14,.08]}]),ce("#fff27a",[[.8,.75],[-.85,.7],[.85,-.65]].map(([n,e])=>({t:"ell",c:[n,e,0],r:[.13,.13,.13]})),{glow:.4})],ice:[ce("#9be4ff",[0,1,2,3,4,5].flatMap(n=>{let e=n*Math.PI/3+Math.PI/6,t=Math.cos(e),i=Math.sin(e),r=(s,a)=>[t*s-i*a,i*s+t*a,0];return[xe([0,0,0],r(.88,0),.12,.1,.05),xe(r(.52,0),r(.76,.25),.085,.075,.04),xe(r(.52,0),r(.76,-.25),.085,.075,.04)]}),{rough:.12})],rush:[ce("#ff5a1f",[xe([0,-.35,0],[.12,.85,0],.58,.05,.1),xe([-.25,-.3,0],[-.5,.35,0],.4,.05,.1),xe([.25,-.3,0],[.52,.3,0],.4,.05,.1)],{glow:.25}),ce("#ffd23a",[xe([0,-.42,.3],[.04,.22,.34],.34,.05,.1)],{glow:.5})],mystery:[ce("#7b4dff",[{t:"sup",c:[0,0,0],r:[.66,.66,.66],n:7,rot:[.45,.6,0]}]),ce("#ffffff",[[-.02,.32,.72],[-.42,-.05,.6],[-.2,-.3,.66],[.42,0,.62],[.55,-.35,.46],[-.1,.75,.32],[.3,.62,.42]].map(([n,e,t])=>({t:"ell",c:[n,e,t],r:[.1,.1,.1]})))],bag:[ce("#ff5a4f",[{t:"sup",c:[0,-.22,0],r:[.86,.62,.5],n:4.5}]),ce("#ffc531",[...Tn(0,.36,.36,.1,0,Math.PI,10)],Ls),ce("#d93a3a",[{t:"sup",c:[0,.16,0],r:[.9,.28,.54],n:5}]),ce("#fff4df",Ml(0,-.28,.5,.78),{cell:.04}),ce("#ffc531",[{t:"sup",c:[0,.06,.53],r:[.14,.15,.08],n:4}],Ls)],book:[ce("#19a7a0",[{t:"sup",c:[0,0,0],r:[.72,.88,.24],n:7,rot:[0,.3,0]}]),ce("#fff6e4",[{t:"sup",c:[.09,0,-.02],r:[.7,.8,.17],n:8,rot:[0,.3,0]}]),ce("#ffd257",Ml(-.02,.02,.27,.95),{cell:.04})],mods:[ce("#7b4dff",[{t:"ell",c:[0,-.28,0],r:[.68,.56,.56]},xe([0,0,0],[0,.62,0],.23,.2,.12),{t:"tor",c:[0,.7,0],R:.2,r:.08,rot:[Math.PI/2,0,0],k:.03}],{rough:.12}),ce("#ffd23a",[[-.3,-.3,.5,.13],[.1,-.5,.54,.1],[.28,-.15,.5,.09]].map(([n,e,t,i])=>({t:"ell",c:[n,e,t],r:[i,i,i*.7]})),{glow:.4}),ce("#ff7ac8",[[.1,.98,0,.1],[-.2,1.08,0,.07]].map(([n,e,t,i])=>({t:"ell",c:[n,e,t],r:[i,i,i]})))]},Sl=Object.keys(o1);var rf=Math.PI*2,sf=["Tiny Bean","Milk Puff","Spicy Tabby","Cinnamon Loaf","Tuxedo Sir","Wizard Cat","Chonky Calico","Sumo Cat","Cloud King","Cosmic Chonk"];var af=[{eye:[.36,.1,.215],iris:"#8a4a2c",mouth:[-.13,1.3],blush:"#ff7d7a"},{eye:[.35,.09,.19],iris:"#2f8fe0",mouth:[-.13,1.15],blush:"#ff9dbb"},{eye:[.36,.12,.18],iris:"#5fa82a",mouth:[-.1,1.15],blush:"#ff5a3c",brow:[.5,.036]},{eye:[.36,.16,.165],iris:"#c9781f",mouth:[-.06,1.05],blush:"#ff8566",lid:.42},{eye:[.34,.27,.16],iris:"#f0b429",mouth:[.05,1],blush:"#ff8ba5"},{eye:[.35,.1,.165],iris:"#3fd0c0",mouth:[-.15,1],blush:"#ff7fc4"},{eye:[.31,.23,.135],iris:"#4b9b46",mouth:[.015,.85],blush:"#ff8080"},{eye:[.27,.46,.115],iris:"#6b3a26",mouth:[.28,.75],blush:"#ff6f6f",brow:[.32,.042],lid:.2},{eye:[.29,.24,.125],iris:"#3f7de0",mouth:[.04,.8],blush:"#ff9dc4",lid:.25},{eye:[.32,.19,.14],iris:"#ff7ae0",mouth:[-.035,.85],blush:"#ff6ad5"}],of=["#ffd3a1","#fbf7f1","#ff9326","#a9622f","#2a2b3a","#8a63e6","#fff1dd","#ffc3a6","#d3e6ff","#3a1f94"],lf=n=>{let e={oval(t,i,r,s,a,o=0){n.fillStyle=a,n.beginPath(),n.ellipse(t,i,r,s,o,0,rf),n.fill()},both(t){t(1),n.save(),n.scale(-1,1),t(-1),n.restore()},soft(t,i,r,s,a,o=1){n.save(),n.translate(t,i),n.scale(r,s);let c=n.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,a),c.addColorStop(.45,a),c.addColorStop(1,a+"00"),n.globalAlpha=o,n.fillStyle=c,n.fillRect(-1,-1,2,2),n.restore()},line(t,i,r){n.strokeStyle=r,n.lineWidth=i,n.lineCap=n.lineJoin="round",n.beginPath(),n.moveTo(t[0],t[1]),t.length===6?n.quadraticCurveTo(t[2],t[3],t[4],t[5]):n.lineTo(t[2],t[3]),n.stroke()},stripe(t,i,r,s,a,o,c,h){let l=Math.atan2(o-i,a-t)+Math.PI/2,p=Math.cos(l)*c,d=Math.sin(l)*c;n.fillStyle=h,n.beginPath(),n.moveTo(t-p,i-d),n.quadraticCurveTo(r-p*.8,s-d*.8,a,o),n.quadraticCurveTo(r+p*.8,s+d*.8,t+p,i+d),n.quadraticCurveTo(t-(a-t)*.12,i-(o-i)*.12,t-p,i-d),n.fill()},ears(t,i,r,s,a,o){e.both(()=>{n.fillStyle=o,n.beginPath();let c=Math.atan2(s-i,r-t)+Math.PI/2,h=Math.cos(c)*a,l=Math.sin(c)*a;n.moveTo(t-h,i-l),n.quadraticCurveTo((t+r)/2-h*.8,(i+s)/2-l*.8,r,s),n.quadraticCurveTo((t+r)/2+h*.8,(i+s)/2+l*.8,t+h,i+l),n.quadraticCurveTo(t-(r-t)*.4,i-(s-i)*.4,t-h,i-l),n.fill()})},toes(t,i,r,s){e.both(()=>{for(let a of[-1,0,1])e.line([t+a*.075*r,i,t+a*.08*r,i-.09*r],.02*r,s)})}};return e},cf=[(n,e,t)=>{if(!t)return e.soft(0,.7,.5,.4,"#f2ae70",.5);e.soft(0,-.45,.62,.5,"#fff3df"),e.soft(0,-.16,.32,.2,"#fff3df"),e.ears(.63,.83,.73,1.05,.1,"#ff9d9d"),e.toes(.36,-.86,1.1,"#d98d5b")},(n,e,t)=>{e.soft(0,-.95,1.2,.5,"#cfdcf2",.8),t&&(e.ears(.69,.75,.8,.97,.09,"#ffb0c4"),e.toes(.42,-.84,1.1,"#b9c6dd"))},(n,e,t)=>{let i="#d9540f";if(e.stripe(0,.95,0,.7,0,.42,.085,i),e.both(()=>{e.stripe(.2,.95,.19,.75,.14,.52,.07,i),e.stripe(1.05,.34,.85,.32,.62,.2,.075,i)}),t)e.both(()=>{e.stripe(1.05,-.42,.8,-.4,.6,-.5,.07,i),e.stripe(1,-.68,.8,-.64,.62,-.7,.06,i)});else for(let r of[.3,0,-.3,-.6])e.both(()=>e.stripe(1.1,r+.05,.6,r+.1,.08,r-.05,.085,i));e.both(()=>{e.line([-1.15,0,-1,-.05],.1,i),e.line([1.15,-.3,1,-.3],.1,i)}),t&&(e.soft(0,-.62,.5,.36,"#fff0d8"),e.soft(0,-.17,.36,.2,"#fff0d8"),e.ears(.71,.8,.87,1.08,.1,"#ffb199"),e.toes(.42,-.84,1.15,"#b8480f"),e.both(()=>{e.oval(.42,-.5,.15,.16,"#fff0d8"),e.soft(.42,-.92,.24,.14,"#fff0d8")}))},(n,e,t)=>{e.soft(0,.75,1.2,.55,"#7a3e1a",.75),e.soft(0,-.75,1.1,.34,"#d8945a",.8),n.strokeStyle="#5b2a10",n.lineWidth=.055,n.lineCap="round",n.beginPath();for(let i=0;i<=60;i++){let r=i/60*rf*1.9+1.2,s=.025+i/60*.2;n.lineTo(Math.cos(r)*s*1.15,.6+Math.sin(r)*s*.85)}n.stroke(),e.both(()=>{e.stripe(.5,.8,.52,.62,.5,.45,.05,"#6b3414"),e.stripe(1.12,.3,.95,.25,.72,.2,.055,"#6b3414"),e.stripe(1.1,.05,.95,.03,.76,.05,.05,"#6b3414")}),t&&(e.soft(0,-.1,.4,.22,"#edc18f"),e.ears(.7,.82,.79,1.02,.085,"#f0a58a"),e.both(()=>{e.soft(.3,-.6,.3,.19,"#edc18f");for(let i of[-1,0,1])e.line([.3+i*.08,-.62,.3+i*.085,-.7],.022,"#8a4d22")}))},(n,e,t)=>{if(e.soft(0,.5,1,.5,"#3d3f54",.5),!t)return;let i="#fffaf0";n.fillStyle=i,n.beginPath(),n.moveTo(0,.4),n.bezierCurveTo(.1,.22,.34,.16,.36,0),n.bezierCurveTo(.38,-.14,.3,-.2,.34,-.32),n.bezierCurveTo(.62,-.6,.42,-1,0,-1.05),n.bezierCurveTo(-.42,-1,-.62,-.6,-.34,-.32),n.bezierCurveTo(-.3,-.2,-.38,-.14,-.36,0),n.bezierCurveTo(-.34,.16,-.1,.22,0,.4),n.fill(),e.both(()=>{e.oval(.6,-.5,.17,.17,i),e.oval(.42,-.94,.26,.14,i)}),e.toes(.42,-.85,1.15,"#bdb6b0"),e.ears(.64,.9,.73,1.12,.085,"#f08aa0");for(let r of[-.55,-.72])e.oval(0,r,.035,.035,"#2a2b3a")},(n,e,t)=>{e.soft(0,-.8,1,.4,"#6b45cc",.6),t&&(e.soft(0,-.62,.52,.4,"#d9c9ff"),e.soft(0,-.22,.36,.2,"#d9c9ff"),e.ears(.85,.62,.97,.82,.08,"#ff9fd2"),e.toes(.42,-.84,1.15,"#5a37b5"),e.both(()=>{e.oval(.46,-.53,.15,.15,"#d9c9ff")}))},(n,e,t)=>{let i="#ff9430",r="#3b2c2c";if(e.oval(t?.72:-.72,.78,.62,.56,i,.5),e.oval(t?-.78:.78,.76,.52,.52,r,-.4),e.oval(t?1:-1,-.58,.42,.42,i,.3),e.oval(t?-1.05:1.05,-.42,.34,.44,r,.2),!t){e.oval(.1,-.1,.5,.4,i,.4);return}e.soft(0,-.42,.7,.48,"#fffaf0"),e.ears(.64,.88,.73,1.06,.08,"#ff9d9d"),e.toes(.5,-.86,1.1,"#c99a74"),e.both(()=>{for(let s of[-1,0,1])e.line([.4+s*.055,-.44,.385+s*.055,-.5],.018,"#c99a74")}),e.line([-.05,-.76,0,-.79,.05,-.76],.02,"#dcb893")},(n,e,t)=>{e.soft(0,-.95,1.1,.3,"#f29a78",.5),t&&(e.soft(0,-.2,.75,.42,"#ffe6d6"),e.soft(0,.27,.3,.16,"#ffe6d6"),e.ears(.61,.93,.7,1.04,.07,"#ff8f8f"),e.toes(.52,-.86,1.35,"#d67c5e"),e.line([-.04,-.4,0,-.43,.04,-.4],.022,"#e09a7c"),e.both(()=>{e.line([.18,.05,.42,-.02,.62,.06],.02,"#efac90");for(let i of[-1,0,1])e.line([1+i*.06,-.48,1+i*.06,-.55],.02,"#d67c5e")}))},(n,e,t)=>{e.soft(0,-.9,1.35,.75,"#93b9f5",.9),e.soft(0,.6,1,.6,"#ffffff",.8),t&&(e.soft(0,.06,.55,.4,"#ffffff"),e.ears(.73,.9,.82,1.06,.07,"#ffb3d1"))},(n,e,t)=>{e.soft(-.5,.5,.9,.8,"#7c2fd0",.9),e.soft(.7,-.3,.8,.8,"#d0379c",.75),e.soft(-.6,-.7,.8,.6,"#1f5fd8",.8),e.soft(.4,.8,.5,.5,"#2b1580",.8),e.soft(.1,-.5,.5,.4,"#ff74b8",.5),t&&(e.soft(0,-.08,.36,.2,"#c89bff",.85),e.ears(.68,.9,.8,1.16,.09,"#ff86df"),e.toes(.46,-.86,1.1,"#b28aff"),e.both(()=>e.soft(.5,-.52,.19,.19,"#c89bff")))}];var wr="#2a1d26",nt=(n,e=1,t=wr,i=0)=>({col:t,rough:.14,cell:.024,blobs:[{t:"ell",f:[i,n,.02],r:[.105*e,.072*e,.07*e],m:i?1:0}]}),Pt=(n,e,t=1)=>[{t:"ell",c:[0,n,e],r:[.3*t,.21*t,.27*t],k:.08},{t:"ell",c:[.13*t,n-.06*t,e+.03],r:[.18*t,.15*t,.23*t],k:.05,m:1}],en=(n,e,t,i,r=.27,s=.08)=>[{t:"cap",a:[n,e,-.04],b:[t,i,-.06],r:[r,s],fz:1.5,k:.12,flex:1,m:1},{t:"cap",a:[n*.97,e-.02,.2],b:[t*.97,i-.1,.1],r:[r*.58,s*.6],op:"-",k:.06,m:1}],Kh=(n,e,t,i,r=.18,s=.27,a=.12)=>({t:"cap",a:[n,e,.02],b:[t,i,a],r:[r,s],fz:1.7,k:.06,flex:.9,m:1}),rt=(n,e,t={})=>({t:"ell",c:n,r:[e,e,e],...t}),wl=(n,e,t,i,r=0,s=18)=>Array.from({length:s},(a,o)=>{let c=h=>{let l=h/s*6.283;return[Math.cos(l)*n,t-Math.max(0,Math.sin(l))*r,Math.sin(l)*e]};return{t:"cap",a:c(o),b:c(o+1),r:[i,i],k:.01}}),Ai={col:"#ffc531",rough:.2,metal:.85},hf=[{body:[{t:"ell",c:[0,.14,0],r:[.92,.82,.84]},...en(.58,.52,1.06,1.1,.33,.12),...Pt(-.1,.78,.92),tt(.4,-.27,.82,1.1),{t:"cap",a:[0,.88,.1],b:[.08,1.08,.1],r:[.1,.04],k:.06,flex:1}],parts:[nt(0,1.05),{col:"#59c9dc",rough:.16,cell:.04,blobs:[{t:"ell",c:[0,-.36,0],r:[.96,.64,.92]},{t:"sup",c:[0,.72,0],r:[1.6,1,1.6],n:9,op:"-",k:.03},{t:"tor",c:[1,-.52,0],R:.2,r:.07,k:.04}]},{col:"#fff6e8",rough:.16,cell:.04,blobs:[{t:"tor",c:[0,-.3,0],R:.945,r:.06,rot:[Math.PI/2,0,0]}]},{col:"#ff7f9f",rough:.2,cell:.035,blobs:[{t:"cap",f:[-0,-.72,-.02],d:[-.11,.13,.01],r:[.05,.1],k:.03},{t:"cap",f:[0,-.72,-.02],d:[.11,.13,.01],r:[.05,.1],k:.03}]}]},{body:[{t:"ell",c:[0,0,0],r:[.84,.82,.8]},...Array.from({length:11},(n,e)=>{let t=-Math.PI/2+(e+.5)/11*Math.PI,i=Math.cos(t),r=Math.sin(t);return{t:"cap",a:[i*.66,r*.64,.05],b:[i*1.04+.02,r*.98-.06,.02],r:[.27,.07],k:.07,m:1,flex:.45}}),...[-.95,-.5,0,.5,.95].map(n=>({t:"cap",a:[Math.sin(n)*.42,-.5,.6],b:[Math.sin(n)*.62,-.82,.78],r:[.22,.05],k:.07,flex:.2})),...en(.4,.7,.62,1.12,.24,.11),...Pt(-.12,.74,.92),{t:"ell",c:[.36,-.9,.42],r:[.2,.12,.24],k:.05,m:1}],parts:[nt(-.02,1),{col:"#ff5f9a",rough:.25,cell:.035,blobs:[{t:"cap",a:[.08,.74,.56],b:[.27,.8,.52],r:[.05,.13],fz:1.6,m:1,k:.03},rt([0,.74,.6],.08)]}]},{body:[{t:"ell",c:[0,.3,.02],r:[.76,.66,.74]},{t:"ell",c:[0,-.42,.16],r:[.56,.62,.66],k:.16},Kh(.6,.62,.92,-.02,.17,.24,.2),...Pt(.1,.76,1.02),je(.24,-.93,.46,.85),tt(.3,-.3,.74,.85)],parts:[nt(.2,1.1),{col:"#e9a24c",rough:.5,cell:.045,blobs:[{t:"ell",c:[.66,-.36,-.08],r:[.44,.7,.74],m:1,k:.02}]},{col:"#ffdf9c",rough:.6,cell:.045,blobs:[{t:"ell",c:[.55,-.36,.02],r:[.4,.62,.72],m:1,k:.02}]},{col:"#ffcf1f",rough:.15,cell:.026,blobs:[[-.2,-.42,.4,-.09],[.2,-.51,-.4,-.09],[-.2,-.6,.4,-.09],[.2,-.69,-.36,-.09]].map(([n,e,t,i])=>({t:"cap",f:[n,e,.01],d:[t,i,0],r:[.05,.05],k:.02}))}]},{body:[{t:"ell",c:[0,.02,.12],r:[.85,.74,.74]},{t:"ell",c:[0,-.4,.2],r:[.76,.48,.66],k:.14},...en(.46,.52,.74,1.12,.29,.1).map(n=>({...n,a:[n.a[0],n.a[1],n.a[2]+.16],b:[n.b[0],n.b[1],n.b[2]+.2]})),...Pt(-.12,.84,.98),je(.36,-.82,.62,1),tt(.42,-.5,.78,.95)],parts:[nt(-.01,1.1),{col:"#b96a2c",rough:.65,cell:.045,blobs:[{t:"sup",c:[0,-.12,-.24],r:[.98,.86,.26],n:4.5},{t:"ell",c:[.36,.56,-.24],r:[.66,.42,.24],k:.05,m:1}]},{col:"#ffe2a6",rough:.8,cell:.045,blobs:[{t:"sup",c:[0,-.12,-.17],r:[.88,.76,.26],n:4.5},{t:"ell",c:[.34,.54,-.17],r:[.57,.33,.24],k:.05,m:1}]},{col:"#ffd94a",rough:.12,cell:.03,blobs:[{t:"sup",c:[.02,.77,.4],r:[.19,.08,.17],n:4,rot:[.45,.3,.08]}]}]},{body:[{t:"ell",c:[0,.16,0],r:[.96,.78,.84]},{t:"ell",c:[0,-.36,.03],r:[.98,.62,.88],k:.1},{t:"cap",a:[.6,.74,.2],b:[.86,.42,.46],r:[.2,.1],fz:1.3,k:.06,m:1,flex:.7},...Pt(-.06,.8,1.12),{t:"ell",c:[0,.3,.8],r:[.2,.05,.07],k:.04},je(.42,-.88,.44,1.1),tt(.52,-.42,.74,1)],parts:[nt(.07,1.1),{col:"#dff4ff",rough:.1,cell:.035,blobs:[{t:"ell",c:[1.02,.34,-.5],r:[.42,.3,.07],rot:[0,.2,.5],m:1},{t:"ell",c:[.98,-.1,-.52],r:[.3,.2,.06],rot:[0,.2,-.2],m:1,k:.03}]},{col:wr,rough:.3,cell:.026,blobs:[{t:"cap",a:[.2,.88,.12],b:[.36,1.2,.16],r:[.035,.03],m:1,flex:.8},{t:"cap",a:[0,-.86,-.72],b:[0,-.8,-.98],r:[.14,.03]}]},{col:"#ffcc1f",rough:.2,cell:.028,blobs:[rt([.38,1.24,.17],.105,{m:1,flexAll:1})]}]},{body:[{t:"ell",c:[0,.14,0],r:[.9,.8,.82]},{t:"ell",c:[0,-.38,.03],r:[.92,.6,.84],k:.15},Kh(.72,.5,1.02,-.08,.18,.27,.14),...Pt(-.1,.78,1.1),je(.42,-.87,.46,1.15),tt(.46,-.5,.76,1.05),...si([[-.5,-.62,-.5],[-1,-.55,-.5],[-1.14,-.2,-.45]],.1)],parts:[nt(.02,1.15),{col:"#e32d3d",rough:.16,cell:.04,blobs:[{t:"ell",c:[0,.62,.02],r:[.94,.1,.9],rot:[.14,0,0]},{t:"ell",c:[0,.7,-.02],r:[.62,.54,.6],k:.08},{t:"cap",a:[0,1.18,.28],b:[0,1.12,-.4],r:[.07,.06],k:.06}]},{...Ai,cell:.03,blobs:[{t:"ell",c:[0,.9,.53],r:[.2,.24,.07],rot:[-.35,0,0]}]},{col:"#ffffff",rough:.3,cell:.026,blobs:[{t:"cap",a:[-.08,.98,.59],b:[.08,.82,.63],r:[.03,.03]},{t:"cap",a:[.08,.98,.59],b:[-.08,.82,.63],r:[.03,.03]}]}]},{body:[{t:"ell",c:[0,.1,0],r:[.8,.76,.76]},{t:"ell",c:[0,-.42,.04],r:[.82,.54,.78],k:.1},...[[0,.92,.06,.34],[.27,.82,.12,.26],[.16,1.08,-.02,.22]].map(([n,e,t,i])=>rt([n,e,t],i,{k:.035,m:n?1:0,flex:.4})),...[[.86,.36,.02,.27],[.98,.1,.06,.27],[.86,-.14,.1,.25],[1.06,.32,-.04,.18]].map(([n,e,t,i])=>rt([n,e,t],i,{k:.035,m:1,flex:.8})),...[[0,-.36,.74,.23],[.26,-.44,.68,.22],[.13,-.62,.74,.2],[.45,-.34,.56,.2]].map(([n,e,t,i])=>rt([n,e,t],i,{k:.035,m:n?1:0})),...Pt(-.02,.74,.98),rt([.4,-.88,.44],.23,{k:.04,m:1}),rt([.62,-.8,.3],.17,{k:.04,m:1})],parts:[nt(.09,1,"#4b1d4a"),{col:"#27e0e6",rough:.05,metal:.5,cell:.03,blobs:[{t:"str",c:[.3,.62,.72],R:.24,r:.075,rot:[-.4,.25,0],m:1}]},{...Ai,cell:.026,blobs:[{t:"cap",a:[-.12,.63,.77],b:[.12,.63,.77],r:[.028,.028]},{t:"cap",a:[.46,.62,.66],b:[.74,.55,.25],r:[.026,.026],m:1}]}]},{body:[{t:"ell",c:[0,.2,0],r:[.92,.76,.8]},{t:"ell",c:[0,-.34,.03],r:[1,.66,.88],k:.14},{t:"ell",c:[.46,-0,.46],r:[.36,.28,.32],k:.1,m:1},...en(.62,.56,.92,1,.22,.07),...Pt(0,.8,1.02),je(.48,-.88,.46,1.25),tt(.62,-.3,.68,1.05),...si([[.6,-.6,-.5],[1.05,-.4,-.5],[1.1,0,-.45],[.86,.1,-.42]],.17)],parts:[nt(.12,1.1),{col:"#2c3f8f",rough:.25,cell:.04,blobs:[{t:"ell",c:[0,.74,-.02],r:[.62,.42,.62]},{t:"cap",a:[.44,.66,.22],b:[.86,.52,.1],r:[.14,.12],k:.08,m:1},{t:"shell",y:-.62,h:.2,off:.05,e:{t:"ell",c:[0,-.34,.03],r:[1,.66,.88]}}]},{...Ai,cell:.032,blobs:[{t:"cap",a:[.05,.86,.62],b:[.4,1.02,.56],r:[.08,.07],m:1,k:.03},{t:"cap",a:[.4,1.02,.56],b:[.54,1.36,.44],r:[.07,.025],m:1,k:.03},{t:"ell",c:[0,.84,.62],r:[.13,.13,.06],k:.02}]},{col:"#e8344a",rough:.3,cell:.034,blobs:[{t:"shell",y:-.42,h:.035,off:.085,e:{t:"ell",c:[0,-.34,.03],r:[1,.66,.88]}},{t:"cap",f:[.05,-.44,.08],d:[.17,.07,0],r:[.04,.09],m:1,k:.03},{t:"cap",f:[.03,-.48,.07],d:[.07,-.2,.02],r:[.04,.055],m:1}]}]},{body:[{t:"ell",c:[0,.22,0],r:[.94,.76,.82]},{t:"ell",c:[0,-.32,.03],r:[1.08,.68,.92],k:.12},Kh(.74,.62,1.06,.02,.2,.3,.16),{t:"ell",c:[0,.1,.8],r:[.32,.24,.3],k:.08},{t:"ell",c:[.24,-.05,.8],r:[.27,.27,.28],k:.05,m:1},je(.54,-.88,.5,1.35),tt(.76,-.42,.64,1.2)],parts:[nt(.24,1.35),{col:"#a85a28",rough:.5,cell:.038,blobs:[{t:"cap",a:[-.24,-.5,1.02],b:[.24,-.5,1.02],r:[.23,.23]}]},{...Ai,cell:.03,blobs:[-.25,.25].map(n=>({t:"tor",c:[n,-.5,1.02],R:.225,r:.035,rot:[0,Math.PI/2,0]}))},{col:"#ffffff",rough:.3,cell:.024,blobs:[{t:"cap",a:[0,-.42,1.24],b:[0,-.56,1.25],r:[.04,.04]},{t:"cap",a:[-.07,-.49,1.245],b:[.07,-.49,1.245],r:[.04,.04]}]},{col:"#e0344a",rough:.35,cell:.036,blobs:[{t:"shell",y:-.26,h:.05,off:.04,e:{t:"ell",c:[0,-.32,.03],r:[1.08,.68,.92]}}]}]},{body:[{t:"ell",c:[0,-.32,0],r:[1.06,.7,.92]},{t:"ell",c:[0,.34,.2],r:[.58,.54,.56],k:.14},{t:"ell",c:[.76,.28,-.02],r:[.44,.42,.44],k:.1,m:1},...en(.32,.72,.46,1.24,.19,.05),{t:"cap",a:[.62,.58,-.06],b:[.68,.94,-.1],r:[.13,.04],fz:1.4,k:.07,m:1,flex:1},{t:"cap",a:[1,.5,-.06],b:[1.2,.78,-.1],r:[.13,.04],fz:1.4,k:.07,m:1,flex:1},...Pt(.18,.72,.82),{t:"ell",c:[.8,.17,.38],r:[.18,.13,.2],k:.05,m:1},je(.5,-.88,.5,1.2),tt(.52,-.5,.82,1.05)],parts:[nt(.27,.95),nt(.23,.62,wr,.8),{col:"#e8344a",rough:.3,cell:.036,blobs:[{t:"shell",y:-.12,h:.06,off:.05,e:{t:"ell",c:[0,-.32,0],r:[1.06,.7,.92]}}]},{...Ai,cell:.028,blobs:[...[.2,.5,.78].map(n=>({t:"cap",f:[n,-.13,.05],d:[n*.12,0,.13],r:[.06,.012],m:1})),{t:"ell",f:[0,-.24,.1],r:[.13,.13,.05]}]},{col:"#ff8a1f",rough:.3,glow:.9,cell:.036,blobs:[{t:"cap",a:[-.9,-.5,-.5],b:[-1.16,-.1,-.5],r:[.13,.16],k:.06,flex:.6},{t:"cap",a:[-1.16,-.1,-.5],b:[-1.04,.34,-.5],r:[.17,.03],k:.05,flex:1},{t:"cap",a:[-1.16,-.08,-.5],b:[-1.3,.2,-.5],r:[.11,.025],k:.05,flex:1}]}]}],uf=["Teacup Pup","Pom Puff","Hot Diggity","Toasty Corgi","Bumble Pug","Chief Spots","Disco Poodle","Shogun Shiba","Big Bernard","The Good Boys"],df=[{eye:[.37,.16,.2],iris:"#7a4020",mouth:[-.13,1.15],blush:"#ff8f7a"},{eye:[.34,.13,.17],iris:"#5b3420",mouth:[-.14,1.05],blush:"#ff7d8a"},{eye:[.31,.4,.165],iris:"#8a4a1c",mouth:[.07,1.1],blush:"#ff7a5a"},{eye:[.35,.14,.165],iris:"#7a431e",mouth:[-.14,1.1],blush:"#ff7a5a"},{eye:[.43,.2,.19],iris:"#6a3a1c",mouth:[-.07,1.15],blush:"#ff8a7a",brow:[-.35,.03]},{eye:[.35,.2,.15],iris:"#3f86d8",mouth:[-.12,1.1],blush:"#ff8fa0"},{eye:[.32,.22,.14],iris:"#b43fd8",mouth:[-.03,.95],blush:"#ff4fa0",lid:.22},{eye:[.35,.3,.135],iris:"#6a3a1c",mouth:[-.01,1],blush:"#ff7a5a",brow:[.4,.038]},{eye:[.36,.37,.125],iris:"#5a3420",mouth:[.04,1.35],blush:"#ff8a80",lid:.4},{eye:[.225,.47,.118],iris:"#ff7a1f",mouth:[.155,.85],blush:"#ff5a7a",brow:[.3,.03]}],pf=["#efb87c","#ffae52","#a9542b","#f29a3f","#f6d6a4","#fbf8f3","#ff9fd0","#f2a04c","#fff6ea","#4b3a68"],ff=[(n,e,t)=>{if(!t)return e.soft(0,.5,.6,.5,"#d8965a",.5);e.soft(0,-.14,.42,.3,"#fff1da"),e.soft(0,.62,.14,.4,"#fff1da",.8),e.ears(.7,.72,.96,1.02,.14,"#ff9f98"),e.both(()=>e.soft(.4,-.28,.2,.16,"#fff1da"))},(n,e,t)=>{e.soft(0,-.9,1.1,.6,"#ffe0a8",.9),t&&(e.soft(0,-.05,.6,.46,"#fff0d2"),e.soft(0,-.62,.55,.42,"#fff4de"),e.ears(.45,.86,.53,1.06,.07,"#ff9d92"),e.soft(0,.5,.3,.3,"#ff9a35",.7))},(n,e,t)=>{let i="#5c2a15";e.both(()=>{e.oval(1,.2,.36,.66,i,-.2)}),t&&(e.soft(0,.02,.4,.26,"#e09a5e"),e.soft(0,-.5,.4,.5,"#d98a4e",.9),e.both(()=>{e.oval(.28,.67,.085,.055,"#e09a5e",.3),e.soft(.26,-.92,.2,.12,"#e09a5e")}))},(n,e,t)=>{if(!t)return;let i="#fffaf0";e.stripe(0,.2,0,.5,0,.84,.13,i),e.soft(0,-.14,.46,.3,i),e.oval(0,-.16,.3,.22,i),e.soft(0,-.6,.5,.4,i),e.ears(.54,.72,.69,1.02,.11,"#ffab9a"),e.both(()=>{e.oval(.42,-.56,.16,.15,i),e.oval(.36,-.86,.24,.13,i)}),e.toes(.36,-.82,1,"#d8b48a")},(n,e,t)=>{let i="#33242c";n.fillStyle="#ffc91f",n.fillRect(-1.4,-1.4,2.8,1.02),e.both(()=>{for(let r of[-.52,-.84])n.fillStyle=i,n.beginPath(),n.ellipse(0,r-.5,1.5,.62,0,0,Math.PI),n.ellipse(0,r-.66,1.5,.62,0,Math.PI,0,!0),n.fill()}),n.strokeStyle="#fff4de",n.lineWidth=.1,n.beginPath(),n.ellipse(0,.16,1.4,.56,0,Math.PI,0),n.stroke(),e.both(()=>e.oval(.78,.56,.22,.28,i,.5)),t&&(e.soft(0,-.05,.5,.34,"#6b4a42",.9),e.oval(0,-.06,.3,.22,"#4a3236"),e.both(()=>{e.soft(.43,.2,.3,.28,"#7a5648",.8),e.line([.08,.44,.2,.52,.34,.47],.022,"#c79a68"),e.oval(.52,-.42,.15,.16,"#f6d6a4"),e.oval(.42,-.9,.24,.12,"#f6d6a4")}),e.toes(.42,-.85,1.1,"#c79a68"))},(n,e,t)=>{let i="#2b2430";e.both(()=>e.oval(1,.16,.3,.52,i,-.2));for(let[r,s,a]of t?[[-.62,.02,.11],[.66,-.2,.13],[-.3,-.62,.1],[.2,-.76,.12],[-.72,-.5,.13],[.06,.42,.07],[.52,-.86,.07],[-.46,-.9,.06],[.34,-.5,.06],[-.12,-.5,.05],[.84,-.6,.1],[-.42,.47,.07]]:[[-.5,.3,.16],[.4,.1,.18],[-.1,-.3,.16],[.6,-.5,.15],[-.6,-.5,.17],[.1,.5,.12]])e.oval(r,s,a,a*.85,i,r*2);t&&(e.soft(0,-.14,.3,.2,"#ffffff"),e.toes(.42,-.85,1.15,"#b9b2b8"))},(n,e,t)=>{e.soft(0,.95,.7,.45,"#ffc4e4",.9),e.both(()=>e.soft(.98,.1,.4,.5,"#ffc4e4",.9)),t&&(e.soft(0,-.02,.42,.28,"#ffd9ee"),e.soft(0,-.5,.6,.3,"#ffd3ea",.9),e.both(()=>e.line([.24,.37,.33,.42,.44,.37],.024,"#7a2a6a")))},(n,e,t)=>{let i="#fff3dc";if(!t)return e.soft(0,-.5,.8,.5,"#d98535",.5);e.soft(0,-.02,.5,.34,i),e.both(()=>{e.soft(.56,-.02,.36,.3,i),e.oval(.3,.53,.1,.065,i,-.2),e.oval(.62,-.36,.16,.17,i),e.oval(.48,-.9,.27,.14,i)}),e.soft(0,-.4,.5,.24,i),e.ears(.7,.68,.86,.92,.08,"#ff9d88"),e.toes(.48,-.86,1.25,"#d8a878")},(n,e,t)=>{let i="#b8602c";if(e.both(()=>{e.oval(1.12,.28,.46,.72,"#7a3a1c",-.15),e.soft(.42,.42,.42,.4,i),e.oval(.46,.42,.27,.32,i,-.2)}),e.oval(t?.95:-.95,-.55,.36,.3,i,.4),e.oval(t?-1:1,-.42,.3,.36,i),!t){e.oval(0,-.1,.6,.4,i);return}e.stripe(0,.1,0,.5,0,.95,.15,"#fffaf2"),e.soft(0,.02,.52,.32,"#fffaf2"),e.oval(0,.02,.4,.26,"#fffaf2"),e.toes(.54,-.86,1.35,"#cbb39a")},(n,e,t)=>{e.soft(0,-1,1.4,.55,"#ff6a2a",.85),e.soft(0,-1.05,.9,.3,"#ffc23a",.8),e.soft(0,.5,1.3,.5,"#5d4a86",.8),t&&(e.soft(0,.16,.34,.2,"#c98f6a"),e.soft(0,-.46,.5,.3,"#c98f6a",.75),e.ears(.36,.86,.44,1.12,.07,"#ff8f7a"),e.toes(.5,-.86,1.25,"#2b2140"),e.both(()=>{e.oval(.2,.65,.055,.038,"#e0a878",.3),e.soft(.8,.13,.2,.13,"#c98f6a");for(let i of[.63,.98])e.line([i-.075,.34,i,.45,i+.075,.34],.034,"#140a18");e.soft(.57,.22,.09,.06,"#ff5a7a",.7),e.soft(1.04,.22,.09,.06,"#ff5a7a",.7),e.line([.74,.13,.8,.08,.86,.13],.022,"#140a18"),e.oval(.52,-.52,.13,.13,"#c98f6a")}))}];var mf=(n,e,t,i,r,s,a,o={})=>Array.from({length:n},(c,h)=>{let l=h/n*6.283+(o.turn||0),p=Math.cos(l),d=Math.sin(l);return{t:"cap",a:[p*e*.3,t,i+d*e*.3],b:[p*(e+r),t+a,i+d*(e+r)],r:[s*.8,s*.35],k:.02,flex:.3}}),gf=(n,e,t=.3,i=.3,r=.04)=>[{t:"ell",c:[0,n,e],r:[t,.085,i],rot:[-.12,0,0],k:.03},{t:"ell",c:[0,n+r,e-.08],r:[t*.55,.13,i*.7],k:.06},{t:"ell",c:[0,n-.09,e-.06],r:[t*.75,.06,i*.75],rot:[.15,0,0],k:.02}],vf=[{body:[{t:"ell",c:[0,.02,.04],r:[.95,.88,.88]},{t:"cap",a:[.5,-.52,-.4],b:[1.02,-.5,-.5],r:[.26,.16],k:.14,flex:.3},{t:"cap",a:[1.02,-.5,-.5],b:[1.2,0,-.5],r:[.17,.2],fz:1.8,k:.08,flex:.7},{t:"cap",a:[1.2,0,-.5],b:[1.02,.42,-.5],r:[.19,.04],fz:1.8,k:.08,flex:1},{t:"ell",c:[.42,-.84,.42],r:[.17,.12,.2],k:.05,m:1}],parts:[{col:"#7ddb4f",rough:.35,cell:.035,blobs:[{t:"ell",c:[0,.93,.06],r:[.44,.06,.4],rot:[.18,0,.1]},{t:"cap",a:[.12,.96,.2],b:[.4,1,.75],r:[.02,.16],op:"-",k:.01}]},{col:"#ff8fbe",rough:.3,cell:.03,blobs:[...[0,1,2,3,4].map(n=>rt([-.12+Math.cos(n*1.257)*.1,1.03,.04+Math.sin(n*1.257)*.1],.075,{k:.02,flexAll:.3}))]},{col:"#ffd23a",rough:.3,cell:.024,blobs:[rt([-.12,1.08,.04],.06)]}]},{body:[{t:"ell",c:[0,.14,0],r:[.9,.82,.82]},{t:"ell",c:[0,-.4,.02],r:[.86,.56,.8],k:.16},{t:"cap",a:[.74,-.2,.08],b:[1.08,-.42,0],r:[.24,.09],fz:1.5,k:.08,m:1,flex:.8},{t:"cap",a:[0,-.6,-.6],b:[0,-.3,-1],r:[.26,.06],k:.1,flex:.5}],parts:[{col:"#ff9a2e",rough:.25,cell:.034,blobs:[...gf(-.04,.92,.29,.24),{t:"ell",c:[.36,-.93,.42],r:[.24,.08,.3],k:.02,m:1}]},{col:"#fffaf0",rough:.3,cell:.038,blobs:[{t:"ell",c:[0,.5,-.02],r:[.86,.74,.82]},{t:"sup",c:[0,-.05,0],r:[1.6,.8,1.6],n:9,op:"-",k:.02},...[-1.25,-.75,-.25,.25,.75,1.25,2.1,3.14,-2.1].map(n=>({t:"ell",c:[Math.sin(n)*.8,.72,Math.cos(n)*.76],r:[.17,.17,.22],op:"-",k:.02}))]}]},{body:[{t:"ell",c:[0,-.06,0],r:[1,.8,.86]},{t:"ell",c:[.44,.56,.26],r:[.34,.36,.34],k:.1,m:1},{t:"ell",c:[.72,-.56,.16],r:[.32,.28,.4],k:.08,m:1},...[-.2,0,.2].map(n=>({t:"cap",a:[.6,-.84,.4],b:[.62+n,-.92,.78],r:[.1,.09],k:.04,m:1})),{t:"cap",a:[.3,-.5,.66],b:[.24,-.84,.78],r:[.13,.13],k:.06,m:1}],parts:[{col:"#ffd23a",rough:.2,metal:.6,cell:.03,blobs:[{t:"tor",c:[0,.84,.1],R:.22,r:.06,rot:[Math.PI/2-.2,0,0]},...[0,1,2,3,4].map(n=>{let e=n*1.257+.3;return{t:"cap",a:[Math.cos(e)*.22,.86,.1+Math.sin(e)*.22],b:[Math.cos(e)*.27,1.1,.1+Math.sin(e)*.27],r:[.07,.03],k:.02}})]}]},{body:[{t:"ell",c:[0,.12,0],r:[1,.78,.82]},{t:"ell",c:[0,-.46,.04],r:[.74,.5,.74],k:.14},je(.42,-.86,.44,1),tt(.42,-.44,.72,.95),...si([[.4,-.66,-.5],[.9,-.66,-.55],[1.16,-.4,-.5]],.14)],parts:[{col:"#ff5f8f",rough:.4,cell:.036,blobs:[[.72,.56,1.12,1],[.9,.3,1.36,.5],[.9,.02,1.3,-.06]].flatMap(([n,e,t,i])=>[{t:"cap",a:[n,e,-.1],b:[t,i,-.16],r:[.13,.06],k:.03,flex:1,m:1},...[.35,.62,.88].flatMap(r=>[-1,1].map(s=>{let a=n+(t-n)*r,o=e+(i-e)*r,c=Math.hypot(t-n,i-e),h=-(i-e)/c*s,l=(t-n)/c*s;return{t:"cap",a:[a,o,-.13],b:[a+h*.15+(t-n)*.12,o+l*.15+(i-e)*.12,-.13],r:[.05,.03],k:.025,flexAll:r,m:1}}))])}]},{body:[{t:"ell",c:[0,.3,.1],r:[.8,.68,.74]},{t:"ell",c:[0,-.4,.16],r:[.72,.52,.64],k:.1},{t:"ell",c:[.78,-.42,.2],r:[.3,.17,.24],rot:[0,0,-.5],k:.06,m:1,flex:.4},je(.44,-.88,.44,1.15)],parts:[{col:"#c98a54",rough:.3,cell:.045,blobs:[{t:"ell",c:[0,-.24,-.3],r:[1.02,.8,.62]}]},{col:"#fff0d8",rough:.3,cell:.036,blobs:[{t:"tor",c:[0,-.24,-.06],R:.9,r:.1}]},{col:"#5a2f2a",rough:.08,cell:.03,blobs:[[-.3,-.5],[0,-.56],[.3,-.5],[-.16,-.74],[.16,-.74],[-.42,-.7],[.42,-.7]].map(([n,e])=>({t:"ell",f:[n,e,0],r:[.1,.1,.1]}))},{col:"#ff6fa3",rough:.25,cell:.032,blobs:[{t:"cap",a:[.3,.7,-.1],b:[.52,1.34,-.16],r:[.1,.1],flex:.3}]},{col:"#ffffff",rough:.25,cell:.03,blobs:[{t:"cap",a:[.385,.95,-.12],b:[.41,1.02,-.127],r:[.108,.108]},{t:"cap",a:[.455,1.15,-.14],b:[.48,1.22,-.147],r:[.108,.108]}]}]},{body:[{t:"ell",c:[0,.24,0],r:[.88,.72,.78]},{t:"ell",c:[0,-.36,.02],r:[.9,.64,.82],k:.15},{t:"ell",c:[.72,.72,-.02],r:[.18,.18,.12],k:.06,m:1,flex:.4},...Pt(.02,.76,1.1),je(.44,-.9,.46,1.2),tt(.4,-.42,.8,1),...si([[-.5,-.66,-.5],[-1,-.7,-.45],[-1.26,-.46,-.4]],.17)],parts:[nt(.15,1.15),{col:"#ffffff",rough:.7,cell:.034,blobs:[{t:"sup",c:[0,-.62,.92],r:[.36,.16,.2],n:3.4}]},{col:"#ff7a45",rough:.25,cell:.034,blobs:[{t:"sup",c:[0,-.45,.94],r:[.41,.1,.23],n:3}]},{col:"#ffc79c",rough:.3,cell:.024,blobs:[-.24,-.06,.12].map(n=>({t:"cap",a:[n,-.38,1.1],b:[n+.1,-.36,.84],r:[.022,.022]}))},{col:"#233a2c",rough:.4,cell:.03,blobs:[{t:"sup",c:[0,-.55,.94],r:[.1,.24,.25],n:5}]},{col:"#5b3a2a",rough:.5,tubes:[1,-1].flatMap(n=>[-1,0,1].map(e=>({f:[n*.3,0+e*.05],to:[n*.92,.02+e*.16,.5],r:.014})))}]},{body:[{t:"ell",c:[0,.34,.02],r:[.76,.66,.7]},{t:"ell",c:[0,-.36,0],r:[1,.66,.88],k:.1},{t:"cap",a:[.84,-.2,.06],b:[1.12,-.56,-.1],r:[.28,.1],fz:1.5,k:.06,m:1,flex:.6},{t:"cap",a:[0,.9,0],b:[.1,1.16,-.1],r:[.14,.04],k:.07,flex:1},{t:"cap",a:[-.1,.88,-.02],b:[-.06,1.08,-.16],r:[.12,.04],k:.05,flex:1}],parts:[{col:"#ffc32e",rough:.22,cell:.034,blobs:gf(.16,.8,.3,.3)},{col:"#ff8a2a",rough:.3,cell:.036,blobs:[{t:"ell",c:[.4,-.96,.42],r:[.28,.08,.34],m:1}]},{col:"#ffffff",rough:.4,cell:.036,blobs:[{t:"shell",y:-.06,h:.05,off:.05,e:{t:"ell",c:[0,.1,.02],r:[.82,.5,.74]}}]},{col:"#e8344a",rough:.3,cell:.034,blobs:[{t:"cap",a:[.05,-.16,.86],b:[.3,-.1,.8],r:[.05,.15],fz:1.3,k:.02,m:1},rt([0,-.16,.88],.085)]}]},{body:[{t:"ell",c:[0,-.04,0],r:[1.02,.86,.88]},...Array.from({length:9},(n,e)=>{let t=e/9*6.283;return{t:"cap",a:[Math.cos(t)*.44,.66,Math.sin(t)*.4],b:[Math.cos(t)*.06,.98,Math.sin(t)*.06],r:[.12,.1],k:.035}}),rt([0,1.02,0],.15,{k:.06,flex:.3}),{t:"ell",c:[.4,-.86,.4],r:[.22,.11,.26],k:.05,m:1}],parts:[{col:"#ff7a45",rough:.3,cell:.036,blobs:[{t:"cap",a:[.86,-.12,.1],b:[1.28,.02,0],r:[.12,.2],fz:2,k:.05,m:1,flex:1},{t:"cap",a:[.86,-.16,.1],b:[1.24,-.34,0],r:[.12,.16],fz:2,k:.05,m:1,flex:1},{t:"cap",a:[0,.1,-.8],b:[.2,.5,-1.1],r:[.14,.22],fz:1,k:.06,m:1,flex:1}]},{...Ai,cell:.024,blobs:[{t:"cap",a:[.24,-.18,.84],b:[.5,-.34,.92],r:[.035,.03],k:.02,m:1,flex:.5},{t:"cap",a:[.5,-.34,.92],b:[.6,-.54,.86],r:[.03,.02],k:.02,m:1,flex:.8}]}]},{body:[{t:"sup",c:[0,.16,0],r:[.94,.74,.84],n:2.6},{t:"sup",c:[0,-.4,0],r:[1.04,.56,.9],n:2.8,k:.12},{t:"sup",c:[0,0,.74],r:[.44,.3,.34],n:2.7,k:.1},{t:"ell",c:[.72,.72,-.06],r:[.19,.2,.12],k:.06,m:1,flex:.6},je(.52,-.9,.5,1.3),tt(.5,-.5,.8,1.05)],parts:[{col:"#4a2c22",rough:.25,cell:.034,blobs:[{t:"sup",c:[0,.17,1],r:[.25,.13,.1],n:2.6}]},{col:"#ff9d1f",rough:.35,cell:.036,blobs:[rt([0,1.22,.06],.27)]},{col:"#4fae3c",rough:.35,cell:.028,blobs:[{t:"ell",c:[.17,1.52,.08],r:[.2,.05,.11],rot:[.2,0,.4],flexAll:.5},{t:"cap",a:[0,1.44,.06],b:[.02,1.54,.06],r:[.035,.03]}]},{col:"#ffffff",rough:.85,cell:.036,blobs:[{t:"sup",c:[0,.86,.06],r:[.46,.06,.36],n:4},{t:"sup",c:[0,.95,.06],r:[.44,.055,.34],n:4}]},{col:"#59c9dc",rough:.85,cell:.03,blobs:[{t:"sup",c:[.27,.905,.06],r:[.05,.118,.372],n:5,m:1}]}]},{body:[{t:"ell",c:[0,.22,0],r:[.92,.74,.82]},{t:"ell",c:[0,-.34,0],r:[1.08,.68,.94],k:.13},{t:"sup",c:[0,-.06,.72],r:[.66,.36,.42],n:2.4,k:.09},{t:"ell",c:[.3,.18,.92],r:[.13,.11,.12],k:.06,m:1},{t:"ell",c:[.7,.78,-.02],r:[.17,.2,.11],k:.06,m:1,flex:.7},je(.56,-.9,.5,1.45),tt(.7,-.46,.72,1.15)],parts:[{col:"#ff7fb6",rough:.35,glow:.12,cell:.036,blobs:mf(8,.26,.86,.02,.28,.17,.22)},{col:"#ffb9d8",rough:.35,glow:.2,cell:.034,blobs:mf(6,.1,.94,.02,.2,.15,.34,{turn:.4})},{col:"#ffe14a",rough:.3,glow:.7,cell:.03,blobs:[rt([0,1.16,.04],.13)]},{col:"#58c46a",rough:.4,cell:.038,blobs:[{t:"ell",c:[0,.84,.02],r:[.62,.07,.56],rot:[.05,0,0]}]},{col:"#ffffff",rough:.2,cell:.026,blobs:[{t:"cap",a:[.17,-.32,1.06],b:[.17,-.2,1.1],r:[.06,.055],m:1}]}]}],yf=["Tadpole Pip","Lil' Quack","Peep Frog","Axolotl Blush","Boba Turtle","Otter Roll","Mallard Beau","Koi Dumpling","Capybara Chill","Lotus Hippo"],xf=[{eye:[.38,.12,.21],iris:"#7a4a1c",mouth:[-.14,1.2],blush:"#ff8fa0"},{eye:[.38,.16,.185],iris:"#5b3420",mouth:[-.3,.01],blush:"#ff9a6a"},{eye:[.44,.6,.2],iris:"#d08a1c",mouth:[-.02,2],blush:"#ff8a6a"},{eye:[.46,.16,.15],iris:"#4a2a5a",mouth:[-0,1.7],blush:"#ff5f8f"},{eye:[.34,.36,.17],iris:"#8a5a1c",mouth:[.12,1.2],blush:"#ff9a7a"},{eye:[.36,.34,.15],iris:"#6a3a1c",mouth:[.02,1.05],blush:"#ff9a7a"},{eye:[.33,.46,.14],iris:"#ffc23a",mouth:[-.3,.01],blush:"#58d07a",lid:.28},{eye:[.38,.1,.145],iris:"#d8481f",mouth:[-.12,1.1],blush:"#ff9a8a"},{eye:[.45,.36,.13],iris:"#4a2c1c",mouth:[-.12,1.1],blush:"#ff9a6a",lid:.5},{eye:[.36,.44,.125],iris:"#ff5fae",mouth:[-.13,1.5],blush:"#ff7ab8"}],_f=["#46b8c8","#ffdc4a","#6fcf4a","#ffb3c8","#8ed06a","#a8693c","#1f8a5a","#fffaf2","#c08850","#b79be8"],bf=[(n,e,t)=>{if(!t)return e.soft(0,.3,.7,.6,"#2f96ac",.6);e.soft(0,-.5,.66,.52,"#d8f6ee"),e.soft(0,-.2,.4,.24,"#d8f6ee",.9),e.both(()=>{e.oval(.6,.6,.07,.05,"#2f96ac"),e.oval(.74,.46,.05,.04,"#2f96ac")})},(n,e,t)=>{e.soft(0,-.95,1,.45,"#ffc02e",.8),t&&e.soft(0,-.5,.55,.4,"#fff0a0",.9)},(n,e,t)=>{let i="#f2ffd0";if(!t){e.both(()=>e.oval(.3,.1,.16,.22,"#4fae38",.3));return}e.soft(0,-.56,.72,.46,i),e.oval(0,-.5,.5,.3,i),e.both(()=>{e.soft(.44,.6,.3,.3,"#e2ffb8",.9),e.oval(.84,.12,.07,.06,"#4fae38"),e.oval(.9,-.06,.05,.045,"#4fae38")})},(n,e,t)=>{t&&(e.soft(0,-.5,.5,.42,"#ffe6ec"),e.soft(0,0,.5,.26,"#ffd6e0",.8),e.both(()=>{for(let[i,r,s]of[[.3,.62,.045],[.46,.54,.035],[.14,.7,.03]])e.oval(i,r,s,s,"#ff7fa4")}),e.toes(.42,-.8,1,"#ff7fa4"))},(n,e,t)=>{if(!t)return;let i="#ffe9c4";e.soft(0,-.5,.66,.5,i),e.oval(0,-.54,.54,.4,i),e.both(()=>{e.oval(.52,.72,.09,.07,"#6ab04a",.5),e.oval(.32,.84,.06,.05,"#6ab04a")}),e.toes(.44,-.86,1.1,"#5a9a3c")},(n,e,t)=>{let i="#ffe8c8";t&&(e.soft(0,.02,.56,.34,i),e.oval(0,.02,.42,.26,i),e.soft(0,-.5,.56,.46,i,.95),e.both(()=>{e.oval(.72,.74,.09,.09,"#7a4526"),e.oval(.24,.57,.08,.04,i,.3)}),e.toes(.44,-.88,1.15,"#7a4526"))},(n,e,t)=>{n.fillStyle="#e8dccb",n.fillRect(-1.4,-1.4,2.8,1.34),e.soft(0,-.3,.9,.46,"#8a4a2c"),e.oval(0,-.24,.7,.3,"#8a4a2c"),e.both(()=>{e.oval(1,-.42,.2,.34,"#9a8a7c",.3),e.stripe(1.12,-.62,1,-.5,.86,-.34,.06,"#3f7fe0")}),e.soft(0,.5,.6,.4,"#36b878",.6),t&&e.soft(0,-.8,.6,.3,"#f8f0e4",.9)},(n,e,t)=>{let i="#ff6a35";e.oval(-.52,.5,.4,.28,i,.5),e.oval(t?.82:-.2,-.38,.3,.34,i,-.3),t&&(e.oval(.3,.74,.16,.12,i),e.oval(-.78,-.56,.2,.16,i,.3),e.soft(0,-.2,.4,.24,"#ffffff"),e.both(()=>{for(let[r,s]of[[.3,-.56],[.5,-.62],[.4,-.72]])e.line([r-.07,s,r,s-.07,r+.07,s],.018,"#ffc9a8")}))},(n,e,t)=>{e.soft(0,-1,1.2,.5,"#8f5a34",.7),t&&(e.soft(0,-.05,.46,.26,"#a8703f",.9),e.both(()=>{e.oval(.72,.74,.09,.1,"#7a4a30");for(let[i,r]of[[.3,-.6],[.5,-.72],[.16,-.76]])e.line([i,r,i+.03,r-.09],.022,"#8f5a34")}),e.toes(.52,-.88,1.3,"#5a3422"))},(n,e,t)=>{e.soft(0,-1,1.3,.5,"#8f6fd0",.8),t&&(e.soft(0,-.08,.72,.4,"#e4d4ff"),e.both(()=>{e.oval(.3,.2,.055,.045,"#6a4aa8"),e.oval(.7,.8,.08,.1,"#ff9ccc"),e.oval(.56,-.52,.07,.06,"#ffb0dc")}),e.soft(0,-.62,.56,.3,"#e4d4ff",.8),e.toes(.56,-.88,1.35,"#ffe0f4"))}];var Tl=(n,e,t,i={})=>({t:"ell",c:[n,e,-.06],r:[t,t,.13],k:.06,m:1,flex:.7,...i}),l1=(n,e,t,i=1)=>[{col:"#c9762e",rough:.25,cell:.03,blobs:[{t:"ell",c:[n,e,t],r:[.17*i,.21*i,.16*i]}]},{col:"#7a4a26",rough:.7,cell:.028,blobs:[{t:"ell",c:[n,e+.13*i,t],r:[.21*i,.11*i,.2*i]},{t:"cap",a:[n,e+.2*i,t],b:[n+.03,e+.32*i,t],r:[.035*i,.03*i]}]}],c1=(n,e,t,i,r)=>({col:r,rough:.5,tubes:[1,-1].flatMap(s=>[-1,0,1].map(a=>({f:[s*n,e+a*.05],to:[s*(n+t),e+a*.15,i],r:.013})))}),h1=Array.from({length:64},(n,e)=>{let t=1-(e+.5)/64*1.7,i=e*2.39996,r=Math.sqrt(Math.max(0,1-t*t));return[Math.cos(i)*r,t,Math.sin(i)*r]}).filter(n=>n[2]<.42-Math.max(0,.5-n[1])*.5&&n[1]>-.72),Mf=[{body:[{t:"ell",c:[0,.04,0],r:[.92,.84,.84]},Tl(.76,.6,.4),...Pt(-.12,.74,.82),je(.38,-.86,.4,1),tt(.36,-.44,.76,.95)],parts:[nt(-.04,.95,"#ff7f96"),c1(.32,-.12,.5,.4,"#8a6f62"),{col:"#ff9f9f",rough:.4,cell:.03,blobs:si([[.4,-.66,-.55],[.95,-.72,-.5],[1.2,-.4,-.45],[1.1,-.1,-.45]],.055)},{col:"#8a5328",rough:.75,cell:.036,blobs:[{t:"ell",c:[0,.72,.02],r:[.58,.3,.56],rot:[.1,0,.06]},{t:"tor",c:[0,.66,.02],R:.54,r:.08,rot:[Math.PI/2+.1,.06,0],k:.04},{t:"cap",a:[0,.95,0],b:[.1,1.2,0],r:[.07,.055],k:.05,flex:.4}]}]},{body:[{t:"ell",c:[0,.06,0],r:[.94,.84,.84]},{t:"ell",c:[.5,-.16,.32],r:[.5,.42,.48],k:.12,m:1},{t:"ell",c:[0,-.42,.04],r:[.86,.52,.8],k:.12},Tl(.62,.76,.22),je(.36,-.88,.46,.95),tt(.2,-.42,.86,.85)],parts:[nt(-0,.85,"#ff7f96"),{col:"#3a3038",rough:.3,cell:.028,blobs:[{t:"cap",a:[0,-.62,.95],b:[0,-.34,.98],r:[.13,.03],fz:1.5}]},{col:"#fff3dc",rough:.3,cell:.02,blobs:[-.055,.055].map(n=>({t:"cap",a:[n,-.62,1.05],b:[n*.3,-.4,1.01],r:[.018,.01]}))}]},{body:[{t:"ell",c:[0,-.02,0],r:[.94,.82,.84]},{t:"ell",c:[0,-.46,.02],r:[.84,.5,.78],k:.12},{t:"cap",a:[.32,.62,-.06],b:[.42,1.26,-.1],r:[.2,.17],fz:1.5,k:.08,flex:.9,m:1},{t:"cap",a:[.33,.72,.12],b:[.42,1.2,.07],r:[.09,.08],op:"-",k:.05,m:1},{t:"ell",c:[.13,-.17,.8],r:[.18,.13,.13],k:.08,m:1},je(.42,-.88,.46,1.3),tt(.34,-.48,.78,1)],parts:[nt(-.08,1.05,"#ff6f96"),{col:"#ffffff",rough:.9,cell:.04,blobs:[[.6,-.62,-.6,.24],[.78,-.5,-.56,.18],[.7,-.76,-.5,.18]].map(([n,e,t,i])=>rt([n,e,t],i,{k:.05}))},{col:"#6fc7ff",rough:.3,cell:.032,blobs:[{t:"cap",a:[.36,.72,.22],b:[.1,.82,.26],r:[.05,.13],fz:1.5,k:.02},{t:"cap",a:[.36,.72,.22],b:[.62,.66,.22],r:[.05,.13],fz:1.5,k:.02},rt([.36,.72,.25],.075)]}]},{body:[{t:"ell",c:[0,-.06,.16],r:[.82,.74,.74]},{t:"cap",a:[0,-.14,.7],b:[0,-.1,1.02],r:[.28,.12],k:.12},Tl(.66,.48,.17,{c:[.62,.5,.3]}),je(.36,-.84,.5,1),tt(.38,-.5,.78,.9)],parts:[nt(-.06,1.1),{col:"#7a4a30",rough:.55,cell:.042,blobs:[{t:"ell",c:[0,.02,-.16],r:[.9,.84,.74],k:.05},...h1.map(([n,e,t])=>({t:"cap",a:[n*.78,.02+e*.72,-.12+t*.62],b:[n*1.1,.02+e*1.06,-.12+t*.92],r:[.13,.02],k:.04,flex:.35}))]},{col:"#e8344a",rough:.15,cell:.032,blobs:[rt([.34,.98,.12],.2),{t:"ell",c:[.34,1.18,.12],r:[.07,.06,.07],op:"-",k:.06}]},{col:"#5cb84a",rough:.3,cell:.024,blobs:[{t:"ell",c:[.45,1.22,.12],r:[.12,.035,.07],rot:[0,0,.5],flexAll:.5}]}]},{body:[{t:"ell",c:[0,.12,.06],r:[.86,.76,.76]},{t:"ell",c:[0,-.42,.08],r:[.76,.54,.72],k:.14},...en(.46,.56,.62,1.12,.2,.05),...Pt(-.1,.8,.86),je(.4,-.88,.46,1.1),tt(.24,-.46,.8,.9)],parts:[nt(-.02,.9),{col:"#d8702c",rough:.6,cell:.045,blobs:[{t:"cap",a:[-.4,-.66,-.5],b:[-.92,-.36,-.5],r:[.28,.36],k:.1,flex:.1},{t:"cap",a:[-.92,-.36,-.5],b:[-.96,.4,-.46],r:[.36,.4],k:.1,flex:.4},{t:"cap",a:[-.96,.4,-.46],b:[-1.16,.74,-.42],r:[.38,.24],k:.1,flex:.8}]},...l1(0,-.5,.98,1.05)]},{body:[{t:"ell",c:[0,.12,0],r:[.92,.76,.8]},{t:"ell",c:[0,-.4,.03],r:[.82,.56,.78],k:.14},...en(.56,.5,.84,1.2,.3,.05),{t:"cap",a:[.66,-.04,.22],b:[1.08,-.24,.14],r:[.24,.04],k:.08,m:1,flex:.6},{t:"cap",a:[0,-.1,.66],b:[0,-.12,.98],r:[.3,.14],k:.1},je(.4,-.88,.44,1.1),tt(.38,-.5,.76,1)],parts:[nt(-.03,1),{col:"#ff8a35",rough:.55,cell:.042,blobs:[{t:"cap",a:[.4,-.64,-.55],b:[.96,-.56,-.5],r:[.2,.3],k:.08,flex:.3}]},{col:"#fff4e2",rough:.6,cell:.04,blobs:[{t:"cap",a:[1,-.5,-.5],b:[1.2,-.08,-.45],r:[.29,.05],k:.06,flex:.9}]},{col:"#3f9a5a",rough:.75,cell:.036,blobs:[...wl(.82,.8,-.3,.115,.08),{t:"cap",a:[.3,-.42,.84],b:[.36,-.78,.9],r:[.1,.13],fz:1.6,k:.03}]}]},{body:[{t:"ell",c:[0,.16,0],r:[.96,.76,.82]},{t:"ell",c:[0,-.38,.02],r:[.94,.6,.84],k:.14},{t:"cap",a:[.64,.56,-.02],b:[.84,.92,-.04],r:[.25,.15],fz:1.5,k:.1,m:1,flex:.8},...Pt(-.04,.76,.92),je(.46,-.88,.46,1.25),tt(.5,-.46,.78,1.1)],parts:[nt(.05,1),{col:"#c9502a",rough:.6,cell:.042,blobs:[{t:"cap",a:[-.5,-.7,-.5],b:[-1.02,-.6,-.5],r:[.22,.25],k:.06,flex:.3},{t:"cap",a:[-1.02,-.6,-.5],b:[-1.24,-0,-.46],r:[.25,.22],k:.06,flex:.7}]},{col:"#ffd9a8",rough:.6,cell:.034,blobs:[[-.84,-.64,0],[-1.13,-.4,1.1],[-1.22,-.08,1.3]].map(([n,e,t])=>({t:"tor",c:[n,e,-.49],R:.19,r:.085,rot:[t?Math.PI/2:0,t?0:Math.PI/2,0],k:.02,flexAll:.5}))},{col:"#62b83e",rough:.35,cell:.03,blobs:[{t:"ell",c:[.16,.96,.16],r:[.32,.05,.17],rot:[.3,.3,.35],flexAll:.4},{t:"cap",a:[-.12,.86,.14],b:[-.02,.9,.15],r:[.035,.03]}]}]},{body:[{t:"ell",c:[0,.14,0],r:[.98,.76,.84]},{t:"ell",c:[0,-.38,.02],r:[.98,.62,.86],k:.14},{t:"cap",a:[.62,.54,-.04],b:[.82,.94,-.06],r:[.25,.13],fz:1.5,k:.1,m:1,flex:.8},{t:"cap",a:[.74,-.04,.24],b:[1.12,-.16,.16],r:[.22,.05],k:.08,m:1,flex:.6},...Pt(-.08,.78,.95),je(.48,-.88,.46,1.25),tt(.5,-.5,.8,1.1)],parts:[nt(.02,1.1),{...Ai,cell:.03,blobs:[{t:"tor",c:[0,.84,.04],R:.34,r:.085,rot:[Math.PI/2-.1,0,0]},...[0,1,2,3,4,5].map(n=>{let e=n/6*6.283+.52;return{t:"cap",a:[Math.cos(e)*.34,.86,.04+Math.sin(e)*.34],b:[Math.cos(e)*.42,1.2,.04+Math.sin(e)*.42],r:[.1,.035],k:.02}})]},{col:"#ff3f6a",rough:.1,cell:.026,blobs:[{t:"ell",c:[0,.87,.44],r:[.07,.07,.05]}]},{col:"#3fc0e8",rough:.1,cell:.026,blobs:[{t:"ell",c:[.24,.87,.36],r:[.055,.055,.05],m:1}]},{col:"#c8d2de",rough:.22,metal:.8,cell:.034,blobs:[{t:"ell",c:[0,-.56,.98],r:[.44,.4,.08]},{t:"tor",c:[0,-.56,.96],R:.4,r:.055,k:.03},{t:"cap",a:[-.12,-.52,1.12],b:[.12,-.52,1.12],r:[.04,.04],k:.03}]}]},{body:[{t:"ell",c:[0,.18,0],r:[.94,.76,.82]},{t:"ell",c:[0,-.36,.02],r:[1.06,.66,.92],k:.13},Tl(.68,.78,.26),{t:"ell",c:[0,0,.78],r:[.36,.27,.3],k:.06},je(.56,-.88,.5,1.4),tt(.42,-.46,.86,1.15)],parts:[nt(.12,1.3),{col:"#d8803a",rough:.3,cell:.036,blobs:[{t:"ell",c:[0,-.66,1],r:[.34,.29,.28]},{t:"tor",c:[0,-.4,1],R:.23,r:.06,rot:[Math.PI/2,0,0],k:.03}]},{col:"#ffb81f",rough:.05,glow:.15,cell:.03,blobs:[{t:"ell",c:[0,-.38,1],r:[.22,.08,.22]},{t:"cap",a:[.08,-.4,1.25],b:[.09,-.6,1.3],r:[.06,.065],k:.04},{t:"cap",a:[-.1,-.4,1.23],b:[-.11,-.5,1.28],r:[.05,.055],k:.04},{t:"ell",c:[-.12,.87,.1],r:[.46,.13,.42],rot:[.1,0,.1],k:.03},{t:"cap",a:[-.34,.82,.42],b:[-.4,.58,.64],r:[.09,.08],k:.06},{t:"cap",a:[.06,.84,.48],b:[.08,.7,.63],r:[.08,.07],k:.06}]},{col:"#ffd23a",rough:.3,cell:.026,blobs:[{t:"ell",c:[.46,1.12,.2],r:[.15,.12,.12],rot:[0,0,.2],flexAll:.3}]},{col:wr,rough:.3,cell:.022,blobs:[{t:"shell",y:1.12,h:.022,off:.01,e:{t:"ell",c:[.46,1.12,.2],r:[.15,.12,.12]}},rt([.38,1.15,.3],.022),rt([.5,1.15,.32],.022)]},{col:"#eaf8ff",rough:.1,cell:.026,blobs:[{t:"ell",c:[.52,1.27,.16],r:[.08,.11,.035],rot:[0,.4,-.4],flexAll:1},{t:"ell",c:[.38,1.27,.16],r:[.08,.11,.035],rot:[0,-.4,.4],flexAll:1}]}]},{body:[{t:"ell",c:[0,.14,0],r:[.92,.74,.8]},{t:"ell",c:[0,-.38,.02],r:[1.08,.66,.92],k:.13},{t:"cap",a:[.74,.34,-.02],b:[1.22,.4,-.04],r:[.16,.1],fz:1.5,k:.09,m:1,flex:.9},...Pt(-.08,.76,.86),{t:"cap",a:[0,-.42,.74],b:[0,-.74,.92],r:[.24,.06],k:.1},{t:"cap",a:[.24,-.42,.7],b:[.3,-.66,.86],r:[.2,.05],k:.07,m:1},je(.54,-.88,.48,1.35),tt(.7,-.46,.7,1.05)],parts:[nt(.02,1,"#4a2f5a"),{col:"#a8764a",rough:.6,cell:.036,blobs:[[.3,.7,.5,1.12],[.5,1.12,.42,1.46],[.46,1,.84,1.26],[.68,1.16,.74,1.46],[.44,.94,.28,1.2]].map(([n,e,t,i])=>({t:"cap",a:[n,e,0],b:[t,i,-.02],r:[.085,.05],k:.05,m:1,flexAll:.25}))},{col:"#b4ffcf",rough:.2,glow:1,cell:.028,blobs:[[.42,1.5,.08],[.86,1.28,.08],[.75,1.5,.065],[.27,1.24,.06]].map(([n,e,t])=>rt([n,e,-.02],t,{m:1,flexAll:.3}))},{col:"#ff8fc0",rough:.35,glow:.2,cell:.028,blobs:[...[0,1,2,3,4].map(n=>rt([Math.cos(n*1.257)*.11,.88+Math.sin(n*1.257)*.11,.42],.08,{k:.02}))]},{col:"#ffe14a",rough:.3,glow:.6,cell:.024,blobs:[rt([0,.88,.49],.065)]},{col:"#e8402f",rough:.2,cell:.032,blobs:[{t:"ell",c:[-.92,.02,.12],r:[.22,.13,.2],rot:[0,0,.35]},{t:"ell",c:[-1.1,-.2,.2],r:[.14,.09,.13],rot:[0,0,.5]}]},{col:"#fff4e2",rough:.5,cell:.028,blobs:[{t:"cap",a:[-.84,-.2,.1],b:[-.9,-.02,.12],r:[.09,.08]},{t:"cap",a:[-1,-.32,.16],b:[-1.08,-.24,.19],r:[.06,.05]},rt([-.86,.13,.26],.035),rt([-1,.07,.24],.035)]}]}],Sf=["Acorn Mouse","Mochi Hamster","Puff Bunny","Hedgehog Ball","Squirrel Fluff","Foxy Kit","Red Panda","Trash King","Honey Bear","Forest Spirit"],wf=[{eye:[.35,.12,.19],iris:"#5b3420",mouth:[-.16,1],blush:"#ff8f96"},{eye:[.36,.18,.175],iris:"#4a2a20",mouth:[-.07,.95],blush:"#ff8fa0"},{eye:[.38,.06,.18],iris:"#d8486a",mouth:[-.16,1.05],blush:"#ff9ab4"},{eye:[.36,.12,.155],iris:"#5b3420",mouth:[-.24,.8],blush:"#ff9a8a"},{eye:[.36,.18,.165],iris:"#4a2c1c",mouth:[-.14,1],blush:"#ff8a5a"},{eye:[.38,.16,.15],iris:"#d8901c",mouth:[-.16,.95],blush:"#ff7a5a",brow:[.35,.028]},{eye:[.37,.24,.145],iris:"#4a2c1c",mouth:[-.07,1],blush:"#ff8f7a"},{eye:[.38,.19,.14],iris:"#6ad0ff",mouth:[-.1,1],blush:"#ff8f9a",brow:[.35,.03],lid:.15},{eye:[.36,.34,.13],iris:"#4a2c1c",mouth:[-0,1.15],blush:"#ff8a6a",lid:.15},{eye:[.36,.24,.135],iris:"#4fffb0",mouth:[-.1,.95],blush:"#ff9ac8"}],Tf=["#d8c4b4","#ffdcae","#fff4f2","#ffe6c4","#e8863c","#ff8a35","#d2562c","#9aa0b0","#a8652f","#7cc48c"],Ef=[(n,e,t)=>{t&&(e.soft(0,-.46,.56,.46,"#fff6ea"),e.soft(0,-.16,.36,.24,"#fff6ea",.9),e.both(()=>e.oval(.78,.6,.24,.25,"#ffa8a8")),e.toes(.38,-.84,1,"#e08f8f"))},(n,e,t)=>{let i="#f0a050";if(!t){e.soft(0,.4,.8,.6,i,.9);return}e.both(()=>{e.soft(.56,.56,.46,.4,i),e.oval(.62,.77,.1,.1,"#ff9f98")}),e.stripe(0,.1,0,.5,0,.92,.16,"#fffaf0"),e.soft(0,-.16,.9,.42,"#fffaf0"),e.soft(0,-.6,.8,.4,"#fffaf0"),e.toes(.36,-.86,.9,"#ff9f98")},(n,e,t)=>{e.soft(0,-1,1,.45,"#ffd6de",.8),t&&(e.ears(.34,.72,.42,1.3,.095,"#ffa0b8"),e.toes(.42,-.84,1.2,"#ffa0b8"))},(n,e,t)=>{t&&(e.soft(0,-.5,.5,.36,"#fff6e6"),e.both(()=>e.oval(.62,.5,.09,.09,"#e8a88a")),e.toes(.36,-.82,1,"#c08a68"))},(n,e,t)=>{let i="#fff0d8";if(!t)return e.stripe(0,.8,.05,.2,0,-.7,.16,"#8a4420");e.soft(0,-.1,.46,.28,i),e.soft(0,-.52,.5,.44,i),e.both(()=>{e.soft(.36,.2,.27,.25,i,.85)}),e.ears(.5,.7,.6,.98,.07,"#ffb08a"),e.stripe(0,.5,0,.7,0,.98,.07,"#8a4420"),e.toes(.4,-.86,1.05,"#8a4420")},(n,e,t)=>{let i="#fff6e8";e.both(()=>{n.save(),n.translate(.84,1.2),e.oval(0,0,.2,.22,"#4a2a2a"),n.restore()}),t&&(e.both(()=>{e.soft(.5,-.16,.5,.28,i),e.soft(.86,-.2,.34,.2,i),e.oval(.38,-.52,.16,.19,"#4a2a2a"),e.oval(.4,-.9,.23,.13,"#4a2a2a"),e.oval(.3,.46,.07,.045,i,.3)}),e.soft(0,-.16,.4,.22,i),e.soft(0,-.62,.34,.34,i,.9),e.ears(.63,.68,.79,1,.09,"#ffe8d0"))},(n,e,t)=>{let i="#fff2de",r="#4a2626";e.soft(0,-.86,1,.4,r,.85),t&&(e.soft(0,-.04,.44,.27,i),e.both(()=>{e.oval(.76,.82,.17,.22,i,-.4),e.oval(.32,.53,.12,.07,i,.25),e.soft(.7,.1,.26,.24,i),e.stripe(.42,.06,.54,-.12,.58,-.34,.07,"#a83a1c"),e.oval(.5,-.5,.17,.18,r),e.oval(.46,-.9,.25,.13,r)}))},(n,e,t)=>{let i="#3a3c4e",r="#f6f7fb";if(!t)return e.soft(0,0,.8,.7,"#7c8294",.6);e.soft(0,-.66,.62,.34,"#d8dce6"),e.both(()=>{e.oval(.44,.18,.36,.24,i,-.28),e.soft(.74,.02,.26,.16,i,.9),e.stripe(.16,.42,.4,.56,.78,.4,.06,r),e.oval(.72,.76,.1,.14,i,-.35),e.oval(.5,-.52,.16,.17,i),e.oval(.48,-.9,.25,.13,i)}),e.soft(0,-.08,.4,.22,r),e.stripe(0,.1,0,.4,0,.66,.06,i)},(n,e,t)=>{if(e.soft(0,-1,1.2,.5,"#8a4f22",.7),!t)return;let i="#ffdca4";e.soft(0,0,.46,.32,i),e.oval(0,0,.34,.25,i),e.soft(0,-.62,.6,.4,i,.8),e.both(()=>e.oval(.68,.78,.14,.14,i)),e.toes(.56,-.86,1.35,"#6a3a1c")},(n,e,t)=>{let i="#effff0",r="#4f9a6a";e.soft(0,-1,1.3,.55,r,.8),e.soft(0,.7,.8,.34,r,.6),t&&(e.soft(0,-.08,.42,.26,i),e.soft(0,-.5,.5,.4,i,.95),e.both(()=>{e.oval(1,.37,.15,.07,"#ffb4cc",.1);for(let[s,a,o]of[[.5,.56,.05],[.63,.48,.038],[.4,.65,.036]])e.oval(s,a,o,o,"#f4ffc0");e.oval(.78,-.42,.05,.05,"#f4ffc0"),e.oval(.66,-.62,.04,.04,"#f4ffc0")}),e.toes(.54,-.86,1.3,r))}];var Af=(n,e,t=.13,i=.1,r=.2)=>({t:"cap",a:[0,n,e],b:[0,n-.05,e+r],r:[t,.035],k:.02}),$h=(n,e,t,i,r=.4)=>[...wl(n,e,t,.12,.08),{t:"cap",a:[i,t-.12,e+.05],b:[i+.08,t-r,e+.1],r:[.1,.13],fz:1.6,k:.03,flex:.6}],Rf=(n,e,t,i,r=0,s=.06)=>Array.from({length:n},(a,o)=>{let c=o/n*6.283;return{t:"cap",a:[Math.cos(c)*.62,e,r+Math.sin(c)*.56],b:[Math.cos(c)*i,e-.28,r+Math.sin(c)*i*.9],r:[t,.05],k:s,flex:.3}}),Cf=[{body:[{t:"ell",c:[0,-.02,0],r:[.93,.88,.86]},{t:"cap",a:[0,.8,.04],b:[.06,1.14,.02],r:[.14,.04],k:.08,flex:1},{t:"cap",a:[-.1,.8,.04],b:[-.16,1.02,0],r:[.1,.03],k:.05,flex:1},{t:"cap",a:[.76,-.18,.08],b:[1.06,-.34,.02],r:[.22,.07],fz:1.5,k:.08,m:1,flex:.8}],parts:[{col:"#ffab2e",rough:.25,cell:.028,blobs:[Af(-.06,.78,.13,.1,.24),{t:"ell",c:[.3,-.92,.36],r:[.18,.07,.24],m:1}]},{col:"#ff6f9a",rough:.85,cell:.04,blobs:[{t:"ell",c:[.94,.22,.02],r:[.16,.27,.27],m:1}]},{col:"#ffffff",rough:.4,cell:.034,blobs:Array.from({length:9},(n,e)=>{let t=.2+e/9*2.74,i=.2+(e+1)/9*2.74;return{t:"cap",a:[Math.cos(t)*.98,.16+Math.sin(t)*.84,.02],b:[Math.cos(i)*.98,.16+Math.sin(i)*.84,.02],r:[.055,.055],k:.01}})}]},{body:[{t:"ell",c:[0,.12,0],r:[.92,.82,.82]},{t:"ell",c:[0,-.42,.02],r:[.88,.56,.82],k:.15},{t:"cap",a:[.78,-.16,.06],b:[1.1,-.52,.02],r:[.18,.09],fz:1.6,k:.07,m:1,flex:.8},{t:"cap",a:[0,.86,.02],b:[.04,1.1,-.04],r:[.1,.03],k:.06,flex:1}],parts:[{col:"#ffab2e",rough:.25,cell:.03,blobs:[Af(0,.78,.12,.1,.22),{t:"ell",c:[.36,-.94,.4],r:[.24,.08,.29],m:1}]},{col:"#ff4f5c",rough:.8,cell:.038,blobs:$h(.88,.82,-.24,.3)}]},{body:[{t:"ell",c:[0,.1,0],r:[.92,.84,.82]},{t:"ell",c:[0,-.42,.02],r:[.86,.54,.8],k:.15},{t:"cap",a:[.78,-.16,.04],b:[1.12,-.5,-.02],r:[.2,.08],fz:1.6,k:.07,m:1,flex:.8}],parts:[{col:"#ff6a2a",rough:.2,cell:.032,blobs:[{t:"cap",a:[0,-0,.8],b:[0,-.1,1.24],r:[.2,.06],k:.02},{t:"ell",c:[.36,-.94,.4],r:[.24,.08,.3],m:1}]},{col:"#ffd23a",rough:.2,cell:.026,blobs:[{t:"tor",c:[0,-.01,.88],R:.165,r:.042,rot:[.18,0,0]}]},{col:"#3a4a7a",rough:.2,cell:.026,blobs:[{t:"tor",c:[0,.02,.79],R:.19,r:.04,rot:[.18,0,0]}]}]},{body:[{t:"ell",c:[0,.08,0],r:[.94,.78,.82]},{t:"ell",c:[0,-.42,.03],r:[.86,.54,.8],k:.14},...en(.54,.52,.72,1.1,.28,.1),{t:"cap",a:[.7,-.08,.2],b:[1.1,-.28,.12],r:[.25,.05],k:.08,m:1,flex:.6},{t:"cap",a:[0,-.12,.64],b:[0,-.13,.96],r:[.28,.13],k:.1},je(.4,-.88,.44,1.1)],parts:[nt(-.05,1),{col:"#e8f2ff",rough:.7,cell:.044,blobs:[{t:"cap",a:[-.6,-.6,-.2],b:[-.72,-.66,.46],r:[.24,.27],k:.08},{t:"cap",a:[-.72,-.66,.46],b:[-.2,-.7,.82],r:[.27,.22],k:.08},{t:"cap",a:[-.2,-.7,.82],b:[.24,-.66,.92],r:[.22,.06],k:.08}]},{col:"#3f8fe8",rough:.75,cell:.036,blobs:$h(.86,.82,-.28,-.34)}]},{body:[{t:"ell",c:[0,0,0],r:[1,.86,.88]},{t:"cap",a:[.74,-.42,.16],b:[1.14,-.66,.3],r:[.22,.12],fz:1.4,k:.08,m:1,flex:.6},{t:"cap",a:[0,-.5,-.6],b:[0,-.5,-1],r:[.26,.12],k:.1},{t:"cap",a:[0,-.5,-.95],b:[.3,-.3,-1.2],r:[.13,.13],k:.05,m:1,flex:.6},...Pt(-.14,.78,1.05)],parts:[nt(-.03,1.2),{col:"#5a6a80",rough:.5,tubes:[1,-1].flatMap(n=>[-1,0,1].map(e=>({f:[n*.28,-.18+e*.05],to:[n*.86,-.16+e*.15,.56],r:.014})))},{col:"#ff5a4f",rough:.75,cell:.036,blobs:[{t:"ell",c:[.1,.78,0],r:[.48,.32,.46],rot:[0,0,-.12]}]},{col:"#ffffff",rough:.9,cell:.036,blobs:[{t:"tor",c:[.07,.68,0],R:.47,r:.1,rot:[Math.PI/2,.12,0]},rt([.16,1.14,0],.15)]}]},{body:[{t:"ell",c:[0,.12,0],r:[.95,.82,.84]},{t:"ell",c:[0,-.4,.02],r:[.92,.6,.84],k:.15},{t:"cap",a:[.48,.72,.04],b:[.72,1.12,0],r:[.17,.04],k:.08,m:1,flex:.9},{t:"ell",c:[.37,.17,.62],r:[.36,.35,.22],k:.06,m:1},{t:"cap",a:[.84,-.06,.02],b:[1.04,-.62,.04],r:[.26,.1],fz:1.4,k:.06,m:1,flex:.5}],parts:[{col:"#ffab2e",rough:.25,cell:.028,blobs:[{t:"cap",a:[0,.04,.86],b:[0,-.16,.96],r:[.1,.03],k:.02},...[-.12,0,.12].map(n=>({t:"cap",a:[.32,-.92,.42],b:[.32+n,-.94,.72],r:[.07,.06],k:.03,m:1}))]},{...Ai,cell:.024,blobs:[{t:"tor",c:[.37,.18,.87],R:.27,r:.028,m:1},{t:"cap",a:[-.1,.22,.9],b:[.1,.22,.9],r:[.026,.026]}]}]},{body:[{t:"ell",c:[0,.14,0],r:[.92,.76,.82]},{t:"ell",c:[0,-.36,0],r:[1.06,.66,.92],k:.13},{t:"ell",c:[.24,-.08,.76],r:[.33,.24,.27],k:.06,m:1},{t:"cap",a:[.84,-.4,.2],b:[1.14,-.74,.36],r:[.22,.13],fz:1.4,k:.08,m:1,flex:.6},{t:"ell",c:[0,-.84,.4],r:[.4,.16,.3],k:.06}],parts:[nt(.12,1.3),{col:"#fff8e6",rough:.15,cell:.03,blobs:[{t:"cap",a:[.2,-.22,.9],b:[.23,-.66,1],r:[.095,.035],m:1}]},{col:"#5a3428",rough:.6,tubes:[1,-1].flatMap(n=>[-1,0,1].map(e=>({f:[n*.4,-.1+e*.06],to:[n*.88,-.16+e*.14,.66],r:.017})))},{col:"#2f2a44",rough:.3,cell:.036,blobs:[{t:"sup",c:[.08,.84,-.02],r:[.6,.05,.56],n:2.2,rot:[0,0,-.12]},{t:"sup",c:[.12,1.08,-.02],r:[.36,.26,.34],n:3.6,rot:[0,0,-.12],k:.03}]},{col:"#e8344a",rough:.3,cell:.032,blobs:[{t:"sup",c:[.1,.94,-.02],r:[.38,.06,.36],n:3.4,rot:[0,0,-.12]}]},{...Ai,cell:.024,blobs:[{t:"tor",f:[.35,.27,.06],R:.19,r:.028},{t:"cap",a:[.52,.18,.78],b:[.66,-.24,.82],r:[.016,.016]}]}]},{body:[{t:"ell",c:[0,-.04,0],r:[1.06,.86,.92]},{t:"cap",a:[.84,-.36,.2],b:[1.2,-.6,.3],r:[.2,.1],fz:1.6,k:.08,m:1,flex:.7},{t:"cap",a:[0,-.3,-.7],b:[.1,.3,-1.1],r:[.3,.14],k:.12,flex:.2},{t:"cap",a:[.1,.32,-1.1],b:[.52,.56,-1.1],r:[.13,.13],fz:1.4,k:.06,flex:.8},{t:"cap",a:[.1,.32,-1.1],b:[-.32,.6,-1.1],r:[.13,.13],fz:1.4,k:.06,flex:.8}],parts:[{col:"#fff0c4",rough:.2,metal:.15,cell:.03,blobs:[{t:"cap",a:[0,.66,.4],b:[0,1.46,.66],r:[.17,.03]}]},{col:"#ff8fc0",rough:.25,cell:.026,blobs:[0,1,2,3].map(n=>{let e=.2+n*.19;return{t:"tor",c:[0,.66+.8*e,.4+.26*e],R:.165-.135*e,r:.036,rot:[Math.PI/2+.3,.22,0]}})},{col:"#ffd23a",rough:.3,glow:.1,cell:.03,blobs:[{t:"str",c:[.5,.72,.42],R:.19,r:.07,rot:[-.7,.4,0]}]}]},{body:[{t:"sup",c:[0,.16,0],r:[.98,.72,.84],n:2.6},{t:"sup",c:[0,-.4,0],r:[1.1,.56,.94],n:3,k:.11},{t:"ell",c:[.72,.76,-.04],r:[.21,.21,.13],k:.06,m:1,flex:.6},{t:"sup",c:[0,.02,.76],r:[.34,.24,.28],n:2.3,k:.08},{t:"ell",c:[.44,-.78,.78],r:[.3,.17,.27],k:.06,m:1}],parts:[nt(.12,1.35),{col:"#3f7fe0",rough:.8,cell:.04,blobs:$h(1,.9,-.2,.5,.44)},{col:"#ff6a5a",rough:.25,cell:.032,blobs:[{t:"ell",c:[.05,.96,.12],r:[.4,.11,.16],rot:[0,.25,.06],flexAll:.2},{t:"cap",a:[-.32,.95,.2],b:[-.55,1.03,.24],r:[.05,.13],fz:1.8,k:.03,flex:.6}]},{col:"#ffffff",rough:.2,cell:.024,blobs:[rt([.3,1,.2],.045)]},{col:wr,rough:.1,cell:.02,blobs:[rt([.32,1,.235],.024)]}]},{body:[{t:"ell",c:[0,.1,0],r:[.98,.8,.84]},{t:"ell",c:[0,-.36,0],r:[1.1,.68,.94],k:.13},...Rf(11,-.44,.24,1.12),...Rf(9,.36,.22,1.02,0,.07),...[-.5,-.18,.16,.48].map((n,e)=>({t:"cap",a:[n*.7,.72,.42],b:[n,.5-e%2*.05,.78],r:[.17,.04],k:.05,flex:.4})),je(.54,-.9,.52,1.5),tt(.84,-.42,.56,1.3)],parts:[{col:"#5a6ad8",rough:.3,cell:.036,blobs:[{t:"cap",a:[.62,.66,0],b:[1,.84,0],r:[.17,.12],k:.05,m:1},{t:"cap",a:[1,.84,0],b:[1.06,1.22,0],r:[.12,.03],k:.05,m:1}]},{col:"#8feaff",rough:.05,glow:.55,cell:.032,blobs:[{t:"tor",c:[0,.9,.04],R:.36,r:.075,rot:[Math.PI/2-.1,0,0]},...[0,1,2,3,4,5,6].map(n=>{let e=n/7*6.283+Math.PI/2;return{t:"cap",a:[Math.cos(e)*.36,.92,.04+Math.sin(e)*.36],b:[Math.cos(e)*.42,1.26+(n===0?.2:n%2*.1),.04+Math.sin(e)*.42],r:[.1,.025],k:.02}})]},{col:"#ffffff",rough:.15,cell:.024,blobs:[{t:"cap",a:[.12,-.13,.86],b:[.13,-.02,.92],r:[.045,.018],m:1}]}]}],Pf=["Snow Chick","Baby Penguin","Puffin Bean","Arctic Fox","Round Seal","Snowy Owl","Walrus Gent","Narwhal Plush","Polar Loaf","Yeti King"],Lf=[{eye:[.35,.12,.19],iris:"#3a4a7a",mouth:[-.3,.01],blush:"#ff9ab4"},{eye:[.33,.18,.175],iris:"#3a3048",mouth:[-.3,.01],blush:"#ff9a9a"},{eye:[.38,.2,.16],iris:"#3a3048",mouth:[-.3,.01],blush:"#ff9a7a"},{eye:[.37,.12,.16],iris:"#3f9ae8",mouth:[-.18,.95],blush:"#ff9ab8"},{eye:[.4,.1,.19],iris:"#2a3048",mouth:[-.16,1.1],blush:"#ff9ab0"},{eye:[.37,.18,.2],iris:"#ffc21f",mouth:[-.3,.01],blush:"#ffb0a0"},{eye:[.35,.27,.13],iris:"#5a3428",mouth:[-0,.9],blush:"#ff9a80",brow:[-.25,.034]},{eye:[.46,.06,.14],iris:"#2f58c8",mouth:[-.08,1.3],blush:"#ff8fc8"},{eye:[.36,.32,.125],iris:"#3a4a6a",mouth:[.01,1.1],blush:"#ffa0a8",lid:.45},{eye:[.31,.19,.135],iris:"#58e8ff",mouth:[-.1,1.4],blush:"#a07aff",brow:[.4,.04]}],If=["#eaf5ff","#6f86ac","#2f3450","#f8fbff","#c3d0e2","#fbfcff","#a8705a","#6fa8ee","#fdfcf8","#eef6ff"],Uf=[(n,e,t)=>{e.soft(0,-.95,1,.5,"#b8d8f8",.9),t&&e.soft(0,-.5,.5,.36,"#ffffff")},(n,e,t)=>{let i="#ffffff";e.soft(0,.8,.8,.3,"#4a5f88",.8),t&&(e.both(()=>{e.oval(.32,.16,.36,.38,i,-.1)}),e.oval(0,0,.4,.26,i),e.oval(0,-.66,.58,.44,i),e.stripe(0,.1,0,.34,0,.56,.1,"#6f86ac"))},(n,e,t)=>{let i="#ffffff";t&&(e.both(()=>{e.oval(.42,.16,.36,.38,i),e.stripe(.42,.36,.5,.5,.6,.56,.045,"#2f3450")}),e.oval(0,-.62,.6,.48,i),e.stripe(0,-.2,0,.3,0,.9,.15,"#2f3450"))},(n,e,t)=>{e.soft(0,-1,1.1,.45,"#c8dcf6",.9),t&&(e.ears(.6,.7,.7,.96,.09,"#ffc0d0"),e.toes(.4,-.86,1.05,"#a8c0e0"))},(n,e,t)=>{let i="#8a9ab4";for(let[r,s,a]of t?[[-.72,.3,.07],[.78,.24,.08],[-.86,-.02,.05],[.62,.5,.05],[.88,-.06,.05],[-.7,-.4,.06],[.66,-.46,.07]]:[[-.4,.3,.12],[.36,.1,.14],[-.1,-.2,.1],[.5,.5,.08],[-.6,-.1,.09]])e.oval(r,s,a,a*.85,i);t&&(e.soft(0,-.56,.7,.4,"#f2f7ff"),e.soft(0,-.16,.4,.24,"#f2f7ff"))},(n,e,t)=>{let i="#8a90a8";if(!t){for(let r=0;r<6;r++)for(let s=-3;s<4;s++)e.line([s*.24+r%2*.12-.05,.7-r*.24,s*.24+r%2*.12,.66-r*.24,s*.24+r%2*.12+.05,.7-r*.24],.035,i);return}e.both(()=>{e.soft(.37,.17,.34,.33,"#e6ecfa",.9);for(let[r,s]of[[.2,.7],[.4,.82],[.62,.66],[.14,-.44],[.4,-.4],[.27,-.58],[.52,-.58],[.14,-.72],[.4,-.76],[.94,-.12],[.98,-.32],[1,-.5]])e.line([r-.05,s+.02,r,s-.03,r+.05,s+.02],.032,i)})},(n,e,t)=>{if(e.soft(0,-1,1.3,.5,"#7a4a3c",.7),!t)return;let i="#f0c8a8";e.soft(0,-.08,.6,.28,i),e.soft(0,-.62,.6,.32,i,.85),e.both(()=>{for(let[r,s]of[[.26,-.06],[.38,-.1],[.3,-.17]])e.oval(r,s,.022,.022,"#7a4a3c")})},(n,e,t)=>{let i="#f4faff";if(n.fillStyle=i,n.beginPath(),n.ellipse(0,-.92,1.4,.56,0,0,7),t&&n.fill(),!t)return e.soft(0,.2,.8,.5,"#4a86d8",.6);e.soft(0,.7,.8,.34,"#4a86d8",.7),e.both(()=>{for(let[r,s,a]of[[.72,.4,.06],[.86,.24,.045],[.6,.54,.04]])e.oval(r,s,a,a,"#a8d0ff")})},(n,e,t)=>{e.soft(0,-1,1.3,.45,"#d4dff0",.9),t&&(e.both(()=>{e.oval(.72,.76,.11,.11,"#d8c8c8")}),e.toes(.44,-.76,1.3,"#a8b4c8"))},(n,e,t)=>{if(e.soft(0,-1,1.3,.6,"#a8c8f8",.95),!t)return;let i="#7f98f0";e.oval(0,.08,.62,.38,i),e.soft(0,.1,.5,.3,"#93aaff",.8),e.both(()=>{e.oval(.84,-.5,.13,.12,i),e.oval(.54,-.95,.3,.13,i)}),e.toes(.54,-.86,1.4,"#4a58b0")}];var Ry=[...nf,...hf,...vf,...Mf,...Cf],Da=[...sf,...uf,...yf,...Sf,...Pf],Qh=[...af,...df,...xf,...wf,...Lf],Is=[...of,...pf,..._f,...Tf,...If],Df=[...cf,...ff,...bf,...Ef,...Uf];var Na=[],eu=[];async function Of(n){let e=globalThis.CHONK_MESH?.[n],t=e?new Blob([Uint8Array.from(atob(e),o=>o.charCodeAt(0))]).stream():await fetch(new URL(`mesh/${n}.bin${globalThis.CHONK_V||""}`,document.baseURI.replace(/tools\/[^/]*$/,""))).then(o=>{if(!o.ok)throw Error(o.status);return o.body}),i=await new Response(t.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=new Uint32Array(i,0,1)[0],s=new Uint32Array(i,4,r),a=4+r*4;return[...s].map(o=>{let c=u1(i,a);return a+=o,c})}async function Bf(){let n=await Of("props");Sl.forEach((e,t)=>{Na[e]=[n[t],n[t]]})}async function tu(n=0){let e=await Of(n);for(let t=0;t<10;t++)Na[n*10+t]=[e[t*2],e[t*2+1]],eu[n*10+t]=d1(n*10+t)}function u1(n,e){let[t,i]=new Uint32Array(n,e,2);e+=8;let r=new pt,s=new Int16Array(n,e,t*4),a=new Float32Array(t*3),o=0,c=0,h=0;for(let u=0;u<t;u++)o+=s[u*4],c+=s[u*4+1],h+=s[u*4+2],a[u*3]=o/1023.5,a[u*3+1]=c/1023.5,a[u*3+2]=h/1023.5;e+=t*8,r.setAttribute("position",new _t(a,3)),r.setAttribute("normal",new _t(new Int8Array(n,e,t*4).slice(),4,!0)),e+=t*4,r.setAttribute("aCol",new _t(new Uint8Array(n,e,t*4).slice(),4,!0)),e+=t*4,r.setAttribute("aMat",new _t(new Uint8Array(n,e,t*4).slice(),4,!0)),e+=t*4;let l=new Int16Array(n,e,i),p=new Uint16Array(i),d=0;for(let u=0;u<i;u++)p[u]=d=d+l[u]&65535;return r.setIndex(new _t(p,1)),r.boundingSphere=new gi(new A,1.8),r}function d1(n){let t=document.createElement("canvas");t.width=512*2,t.height=512;let i=t.getContext("2d");for(let s of[1,0])i.save(),i.beginPath(),i.rect(s?0:512,0,512,512),i.clip(),i.translate(s?512/2:512*1.5,512/2),i.scale(512/2.8,-512/2.8),i.fillStyle=Is[n],i.fillRect(-2,-2,4,4),Df[n](i,lf(i),!!s),i.restore();let r=new xs(t);return r.colorSpace=yt,r.anisotropy=4,r.generateMipmaps=!0,r}var p1=`
attribute vec4 aCol; attribute vec4 aMat;
uniform vec3 uC, uSq; uniform float uR, uTime, uJelly; uniform vec2 uLag; uniform vec4 uPl[8];
varying vec3 vQ, vNw, vLoc, vLn; varying vec4 vCol, vMat;
vec3 qW, nW;
void deform(){
  vLoc = position; vLn = normal.xyz; vCol = aCol; vMat = aMat;
  vec3 q = (modelMatrix * vec4(position, 1.)).xyz - uC, n = normalize(mat3(modelMatrix) * normal.xyz);
  float fl = aMat.z * 1.5; q.xy += uLag * fl * fl * uR;
  q *= uSq; n = normalize(n / uSq);
  q += n * uR * uJelly * sin(uTime * 34. + position.y * 4. + position.x * 2.5) * .05;
  float k = uR * (.13 + .62 * min(fl, 1.));   // ears and tails fold instead of flattening
  for (int i = 0; i < 8; i++) {                       // press flat against whatever is touching
    float d = dot(q.xy, uPl[i].xy) - uPl[i].z, s = sqrt(d * d + k * k * .3);
    float push = .5 * (d + s) - .25 * k * .3 * min(fl, 1.); q.xy -= uPl[i].xy * push; q.z -= max(push, 0.) * fl * .7;
    float f = dot(n.xy, uPl[i].xy); if (f > 0.) n = normalize(mix(n, vec3(uPl[i].xy, 0.), (.5 + .5 * d / s) * .8 * f));
  }
  qW = uC + q; nW = n; vQ = q; vNw = n;
}`,f1=`
varying vec3 vQ, vNw, vLoc, vLn; varying vec4 vCol, vMat;
uniform sampler2D uPaint; uniform float uR, uTime, uGold, uRainbow, uGalaxy, uGlow, uDim, uHit; uniform vec4 uPl[8];
uniform vec4 uEyePos, uEye, uBrow, uMouth; uniform vec2 uLook; uniform vec3 uIris, uBlush;
float seg(vec2 p, vec2 a, vec2 b){ vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }
vec3 hue(float h){ return .5 + .5 * cos(6.2832 * (h + vec3(0., .67, .33))); }
float gEye, gDome; vec2 gDir;
vec3 face(vec3 col){
  vec2 p = vLoc.xy; float aa = length(fwidth(p)) * .75 + .002, side = p.x < 0. ? -1. : 1., front = smoothstep(.05, .25, vLn.z);
  gEye = 0.; gDome = 0.; gDir = vec2(0.);
  float es = uEyePos.z; vec2 q = vec2(p.x - side * uEyePos.x, p.y - uEyePos.y), m = vec2(q.x * side, q.y);
  vec3 ink = vec3(.028, .012, .02);
  vec2 bl = (vec2(abs(p.x), p.y) - vec2(uEyePos.x + es * .95, uEyePos.y - es * 1.25)) / vec2(es * .95, es * .6);
  col = mix(col, uBlush, front * (.5 + .4 * uEye.y) * smoothstep(1., .25, length(bl)));
  if (uEye.y > .5) {                                   // happy ^ ^
    vec2 h = q + vec2(0., es * .55); float d = abs(length(h * vec2(1., 1.05)) - es * .78) - es * .17; d = max(d, -(h.y - es * .22));
    col = mix(col, ink, front * smoothstep(aa, -aa, d));
  } else if (uEye.z > .5) {                            // squeezed > <
    float d = min(seg(m, vec2(.62, .55) * es, vec2(-.5, 0.) * es), seg(m, vec2(.62, -.55) * es, vec2(-.5, 0.) * es)) - es * .15;
    col = mix(col, ink, front * smoothstep(aa, -aa, d));
  } else {
    vec2 e = vec2(.84, 1.) * es * (1. + uEye.w * .16); float open = max(uEye.x, .09); vec2 u = q / vec2(e.x, e.y * open); float d = (length(u) - 1.) * es * mix(.35, 1., open);
    float lid = (m.y / es - (1. - uBrow.z * 1.7)) * es; float in_ = smoothstep(aa, -aa, d) * front;
    vec2 L = uLook * es * .26, c = q - L;
    float r = length(c / vec2(.84, 1.)) / es;
    vec3 eye = mix(uIris * (1.15 + .9 * smoothstep(.3, -.9, q.y / es)), ink, smoothstep(.62 - uEye.w * .22 + aa / es, .62 - uEye.w * .22 - aa / es, r));
    eye = mix(eye, ink, smoothstep(.8, .97, length(u)));
    if (uEye.w > .3) { float w = smoothstep(.70, .78, r); eye = mix(eye, vec3(.95), w * smoothstep(.98, .86, length(u))); }
    float h1 = length(q - vec2(-.27, .38) * es) - es * .27, h2 = length(q - vec2(.3, -.42) * es) - es * .13; aa *= 1.;
    eye = mix(eye, vec3(1.35), max(smoothstep(aa, -aa, h1), smoothstep(aa, -aa, h2) * .85) * smoothstep(.3, .6, uEye.x));
    float cut = uBrow.z > .01 ? smoothstep(-aa, aa, lid) : 0.;
    col = mix(col, eye, in_ * (1. - cut));
    if (uBrow.z > .01) col = mix(col, ink, in_ * smoothstep(es * .11 + aa, es * .11 - aa, abs(lid + es * .05)));
    gEye = in_ * (1. - cut) * step(.3, uEye.x); gDir = u; gDome = gEye;
  }
  if (uBrow.y > .001) { vec2 b = m - vec2(.05, 1.42 + uBrow.w) * es; b.y -= b.x * uBrow.x; float d = seg(b, vec2(-.72, 0.) * es, vec2(.7, .06) * es) - uBrow.y * (1. - .35 * b.x / es); col = mix(col, ink, front * smoothstep(aa, -aa, d)); }
  { float s = .078 * uMouth.y; vec2 a = vec2(abs(p.x), p.y) - vec2(0., uMouth.x); float o = uMouth.z;
    vec2 ov = (p - vec2(0., uMouth.x - s * (.55 + o * .75))) / (vec2(1.0, 1.35) * s * (.25 + o)); float dO = (length(ov) - 1.) * s;
    if (o > .05) { vec3 in2 = mix(vec3(.30, .015, .04), vec3(1., .22, .3), smoothstep(-.05, -.3, ov.y + ov.x * ov.x * .3)); col = mix(col, in2, front * smoothstep(aa, -aa, dO)); }
    vec2 w = a - vec2(s, 0.); float dW = abs(length(w) - s) - .0155 * uMouth.y; dW = max(dW, w.y - .2 * s); dW = min(dW, seg(a, vec2(0., 0.), vec2(0., s * .75)) - .0135 * uMouth.y);
    col = mix(col, ink * 1.5, front * smoothstep(aa, -aa, dW)); }
  return col;
}`,Ff=(n,e)=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+p1).replace("#include <begin_vertex>",`#include <begin_vertex>
deform();`).replace("#include <project_vertex>","vec4 mvPosition = viewMatrix * vec4(qW, 1.); gl_Position = projectionMatrix * mvPosition;").replace("#include <worldpos_vertex>","vec4 worldPosition = vec4(qW, 1.);")};function m1(n){let e=new Ct({roughness:1,metalness:1});return e.onBeforeCompile=t=>{Ff(t,n),t.vertexShader=t.vertexShader.replace("#include <project_vertex>","").replace("gl_Position = projectionMatrix * mvPosition;","gl_Position = projectionMatrix * mvPosition; transformedNormal = normalize((viewMatrix * vec4(nW, 0.)).xyz); vNormal = transformedNormal;"),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+f1).replace("#include <color_fragment>",`
        float isSkin = step(.5, vCol.a); vec2 uv = clamp(vLoc.xy / 2.8 + .5, .004, .996); uv.x *= .5; vec2 dx = dFdx(uv), dy = dFdy(uv);
        vec3 body = mix(textureGrad(uPaint, uv + vec2(.5, 0.), dx, dy).rgb, textureGrad(uPaint, uv, dx, dy).rgb, smoothstep(-.12, .12, vLn.z + vLoc.z * .3));
        vec3 base = mix(pow(vCol.rgb, vec3(2.2)), body, isSkin);
        float lum = dot(base, vec3(.3, .59, .11)), stars = 0.;
        if (uGalaxy > .5 && isSkin > .5) { for (int i = 0; i < 2; i++) { float s = i == 0 ? 7. : 13.; vec2 g = vLoc.xy * s + float(i) * 3.7, id = floor(g); float h = hash(id); vec2 c = fract(g) - .5 - (vec2(hash(id + 3.), hash(id + 7.)) - .5) * .6; float tw = .55 + .45 * sin(uTime * (1.5 + h * 3.) + h * 40.); stars += step(.62, h) * tw * smoothstep(.17, .02, length(c) + abs(c.x * c.y) * 9.); } }
        if (uGold > .5) base = mix(vec3(1., .60, .12), vec3(1., .78, .3), lum) * (.55 + .5 * lum);
        if (uRainbow > .5) base = mix(hue(vLoc.y * .28 + vLoc.x * .2 + uTime * .22), vec3(1.), .28);
        if (isSkin > .5) base = face(base);
        diffuseColor.rgb = base * (1. - uDim);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(vMat.x, .07, isSkin * gEye); if (uGold > .5) roughnessFactor = mix(.24, .07, gEye); if (uRainbow > .5) roughnessFactor = .16;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vMat.y > .5 ? (vMat.y - .5) * 2. : 0.; if (uGold > .5) metalnessFactor = .92 * (1. - gEye);").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (gDome > 0.) normal = normalize(normal + vec3(gDir.x, gDir.y, 0.) * .38 * gDome);`).replace("#include <emissivemap_fragment>",`float glow = vMat.y < .5 ? vMat.y * 2. : 0.; vec3 V0 = normalize(vViewPosition); float fr = pow(1. - max(dot(normalize(vNormal), V0), 0.), 2.6);
        totalEmissiveRadiance += diffuseColor.rgb * (glow * .9 + uGlow) + stars * vec3(.95, .85, 1.) * .9 + vec3(uHit) * .55;
        totalEmissiveRadiance += (diffuseColor.rgb * .55 + .045) * fr * isSkin * (1. - gEye) * (1. - uGold);
        if (uRainbow > .5) totalEmissiveRadiance += diffuseColor.rgb * .16 + hue(fr * 1.4 + uTime * .3) * fr * .5;`).replace("#include <aomap_fragment>",`float occ = 0.; for (int i = 0; i < 8; i++) { float gap = max(uPl[i].z - dot(vQ.xy, uPl[i].xy), 0.); occ += uPl[i].w * exp(-gap / (.2 * uR)) * max(0., dot(vNw.xy, uPl[i].xy)); }
        float ao = vMat.w * vMat.w; ao *= 1. / (1. + occ * 1.7); vec3 aoc = mix(diffuseColor.rgb * ao + ao * (1. - diffuseColor.rgb), vec3(1.), ao); aoc = mix(vec3(ao), aoc, .5);
        reflectedLight.indirectDiffuse *= aoc; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(vec3(1.), aoc, .65); reflectedLight.directSpecular *= ao;`)},e.customProgramCacheKey=()=>"cat",e}function g1(n){let e=new va({depthPacking:Op});return e.onBeforeCompile=t=>Ff(t,n),e.customProgramCacheKey=()=>"catdepth",e}var El=(n,e,t)=>n<e?e:n>t?t:n,Nf=1e5,Ds=n=>Na[n][0],Us=class{constructor(){let e=t=>({value:t});this.u={uC:e(new A),uSq:e(new A(1,1,1)),uR:e(1),uTime:e(0),uJelly:e(0),uLag:e(new oe),uPl:e(Array.from({length:8},()=>new et(0,0,Nf,0))),uPaint:e(null),uGold:e(0),uRainbow:e(0),uGalaxy:e(0),uGlow:e(0),uDim:e(0),uHit:e(0),uEyePos:e(new et),uEye:e(new et(1,0,0,0)),uBrow:e(new et),uMouth:e(new et),uLook:e(new oe),uIris:e(new Re),uBlush:e(new Re)},this.mesh=new Le(Na.paw[0],m1(this.u)),this.mesh.customDepthMaterial=g1(this.u),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.reset("paw",1)}reset(e,t,{gold:i=!1,rainbow:r=!1,hi:s=e%10>5}={}){let a=this.u,o=Qh[e]||Qh[0];return this.tier=e,this.r=t,this.mesh.geometry=Na[e][s?0:1],this.mesh.scale.setScalar(t),a.uR.value=t,a.uPaint.value=eu[e]||eu.find(c=>c),a.uGalaxy.value=e===9&&!i&&!r?1:0,a.uGold.value=+i,a.uRainbow.value=+r,a.uGlow.value=a.uDim.value=a.uHit.value=0,a.uEyePos.value.set(...o.eye,0),a.uMouth.value.set(o.mouth[0],o.mouth[1],0,0),a.uIris.value.set(o.iris),a.uBlush.value.set(o.blush),this.brow=o.brow||[0,0],this.lid=o.lid||0,this.x=this.y=this.z=this.a=this.yaw=this.pitch=0,this.sx=this.sy=this.tx=this.ty=1,this.vx=this.vy=0,this.lx=this.ly=this.lvx=this.lvy=0,this.jelly=0,this.hit=0,this.lookX=this.lookY=0,this.toX=this.toY=0,this.blink=1+Math.random()*4,this.mouth=0,this.mood="ok",this.moodT=0,this.phase=Math.random()*6.28,this.clear(),this}clear(){this.np=0;for(let e of this.u.uPl.value)e.set(0,0,Nf,0)}press(e,t,i,r=1){this.np<8&&this.u.uPl.value[this.np++].set(e,t,i,r)}feel(e,t){this.mood=e,this.moodT=t}kick(e,t,i=0){this.vx+=e,this.vy+=t,this.jelly=Math.max(this.jelly,i)}animate(e,t,i=0,r=0){let s=Math.max(1,Math.ceil(e/.009)),a=e/s;for(let x=0;x<s;x++)this.vx+=((this.tx-this.sx)*420-this.vx*13)*a,this.vy+=((this.ty-this.sy)*420-this.vy*13)*a,this.sx+=this.vx*a,this.sy+=this.vy*a,this.lvx+=((i-this.lx)*260-this.lvx*9)*a,this.lvy+=((r-this.ly)*260-this.lvy*9)*a,this.lx+=this.lvx*a,this.ly+=this.lvy*a;this.sx=El(this.sx,.55,1.6),this.sy=El(this.sy,.55,1.6),this.lx=El(this.lx,-.4,.4),this.ly=El(this.ly,-.4,.4),this.jelly*=Math.exp(-e*7),this.hit*=Math.exp(-e*12),this.blink-=e,this.blink<-.14&&(this.blink=1.6+Math.random()*4.5),this.moodT>0&&(this.moodT-=e)<=0&&(this.mood="ok");let o=1-Math.exp(-e*12);this.lookX+=(this.toX-this.lookX)*o,this.lookY+=(this.toY-this.lookY)*o;let c=this.u,h=this.mood,l=h==="scared",p=h==="wow",d=Math.sin(t*2.1+this.phase)*.012,u=h==="joy"?.75:p?.95:l?.45:0;this.mouth+=(u-this.mouth)*o,c.uEye.value.set(this.blink<0?Math.abs(this.blink+.07)/.07:1,h==="joy"?1:0,h==="squeeze"?1:0,l||p?1:0),c.uBrow.value.set(l?-.45:this.brow[0],l&&!this.brow[1]?.02:this.brow[1],h==="ok"?this.lid:0,l?.25:0),c.uMouth.value.z=this.mouth,c.uLook.value.set(this.lookX,this.lookY),c.uTime.value=t,c.uJelly.value=this.jelly,c.uHit.value=this.hit,c.uLag.value.set(this.lx,this.ly);let f=this.sx-d,v=this.sy+d;c.uSq.value.set(f,v,1/Math.sqrt(Math.max(.3,f*v)));let g=this.mesh;g.position.set(this.x,this.y,this.z),c.uC.value.copy(g.position),g.rotation.set(this.pitch-this.lookY*.16,this.yaw+this.lookX*.2,this.a,"ZYX"),g.scale.setScalar(this.r),c.uR.value=this.r}};Ne.tonemapping_pars_fragment=Ne.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
vec3 CustomToneMapping( vec3 color ) {
  color *= toneMappingExposure;
  float x = min(color.r, min(color.g, color.b)), off = x < .08 ? x - 6.25 * x * x : .04; color -= off;
  float peak = max(color.r, max(color.g, color.b)); const float st = .76; if (peak < st) return color;
  float d = 1. - st, np = 1. - d * d / (peak + d - st); color *= np / peak;
  return mix(vec3(np), color, 1. / (.15 * (peak - np) + 1.));
}`);function Al(n,e={}){let t=new ya({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance",...e});return t.outputColorSpace=yt,t.toneMapping=zh,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Fh,t}function Oa(n,e=!1){let t=new Zi,i=new Ti(1,1,1),r=(c,h,l,p,d,u,f,v)=>{let g=new Le(i,new ri({color:new Re(c).multiplyScalar(h)}));g.position.set(l,p,d),g.scale.set(u,f,v),g.lookAt(0,0,0),t.add(g)},s=new Le(new Ft(30,32,16),new Wt({side:Zt,uniforms:{a:{value:new Re(e?"#c9a6ff":"#fff1e2")},b:{value:new Re(e?"#5a2f9e":"#c9826a")}},vertexShader:"varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 a,b; varying float h; void main(){ gl_FragColor=vec4(mix(b,a,smoothstep(-.7,.7,h))*${e?".66":".72"},1.); }`}));t.add(s),r("#fffaf0",e?8:9,-7,9,9,7,4.5,.1),r(e?"#ff6ad5":"#ffe0bd",e?7:3.2,12,3,4,1.6,9,.1),r(e?"#5ad1ff":"#d9ecff",e?6:2.4,-12,1,-3,5,9,.1),r("#ffffff",2.2,2,13,-6,9,4,.1);let a=new vs(n),o=a.fromScene(t,.025).texture;return a.dispose(),o}var Ns=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};var v1=238,iu=(n,e,t)=>n<e?e:n>t?t:n,ot=112,Os=66,Ba=n=>new Re(n),Kt=(n,e,t,i=!0)=>{let r=document.createElement("canvas");r.width=n,r.height=e,t(r.getContext("2d"),n,e);let s=new xs(r);return i&&(s.colorSpace=yt),s.anisotropy=8,s},zf=(n,e,t,i="#d39a5d",r=3)=>{let s=Ns(r);n.fillStyle=i,n.fillRect(0,0,e,t);for(let a=0;a<e*t/130;a++){n.strokeStyle=s()<.5?`rgba(255,226,180,${s()*.22})`:`rgba(110,62,24,${s()*.18})`,n.lineWidth=.6+s(),n.beginPath();let o=s()*e,c=s()*t,h=s()*6.3,l=2+s()*9;n.moveTo(o,c),n.lineTo(o+Math.cos(h)*l,c+Math.sin(h)*l),n.stroke()}for(let a=0;a<t;a+=9)n.fillStyle="rgba(90,45,10,.035)",n.fillRect(0,a,e,4)},kf=(n,e,t,i,r=0)=>{n.save(),n.translate(e,t),n.rotate(r),n.beginPath(),n.ellipse(0,.16*i,.34*i,.27*i,0,0,6.3),n.fill();for(let[s,a]of[[-.4,-.1],[-.15,-.34],[.15,-.34],[.4,-.1]])n.beginPath(),n.ellipse(s*i,a*i,.125*i,.165*i,s*.6,0,6.3),n.fill();n.restore()},ru=(n,e,t,i,r=0)=>{n.save(),n.translate(e,t),n.rotate(r),n.beginPath(),n.roundRect(-.32*i,-.1*i,.64*i,.2*i,.05*i);for(let s of[-1,1])for(let a of[-1,1])n.moveTo(s*.34*i+.15*i,a*.11*i),n.arc(s*.34*i,a*.11*i,.15*i,0,6.3);n.fill(),n.restore()},y1=(n,e,t,i,r=0)=>{n.save(),n.translate(e,t),n.rotate(r),n.beginPath(),n.moveTo(0,0),n.arc(0,0,.44*i,-1.2,4.4),n.closePath(),n.fill(),n.restore()},Gf=(n,e,t,i,r=0)=>{n.save(),n.translate(e,t),n.rotate(r),n.beginPath(),n.moveTo(0,-.48*i),n.bezierCurveTo(.5*i,-.2*i,.36*i,.3*i,0,.36*i),n.bezierCurveTo(-.36*i,.3*i,-.5*i,-.2*i,0,-.48*i),n.rect(-.035*i,.3*i,.07*i,.2*i),n.fill(),n.restore()},x1=(n,e,t,i,r=0)=>{n.save(),n.translate(e,t),n.rotate(r),n.strokeStyle=n.fillStyle,n.lineWidth=.1*i,n.lineCap="round",n.beginPath();for(let s=0;s<6;s++)n.rotate(Math.PI/3),n.moveTo(0,0),n.lineTo(0,.44*i),n.moveTo(-.14*i,.4*i),n.lineTo(0,.26*i),n.lineTo(.14*i,.4*i);n.stroke(),n.restore()},nu=[{card:"#d39a5d",band:"#e8503f",stamp:"#a92b23",ink:"rgba(122,60,20,.5)",mark:kf,lining:["#2fa5a0","#3f97dc","#8b6be0","#d99a1c","#3aa877","#e2688c","#4f74dd","#5a86c9","#6a36b8"],home:"#2fa5a0",bump:"#ff7f9c"},{card:"#dcae72",band:"#2f7fd6",stamp:"#1b4f94",ink:"rgba(122,60,20,.42)",mark:ru,lining:["#e58a35","#4f9fe0","#a45fd0","#d9525f","#38a6c4","#c9782f","#4b6fd8","#c94f7f","#3a2f66"],home:"#e58a35",bump:"#4fc3e8",hydrant:1},{card:"#d9b27c",band:"#1f9d8a",stamp:"#0f6b60",ink:"rgba(30,96,70,.42)",mark:y1,lining:["#3fa9d6","#e0708f","#56b36a","#7d7be0","#e59a3c","#2f9fa8","#c767b8","#4c86d8","#2c6f8f"],home:"#3fa9d6",bump:"#ff9ac0"},{card:"#cf9660",band:"#b5562a",stamp:"#7a3215",ink:"rgba(104,54,16,.5)",mark:Gf,lining:["#7a9a3a","#d8893a","#a8586e","#3f8f7a","#c9653a","#8a6cc0","#5a8f4a","#c2853a","#6a4a80"],home:"#7a9a3a",bump:"#ff7a4a"},{card:"#cfd9e6",band:"#4a63c9",stamp:"#2b3f94",ink:"rgba(60,90,160,.4)",mark:x1,lining:["#5ab4e8","#8a86e8","#e07ea6","#4fb8b0","#6a9ae8","#b87ad8","#4a86d0","#5a6ad0","#3a3f90"],home:"#5ab4e8",bump:"#7fd4ff"}],Cl=class{constructor(e){this.r=Al(e),this.scene=new Zi,this.cam=new Ot(30,1,100,6e3),this.scene.environment=this.day=Oa(this.r),this.night=Oa(this.r,!0),this.key=new Mr("#ffedd6",2.5),this.key.position.set(-420,1150,900),this.key.target.position.set(0,200,0),this.key.castShadow=!0;let t=this.key.shadow;t.mapSize.set(1536,1536),Object.assign(t.camera,{left:-380,right:380,top:560,bottom:-420,near:200,far:2600}),t.normalBias=2.2,t.bias=-6e-4,t.radius=5,this.scene.add(this.key,this.key.target),this.party=[0,1].map(()=>{let i=new dl("#fff",0,640,0);return this.scene.add(i),i}),this.world=new Ht,this.scene.add(this.world),this.shakeT=0,this.shakeK=0,this.zoom=0,this.zoomV=0,this.px=0,this.tilt=0,this.tiltV=0,this.dark=0,this.fever=0,this.push=0,this.W=208,this.H=522,this.level=null,this.cx=0,this.rise=0,this.out=0,this.world2=0,this.look=nu[0],this.backdrop(),this.table(),this.box(),this.veil=new Le(new bt(4e3,4e3),new ri({color:"#3a1030",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})),this.veil.position.z=150,this.veil.renderOrder=10,this.scene.add(this.veil),this.veil2=new Le(new bt(6e3,4e3).rotateX(-Math.PI/2).translate(0,-Os+.5,2150),this.veil.material),this.veil2.renderOrder=10,this.scene.add(this.veil2),this.veilK=0,this.rays=new Le(new bt(1,1),new Wt({transparent:!0,depthWrite:!1,blending:fl,uniforms:{a:{value:0},t:{value:0},c:{value:Ba("#ffcf5a")}},vertexShader:"varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,t; uniform vec3 c; varying vec2 v; void main(){ float r=length(v),w=atan(v.y,v.x); float m=smoothstep(-.15,.35,sin(w*9.+t*.7))*.55+smoothstep(.55,0.,r)*.7; gl_FragColor=vec4(c*m*smoothstep(1.,.1,r)*a,1.); }"})),this.rays.position.z=155,this.rays.renderOrder=11,this.rays.visible=!1,this.scene.add(this.rays),this.rayK=0}backdrop(){let e=[0,1,2,3,4].map(t=>{let i=new Zi,r=Ns(11),s=(l,p=0)=>new Ct({color:l,roughness:.7,emissive:l,emissiveIntensity:p}),a=(l,p,d,u,f=0)=>{let v=new Le(l,p);return v.position.set(d,u,f),i.add(v),v},o=(l,p,d)=>new Ti(l,p,d);i.environment=this.day,i.add(new hl("#fff2dd","#a04a3a",1.1));let c=new Mr("#ffe3b0",2.2);if(c.position.set(-4,6,8),i.add(c),t===1){let l=(d,u,f,v,g,x=.12)=>a(new Ft(v,26,18),s(g,x),d,u,f),p=(d,u,f,v)=>d.scale.set(u,f,v);a(o(40,40,.2),s("#8fd6ff",.55),0,0,-6);for(let[d,u,f]of[[-4.6,6.6,1],[3.6,7.6,1.2],[.2,4.7,.7]])for(let[v,g,x]of[[-1,0,.7],[0,.25,1],[1,0,.75]])p(l(d+v*f,u+g,-5,x*f,"#ffffff",.5),1.2,.8,.3);p(l(-5,-3.6,-4.5,6,"#8fd062",.25),1.3,.75,.1),p(l(5.5,-4,-4.3,6,"#79c255",.22),1.3,.85,.1);for(let[d,u,f]of[[-5.6,1.5,1.3],[5.7,2.2,1.6],[2.9,.7,.8]]){a(new wt(.2*f,.28*f,2.6*f,12),s("#9a5a34"),d,u-1.8*f,-3.4);for(let[v,g,x]of[[-.7,0,.9],[.7,.1,.9],[0,.8,1.1]])l(d+v*f,u+g*f,-3.4,x*f,"#4fae4c")}a(o(40,.3,.3),s("#fff6e6",.15),0,-1.6,-2.2),a(o(40,.3,.3),s("#fff6e6",.15),0,-3,-2.2);for(let d=-9;d<10;d++)a(o(.55,3.2,.3),s("#fffaf0",.18),d*.95,-2.4,-2);a(o(3.1,2.6,1.5),s("#e8503f"),-4.1,-3.2,-.8);{let d=a(new wt(2.2,2.2,1.9,3,1),s("#ffd05c"),-4.1,-1.25,-.8);d.rotation.set(Math.PI/2,Math.PI,0),d.scale.y=.9}a(new wt(.75,.75,.3,28),s("#6b2430"),-4.1,-3.5,.1).rotation.x=Math.PI/2,a(o(40,6,.5),s("#86cf55",.1),0,-7.4,-1);for(let d=0;d<26;d++)l(r()*14-7,-4.6-r()*1.4,-.5,.16+r()*.14,["#ff7fa0","#ffd23a","#ffffff","#c58bff"][d%4],.3);return i}if(t>1){let l=(u,f,v,g,x,y=.12,m=1,_=1,M=1)=>{let b=a(new Ft(g,26,18),s(x,y),u,f,v);return b.scale.set(m,_,M),b},p=(u,f,v,g,x,y,m=.1)=>a(new Ms(g,x,18),s(y,m),u,f,v),d=(u,f,v,g,x,y,m=.05)=>a(new wt(g*.8,g,x,14),s(y,m),u,f,v);if(t===2){a(o(40,40,.2),s("#a8e8f0",.6),0,0,-6),l(3.4,6.2,-5,1.5,"#fff2b0",.9,1,1,.2);for(let[u,f]of[[-4.4,6.4],[-1.2,7.6]])for(let[v,g]of[[-1,.7],[0,1],[1,.75]])l(u+v,f,-5,g,"#ffffff",.5,1.2,.7,.3);l(-5,-1.2,-4.6,5,"#7cc88a",.25,1.3,.7,.1),l(5,-1.8,-4.4,5.2,"#5fb67a",.22,1.3,.8,.1),a(o(40,9,.5),s("#4fc0cf",.3),0,-5.4,-3);for(let u=0;u<14;u++)a(o(1.4+r()*2,.1,.1),s("#c8f4f4",.5),r()*14-7,-1.6-r()*5,-2.5);for(let u=0;u<12;u++){let f=r()*13-6.5,v=-2.2-r()*5.4;l(f,v,-2,.9,"#4fae5a",.15,1.2,.3,.3),u%3===0&&(l(f,v+.35,-1.7,.42,"#ff8fb8",.35),l(f,v+.55,-1.5,.2,"#ffe28a",.4))}for(let u of[-1,1])for(let f=0;f<6;f++){let v=u*(4.6+r()*2.2),g=5+r()*4;d(v,-6+g/2,-1.2,.1,g,"#5a9a48",.15),l(v,-6+g,-1.2,.3,"#8a5230",.1,.8,2.4,.8)}a(o(40,3.4,1),s("#b98050"),0,-9,.4)}else if(t===3){a(o(40,40,.2),s("#ffcf8a",.6),0,0,-6),l(-1.5,3.4,-5.6,2.1,"#fff4c0",1,1,1,.1);for(let[u,f,v,g]of[[-5,1.6,4,"#e8934a"],[0,.2,4.2,"#d97b3a"],[5,1.8,4,"#e2a44a"]])l(u,f,-5,v,g,.28,1.2,1,.1);for(let[u,f,v]of[[-5.6,1.5,"#d8582f"],[5.4,1.7,"#c9742a"],[-3.1,.9,"#e8b03a"],[3,1,"#d8602f"]]){d(u,-2.4+f,-2.6,.36*f,9*f,"#6a3f2a");for(let[g,x,y]of[[-1,4.2,1.2],[1,4.4,1.2],[0,5.6,1.5],[0,3.6,1.1]])l(u+g*f,-2.4+x*f,-2.4,y*f,v,.18)}a(o(40,7,.6),s("#8a7a34",.1),0,-7.4,-1.4);for(let u=0;u<30;u++)l(r()*14-7,-4.4-r()*3,-.8,.2+r()*.16,["#e8602f","#ffc23a","#b8442f"][u%3],.25,1.4,.5,.6);for(let[u,f,v]of[[-4.6,-4.4,1],[4.4,-4.9,1.3],[2.7,-4.1,.7]]){d(u,f,0,.3*v,1.5*v,"#fff2dc",.15),l(u,f+.8*v,0,.95*v,"#e8402f",.15,1,.62,1);for(let[g,x]of[[-.4,.3],[.35,.35],[0,.1]])l(u+g*v,f+(.8+x)*v,.75*v,.15*v,"#fff6e6",.3)}}else{a(o(40,40,.2),s("#3b58b8",.55),0,0,-6.4);for(let[u,f,v]of[[6.4,"#5affc8",.5],[5,"#8a7aff",.5],[7.8,"#58c8ff",.4]])for(let g=0;g<12;g++)l(-7+g*1.25,u+Math.sin(g*.8+u)*.8,-6,1,f,.55,.9,1.7,.1);for(let u=0;u<40;u++)l(r()*14-7,r()*8+1,-5.8,.06+r()*.06,"#ffffff",1.2);for(let[u,f,v,g]of[[-4.6,4.2,8.5,"#8fb0ea"],[1,4.6,7,"#a8c4f2"],[5.6,4,9,"#86a6e4"]])p(u,-1.6+v*.1,-4.6,f,v,g,.25).scale.z=.1,p(u,-1.6+v*.43,-4.4,f*.36,v*.36,"#ffffff",.5).scale.z=.1;for(let[u,f]of[[-5.8,1.2],[5.6,1.4],[3.7,.9]])for(let v=0;v<3;v++)p(u,-3+v*1.25*f,-2.4,(1.5-v*.35)*f,1.8*f,"#3f8f88",.1),p(u,-2.72+v*1.25*f,-2.3,(1.2-v*.3)*f,1.1*f,"#f2f8ff",.3);l(-3.2,-4,-1.6,2.5,"#eaf4ff",.3),l(-2.9,-4.4,.2,1.05,"#5a78c8",.1),a(o(40,6,2),s("#eef6ff",.35),0,-8,-.6);for(let u=0;u<9;u++)l(r()*14-7,-5.1,-.2,.8+r(),"#f6faff",.35,1.6,.5,.6)}return i}a(o(40,40,.2),s("#ef8f78"),0,0,-2),a(o(40,5,.5),s("#b9503f"),0,-6.4,-1.8),a(o(40,.22,.8),s("#ffd9b0"),0,-3.85,-1.6),a(o(4.4,6.2,.3),s("#fff4e2",.1),-3.9,2.6,-1.8),a(o(3.7,5.5,.35),s("#bfe9ff",.85),-3.9,2.6,-1.75),a(new Ft(1.4,20,14),s("#7fcf7a",.35),-4.6,.7,-1.7).scale.z=.1,a(new Ft(1.1,20,14),s("#a5de86",.35),-2.9,.45,-1.7).scale.z=.1,a(o(.16,5.6,.45),s("#fff4e2",.1),-3.9,2.6,-1.7),a(o(3.8,.16,.45),s("#fff4e2",.1),-3.9,3.1,-1.7);let h=["#2f9e98","#ffd05c","#fff2de","#7a5bd0","#ff6b5e","#4aa3d8"];for(let[l,p,d]of[[3.4,4.6,5],[3.6,1.9,4.6],[3.4,-.8,5]]){a(o(d,.22,1.1),s("#8a4a2c"),l,p,-1.2);let u=l-d/2+.5;for(;u<l+d/2-.3;){let f=r(),v=h[r()*6|0];if(f<.4)a(new wt(.3,.26,.6,20),s(v),u,p+.42,-1),u+=.85;else if(f<.62){for(let g=0;g<3;g++){let x=.9+r()*.5;a(o(.22,x,.7),s(h[r()*6|0]),u,p+.11+x/2,-1.1),u+=.25}u+=.3}else f<.85?(a(new wt(.3,.22,.45,20),s("#fff2de"),u,p+.34,-1),a(new Ft(.5,18,12),s("#5fb56b"),u,p+.95,-1),u+=1.1):(a(new wt(.27,.27,.9,20),s("#ffe2a8",.15),u,p+.56,-1),u+=.75)}}for(let[l,p]of[[-1.3,6.2],[1,7],[5.6,6.9]])a(new wt(.03,.03,6),s("#5a2f28"),l,p+3.2,.4),a(new Ms(.85,.8,28,1,!0),new Ct({color:"#2f9e98",side:Ra,roughness:.5}),l,p+.2,.4),a(new Ft(.4,20,14),new ri({color:Ba("#ffe9b0").multiplyScalar(2.2)}),l,p-.12,.4);return i});this.bgs=e.map(t=>{let i=new gs(-7,7,9.5,-9.5,.1,50);i.position.z=20;let r={type:yr,samples:0},s=new wi(560,760,r),a=new wi(560,760,r),o=this.r;o.setRenderTarget(s),o.render(t,i);let c=new Le(new bt(2,2),new Wt({uniforms:{t:{value:null},d:{value:new oe}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 c=vec3(0.); float w=0.; for(float i=-10.;i<=10.;i++){ float g=exp(-i*i/42.); vec3 s=texture2D(t,clamp(v+d*i,.002,.998)).rgb; g*=1.+dot(s,vec3(.33))*.8; c+=s*g; w+=g; } gl_FragColor=vec4(c/w,1.); }",depthTest:!1})),h=new Zi;h.add(c),c.frustumCulled=!1;for(let l of[1,1.5])for(let[p,d]of[[1,0],[.5,.866],[-.5,.866]])c.material.uniforms.t.value=s.texture,c.material.uniforms.d.value.set(p*l/560,d*l/760),o.setRenderTarget(a),o.render(h,i),[s,a]=[a,s];return o.setRenderTarget(null),a.dispose(),s.texture}),this.bg=new Le(new bt(1,1),new Wt({uniforms:{t:{value:this.bgs[0]},tint:{value:Ba("#ffffff")},f:{value:0},time:{value:0}},depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform vec3 tint; uniform float f,time; varying vec2 v; void main(){ vec3 c=texture2D(t,v).rgb; float l=dot(c,vec3(.3,.5,.2)); vec3 n=mix(vec3(.10,.02,.32),vec3(.62,.12,.72),l*.9);
        vec2 p=v*vec2(7.,9.5); float s=0.; vec3 dc=vec3(0.); for(int i=0;i<9;i++){ float k=float(i); vec2 q=vec2(3.5+3.6*sin(time*.5+k*2.1),4.75+4.6*cos(time*.37+k*1.7)); float d=smoothstep(1.15,.75,length(p-q)); dc+=d*(.5+.5*cos(6.28*(k*.13+vec3(0.,.33,.67))))*.62; }
        c=mix(c*tint,n+dc,f); gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`.replace("gl_FragColor=vec4(c,1.); #include",`gl_FragColor=vec4(c,1.);
 #include`)})),this.bg.position.z=-760,this.bg.renderOrder=-10,this.scene.add(this.bg)}table(){let e=Kt(1024,512,(s,a,o)=>{let c=Ns(5);for(let h=0;h<4;h++){let l=h*o/4;s.fillStyle=["#c9713f","#d27c48","#bf683a","#cd7643"][h],s.fillRect(0,l,a,o/4);for(let p=0;p<46;p++){s.strokeStyle=`rgba(${c()<.5?"110,42,18":"255,190,130"},${.05+c()*.13})`,s.lineWidth=1+c()*2.5;let d=l+c()*o/4;s.beginPath(),s.moveTo(0,d),s.bezierCurveTo(a*.3,d+c()*14-7,a*.6,d+c()*14-7,a,d),s.stroke()}s.fillStyle="rgba(80,25,10,.55)",s.fillRect(0,l,a,3),s.fillStyle="rgba(255,205,150,.35)",s.fillRect(0,l+3,a,2)}});e.wrapS=e.wrapT=Si,e.repeat.set(2.6,2.2);let t=Kt(1024,1024,(s,a,o)=>{let c=Ns(8);s.fillStyle="#6fbe45",s.fillRect(0,0,a,o);for(let h=0;h<5;h++)s.fillStyle="rgba(160,226,96,.28)",s.fillRect(0,h*o/5,a,o/10);for(let h=0;h<9e3;h++){let l=c()*a,p=c()*o,d=7+c()*12;s.strokeStyle=c()<.5?`rgba(44,120,38,${.12+c()*.28})`:`rgba(196,240,120,${.12+c()*.28})`,s.lineWidth=1+c()*1.6,s.beginPath(),s.moveTo(l,p),s.lineTo(l+c()*8-4,p-d),s.stroke()}});t.wrapS=t.wrapT=Si,t.repeat.set(6,2.4);let i=(s,a,o,c,h,l,p)=>{let d=Kt(1024,1024,(u,f,v)=>{let g=Ns(a);u.fillStyle=s,u.fillRect(0,0,f,v);for(let x=0;x<c;x++){u.fillStyle=u.strokeStyle=o[g()*o.length|0],u.globalAlpha=.12+g()*.4;let y=g()*f,m=g()*v,_=h+g()*l;p?(u.beginPath(),u.ellipse(y,m,_,_*.55,g()*3,0,6.3),u.fill()):Gf(u,y,m,_*2.4,g()*6.3)}u.globalAlpha=1});return d.wrapS=d.wrapT=Si,d.repeat.set(6,2.4),d},r=e.clone();r.repeat.set(4,3),r.needsUpdate=!0,this.grounds=[e,t,r,i("#a8743a",21,["#e8702f","#ffc04a","#c04a2a","#8a5a2a","#d89a3a"],1500,7,9),i("#eaf3ff",31,["#ffffff","#c8dcf6","#d8e8ff"],1300,6,26,1)],this.wood=new Le(new bt(5200,4500),new Ct({map:e,roughness:.42}));{let s=this.wood.geometry.attributes.uv;for(let a=0;a<s.count;a++)s.setY(a,s.getY(a)*3-2);for(let a of this.grounds)a.wrapS=a.wrapT=Si}this.wood.rotation.x=-Math.PI/2,this.wood.position.set(0,-Os,1830),this.wood.receiveShadow=!0,this.scene.add(this.wood)}kit(){let e=a=>new Ct({roughness:.85,...a}),t=Kt(512,512,(a,o,c)=>zf(a,o,c));t.wrapS=t.wrapT=Si;let i=Kt(1024,1280,(a,o,c)=>{let h=a.createLinearGradient(0,0,0,c);h.addColorStop(0,"#ffffff"),h.addColorStop(1,"#ccd8dc"),a.fillStyle=h,a.fillRect(0,0,o,c),a.fillStyle="rgba(255,255,255,.34)",a.globalCompositeOperation="source-over";for(let l=0;l<9;l++)for(let p=0;p<7;p++)a.fillStyle="rgba(0,20,40,.075)",kf(a,(p+(l%2?.5:0))*o/6,(l+.4)*c/8,62,(p*7+l*3)%5*.16-.32)});i.wrapS=Si;let r=(a,o,c)=>{let h="rgba(12,16,48,",l=(p,d,u,f,v)=>{let g=a.createLinearGradient(p,d,u,f);g.addColorStop(0,h+v+")"),g.addColorStop(1,h+"0)"),a.fillStyle=g,a.fillRect(0,0,o,c)};l(0,0,o*.3,0,.42),l(o,0,o*.7,0,.42),l(0,c,0,c*.72,.52)},s={std:e,card:t,lining:i,shade:e({map:i,roughness:.8}),side:e({color:"#cfd8dc",roughness:.8}),floor:e({color:"#c4ced4",roughness:.7}),ao:new ri({map:Kt(256,256,r),transparent:!0,depthWrite:!1,toneMapped:!1}),edge:e({color:"#e9bd86",roughness:.9}),front:e({}),inner:e({color:"#efc894"}),flap:e({map:t})};this.tints=[s.shade,s.side,s.floor];for(let a of this.tints)a.userData.c=a.color.clone();return s}setBox(e,{cush:t=!0,strip:i=null,lining:r=null,game:s=null}={}){this.W=e,this.H=s?.H||522,this.level=s,this.stripRow=i||this.homeStrip,this.box(),this.cush.visible=t,this.tint=Ba(r===null?this.look.home:this.look.lining[r%this.look.lining.length]).toArray()}box(){let e=this.W,t=this.level,i=this.K||=this.kit(),{std:r}=i,s=t?.tanks||[{x:0,y:0,w:e,h:this.H}],a=!!t?.multi;this.boxG&&(this.world.remove(this.boxG),this.boxG.traverse(m=>{m.geometry?.dispose(),m.userData.own&&(m.material.map?.dispose(),m.material.dispose())}),this.prints?.forEach(m=>m.dispose()));let o=this.boxG=new Ht,c=(m,_,M,b,w,L={})=>{let I=new Le(m,_);return I.position.set(M,b,w),I.receiveShadow=!0,Object.assign(I,L),o.add(I),I};this.world.add(o),this.prints=[],this.flaps=[];let h=s.reduce((m,_)=>_.w>m.w?_:m,s[0]);this.home=h;for(let m of s){let _=m.w,M=m.h,b=m.hl||M,w=m.hr||M,L=Os+(m.y||0),I=this.boxG,D=(S,F,Q,U,Y,O)=>{let N=new Le(S,F);return N.position.set(m.x+Q,(m.y||0)+U,Y),N.receiveShadow=!0,Object.assign(N,O),I.add(N),N},z=new bt(_*2+(a?34:0),M),R=z.attributes.uv;for(let S=0;S<R.count;S++)R.setXY(S,.5+(R.getX(S)-.5)*_/208,1+(R.getY(S)-1)*M/522);D(z,i.shade,0,M/2,-ot),D(new bt(_*2,M),i.ao,0,M/2,-ot+.5,{receiveShadow:!1});for(let S of[-1,1]){let F=S<0?b:w;a?D(new Ti(17,F,ot*2),[i.side,i.side,i.inner,i.side,i.side,i.side],S*(_+8.5),F/2,0,{castShadow:!0}):D(new bt(ot*2,F),i.side,S*_,F/2,0).rotation.y=-S*Math.PI/2}D(new bt(_*2,ot*2),i.floor,0,0,0).rotation.x=-Math.PI/2;let P=_+17,B=26,Z=new _r;Z.moveTo(-P,-L+10),Z.quadraticCurveTo(-P,-L,-P+10,-L),Z.lineTo(P-10,-L),Z.quadraticCurveTo(P,-L,P,-L+10),Z.lineTo(P,w),Z.lineTo(_-1,w),Z.lineTo(_-1,B),Z.quadraticCurveTo(_-1,0,_-1-B,0),Z.lineTo(-_+1+B,0),Z.quadraticCurveTo(-_+1,0,-_+1,B),Z.lineTo(-_+1,b),Z.lineTo(-P,b);let de=new Ss(Z,{depth:7,bevelEnabled:!0,bevelSize:1.6,bevelThickness:1.6,bevelSegments:2,curveSegments:10}),K=P*2,X=M+L,ie=Math.min(2.28,4e3/X,2800/K),V=de.attributes.uv;for(let S=0;S<V.count;S++)V.setXY(S,(V.getX(S)+P)/K,(V.getY(S)+L)/X);let $=Kt(Math.round(K*ie),Math.round(X*ie),(S,F,Q)=>this.printFront(S,F,Q,K,X,m,m===h)),ue=r({map:$});this.prints.push($),D(de,[ue,i.edge],0,0,ot);let E=(S,F,Q,U,Y,O,N)=>{let H=new Ht;H.position.set(m.x+Q,(m.y||0)+U,Y),H.rotation.y=O;let ne=new Le(new Ti(S,F,5),[0,1,2,3,4,5].map(T=>T>3?i.flap:i.inner));ne.position.y=F/2,ne.receiveShadow=!0;let te=new Ht;return te.rotation.x=N,te.add(ne),H.add(te),o.add(H),this.flaps.push({g:te,rest:N,a:N,v:0,d:Math.sign(N)||1}),H};(!a||m===s[s.length-1]&&w===M)&&E(ot*2,62,_+8,M,0,Math.PI/2,.32),(!a||m===s[0]&&b===M)&&E(ot*2,62,-_-8,M,0,-Math.PI/2,.32),E(_*2,74,0,M,-ot-4,0,-.22)}this.pieces(c);let l=[];for(let m=0;m<=22;m++){let _=at.half*1.02*m/22;l.push(new oe(_,Math.max(1,at.y+Math.sqrt(Math.max(0,at.R**2-_*_)))))}l.push(new oe(at.half*1.05,0)),this.cush=new Ht;let p=i.cm||=r({map:Kt(256,256,(m,_,M)=>{m.fillStyle="#ff7f9c",m.fillRect(0,0,_,M),m.fillStyle="#ff9fb5";for(let b=0;b<8;b++)m.fillRect(b*32,0,16,M)}),roughness:.6}),d=new Le(new bs(l.reverse(),48),p),u=new Le(new wn(at.half*1,6.5,14,56),i.ring||=r({color:"#fff0dd",roughness:.6})),f=new Le(new Ft(6,20,12),i.btn||=r({color:"#ffd05c",roughness:.3}));u.rotation.x=Math.PI/2,u.position.y=4,f.position.y=at.h,f.scale.y=.5;for(let m of[d,u,f])m.receiveShadow=m.castShadow=!0,this.cush.add(m);this.cush.scale.z=1.25,o.add(this.cush),this.cq=0,this.cv=0;let[v,g]=a?t.span:[-e,e],x=Math.max(3,Math.round((g-v)/27.4));this.line=new ys(new Ma(1.9,13,4,10).rotateZ(Math.PI/2),i.line||=new ri({color:"#ffffff",transparent:!0,opacity:.5}),x);let y=new Be;for(let m=0;m<x;m++)this.line.setMatrixAt(m,y.makeTranslation((v+g)/2+(m-(x-1)/2)*(g-v)/x,0,-ot+3));this.line.frustumCulled=!1,o.add(this.line),this.lights(a?s.find(m=>m.x-m.w<=t.span[0]+1&&m.x+m.w>=t.span[1]-60)||h:s[0]),this.badges=null,this.stripRow&&this.strip(this.stripRow)}pieces(e){let t=this.level,i=this.K,{std:r}=i,s=this.look;if(this.belts=[],this.moves=[],this.pads=[],this.doors=[],!t)return;let a=(l,p,d=ot-7,u=7)=>{u=Math.min(u,l*.9,p*.9);let f=new _r,v=2.5,g=l-v,x=p-v;return f.moveTo(-g+u,-x),f.lineTo(g-u,-x),f.quadraticCurveTo(g,-x,g,-x+u),f.lineTo(g,x-u),f.quadraticCurveTo(g,x,g-u,x),f.lineTo(-g+u,x),f.quadraticCurveTo(-g,x,-g,x-u),f.lineTo(-g,-x+u),f.quadraticCurveTo(-g,-x,-g+u,-x),new Ss(f,{depth:d*2-5,bevelEnabled:!0,bevelSize:v,bevelThickness:v,bevelSegments:3,curveSegments:8}).translate(0,0,-d+2.5)},o=(l,p,d={})=>i[l]||=r({color:p,roughness:.5,...d}),c={castShadow:!0},h=i.block||=r({map:i.card,roughness:.8});i.arrow||=(()=>{let l=Kt(128,64,p=>{p.fillStyle="#3c2440",p.fillRect(0,0,128,64),p.strokeStyle="#ffd23a",p.lineWidth=14,p.lineJoin=p.lineCap="round",p.beginPath(),p.moveTo(48,14),p.lineTo(78,32),p.lineTo(48,50),p.stroke()});return l.wrapS=Si,l})();for(let l of t.solids){if(l.hide)continue;if(l.gate){let u=e(a(l.hw,l.hh,ot-9,5),o("door","#ffc531",{roughness:.35}),l.x,l.y,0,c);this.moves.push([u,l]);continue}if(l.move){let u=e(a(l.hw-1,l.hh,ot-9),o("lift","#ff5a4f",{roughness:.35}),l.x,l.y,0,c);this.moves.push([u,l]);let f=e(new wt(15,15,1,24).translate(0,-.5,0),o("pole","#fff1d8",{metalness:.2,roughness:.3}),l.x,0,0,c),v=e(new wt(22,26,26,24),o("foot","#c93a42"),l.x,13,0,c);this.moves.push([f,l,1]);continue}let p=e(a(l.hw,l.hh),h,l.x,l.y,0,c),d=p.geometry.attributes.uv;for(let u=0;u<d.count;u++)d.setXY(u,d.getX(u)/260,d.getY(u)/260);if(l.hh>40&&l.hw>40){let u=Math.min(150,l.hh*1.15,l.hw*1.15),f=e(new bt(u,u),new Ct({map:Kt(256,256,v=>{v.fillStyle=s.ink,s.mark(v,128,128,210,.15)}),transparent:!0,roughness:.9}),l.x,l.y,ot-6.4);f.userData.own=1}if(l.belt){let u=Math.max(1,Math.round(l.hw/22)),f=i.arrow.clone();f.repeat.set(u*Math.sign(l.belt),1),f.needsUpdate=!0;let v=e(new bt(l.hw*2-14,17),new Ct({map:f,roughness:.6}),l.x,l.y+l.hh-10,ot-6);v.userData.own=1;let g=e(a(l.hw-3,4,ot-9,3),o("rubber","#3c2440"),l.x,l.y+l.hh-3,0);g.receiveShadow=!0;for(let x of[-1,1])e(new wt(9,9,ot*2-10,22).rotateX(Math.PI/2),o("roll","#ff5a4f"),l.x+x*(l.hw-9),l.y+l.hh-9,0);this.belts.push([f,Math.abs(l.belt)/(l.hw*2-14)*u])}}for(let l of t.bars){let p=l.bx-l.ax,d=l.by-l.ay,u=Math.hypot(p,d);e(a(u/2+l.r,l.r,ot-8,l.r),o("plank","#fff1d8"),(l.ax+l.bx)/2,(l.ay+l.by)/2,0,c).rotation.z=Math.atan2(d,p)}for(let l of t.posts)if(!this.hydrants(l)){let p=e(new Ft(l.r,40,28),r({color:s.bump,roughness:.28}),l.x,l.y,0,c),d=e(new wn(l.r*.8,l.r*.13,14,48),o("ring","#fff0dd"),l.x,l.y,l.r*.62);p.scale.z=Math.max(1,34/l.r),d.position.z*=p.scale.z}for(let l of t.beds){let p=new Ht;p.position.set(l.x,l.y,0),this.boxG.add(p);let d=(_,M,b,w,L)=>{let I=new Le(_,M);return I.position.set(b,w,L),I.receiveShadow=!0,p.add(I),I},u=i.quilt||=r({roughness:.75,map:(()=>{let _=Kt(256,256,(M,b)=>{for(let w=0;w<4;w++)for(let L=0;L<4;L++)M.fillStyle=(w+L)%2?"#ff8fb0":"#ffd0dc",M.fillRect(w*b/4,L*b/4,b/4,b/4)});return _.wrapS=_.wrapT=Si,_})()}),f=l.w,v=d(a(f,34,8,26),o("bedwood","#b9603a",{roughness:.4}),0,34,-ot+12);v.castShadow=!0;let g=d(a(f,7,ot-12,6),u,0,1,0),x=g.geometry.attributes.uv;for(let _=0;_<x.count;_++)x.setXY(_,x.getX(_)/90,x.getY(_)/90);let y=Math.max(1,Math.round(f/70));for(let _=0;_<y;_++)d(new Ft(1,28,18),o("pillow","#ffffff",{roughness:.9}),(_-(y-1)/2)*f*2/y,27,-ot+34).scale.set(Math.min(44,f*.82/y),19,13);let m=d(new bt(f*2,Math.min(170,l.h+40)).translate(0,Math.min(170,l.h+40)/2,0),new ri({map:i.beam||=Kt(8,128,(_,M,b)=>{let w=_.createLinearGradient(0,b,0,0);w.addColorStop(0,"rgba(255,236,150,.95)"),w.addColorStop(1,"rgba(255,236,150,0)"),_.fillStyle=w,_.fillRect(0,0,M,b)}),transparent:!0,depthWrite:!1,blending:fl,toneMapped:!1}),0,4,-ot+60);m.userData.own=1,m.receiveShadow=!1,this.pads.push(m)}for(let l of t.tubes){let p=new _s(l.pts.map(([v,g],x)=>new A(v,g,jh(l.at[x]/l.len)*(122+l.r))));p.arcLengthDivisions=300;let d=l.r+3,u=i.glass||=new Ct({color:"#d8f6ff",emissive:"#7fdcff",emissiveIntensity:.35,transparent:!0,opacity:.26,roughness:.12,metalness:0,depthWrite:!1,side:Ra}),f=e(new ws(p,70,d,26),u,0,0,0);f.renderOrder=4,f.receiveShadow=!1;for(let v of[0,.25,.5,.75,1]){let g=p.getPointAt(v),x=p.getTangentAt(v);e(new wn(d,v%1?4:7,14,48),o("hoop","#ff5a4f",{roughness:.3}),g.x,g.y,g.z,c).quaternion.setFromUnitVectors(new A(0,0,1),x)}}for(let l of t.gates){let p=l.y0+l.b.hh+44,d=l.x0,u=new Ht;u.position.set(d,p,ot+4),this.boxG.add(u);let f=new Le(new wt(36,36,9,48).rotateX(Math.PI/2),o("medal","#ffc531",{roughness:.35})),v=new Le(new Sa(30,48),new ri({map:Kt(128,128,g=>{g.fillStyle="#fff3dc",g.fillRect(0,0,128,128);let x=this.faces?.(l.tier);x&&g.drawImage(x,6,6,116,116)}),toneMapped:!1}));v.userData.own=1,v.position.z=5.2,f.castShadow=!0,u.add(f,v),this.doors.push([u,l])}}hydrants(e){return this.look.hydrant&&e.r>20}sync(e,t){for(let[i,r,s]of this.moves)s?(i.position.y=r.y-r.hh,i.scale.y=Math.max(1,r.y-r.hh)):i.position.set(r.x,r.y,0);for(let[i,r]of this.belts)i.offset.x=(i.offset.x-r*e)%1;for(let i of this.pads)i.material.opacity=.5+.3*Math.sin(t*3.4);for(let[i,r]of this.doors){let s=r.on?1:0;i.k=(i.k||0)+(s-(i.k||0))*(1-Math.exp(-e*7)),i.rotation.y=i.k*6.283,i.scale.setScalar(r.on?1+Math.sin(i.k*3.14)*.5:1+Math.sin(t*4)*.05)}}printFront(e,t,i,r,s,a,o){let c=this.look,h=Os+(a.y||0),l=a.y||0;zf(e,t,i,c.card);let p=t/r,d=u=>i-(u+Os)*i/s;e.fillStyle=c.band,e.fillRect(0,d(-6),t,i),e.fillStyle="#fff1d8",e.fillRect(0,d(-6),t,5),e.fillRect(0,d(-60),t,4),e.fillStyle=c.ink;for(let u of[0,1])for(let f=0;f<(s-h)/58;f++)c.mark(e,u?t-8.5*p:8.5*p,d(l+40+f*56),c.mark===ru?25:19,(f%2?.3:-.3)+(c.mark===ru?1.57:0));if(l>60){e.fillStyle=c.ink;let u=Math.min(l*.8,r*.6,130)*p;c.mark(e,t/2,d(l/2-6),u,.15)}l&&(e.fillStyle="#fff1d8",e.fillRect(0,d(l-8),t,4))}gapOf(e){return Math.min(e>7?42.5:52,((this.home?.w||this.W)*2+14)/e)}strip({icons:e,from:t=0}){let i=e.length,r=this.gapOf(i),s=Math.min(44,r*.95);this.stripFrom=t;let a=this.stripG=new Ht;if(a.half=i*r/2+8,a.position.x=a.home=this.home?.x||0,this.boxG.add(a),this.stripRow.path){let o=i*r+16,c=2.5,h=new Le(new bt(o,56),new ri({map:Kt(Math.round(o*c),140,l=>{l.fillStyle="#fff1d8";for(let p=0;p<i-1;p++){let d=(o/2+(p+.5-(i-1)/2)*r)*c,u=70,f=Math.min(5,r*.11)*c;l.beginPath(),l.moveTo(d-f*.6,u-f),l.lineTo(d+f*.8,u),l.lineTo(d-f*.6,u+f),l.fill()}l.fillStyle="#ffd23a",l.beginPath(),l.arc((o/2+(i-1)/2*r)*c,70,Math.min(24,r*.52)*c,0,7),l.fill()}),transparent:!0,toneMapped:!1,depthWrite:!1}));h.userData.own=1,h.position.set(0,-33,ot+10.5),h.renderOrder=2,a.add(h)}this.badges=e.map((o,c)=>{let h=d=>{let u=new Le(new bt(s,s),new ri({map:Kt(128,128,d),transparent:!0,toneMapped:!1,depthWrite:!1}));return u.userData.own=1,u.position.set((c-(i-1)/2)*r,-33,ot+11),u.renderOrder=3,a.add(u),u},l=h(d=>{d.drawImage(o,4,4,120,120),d.globalCompositeOperation="source-in",d.fillStyle=this.look.stamp,d.fillRect(0,0,128,128)}),p=h(d=>{d.shadowColor="rgba(40,10,30,.45)",d.shadowBlur=5,d.shadowOffsetY=3,d.drawImage(o,4,4,120,120)});return p.visible=!1,p.position.z+=.5,{off:l,on:p,k:0,v:0}})}badge(e,t=!0,i=!0){let r=this.badges?.[e-this.stripFrom];!r||r.on.visible===t||(r.on.visible=t,r.off.visible=!t,r.k=t&&i?1:0)}lights(e){let t=e.w,i=(e.y||0)+e.h,r=Math.max(4,Math.round(t/20.8)+1),s=this.dot||=Kt(128,128,h=>{let l=h.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.18,"rgba(255,255,255,.55)"),l.addColorStop(.5,"rgba(255,255,255,.12)"),l.addColorStop(1,"rgba(255,255,255,0)"),h.fillStyle=l,h.fillRect(0,0,128,128)}),a=h=>{let l=h/(r-1)*2-1,p=Math.abs(l*2.5)%1;return new A((e.x||0)+l*(t-8),i+14+l*l*34*Math.min(1,t/150)-Math.sin(p*Math.PI)*0,-ot+14)},o=[];for(let h=0;h<r;h++)if(o.push(a(h)),h<r-1){let l=a(h+.5);l.y-=6,o.push(l)}this.boxG.add(new Le(new ws(new _s(o),90,1.3,6),new Ct({color:"#28524a",roughness:.6}))),this.bulbs=[];let c=["#ff4d5e","#ffb02e","#4fdc7c","#38b6ff","#c06bff"];for(let h=0;h<r;h++){let l=a(h),p=Ba(c[h%5]),d=new Le(new Ft(6.6,18,14),new Ct({color:p,roughness:.12,emissive:p,emissiveIntensity:0})),u=new nl(new xa({map:s,color:p,blending:fl,transparent:!0,opacity:0,depthWrite:!1}));d.position.copy(l).y-=8,d.scale.y=1.25,u.position.copy(d.position),u.position.z+=9,u.scale.setScalar(80),u.userData.keep=1,this.boxG.add(d,u),this.bulbs.push({m:d,g:u,k:0,c:p,f:0})}}theme(e){this.look=nu[e]||nu[0],this.bg.material.uniforms.t.value=this.bgs[e],this.wood.material.map=this.grounds[e],this.wood.material.roughness=e&&e!==2?.9:.42}fit(e,t,i,r){this.w=e,this.h=t;let s=t-i-r,a=Math.tan(15*Math.PI/180),o=(c,h)=>{let l=1.07,p,d,u,f=h+118,v=h+134+(this.head||0);for(let g=0;g<6;g++){p=f-(f+Os)*l,d=v-p,u=Math.min(e/((c+24)*2*l),s/d);let x=t/u/2/a;l=x/(x-ot-9)}return{ppu:u,E:f,low:p,near:l,cy:v+(i+(s-d*u)*.5)/u-t/u/2}};this.A=o(Math.min(this.W,v1),this.level?.climb?522:this.H),this.B=o(this.W,this.H),this.big=this.B.ppu<this.A.ppu*.97,this.low=this.A.low,this.near=this.A.near,this.cam.aspect=e/t,this.r.setSize(e,t,!1),this.frame()}frame(){let{A:e,B:t,w:i,h:r}=this,s=this.out,a=s*s*(3-2*s),o=(x,y)=>x+(y-x)*a;this.ppu=1/o(1/e.ppu,1/t.ppu),this.cy=o(e.cy+this.rise,t.cy),this.E=o(e.E+this.rise,t.E),this.X0=this.cx*(1-a),this.half=i/this.ppu/2,this.dist=r/this.ppu/2/Math.tan(15*Math.PI/180);let c=this.stripG;if(c){let x=Math.max(0,this.half-c.half-14),y=Math.max(0,this.W-c.half-14);c.position.x=iu(iu(c.home,this.X0-x,this.X0+x),-y,y)}let h=r/this.ppu*(1+760/this.dist)*1.12,l=Math.max(i/this.ppu*(1+760/this.dist)*1.12,h*.737);this.bg.scale.set(l,Math.max(h,l/.737),1);let p=Math.max(0,(l-i/this.ppu*(1+760/this.dist))/2-30),d=Math.max(1,this.W-150);this.bg.position.set(this.X0-iu(this.X0/d,-1,1)*p*.8,this.cy-40,-760);let u=Math.max(1,.8/this.ppu,this.half/330),f=this.key.shadow.camera,v=380*u;Math.abs((f.right||0)-v)>1&&(f.left=-v,f.right=v,f.top=560*u,f.bottom=-420*u,f.updateProjectionMatrix());let g=this.cy-245;this.key.position.set(this.X0-420,1150+g,900),this.key.target.position.set(this.X0,200+g,0)}toScreen(e,t){return[this.w/2+(e-this.X0)*this.ppu,this.h/2-(t-this.cy)*this.ppu]}toWorld(e,t){return[this.X0+(e-this.w/2)/this.ppu,this.cy-(t-this.h/2)/this.ppu]}shake(e){this.shakeK=Math.min(1.6,Math.max(this.shakeK,e))}punch(e){this.zoomV+=e}lean(e){this.tiltV+=e}flapKick(e){for(let t of this.flaps)t.v+=e*t.d}update(e,t,i){let r=1-Math.exp(-e*5);this.px+=((i.lookX||0)*90-this.px)*r,this.shakeK*=Math.exp(-e*6.5),this.zoomV+=(-this.zoom*260-this.zoomV*20)*e,this.zoom+=this.zoomV*e,this.tiltV+=(-this.tilt*230-this.tiltV*9)*e,this.tilt+=this.tiltV*e,this.push+=((i.push||0)-this.push)*(1-Math.exp(-e*3.2));let s=this.shakeK*9,a=Math.sin(t*61)*s,o=Math.sin(t*53+1)*s,c=this.X0+this.px,h=this.E,l=this.cam,p=this.dist,d=1+this.zoom+this.push*.05;l.position.set(c,h,p),l.rotation.set(0,0,Math.sin(t*47)*this.shakeK*.006);let u=l.near=p*.3,f=l.far=p+2600,v=this.w/this.ppu/2/d,g=this.h/this.ppu/2/d,x=this.X0-c+a,y=this.cy-h+o+this.push*14,m=u/p;l.projectionMatrix.makePerspective((x-v)*m,(x+v)*m,(y+g)*m,(y-g)*m,u,f),l.projectionMatrixInverse.copy(l.projectionMatrix).invert(),this.world.rotation.z=this.tilt;let _=(p+ot)/p;this.line.position.y=h+((this.level?.LINE??460)-h)*_;let M=i.danger||0,b=this.line.material;b.color.setRGB(1,1-M*.85,1-M*.75),b.opacity=.42+M*(.35+.23*Math.sin(t*16)),this.line.visible=i.line,this.line.scale.y=1+M*.5,this.fever+=((i.fever?1:0)-this.fever)*(1-Math.exp(-e*4)),this.dark+=((i.dark||0)-this.dark)*(1-Math.exp(-e*6));let w=this.fever,L=this.bg.material.uniforms;L.f.value=w,L.time.value=t;let I=1-this.dark*.6,D=1-Math.exp(-e*7);this.th||=[1,1,1],this.bt||=[1,1,1];for(let P=0;P<3;P++)this.th[P]+=((this.tint?.[P]??1)-this.th[P])*D,this.bt[P]+=((this.bgTint?.[P]??1)-this.bt[P])*D;L.tint.value.setRGB(this.bt[0]*I,this.bt[1]*I,this.bt[2]*I);for(let P of this.tints)P.color.setRGB(P.userData.c.r*this.th[0],P.userData.c.g*this.th[1],P.userData.c.b*this.th[2]);this.veilK+=((i.veil||0)-this.veilK)*(1-Math.exp(-e*10)),this.veil.material.opacity=this.veilK,this.veil.visible=this.veilK>.01,this.veil2.visible=this.veil.visible,this.veil.position.set(this.X0,this.cy,150),this.rayK+=((i.rays?1:0)-this.rayK)*(1-Math.exp(-e*8)),this.rays.visible=this.rayK>.01;let z=this.rays.material.uniforms;z.a.value=this.rayK*.75,z.t.value=t,i.rays&&(this.rays.position.x=i.rays[0],this.rays.position.y=i.rays[1],this.rays.scale.setScalar(i.rays[2])),this.scene.environment=w>.5?this.night:this.day,this.party.forEach((P,B)=>{P.intensity=w*2.6,P.color.setHSL((t*.35+B*.45)%1,1,.55),P.position.set(this.X0+Math.sin(t*1.9+B*Math.PI)*210,this.cy+55+Math.cos(t*1.4+B*2)*170,230)}),this.key.intensity=2.5*(1-w*.12)*(1-this.dark*.55),this.key.color.setRGB(1,.9-w*.14,.78+w*.22);let R=i.meter*this.bulbs.length;this.bulbs.forEach((P,B)=>{let Z=w>.3?(Math.floor(t*7)+B)%3===0?1.5:.45:B+.98<=R?1:Math.max(0,R-B)*.5;Z>P.k+.4&&w<.3&&(P.f=1),P.k+=(Z-P.k)*Math.min(1,e*14),P.f*=Math.exp(-e*4),P.m.material.emissiveIntensity=P.k*1.5+P.f*2,P.g.material.opacity=Math.min(1,P.k*.62+P.f),P.g.scale.setScalar(78+P.f*90),P.m.scale.set(1+P.f*.5,1.25+P.f*.5,1+P.f*.5)}),this.cv+=(-this.cq*420-this.cv*11)*e,this.cq+=this.cv*e,this.cush.scale.set(1+this.cq*.16,Math.max(.3,1-this.cq),1.25+this.cq*.16);for(let P of this.flaps)P.v+=((P.rest-P.a)*190-P.v*7)*e,P.a+=P.v*e,P.g.rotation.x=P.a;if(this.badges){for(let P of this.badges)if(P.k>.001){P.k*=Math.exp(-e*5);let B=1+Math.sin(P.k*9)*P.k*.8;P.on.scale.setScalar(B)}}}render(){this.r.render(this.scene,this.cam)}};var Lt=Math.random,Pl=Math.PI*2,En=["#ff4d6d","#ffb02e","#4fdc7c","#38b6ff","#c06bff"],Vf={glow:0,ring:1,spark:2,rays:3,bar:4},Ll=class{constructor(e){this.bits=[],this.lights=[],this.now=[];let t=s=>new Ct({roughness:.25,...s});this.pools={star:[Ds("star"),90],heart:[Ds("heart"),60],bead:[new Ft(1,14,10),160],coin:[Ds("coin"),40],paper:[new bt(1.5,1),160]};for(let s in this.pools){let[a,o]=this.pools[s],c=new ys(a,t(s==="coin"?{metalness:.5,color:"#ffb51f"}:s==="paper"?{side:Ra,roughness:.6}:{}),o);c.instanceColor=new Sn(new Float32Array(o*3).fill(1),3),c.count=0,c.frustumCulled=!1,e.add(c),this.pools[s]={m:c,n:o}}let i=this.N=420,r=new pl;r.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),this.a=new Sn(new Float32Array(i*4),4),this.b=new Sn(new Float32Array(i*4),4),this.c=new Sn(new Float32Array(i*4),4);for(let[s,a]of[["a",this.a],["b",this.b],["c",this.c]])a.setUsage(Bp),r.setAttribute(s,a);this.quads=new Le(r,new Wt({transparent:!0,depthWrite:!1,depthTest:!1,blending:wp,blendSrc:Tp,blendDst:ma,blendEquation:yn,vertexShader:"attribute vec4 a,b,c; varying vec2 v; varying vec4 k; varying float ty; void main(){ v=position.xy; k=c; ty=b.w; float s=sin(b.z),o=cos(b.z); vec2 p=position.xy*b.xy; p=vec2(p.x*o-p.y*s,p.x*s+p.y*o); gl_Position=projectionMatrix*viewMatrix*vec4(a.xyz+vec3(p,0.),1.); }",fragmentShader:`varying vec2 v; varying vec4 k; varying float ty; void main(){ float r=length(v),m=0.,add=.75; float al=k.a;
        if(ty<.5){ m=pow(max(0.,1.-r),2.); } else if(ty<1.5){ float th=.05+.22*al; m=smoothstep(th,0.,abs(r-(1.-th)))*step(r,1.); add=.4; }
        else if(ty<2.5){ vec2 q=abs(v); m=clamp(.045/(q.x*q.y*9.+.012)-.32,0.,1.)*smoothstep(1.,.15,r); m=min(1.,m+pow(max(0.,1.-r*2.2),2.)); }
        else if(ty<3.5){ float a=atan(v.y,v.x); m=smoothstep(-.1,.5,sin(a*12.))*smoothstep(1.,.12,r)*smoothstep(.05,.2,r); add=.8; }
        else { m=1.-smoothstep(.6,1.,abs(v.y)); m*=1.-smoothstep(.92,1.,abs(v.x)); add=.2; }
        m*=al; gl_FragColor=vec4(k.rgb*m,m*(1.-add)); }`})),this.quads.frustumCulled=!1,this.quads.renderOrder=20,e.add(this.quads),this.col=new Re,this.o=new Bt}bit(e,t,i,r,s,a,o,c,h,l,p={}){let d=this.pools[e];this.bits.filter(u=>u.kind===e).length>=d.n||this.bits.push({kind:e,x:t,y:i,z:r,vx:s,vy:a,vz:o,s:c,c:new Re(h),t:l,life:l,g:900,drag:.8,rx:Lt()*Pl,ry:Lt()*Pl,rz:Lt()*Pl,wx:(Lt()-.5)*9,wy:(Lt()-.5)*9,wz:(Lt()-.5)*9,...p})}burst(e,t,i,r,s,{speed:a=300,size:o=6,life:c=.8,up:h=90,z:l=60,...p}={}){for(let d=0;d<r;d++){let u=(d+Lt()*.8)/r*Pl,f=a*(.45+Lt()*.65);this.bit(e,t+Math.cos(u)*o,i+Math.sin(u)*o,l+Lt()*40,Math.cos(u)*f,Math.sin(u)*f+h,(Lt()-.2)*f*.5,o*(.6+Lt()*.7),s[d%s.length],c*(.7+Lt()*.6),p)}}light(e,t,i,r,s,a,o,c,h={}){this.lights.length<200&&this.lights.push({type:Vf[e],x:t,y:i,z:r,s0:s,s1:a,c:new Re(o),t:c,life:c,a:1,rot:0,spin:0,vx:0,vy:0,...h})}quad(e,t,i,r,s,a,o,c,h){this.col.set(c),this.now.push([t,i,r,0,s,a,o,Vf[e],this.col.r,this.col.g,this.col.b,h])}confetti(e=90,t=760){for(let i=0;i<e;i++)this.bit("paper",(this.ox||0)+(Lt()-.5)*520*(this.k||1),(this.oy||0)+t*(this.k||1)+Lt()*260,Lt()*140,(Lt()-.5)*120,-100-Lt()*160,0,6+Lt()*5,En[i%5],3+Lt()*1.2,{g:120,drag:1.4,flutter:1})}update(e){let t=this.o,i={};this.bits=this.bits.filter(l=>(l.t-=e)>0);for(let l in this.pools)i[l]=0;for(let l of this.bits){l.vy-=l.g*e;let p=Math.exp(-l.drag*e);l.vx*=p,l.vy*=p,l.vz*=p,l.x+=l.vx*e+(l.flutter?Math.sin(l.t*6+l.rx)*40*e:0),l.y+=l.vy*e,l.z+=l.vz*e,l.rx+=l.wx*e,l.ry+=l.wy*e,l.rz+=l.wz*e,l.floor&&l.y<l.s&&l.vy<0&&(l.y=l.s,l.vy*=-.45);let d=this.pools[l.kind],u=i[l.kind]++,f=l.s*Math.min(1,l.t/l.life*3.2)*Math.min(1,(l.life-l.t)*18+.3);t.position.set(l.x,l.y,l.z),t.rotation.set(l.rx,l.ry,l.rz),t.scale.setScalar(f),t.updateMatrix(),d.m.setMatrixAt(u,t.matrix),d.m.setColorAt(u,l.c)}for(let l in this.pools){let{m:p}=this.pools[l];p.count=i[l],i[l]&&(p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0)}this.lights=this.lights.filter(l=>(l.t-=e)>0);let r=0,{a:s,b:a,c:o,N:c}=this,h=l=>{r>=c||(s.array.set(l.slice(0,4),r*4),a.array.set(l.slice(4,8),r*4),o.array.set(l.slice(8,12),r*4),r++)};for(let l of this.lights){let p=1-l.t/l.life,d=1-(1-p)**3,u=l.s0+(l.s1-l.s0)*d;l.x+=l.vx*e,l.y+=l.vy*e,l.rot+=l.spin*e,h([l.x,l.y,l.z,0,u,u,l.rot,l.type,l.c.r,l.c.g,l.c.b,l.a*(1-p)])}for(let l of this.now)h(l);this.now.length=0,this.quads.geometry.instanceCount=r,s.needsUpdate=a.needsUpdate=o.needsUpdate=!0}};var su=224,au;function Hf(){if(au)return au;let n=document.createElement("canvas"),e=Al(n,{alpha:!0,preserveDrawingBuffer:!0});e.setSize(su,su,!1),e.setClearColor(0,0);let t=new Zi,i=new Mr("#fff3e2",2.5);t.environment=Oa(e),i.position.set(-5,9,10),t.add(i);let r=new Ot(16,1,1,60),s=new Us;return t.add(s.mesh),au=(a,o,c,h={})=>{s.reset(a,1,{hi:!0}),s.blink=9,s.y=-c,s.yaw=h.yaw||0;for(let p=0;p<12;p++)s.animate(.05,1);r.position.z=o/Math.tan(8*Math.PI/180),e.render(t,r);let l=document.createElement("canvas");return l.width=l.height=su,l.getContext("2d").drawImage(n,0,0),{canvas:l,url:l.toDataURL("image/webp",.92)}}}function ou(n,e){let t=Hf();for(let i=n*10;i<n*10+10;i++){if(n===0){e["cat"+i]=t(i,i===5?1.46:i===9?1.36:1.3,i===5?.3:i===8||i===7?.14:.1);continue}let r=Ds(i).attributes.position,s=0,a=9,o=-9;for(let c=0;c<r.count;c++)s=Math.max(s,Math.abs(r.getX(c))),a=Math.min(a,r.getY(c)),o=Math.max(o,r.getY(c));e["cat"+i]=t(i,Math.max(s,(o-a)/2)*1.06,(o+a)/2)}}function Wf(n){let e=Hf();for(let t of Sl)n[t==="paw"?"hand":t]=e(t,t==="wild"||t==="shake"?1.16:t==="rainbow"?1.18:t==="paw"?1.25:1.1,t==="paw"?.5:t==="mods"?.1:t==="bag"?-.05:t==="rainbow"?-.02:0,{yaw:t==="bag"?.25:t==="coin"?.2:0})}var _1=[0,2,4,7,9],Fa=n=>440*2**((n-69)/12),hi=Math.random,_e,We,zi,Il,hu,Xf=0,Bs=0,lu=0,Qt=!1,Ci={sfx:!0,music:!0};function Yn(){if(!_e){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;_e=new n;let e=_e.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.connect(_e.destination),We=_e.createGain(),zi=_e.createGain(),We.connect(e),zi.connect(e),zi.gain.value=.5,hu=_e.createBuffer(1,_e.sampleRate,_e.sampleRate);let t=hu.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=hi()*2-1;let i=_e.createBuffer(2,_e.sampleRate*1.3,_e.sampleRate);for(let s=0;s<2;s++){let a=i.getChannelData(s);for(let o=0;o<a.length;o++)a[o]=(hi()*2-1)*(1-o/a.length)**3.2}Il=_e.createConvolver(),Il.buffer=i;let r=_e.createGain();r.gain.value=.22,Il.connect(r),r.connect(e),Ul()}_e.state==="suspended"&&_e.resume(),Xf||(Bs=_e.currentTime+.1,Xf=setInterval(S1,40))}function Ul(){_e&&(We.gain.setTargetAtTime(Ci.sfx?.9:0,_e.currentTime,.02),zi.gain.setTargetAtTime(Ci.music?.5:0,_e.currentTime,.1))}function Fs(n){_e&&(n?_e.suspend():_e.resume())}var Er=n=>{Qt=n},Fe=(n,e,t,i,r,s=0)=>{let a=_e.createGain();if(a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(i,n+e),a.gain.exponentialRampToValueAtTime(4e-4,n+e+t),a.connect(r),s){let o=_e.createGain();o.gain.value=s,a.connect(o),o.connect(Il)}return a},ct=(n,e,t,i,r)=>{let s=_e.createOscillator();return s.type=n,s.frequency.setValueAtTime(e,t),s.start(t),s.stop(t+i),s.connect(r),s},ci=(n,e,t,i,r,s)=>{let a=_e.createBufferSource(),o=_e.createBiquadFilter();return a.buffer=hu,a.loop=!0,o.type=t,o.frequency.setValueAtTime(i,n),o.Q.value=r,a.connect(o),o.connect(s),a.start(n,hi()),a.stop(n+e),o},An=()=>_e&&Ci.sfx&&_e.state==="running",qf={},$t=(n,e)=>{if(!An())return!1;let t=_e.currentTime;return t-(qf[n]||-9)<e?!1:(qf[n]=t,!0)},Ri=(n,e,t=.2,i=.7)=>{let r=Fa(n),s=Fe(e,.004,i,t,We,.5);ct("sine",r,e,i+.1,s);let a=Fe(e,.002,i*.35,t*.35,We,.4);ct("sine",r*3.01,e,i,a);let o=Fe(e,.001,.05,t*.4,We);ct("triangle",r*5.4,e,.08,o)},jn=n=>60+12*Math.floor(n/5)+_1[(n%5+5)%5],be={drop(){if(!$t("drop",.03))return;let n=_e.currentTime,e=Fe(n,.005,.13,.2,We);ct("sine",620,n,.2,e).frequency.exponentialRampToValueAtTime(230,n+.13)},land(n,e){if(!$t("land",.045))return;let t=_e.currentTime,i=Math.min(1,n/900),r=330-e*2.2,s=Fe(t,.003,.1+e*.0012,.1+i*.3,We);ct("sine",r*1.5,t,.3,s).frequency.exponentialRampToValueAtTime(r*.5,t+.1),ci(t,.06,"lowpass",700+i*900,.7,Fe(t,.002,.045,.08+i*.12,We))},merge(n,e,t){if(!$t("merge",.02))return;let i=_e.currentTime,r=n+Math.min(e-1,8),s=Fe(i,.003,.16,.42,We),a=ct("sine",210-n*9,i,.25,s);if(a.frequency.exponentialRampToValueAtTime(560-n*24,i+.055),a.frequency.exponentialRampToValueAtTime(150,i+.17),ci(i,.1,"bandpass",1900,1.2,Fe(i,.002,.07,.12,We)),Ri(jn(r)+12,i+.03,.19),Ri(jn(r+2)+12,i+.1,.13),(n>4||e>2)&&Ri(jn(r+4)+12,i+.17,.12),n>6){let o=Fe(i,.01,.7,.5,We,.3);ct("sine",95,i,.8,o).frequency.exponentialRampToValueAtTime(38,i+.5)}if(t)for(let o=0;o<7;o++)Ri(jn(8+o)+12,i+.1+o*.05,.075,.5)},meow(n,e=0){if(!$t("meow",.16))return;let t=_e.currentTime+.03,i=n/9,r=.2+i*.32+hi()*.06,s=(820-i*520)*(.94+hi()*.12),a=Fe(t,.035,r,.1+i*.07,We,.25),o=_e.createBiquadFilter(),c=_e.createBiquadFilter(),h=_e.createGain();h.gain.value=.8;for(let[l,p,d,u]of[[o,500,1050,480],[c,1900,1500,900]]){l.type="bandpass",l.Q.value=5;let f=1.25-i*.45;l.frequency.setValueAtTime(p*f,t),l.frequency.linearRampToValueAtTime(d*f,t+r*.4),l.frequency.linearRampToValueAtTime(u*f,t+r),h.connect(l),l.connect(a)}for(let[l,p]of[["sawtooth",1],["triangle",1.004]]){let d=ct(l,s*.82*p,t,r+.1,h);d.frequency.linearRampToValueAtTime(s*1.16*p,t+r*.33),d.frequency.linearRampToValueAtTime(s*(e<0?.55:.8)*p,t+r)}},woof(n,e=0){if(!$t("meow",.16))return;let t=n/9,i=e<0?1:1+(hi()<.55),r=(560-t*400)*(.94+hi()*.12);for(let s=0;s<i;s++){let a=_e.currentTime+.02+s*(.15+t*.06),o=.085+t*.1,c=Fe(a,.008,o,.2+t*.14,We,.2),h=_e.createBiquadFilter(),l=_e.createGain();l.gain.value=.9,h.type="bandpass",h.Q.value=2.2,h.frequency.setValueAtTime(650-t*200,a),h.frequency.linearRampToValueAtTime(1500-t*600,a+o*.35),h.frequency.linearRampToValueAtTime(420-t*120,a+o),l.connect(h),h.connect(c);let p=ct("sawtooth",r*.8,a,o+.1,l);p.frequency.linearRampToValueAtTime(r*1.5,a+o*.3),p.frequency.exponentialRampToValueAtTime(r*(e<0?.4:.6),a+o),ci(a,o,"bandpass",1300-t*500,1,Fe(a,.004,o*.7,.1,We))}},quack(n,e=0){if(!$t("meow",.16))return;let t=n/9,i=e<0?1:t>.5?2:1+(hi()<.5),r=(430-t*300)*(.94+hi()*.12);for(let s=0;s<i;s++){let a=_e.currentTime+.02+s*(.14+t*.08),o=.1+t*.12,c=Fe(a,.012,o,.13+t*.1,We,.2),h=_e.createBiquadFilter(),l=_e.createBiquadFilter(),p=_e.createGain();p.gain.value=.8;for(let[u,f]of[[h,1150-t*600],[l,2500-t*1300]])u.type="bandpass",u.Q.value=7,u.frequency.setValueAtTime(f*1.2,a),u.frequency.linearRampToValueAtTime(f*.8,a+o),p.connect(u),u.connect(c);ct("square",r,a,o+.1,p).frequency.linearRampToValueAtTime(r*(e<0?.6:s?1.3:.85),a+o)}},squeak(n,e=0){if(!$t("meow",.16))return;let t=n/9,i=t>.6?1:1+(hi()*2.4|0),r=(1500-t*1250)*(.92+hi()*.16);for(let s=0;s<i;s++){let a=_e.currentTime+.02+s*.1,o=.07+t*.34,c=Fe(a,.012+t*.04,o,.09+t*.14,We,.3),h=ct(t>.6?"triangle":"sine",r*.8,a,o+.1,c),l=ct("sine",r*1.6,a,o+.1,Fe(a,.01,o*.6,.03,We));for(let[p,d]of[[h,1],[l,2]])p.frequency.linearRampToValueAtTime(r*d*1.25,a+o*.35),p.frequency.linearRampToValueAtTime(r*d*(e<0?.5:.9),a+o)}},honk(n,e=0){if(!$t("meow",.16))return;let t=n/9,i=1+(hi()<.4),r=(900-t*730)*(.94+hi()*.12);for(let s=0;s<i;s++){let a=_e.currentTime+.02+s*(.13+t*.12),o=.1+t*.26,c=Fe(a,.02,o,.12+t*.1,We,.4),h=_e.createBiquadFilter(),l=_e.createGain();l.gain.value=.7,h.type="bandpass",h.Q.value=2.5,h.frequency.setValueAtTime(700-t*260,a),h.frequency.linearRampToValueAtTime(1300-t*700,a+o*.5),h.frequency.linearRampToValueAtTime(600-t*250,a+o),l.connect(h),h.connect(c);let p=ct(t<.3?"triangle":"sawtooth",r*.9,a,o+.1,l);p.frequency.linearRampToValueAtTime(r*1.2,a+o*.4),p.frequency.linearRampToValueAtTime(r*(e<0?.5:.8),a+o)}},gulp(){if(!$t("gulp",.04))return;let n=_e.currentTime,e=Fe(n,.004,.16,.3,We,.2);ct("sine",700,n,.2,e).frequency.exponentialRampToValueAtTime(140,n+.13),ci(n+.05,.35,"bandpass",700,1.4,Fe(n+.05,.08,.24,.14,We)).frequency.exponentialRampToValueAtTime(2600,n+.35)},pop(){if(!$t("gulp",.04))return;let n=_e.currentTime,e=Fe(n,.003,.12,.36,We,.25);ct("sine",240,n,.2,e).frequency.exponentialRampToValueAtTime(900,n+.09),ci(n,.06,"lowpass",1800,.8,Fe(n,.002,.05,.2,We))},crack(n){if(!$t("crack",.05))return;let e=_e.currentTime;if(n==="ice")ci(e,.2,"highpass",4200,.8,Fe(e,.002,.13,.26,We,.3)),[0,3,5,8].forEach((t,i)=>Ri(jn(12+t)+12,e+i*.03,.08,.4));else{let t=Fe(e,.003,.12,.34,We);ct("sine",n==="ball"?520:300,e,.2,t).frequency.exponentialRampToValueAtTime(n==="ball"?140:700,e+.1),ci(e,.12,"lowpass",1500,.7,Fe(e,.002,.09,.24,We))}},cash(){if(!An())return;let n=_e.currentTime;for(let e=0;e<6;e++)Ri(84+e*2,n+e*.045,.07,.3)},boing(){if(!$t("boing",.07))return;let n=_e.currentTime,e=Fe(n,.005,.32,.24,We,.2),t=ct("sine",170,n,.4,e),i=_e.createOscillator(),r=_e.createGain();t.frequency.exponentialRampToValueAtTime(430,n+.28),i.frequency.value=24,r.gain.setValueAtTime(70,n),r.gain.linearRampToValueAtTime(5,n+.3),i.connect(r),r.connect(t.frequency),i.start(n),i.stop(n+.4)},coin(n=0){if(!$t("coin",.035))return;let e=_e.currentTime;Ri(88+n%4,e,.055,.16),Ri(93+n%4,e+.055,.06,.25)},star(n){if(!An())return;let e=_e.currentTime;[0,2,4,5+n,7+n].forEach((t,i)=>Ri(jn(t+3)+12,e+i*.075,.17,.9))},fever(){if(!An())return;let n=_e.currentTime;ci(n,.8,"bandpass",400,1.5,Fe(n,.5,.25,.3,We,.4)).frequency.exponentialRampToValueAtTime(6e3,n+.6);for(let t=0;t<10;t++)Ri(jn(t+2)+12,n+t*.045,.11,.7)},tick(n=0){if(!An())return;let e=_e.currentTime;Ri(76+n,e,.15,.09)},tap(){if(!$t("tap",.03))return;let n=_e.currentTime,e=Fe(n,.002,.07,.26,We);ct("sine",380,n,.1,e).frequency.exponentialRampToValueAtTime(720,n+.05)},nope(){if(!$t("nope",.1))return;let n=_e.currentTime;for(let e of[0,.09]){let t=Fe(n+e,.004,.08,.2,We);ct("triangle",170,n+e,.12,t)}},whoosh(n=1){if(!$t("whoosh",.05))return;let e=_e.currentTime;ci(e,.4,"bandpass",n>0?400:2400,1.1,Fe(e,.1,.22,.22,We)).frequency.exponentialRampToValueAtTime(n>0?2600:350,e+.28)},zap(){if(!An())return;let n=_e.currentTime,e=Fe(n,.003,.25,.14,We,.3);ct("sawtooth",1900,n,.3,e).frequency.exponentialRampToValueAtTime(90,n+.22),ci(n,.2,"highpass",3e3,.7,Fe(n,.002,.14,.14,We))},vacuum(){if(!An())return;let n=_e.currentTime;ci(n,.8,"bandpass",500,2,Fe(n,.15,.5,.35,We)).frequency.exponentialRampToValueAtTime(2400,n+.6),ct("sawtooth",110,n,.8,Fe(n,.1,.55,.06,We)).frequency.linearRampToValueAtTime(260,n+.6)},shake(){if(!An())return;let n=_e.currentTime;for(let e=0;e<6;e++)ci(n+e*.06,.07,"lowpass",900,1,Fe(n+e*.06,.004,.055,.3,We)),ct("sine",90+e%2*40,n+e*.06,.08,Fe(n+e*.06,.004,.06,.25,We))},over(){if(!An())return;let n=_e.currentTime;[7,5,4,2,0].forEach((e,t)=>Ri(jn(e),n+t*.14,.17,.8))}},b1=[[48,[64,67,71,74]],[45,[64,67,72,76]],[50,[65,69,72,76]],[43,[65,69,71,76]],[52,[62,67,71,74]],[45,[61,67,70,76]],[50,[65,69,72,77]],[43,[65,68,71,74]]],M1=[[0,76],[3,79],[6,83],[8,81],[12,79],[16,76],[22,72],[32,74],[35,77],[38,81],[40,79],[46,76],[48,74],[64,79],[67,83],[70,86],[72,84],[76,83],[80,81],[86,79],[96,77],[99,76],[102,74],[104,76],[112,74],[118,71]],cu=(n,e,t,i)=>{let r=Fe(e,.012,i,t,zi,.35);ct("sine",Fa(n),e,i+.1,r);let s=Fe(e,.003,i*.3,t*.35,zi);ct("sine",Fa(n)*2,e,i*.4,s);let a=Fe(e,.002,.06,t*.2,zi);ct("sine",Fa(n)*7,e,.1,a)};function S1(){if(_e.state==="running")for(Bs<_e.currentTime-.3&&(Bs=_e.currentTime+.05);Bs<_e.currentTime+.14;){let n=60/(Qt?124:82)/4,e=lu%128,t=e%16,[i,r]=b1[e>>4],s=Bs+(e%2?n*(Qt?.08:.3):0),a=Qt?.9:1;if(Ci.music){if((t===0||t===10||Qt&&t%4===2)&&r.forEach((c,h)=>cu(c,s+h*(Qt?0:.013),.07*a,Qt?.35:t?.7:1.7)),t===0||t===6||t===8||Qt&&t%2===0){let c=i-(t===6?5:0),h=Fe(s,.008,Qt?.16:.42,.3,zi);ct("triangle",Fa(c-0),s,.6,h)}if(Qt?t%4===0:t===0||t===7||t===8){let c=Fe(s,.003,.14,Qt?.5:.3,zi);ct("sine",130,s,.2,c).frequency.exponentialRampToValueAtTime(45,s+.1)}(t===4||t===12)&&ci(s,.15,"bandpass",1700,.8,Fe(s,.003,.11,Qt?.3:.16,zi,.3)),(t%2===0||hi()<.22)&&ci(s,.05,"highpass",7500,.7,Fe(s,.002,t%4===2?.05:.025,Qt?.1:.055,zi));let o=M1.find(c=>c[0]===e);o&&(Qt||(lu>>7)%3!==2)&&cu(o[1],s,.13,.9),Qt&&t%2===1&&cu(r[(t>>1)%4]+12,s,.05,.2)}Bs+=n,lu++}}var jf=()=>Qt?124/60:82/60;var Yf="boxofchonk.v3",Zf=()=>({coins:0,best:[0,0,0,0,0],stars:[0,0,0,0,0],done:[0,0,0,0,0],world:0,mods:[],sfx:!0,music:!0,runs:0,taught:!1,bought:!1}),ve=Zf();try{Object.assign(ve,JSON.parse(localStorage.getItem(Yf)||"{}"))}catch{}for(let n of["best","stars","done"])for(;ve[n].length<5;)ve[n].push(0);var ei=()=>{try{localStorage.setItem(Yf,JSON.stringify(ve))}catch{}},Jf=()=>{Object.assign(ve,Zf()),ei()},uu=n=>document.getElementById(n),Dl=5,du={rewarded:()=>new Promise(n=>{let e=uu("ad"),t=uu("adX"),i=uu("adbar"),r=performance.now();e.hidden=!1,t.disabled=!0;let s=setInterval(()=>{let a=(performance.now()-r)/1e3;i.style.width=Math.min(100,a/Dl*100)+"%",t.textContent=a<Dl?Math.ceil(Dl-a):"\u2715",a>=Dl&&(t.disabled=!1,clearInterval(s))},80);t.onclick=()=>{e.hidden=!0,n(!0)}})};var mu=n=>document.getElementById(n),pu="boxofchonk.app",gu=globalThis.CHONK_V,Nl=navigator.userAgent,Kf=/iPhone|iPad|iPod/.test(Nl)||/Macintosh/.test(Nl)&&navigator.maxTouchPoints>1,w1=Kf||/Android/.test(Nl),ka=navigator.standalone===!0||["standalone","fullscreen"].some(n=>matchMedia(`(display-mode: ${n})`).matches),Ol=n=>{try{if(n===void 0)return localStorage.getItem(pu);n?localStorage.setItem(pu,n):localStorage.removeItem(pu)}catch{}return null},zs=null,ks=-1,fu=!1,za=0;gu&&addEventListener("beforeinstallprompt",n=>{n.preventDefault(),zs=n,Ol(""),Ar()});function Ar(){let n=mu("getBtn"),e=ks>=0&&ks<1,t=!ka&&(zs||w1&&!Ol());n.hidden=!(t||za||ka&&e),n.classList.toggle("busy",e),n.classList.toggle("done",!!za),n.style.setProperty("--p",e?ks:0)}var vu=()=>{clearTimeout(za),za=setTimeout(()=>{za=0,Ar()},2600),Ar()},T1={dots:'<circle cx="5" cy="12" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="19" cy="12" r="2.4"/>',menu:'<circle cx="12" cy="5" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="12" cy="19" r="2.4"/>',share:'<path d="M8 9.500H5.500V21h13V9.500H16M12 15V3M8 6.500L12 2.700l4 3.800" class="st thin"/>',add:'<rect x="3.500" y="3.500" width="17" height="17" rx="4.500" class="st thin"/><path d="M12 8v8M8 12h8" class="st thin"/>'};function E1(){let n=+(Nl.match(/Version\/(\d+)/)?.[1]||0)>=26,e=Kf?[...n?[["dots","More"]]:[],["share","Share"],["add","Add to Home Screen"]]:[["menu","Menu"],["add","Add to Home screen"]];mu("getSteps").innerHTML=e.map(([t,i])=>`<div class="tile"><svg viewBox="0 0 24 24">${T1[t]}</svg><span>${i}</span></div>`).join("<i>\u203A</i>"),mu("getSheet").classList.add("open")}async function $f(){if(navigator.storage?.persist?.().catch(()=>{}),ka)return!1;if(!zs)return E1(),!0;let n=zs;zs=null,n.prompt();let{outcome:e}=await n.userChoice.catch(()=>({}));return e==="accepted"?(Ol("1"),vu()):Ar(),!1}async function Qf(){if(!gu)return;Ar(),addEventListener("appinstalled",()=>{Ol("1"),zs=null,vu()});let n=navigator.serviceWorker;if(!n)return;ka&&navigator.storage?.persist?.().catch(()=>{}),n.addEventListener("message",({data:t})=>{t?.chonk!==gu||fu||(ks=t.part,ks>=1&&(fu=!0,ka&&vu()),Ar())});let e=()=>{fu||n.register("sw.js",{updateViaCache:"none"}).then(t=>t.active&&!t.installing&&t.update()).catch(()=>{ks=-1,Ar()})};e(),addEventListener("online",e)}var he=n=>document.getElementById(n),$e=(n,e,t)=>n<e?e:n>t?t:n,ht=Math.random,ui=(n,e,t)=>n+(e-n)*t,on=he("frame"),k=new Cl(he("gl")),A1=location.hash==="#dev";Ci.sfx=ve.sfx;Ci.music=ve.music;var mt={},Te,G,ye="boot",De=1,Ie=0,Gi=0,an=1,Bl=0,Cn=0,zt=0,it=null,nm=!1,Xa=0,Gt=0,Ve=null,Vi=0,Au=1,Gl=null,ln=!1,rm=0,Vs=!1,Za=0,kt=null,oi={x:0,y:300},Ws=0,tr=0,Va=!1,Tt=new Map,sm=[],Hs=[],ai,vi,fe,rn,Ur,jl,It,ft=0,yu=0,Zn=0,xu=0,Jn=1,Rr=1,Ga=0,Mt=n=>n+Gt*10,Ha=10,Hi=(n,e)=>be[["meow","woof","quack","squeak","honk"][Gt]](n,e),R1=["paw","dogpaw","pondpaw","forestpaw","icepaw"],C1={yarn:"yarn",ball:"ball",ice:"cube"},di=()=>ve.done[Gt],er=n=>n===0||ve.done[n-1]>=9,am=()=>Pa.filter(n=>ve.done[0]>=+Object.keys(Ia).find(e=>Ia[e]===n.id)),Kn={},Vl=n=>Kn[n]||=tu(n).then(()=>{ou(n,mt),Kn[n].ok=!0}).catch(e=>{throw delete Kn[n],e}),Pn=0,Ln=null,Pr=0,Yl=!1,Gs={x:0,y:0},Hl=(n,e,t=1.1)=>{Ln={x:n,y:e,t}};function om(n){let e=k.w/k.A.ppu/2,t=Math.max(0,G.W+44-e),i=d=>1-Math.exp(-n*d),r=ye==="play"&&k.out<.05&&!G.won;if(r&&!he("tray").classList.contains("open")&&(kt!==null||Yl&&!Ln)){let d=(Gs.x/k.w-.5)*2,u=Math.abs(d)-.58;u>0&&Gs.y>90*De&&(Pn+=Math.sign(d)*Math.min(1,u/.36)*720*n)}else r&&Ws&&(Pn=$e(Pn,ft-e*.5,ft+e*.5));Pn=$e(Pn,-t,t),Ln&&(Ln.t-=n)<=0&&(Ln=null);let s=Ln&&(kt===null||G.won)?Ln:null;k.cx+=((s?$e(s.x,-t,t):Pn)-k.cx)*i(s?6:14);let a=G.H-522,o=G.climb?$e(s?s.y-260:G.rise,0,a):0;k.rise+=(o-k.rise)*i(5);let c=Pr>0?1:0;if(ye==="play"&&Pr>0&&(Pr-=n),k.out+=$e(c-k.out,-n*1.25,n*1.25),k.frame(),Cu(),Te.ox=k.X0,Te.oy=k.cy-245*Math.max(1,.78/k.ppu),Te.k=Math.max(1,.7/k.ppu),kt!==null||Yl){let[d,u]=k.toWorld(Gs.x,Gs.y);oi={x:d,y:u},r&&!it&&kt!==null&&G.aim(d)}let h=he("way"),l=ye==="play"&&!G.won&&Pr<=0&&G.beds.length&&G.beds.reduce((d,u)=>Math.abs(u.x-k.cx)<Math.abs(d.x-k.cx)?u:d),p=!1;if(l){let[d,u]=k.toScreen(l.x,l.y+40),f=d<20*De?-1:d>k.w-20*De?1:0,v=!f&&u<Zl+90*De?1:0;(f||v)&&(p=!0,h.style.left=(f<0?34*De:f?k.w-34*De:$e(d,60*De,k.w-90*De))+"px",h.style.top=(v?Zl+130*De:$e(u,200*De,k.h-200*De))+"px",h.style.setProperty("--r",(f>0?90:f?-90:0)+"deg"))}h.hidden=!p}var Zl=0;function Ja(){let n=getComputedStyle(document.documentElement),e=innerHeight,t=Math.min(innerWidth,Math.floor(e*.75)),i=e;on.style.width=t+"px",De=$e(Math.min(t/390,i/770),.6,2.4);let r=Zl=Xs("top"),s=Xs("bottom"),a=document.documentElement.style;a.setProperty("--s",De+"px"),a.setProperty("--top",r+"px"),a.setProperty("--bot",s+"px"),k.r.setPixelRatio(Math.min(devicePixelRatio||1,Wl)),k.head=Ve?Math.max(0,Math.max(...Ve.pool.map(h=>G.rad(h[0])))-15):0,k.fit(t,i,r+(Ve?98:92)*De,s+84*De);let o=k.toScreen(0,584)[1],c=150*De;a.setProperty("--logo",Math.max(10*De,Math.min((o-r-c)*.62,90*De))+"px");{let h=(i-s-k.toScreen(0,k.low)[1])/De,l=$e(h-98-12,8,16);a.setProperty("--foot",l*De+"px"),a.setProperty("--play",$e(h-l-9,60,98)*De+"px")}a.setProperty("--gap",Math.max(12*De,Math.min(245*k.ppu-52*De,t/2-160*De))+"px"),Cu()}var Ru=document.createElement("div");Ru.style.cssText="position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)";document.body.append(Ru);var Xs=n=>parseFloat(getComputedStyle(Ru)[n==="top"?"paddingTop":"paddingBottom"])||0,Wl=2,Fl=0,Lr=[0,0],Xl=24;function Cu(){Lr=k.toWorld(k.w-54*De,Xs("top")+56*De),Xl=21*De/k.ppu,Ur&&(Ur.position.set(Lr[0],Lr[1],8),Ur.scale.setScalar(38*De/k.ppu))}var Or=()=>{let n=sm.pop()||new Us;return k.scene.add(n.mesh),n.mesh.visible=!0,n.mesh.renderOrder=0,n.ox=n.oy=0,n.pop=1,n},qs=n=>{k.scene.remove(n.mesh),sm.push(n)},ki=n=>{let e=Tt.get(n.id);return e||(e=Or().reset(n.kind?C1[n.kind]:n.hid?"mystery":Mt(n.tier),n.r,{gold:n.gold,rainbow:n.wild}),Tt.set(n.id,e)),e},sn=(n,e)=>{let t=Tt.get(n);t&&(Tt.delete(n),e?Hs.push({v:t,t:0,...e}):qs(t))};function lm(){for(let n of Tt.values())qs(n);Tt.clear();for(let n of Hs)qs(n.v);Hs.length=0}function Jl(n,e,t){let i=e-n.x,r=t-n.y,s=Math.hypot(i,r)||1,a=Math.min(1,s/120),o=-n.a;n.toX=$e((i*Math.cos(o)-r*Math.sin(o))/s*a,-1,1),n.toY=$e((i*Math.sin(o)+r*Math.cos(o))/s*a,-1,1)}function P1(n){let e=G.cats,t=G.feverT>0,i=Math.sin(Ie*jf()*Math.PI*2),r=it?oi.x:G.demo?kt?oi.x:Math.sin(Ie*.7)*160:ft,s=it?oi.y:G.demo?kt?oi.y:420+Math.sin(Ie*1.1)*120:G.dropY;for(let a of e){let o=ki(a);o.clear(),o.r=a.r*o.pop,o.ox*=Math.exp(-n*16),o.x=a.x+o.ox,o.y=a.y,o.z=a.z||0,o.a=Math.atan2(Math.sin(a.a),Math.cos(a.a)),Math.abs(o.a-(o.la??o.a))>3&&(o.la=o.a),o.la=o.a;let c=Math.abs(a.vy)>330?$e((Math.abs(a.vy)-330)/2600,0,.2):0;if(o.tx=1-c*.7,o.ty=1+c,a.vy<-420&&a.age>.06&&o.mood==="ok"&&o.feel("wow",.12),(a.hot||G.overT>.25&&a.y>G.LINE-130)&&o.mood!=="joy"&&o.feel("scared",.25),t&&o.mood==="ok"&&o.feel("joy",.3),t&&(o.ty=1+i*.045,o.tx=1-i*.035),it){let l=G.canHit(it,a)&&(!ln||a.tier===1);o.u.uDim.value=l?0:.6,o.u.uGlow.value=l?.12+.12*Math.sin(Ie*9+a.id):0}else(o.u.uDim.value||o.u.uGlow.value)&&(o.u.uDim.value=o.u.uGlow.value=0);let h=[];if(!a.busy){for(let u of e)if(u!==a&&!u.busy){let f=u.x-a.x,v=u.y-a.y,g=Math.hypot(f,v),x=a.r+u.r;if(g<x+a.r*.55&&g>.01){let y=g<x?a.r*g/x:a.r+(g-x)*a.r/x;h.push([g-x,f/g,v/g,y])}}h.push(...G.contacts(a));let l=a.x,p=a.y-at.y,d=Math.hypot(l,p);G.cush&&Math.abs(l)<at.half+a.r*.4&&d<at.R+a.r*1.5&&h.push([d-at.R-a.r,-l/d,-p/d,d-at.R]),h.sort((u,f)=>u[0]-f[0]);for(let u of h.slice(0,8))o.press(u[1],u[2],Math.max(u[3],a.r*.6))}Jl(o,r,s),o.animate(n,Ie,$e(-a.vx*55e-5-a.w*.02,-.3,.3),$e(-a.vy*45e-5,-.3,.3))}for(let[a,o]of Tt)e.some(c=>c.id===a)||(Tt.delete(a),qs(o));for(let a=Hs.length-1;a>=0;a--){let o=Hs[a];if(o.t+=n,o.t<0){o.v.animate(n,Ie);continue}let c=o.v;c.clear(),o.step(c,o.t,n),c.animate(n,Ie,$e(-(o.vx||0)*6e-4,-.3,.3),$e(-(o.vy||0)*5e-4,-.3,.3)),o.t>o.life&&(Hs.splice(a,1),qs(c))}}var cm=(n=0)=>({t:-n,life:1.1,vx:(ht()-.5)*420,vy:1e3+ht()*350,step(e,t,i){this.vy-=900*i,e.x+=this.vx*i,e.y+=this.vy*i,e.z+=60*i,e.a+=this.vx*.012*i,e.feel("wow",.2)}}),_u=n=>n.wild?En:n.gold?["#ffd23a","#fff3b0","#ffab1f"]:n.kind?[{yarn:"#ff7fa8",ball:"#d6f03a",ice:"#a8e6ff"}[n.kind],"#ffffff"]:[Is[Mt(n.tier)],"#ffffff",Is[Mt(n.tier)],"#ffd23a"];function Ir(n){let e=G.now;ai.reset(e.hid?"mystery":Mt(e.tier),G.rad(e.tier),{gold:e.gold,rainbow:e.wild}),Jn=n?0:1}function js(){let n=G.next,e=n.hid||G.has("mystery");vi.reset(e?"mystery":Mt(n.tier),1,{gold:n.gold&&!e,rainbow:n.wild&&!e}),Rr=0}function L1(n){let e=(ye==="play"||ye==="pause"||ye==="card")&&!G.won;Ga+=((e&&!G.over?0:420)-Ga)*(1-Math.exp(-n*7));let t=ft,i=it?oi.x:G.x;ft+=(i-ft)*(1-Math.exp(-n*26));let r=(ft-t)/Math.max(n,.001);xu+=(-Zn*130-xu*6-(r-yu)*.012)*n*(n>0?1:0)+$e((yu-r)*.0011,-.35,.35),yu=r,Zn=$e(Zn+xu*n,-.5,.5);let s=it?34:G.rad(G.now.tier),a=G.dropY+Ga;Jn=Math.min(1,Jn+n*4.2);let o=1-(1-Jn)**3,c=ui(Lr[0],ft,o),h=ui(Lr[1],a,o)+Math.sin(Jn*Math.PI)*46,l=it?rn:ai;ai.mesh.visible=!it&&Ga<400,rn.mesh.visible=!!it,l.clear(),it?(rn.r=34,rn.x=ft,rn.y=a,rn.a=Zn+(it==="laser"?.78:2.2),rn.animate(n,Ie)):(ai.r=s*ui(Xl*em(G.now.tier)/s,1,o),ai.x=c+Math.sin(Zn)*s*.5,ai.y=h,ai.a=Zn*.8,Jn>=1&&ai.press(0,1,s*.93,.7),Jl(ai,ft+r*.3,200),ai.animate(n,Ie,$e(-r*7e-4,-.3,.3),0)),It.clear(),It.r=31,It.x=ft-Math.sin(Zn)*10,It.y=a+s+13+(It.grab||0)*16,It.a=Zn*.5,It.grab=(It.grab||0)*Math.exp(-n*7),It.mesh.visible=Ga<400,It.animate(n,Ie),jl.visible=It.mesh.visible,jl.position.set(It.x-Math.sin(It.a)*48,It.y+48+500,0),Rr=Math.min(1,Rr+n*3.6);let p=Rr<1?1+Math.sin(Rr*9)*(1-Rr)*.5-(1-Rr)**3:1,d=e&&!G.over;if(Ur.visible=vi.mesh.visible=d,vi.clear(),vi.r=Xl*em(G.has("mystery")?2:G.next.tier)*Math.max(.01,p),vi.x=Lr[0],vi.y=Lr[1]-Xl*.04,vi.z=34,Jl(vi,ft,G.dropY-100),vi.animate(n,Ie),ye==="play"&&!it&&!G.over&&k.out<.05&&G.cool<.12&&Jn>.6&&!he("tray").classList.contains("open")){let u=G.landing(),f=a-s-14;for(let g=0,x=f-Ie*46%24;x>u+4;x-=24,g++)Te.quad("glow",ft,x,0,7,7,0,"#ffffff",.85*$e((f-x)/40,.1,1));let v=1+Math.sin(Ie*7)*.05;Te.quad("ring",ft,u,s*.2,s*v,s*v,0,"#ffffff",.42)}}var em=n=>.72+n*.075;function bu(n,e,t,i="",r=0){let s=he("pops");s.childElementCount>26&&s.firstChild.remove();let a=document.createElement("div"),[o,c]=k.toScreen(e,t);a.className="pop "+i,a.innerHTML=n,r&&(a.style.fontSize=r+"px"),a.style.left=$e(o,50*De,k.w-50*De)+"px",a.style.top=c+"px",s.append(a),I1(a,c),setTimeout(()=>a.remove(),1500)}var zl=[];function I1(n,e){let t=parseFloat(n.style.left),i=n.offsetWidth/2,r=n.offsetHeight/2;zl=zl.filter(s=>Ie-s.t<.55&&Ie>=s.t&&s.e.isConnected);for(let s=0,a=!0;a&&s<6;s++){a=!1;for(let o of zl)Math.abs(o.x-t)<o.w+i&&Math.abs(o.y-e)<(o.h+r)*.8&&(e=o.y+(o.h+r)*.82,a=!0)}e=Math.min(e,k.h-150*De),n.style.top=e+"px",zl.push({e:n,x:t,y:e,w:i,h:r,t:Ie})}var In=ve.coins,$n=()=>{he("coins").textContent=In};function hm(n,e,t){ve.coins+=n,ei();let[i,r]=k.toScreen(e??0,t??300),s=he("purse").firstElementChild.getBoundingClientRect(),a=on.getBoundingClientRect(),o=Math.min(n,7),c=n;for(let h=0;h<o;h++){let l=h===o-1?c:Math.floor(n/o);c-=l;let p=document.createElement("img");p.src=mt.coin.url,p.className="fly",he("pops").append(p);let d=ht()*6.28,u=(30+ht()*40)*De,f=i+Math.cos(d)*u,v=r+Math.sin(d)*u,g=s.left-a.left,x=s.top-a.top,y=14*De;p.animate([{transform:`translate(${i-y}px,${r-y}px) scale(.2)`},{transform:`translate(${f-y}px,${v-y}px) scale(1.1)`,offset:.3,easing:"cubic-bezier(.6,0,.9,.5)"},{transform:`translate(${g}px,${x}px) scale(1)`}],{duration:620+h*65,easing:"ease-out"}).onfinish=()=>{p.remove(),In=Math.min(ve.coins,In+l),$n(),be.coin(h),he("purse").animate([{transform:"scale(1.18)"},{transform:"scale(1)"}],160)}}}var Rn=n=>{try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(n)}catch{}},Kl={drop({c:n}){let e=ki(n);e.ox=ft-n.x,e.kick(-2.2,3.4),e.sx=.86,e.sy=1.18,It.grab=1,It.kick(3,-4),be.drop(),Ir(!0),js(),Rn(6),N1(),ht()<.12&&Hi(n.tier)},kiss({a:n,b:e}){for(let t of[n,e])ki(t).feel("joy",.4)},hit({a:n,b:e,nx:t,ny:i,v:r,floor:s}){let a=$e((r-110)/1e3,0,.42);for(let o of e?[n,e]:[n]){let c=ki(o);if(Ie-(c.hitT||-1)<.05)continue;c.hitT=Ie;let h=e&&o===n?e.m/(n.m+e.m)*1.6:e?n.m/(n.m+e.m)*1.6:1,l=a*Math.min(1.1,h)*17;c.kick((Math.abs(i)-Math.abs(t)*.8)*l,(Math.abs(t)-Math.abs(i)*.8)*l,a*h*1.5),r>330&&h>.4&&c.feel("squeeze",.28)}if(be.land(r*(e?.7:1),n.r),s&&r>260){for(let o of[-1,1])for(let c=0;c<2;c++)Te.light("glow",n.x+o*n.r*.5,n.y-n.r+6,40,8,26,"#ffffff",.32,{a:.35,vx:o*(50+ht()*60),vy:14});n.tier>4&&k.shake(.08+n.tier*.035)}},boing({c:n,v:e}){let t=ki(n);Ie-(t.boT||-1)<.12||(t.boT=Ie,t.kick(5,-5,.7),t.feel("joy",.6),k.cv+=9+e*.006,be.boing(),Te.burst("heart",n.x,at.h+8,5,["#ff8fb0","#ffffff"],{speed:190,size:6,up:170,life:.7}))},nudge({c:n,x:e,y:t,k:i}){let r=Tt.get(n.id);r&&r.kick(Math.abs(t)*i*3-Math.abs(e)*i*3,Math.abs(e)*i*3-Math.abs(t)*i*3,i*.8)},merge({x:n,y:e,tier:t,made:i,wild:r,gold:s,end:a,combo:o}){let c=r?En:s?["#ffd23a","#fff3b0","#ff9d1f"]:[Is[Mt(t)],"#ffffff","#ffd23a"],h=G.rad(t),l=Ve?$e(.12+.75*t/Ve.goal,0,1):t/9,p=o;if(t=Ve?Math.round(l*9):t,o=Math.min(o,8),i){let d=ki(i);d.sx=1.34,d.sy=.7,d.kick(-3,5,1.5),d.hit=1,d.feel("joy",1.2+l),t>5&&(d.yaw=-6.283,d.spin=1)}Te.light("ring",n,e,60,h*.7,h*(2.1+o*.15),s?"#ffd23a":r?"#ff8fe0":"#ffffff",.42),Te.light("glow",n,e,50,h*1.8,h*2.9,c[0],.3,{a:.75}),Te.burst("bead",n,e,7+t*2,c,{speed:230+t*40,size:4+t*.8}),Te.burst("star",n,e,3+t+o,["#ffd23a","#fff3b0"],{speed:270+t*45,size:6+t*.8,life:.9});for(let d=0;d<3+t;d++)Te.light("spark",n+(ht()-.5)*h*2.4,e+(ht()-.5)*h*2.4,60,6,15+ht()*22,"#fff6d0",.35+ht()*.4,{rot:0});if(be.merge(t,o,s||r||a),ht()<.3+l*.7&&setTimeout(()=>Hi(i?.tier??t),90),o>1&&(document.querySelector(".pop.combo")?.remove(),bu("\xD7"+p,n,Math.min(e+h+34,k.cy+250),"combo",(34+o*4.5)*De)),(t>3||o>2||s)&&(Gi=Math.max(Gi,.025+l*.075),k.punch(.12+l*.55+o*.05),k.shake(.1+l*.75),k.flapKick(1+l*7),Rn(8+t*5)),t>6&&(k.lean((n>0?-1:1)*.05*(t-5)),Te.confetti(t*9)),a){an=.22,Gi=.14,Te.confetti(150);for(let d=0;d<4;d++)Te.light("ring",n,e,80,20,360+d*130,En[d],.7+d*.16);Te.burst("star",n,e,40,En,{speed:780,size:13,life:1.6}),k.shake(1.5)}!G.demo&&i&&k.badge(i.tier)},points({n,x:e,y:t,big:i,gold:r}){bu(n.toLocaleString("en"),e,t,(i||n>250?"xl ":"")+(r?"gold":G.feverT>0?"hot":"")),he("score").animate([{transform:`scale(${1.1+Math.min(.25,n/2500)})`},{transform:"scale(1)"}],{duration:220,easing:"ease-out"})},coins({n,x:e,y:t}){hm(n,e,t)},star({n}){let e=he("stars").querySelectorAll("img")[n-1];e.classList.add("on"),e.animate([{transform:"scale(3.4) rotate(-90deg)"},{transform:"scale(.8)"},{transform:"scale(1)"}],{duration:620,easing:"ease-out"}),be.star(n),Te.confetti(70),kl(`<img src="${mt.star.url}">`,"icon"),n>ve.stars[Gt]&&(ve.stars[Gt]=n,ei())},fever(){Er(!0),be.fever(),kl("FEVER","word"),k.shake(.7),k.punch(.8),k.flapKick(9),Te.confetti(120);for(let n of Tt.values())n.kick(4,-4,1),n.feel("joy",1);Rn([20,30,40])},feverEnd(){Er(!1)},surprise({kind:n}){let[e,t]={gold:["coin","GOLD!"],float:["moon","FLOATY!"],cuddle:["magnet","MAGNET!"],wild:["wild","RAINBOW!"]}[n];kl(`<img src="${mt[e].url}"><i>${t}</i>`,"icon"),be.star(0),n==="wild"&&(Ir(),Te.light("ring",ft,G.dropY,60,10,90,"#ff8fe0",.5))},surpriseEnd(){},pull({a:n,b:e}){ht()<.16&&Te.light("spark",ui(n.x,e.x,.3+ht()*.4),ui(n.y,e.y,.3+ht()*.4),70,4,16,"#ff8fc8",.4)},quakeSoon(){k.shake(.4),be.tick(-12),kl(`<img src="${mt.quake.url}">`,"icon")},shake({k:n}){be.shake(),k.shake(1.1*n),k.lean(1.5*n),setTimeout(()=>k.lean(-2.6*n),130),setTimeout(()=>k.lean(1.7*n),270),k.flapKick(12);for(let e of Tt.values())e.feel("wow",.6),e.kick((ht()-.5)*8,(ht()-.5)*8,1.2);Rn([30,40,30,40,30])},swap(){let n=[ai.r,vi.r];Ir(!0),js(),be.whoosh(),ai.r=n[0]},wildcard(){Ir(),ai.kick(6,-6,1),ai.hit=1,Te.burst("star",ft,G.dropY,14,En,{speed:260,size:7}),Te.light("ring",ft,G.dropY,60,10,100,"#ff8fe0",.5),be.star(0)},vacuum({list:n}){be.vacuum(),k.shake(.35),n.forEach((e,t)=>sn(e.id,{t:-t*.035,life:.55,step(i,r){let s=$e(r/.55,0,1),a=s*s;i.x0??=i.x,i.y0??=i.y;let o=s*9;i.x=ui(i.x0,k.cx,a)+Math.cos(o)*90*s*(1-s),i.y=ui(i.y0,G.dropY+60,a)+Math.sin(o)*60*s*(1-s),i.a=s*8,i.r=i.r0??=i.r,i.r=i.r0*(1-a*.95),i.feel("wow",.2),s>=1&&(i.x0=i.y0=i.r0=void 0)}})),Te.light("rays",k.cx,G.dropY+60,60,40,200,"#8fe6ff",.8,{spin:9})},zap({c:n}){let e=_u(n);sn(n.id);let[,t]=k.toWorld(0,0);Te.light("glow",n.x,n.y,80,n.r,n.r*3.4,"#ff4060",.4),Te.light("ring",n.x,n.y,80,n.r*.5,n.r*2.8,"#ffffff",.4),Cr={x:n.x,y:n.y,t:.16},Te.burst("bead",n.x,n.y,26,e,{speed:440,size:5+n.tier}),Te.burst("star",n.x,n.y,8,["#ff8f9d","#ffffff"],{speed:380,size:7}),be.zap(),k.shake(.6),Gi=.05,Rn(30)},grow({c:n,made:e}){sn(n.id),Kl.merge({x:e.x,y:e.y,tier:e.tier,made:e,wild:!1,gold:!1,end:!1,combo:1}),Te.light("rays",e.x,e.y,40,e.R,e.R*2.6,"#ffe27a",.7,{spin:4})},rescue({list:n}){n.forEach((e,t)=>sn(e.id,cm(t*.03))),be.whoosh(),k.shake(.8),k.flapKick(12),Te.confetti(90)},tick({left:n}){be.tick(n<1?7:n<2?4:0),Rn(12)},crack({c:n}){let e=_u(n);sn(n.id),Te.burst("bead",n.x,n.y,20,e,{speed:360,size:6}),Te.burst("star",n.x,n.y,5,["#ffffff",e[0]],{speed:280,size:7}),Te.light("ring",n.x,n.y,70,n.r*.5,n.r*2,e[0],.35),be.crack(n.kind),k.shake(.3)},unhide({c:n}){let e=Tt.get(n.id);e&&(e.reset(Mt(n.tier),n.r,{gold:n.gold,rainbow:n.wild}),e.sx=.7,e.sy=1.4,e.kick(6,-6,1),e.feel("joy",.8),Te.burst("star",n.x,n.y,8,["#b79bff","#ffffff","#ffd23a"],{speed:260,size:7}),be.crack("yarn"),Hi(n.tier))},gulp({c:n}){let e=ki(n);e.feel("wow",.9),e.kick(-4,5,1),be.gulp(),Te.light("ring",n.x,n.y,80,n.r*.6,n.r*1.8,"#ffffff",.3)},spit({c:n}){let e=ki(n);e.feel("joy",.8),e.kick(6,-6,1.2),be.pop(),Te.light("ring",n.x,n.y,80,n.r*.5,n.r*2,"#8fe6ff",.35),Te.burst("bead",n.x,n.y,7,["#8fe6ff","#ffffff"],{speed:240,size:5}),Math.abs(n.x-k.cx)>k.half*.8&&Hl(n.x,n.y,.9)},open({q:n}){be.star(2),k.shake(.7),Te.confetti(60),Te.burst("star",n.x0,n.y0+100,16,["#ffd23a","#fff3b0"],{speed:360,size:9}),Te.light("ring",n.x0,n.y0+100,90,20,170,"#ffd23a",.5),Hl(n.x0,n.y0,1.2),Rn([20,30,40])},escape({c:n}){sn(n.id)},goal({c:n,left:e,bed:t}){t&&(Hl(t.x,t.y,1.2),Te.burst("heart",n.x,n.y,10,["#ff5d86","#ffb3c8"],{speed:260,size:8}));let i=Tt.get(n.id)||ki(n);i.x=n.x,i.y=n.y,i.r=n.r;let r=[n.x,n.y,n.r];sn(n.id,{t:-.25,life:.5,step(s,a){let o=$e(a/.5,0,1),c=o*o*(3-2*o);s.z=200*Math.sin(o*3.1)+40;let h=k.toWorld(k.w/2,Zl+56*De);s.x=ui(r[0],h[0],c),s.y=ui(r[1],h[1],c)+Math.sin(o*3.14)*40,s.r=ui(r[2],26*De/k.ppu,c),s.a=c*6.28,s.feel("joy",.3)}}),be.star(1),Te.confetti(40),setTimeout(()=>{pm(e),he("goal").animate([{transform:"scale(1.5)"},{transform:"scale(1)"}],{duration:320,easing:"cubic-bezier(.3,1.8,.5,1)"}),be.coin(3)},760)},win({c:n}){fm(n)},over(){Za=Ie,an=.3,Er(!1),be.over(),Hi(8,-1),k.shake(1),he("hand").hidden=!0,k.flapKick(14),Rn([60,40,90]);for(let n of Tt.values())n.feel("scared",3);rm=1.5}},Cr=null,ql=0,kl=(n,e)=>{let t=Math.max(0,ql-Ie);ql=Math.max(ql,Ie)+(e==="word"?1.25:1);let i=()=>{ye==="play"&&bu(n,k.X0,k.cy+85,e)};t>.05&&e!=="word"?setTimeout(i,t*1e3):i()};function tm(){let n=G.ev;if(G.ev=[],G.demo){for(let e of n)if(e.type==="hit"||e.type==="boing"){let t=Ci.sfx;(Ie<3||!$l)&&(Ci.sfx=!1),Kl[e.type](e),Ci.sfx=t}return}for(let e of n)Kl[e.type]?.(e)}var $l=!1,ir=n=>{on.className=n+(Ve?" lvl":"")},U1=(n,e)=>Math.min(k.w*n,k.h*e)/k.ppu;function Qn(n=ve.world){Ve=null,ye="home",ir("home"),it=null,Er(!1),Un(),cn();for(let e of["pause","result","reveal","book"])he(e).hidden=!0;he("hand").hidden=!0,lm(),um([]),fe.mesh.visible=!1,an=1,Za=0,qa=null,ln=!1,Pn=Pr=k.cx=k.rise=k.out=0,Ln=null,G=new Sr,G.demo=!0,G.surprise=()=>{},[9,7,8,5,6,4,3,2,1,0].forEach((e,t)=>G.add(e,[-90,100,-60,130,60,-150,20,-30,120,60][t],[110,90,330,280,420,480,560,620,660,720][t],{a:(ht()-.5)*.8}));for(let e=0;e<100;e++)G.step();G.ev=[],Zs(n),Cn=0}var Mu=n=>{for(let e=0;e<10;e++)k.badge(e,e<=n,!1)},Su=(n=0,e=9)=>Array.from({length:e-n+1},(t,i)=>mt["cat"+Mt(n+i)].canvas),wu=[];function um(n){for(let e of wu)qs(e);wu=n.filter(e=>k.hydrants(e)).map(e=>{let t=Or().reset("hydrant",e.r*1.12);return t.x=e.x,t.y=e.y+e.r*.12,t})}var im=0;async function Zs(n){let e=(n+5)%5,t=++im;if(!Kn[e]?.ok){on.classList.add("busy");try{await Vl(e)}catch{be.nope()}if(t!==im||(on.classList.remove("busy"),!Kn[e]?.ok||ye!=="home"))return}zt=e;let i=!er(zt),r=he("need");if(Gt=zt,lm(),k.theme(zt),k.setBox(208,{strip:{icons:Su()}}),Ja(),It.reset(R1[Gt],31),js(),he("playBtn").classList.toggle("no",i),he("modsBtn").style.visibility="hidden",he("bookBtn").style.visibility=i?"hidden":"",fe.mesh.visible=i,r.className="",i){fe.reset("lock",88),fe.x=0,fe.y=285,fe.z=0,fe.mesh.castShadow=!0,fe.kick(5,-5,1);let s=()=>{r.innerHTML=`<img class="key" src="${mt["cat"+(zt*10-1)].url}">`};r.innerHTML="",Kn[zt-1]?.ok?s():Vl(e-1).then(()=>{zt===e&&ye==="home"&&s()},()=>{}),r.style.top=k.toScreen(0,175)[1]+"px",Mu(-1)}else ve.world=zt,ei(),Mu(di()),Ys(tn?Ha:Math.min(9,di()+1));setTimeout(()=>{ye==="home"&&zt===e&&er(e)&&Vl((e+1)%5).catch(()=>{})},2500)}var tn=!1;function Ys(n){Au=n;let e=he("need");e.className="lv",e.style.top=k.toScreen(0,508)[1]+"px",he("modsBtn").style.visibility=n===Ha?"":"hidden",tn=n===Ha,e.innerHTML=`<button class="${tn?"":"on"}" aria-pressed="${!tn}">LEVEL ${tn?Math.min(9,di()+1):n}</button><button class="${tn?"on":""}" aria-pressed="${tn}" aria-label="Endless"><svg viewBox="0 0 48 24"><path d="M24 12C19 4 5 2 5 12s14 8 19 0 19-10 19 0-14 8-19 0z" class="st"/></svg>${tn?[1,2,3].map(r=>`<img class="${r>ve.stars[Gt]?"no":""}" src="${mt.star.url}">`).join(""):""}</button>`;let[t,i]=e.children;t.onclick=()=>{tn&&(Ys(Math.min(9,di()+1)),be.tap(),Yn())},i.onclick=()=>{tn||(Ys(Ha),be.whoosh(),Yn())}}function dm(){if(!er(zt)){fe.kick(9,-7,2),be.nope();return}Ka(Au)}var D1=()=>{let n=G.demo;[...Tt.keys()].forEach((e,t)=>sn(e,cm(n?t*.045:ht()*.25)))};function Ka(n,e=!1){Yn(),cn(),D1(),be.whoosh(),k.flapKick(9),k.shake(.5),fe.mesh.visible=!1;for(let t of["pause","result"])he(t).hidden=!0;Vi=n,Ve=n===Ha?null:ef[Gt].levels[n-1],G=new Sr(Ve?{level:Ve}:{mods:ve.mods}),k.setBox(G.W,Ve?{game:G,cush:G.cush,lining:n-1,strip:{icons:Su(G.low,Ve.goal),from:G.low,path:!0}}:{game:G,strip:{icons:Su()}}),Ln=null,k.rise=0,G.x=(G.span[0]+G.span[1])/2;{let t=()=>k.w/k.A.ppu/2;Ja(),Pn=k.cx=$e(G.x,-Math.max(0,G.W+44-t()),Math.max(0,G.W+44-t()))}Pr=Ve&&!e&&k.big?.9:0,k.out=Pr?1:0,k.frame(),Cu(),um(G.posts),Mu(Ve?G.low:-1),ye="play",ir("play"),it=null,ln=!!Ve?.lesson&&!ve.bought&&ve.coins>=Pa.find(t=>t.id===Ve.lesson).cost,Un(),Vs=!1,Za=0,an=1,Gi=0,ql=0,Cn=0,Va=!1,Er(!1),In=ve.coins,$n(),he("stars").querySelectorAll("img").forEach(t=>t.classList.remove("on")),he("need").innerHTML="",Ir(),js(),ft=G.x,ve.runs++,ei(),tr=Ie,pm(Ve?.n||1),Pu=!ve.taught,he("hand").hidden=!0,Ve&&!e&&O1()}var Pu=!1;function pm(n){if(!Ve)return;he("goalPic").src=mt["cat"+Mt(Ve.goal)].url;let e=he("goalN");e.hidden=(Ve.n||1)<2,e.textContent=n}function N1(){ve.taught||(ve.taught=!0,ei()),Pu=!1,he("hand").hidden=!0}var qa=null,Dr=(n,e,t="",i=2.2)=>new Promise(r=>{ye="card",ir("card"),cn();let s=Math.min(k.w*.25,k.h*.15);fe.reset(n,s/k.ppu,{hi:!0}),fe.z=290,fe.mesh.castShadow=!1,fe.x=k.X0,fe.y=k.cy,fe.yaw=typeof n=="number"?-7:-1.1,fe.spin=1,fe.sx=.3,fe.sy=1.6,fe.feel("joy",9),fe.mesh.visible=!0;let a=he("newName"),o=he("newCap");a.textContent=e,o.innerHTML=t;let c=k.h/2,h=s*1.75;a.style.bottom=k.h-c+h+"px",o.style.top=c+h*.98+"px";for(let p of[a,o])p.style.animation="none",p.offsetWidth,p.style.animation="";he("reveal").hidden=!1;let l=Ie;Dr.end=Ie+i,qa=p=>{!p&&Ie-l<.4||(qa=null,he("reveal").hidden=!0,fe.mesh.visible=!1,be.whoosh(-1),r())}});async function O1(){let n=Ve,e=Vi>di()&&n.new&&tf[n.new],t=n.n||1,i=()=>Ve===n&&ye==="card";be.star(0),setTimeout(()=>Hi(n.goal),350),await Dr(Mt(n.goal),"LEVEL "+Vi,(n.beds?"PUT ":"MAKE ")+Da[Mt(n.goal)].toUpperCase()+(n.beds?" TO BED":"")+(t>1?" \xD7"+t:""),1.9),i()&&(e&&!n.lesson&&(be.star(1),await Dr(e[0],e[1],e[2],3),!i())||(ye="play",ir("play"),tr=Ie,he("goal").animate([{transform:"scale(2.2)"},{transform:"scale(1)"}],{duration:420,easing:"cubic-bezier(.3,1.6,.5,1)"})))}function ja(n){n&&(ye!=="play"||G.over||G.won)||!n&&ye!=="pause"||(ye=n?"pause":"play",he("pause").hidden=!n,cn(),be.tap(),he("sfxBtn").classList.toggle("off",!ve.sfx),he("musBtn").classList.toggle("off",!ve.music))}var nn=null;function fm(n){ye="win",Hl(n.x,n.y,99),cn(),Un(),he("hand").hidden=!0,ln=!1,Er(!1),an=.25,Gi=.16;let e=Vi>di(),t=Ve;e&&(ve.done[Gt]=Vi),Gl=e&&Gt===0&&Ia[Vi]?Pa.find(s=>s.id===Ia[Vi]):null;let i=e?t.pay:Math.round(t.pay*.4);ve.coins+=i,ei(),k.shake(1.1),k.punch(1),k.flapKick(14),Te.confetti(150),be.star(3),setTimeout(()=>Hi(t.goal),250),Rn([20,30,60]);for(let s=0;s<3;s++)Te.light("ring",n.x,n.y,80,20,300+s*120,En[s],.6+s*.15);let r=n.id;setTimeout(()=>{if(ye!=="win")return;G.cats=G.cats.filter(o=>o.id!==r),sn(r),fe.reset(Mt(t.goal),n.r,{hi:!0}),fe.mesh.castShadow=!1,fe.mesh.visible=!0,fe.x=n.x,fe.y=n.y,fe.feel("joy",99),fe.kick(-4,6,1),nn={t:0,x:n.x,y:n.y,r:n.r},be.whoosh();let s=[...G.cats].sort((o,c)=>c.y-o.y),a=Math.min(110,900/Math.max(1,s.length));s.forEach((o,c)=>setTimeout(()=>{ye==="win"&&(G.cats=G.cats.filter(h=>h!==o),sn(o.id),Te.burst("bead",o.x,o.y,12,_u(o),{speed:330,size:6}),Te.light("ring",o.x,o.y,60,o.r*.5,o.r*1.9,"#ffffff",.3),hm(1,o.x,o.y),be.crack("yarn"))},260+c*a)),setTimeout(()=>{ye==="win"&&B1(i)},520+s.length*a)},620)}function B1(n){ye="result",ir("result win"),he("result").hidden=!1,he("rname").textContent=Da[Mt(Ve.goal)];let e=he("rpay"),t=performance.now();e.innerHTML=`<img src="${mt.coin.url}"><b>0</b>`,Te.confetti(90),In=ve.coins-n,$n();let i=()=>{if(ye!=="result")return In=ve.coins,$n();let r=Math.min(1,(performance.now()-t)/700),s=Math.round(n*r);e.lastChild.textContent="+"+s,In=ve.coins-n+s,$n(),r<1?(be.coin(Math.floor(r*12)),requestAnimationFrame(i)):be.cash()};i()}async function mm(){if(ye!=="result")return;if(be.tap(),he("result").hidden=!0,Gl){let e=Gl,t=Ve;if(Gl=null,be.star(2),Te.confetti(90),await Dr(e.id,e.name.toUpperCase()+"!",`<img src="${mt.bag.url}"><img src="${mt.coin.url}">${e.cost}`,3.5),Ve!==t||ye!=="card")return}if(Vi<9)return Ka(Vi+1);let n=Gt+1;if(n<5&&!(ve.met||=[]).includes(n)){on.classList.add("busy");try{await Vl(n)}catch{return on.classList.remove("busy"),Qn()}return on.classList.remove("busy"),ye!=="result"&&ye!=="card"||(ve.met.push(n),ei(),Gt=n,be.star(3),Te.confetti(160),setTimeout(()=>Hi(1),300),await Dr(n*10+3,["","DOGS!","POND!","FOREST!","SNOW!"][n],"",3),ye!=="card")?void 0:Qn(n)}Qn()}function gm(){ye="result",cn(),Un(null),ir("result"+(Ve?" lose":"")),he("result").hidden=!1,he("reviveBtn").hidden=Vs,he("revCoin").hidden=ve.coins<60,he("revAd").hidden=ve.coins>=60;let n=he("rstars").querySelectorAll("img");if(n.forEach(s=>s.classList.remove("on")),he("rbest").textContent="",nn=null,fe.reset(Mt(Ve?Ve.goal:G.best),88,{hi:!0}),fe.z=290,fe.mesh.castShadow=!1,fe.x=k.X0,fe.y=k.toWorld(0,ui(Xs("top")+(Ve?110:250)*De,k.h-Xs("bottom")-(Vs?140:236)*De,.5))[1],fe.r=$e((k.h-(Vs?420:520)*De)*.36,40*De,k.w*.27)/k.ppu,fe.mesh.visible=!0,fe.yaw=-7,fe.spin=1,Ve){fe.feel("scared",99),he("rname").textContent="TOO FULL!";return}Va=G.score>ve.best[Gt],Va&&(ve.best[Gt]=G.score,ei()),(G.stars||Va)&&fe.feel("joy",99),Cn=0;let e=G.score,t=performance.now(),i=900,r=()=>{if(ye!=="result")return;let s=Math.min(1,(performance.now()-t)/i),a=1-(1-s)**3;he("rscore").textContent=Math.round(e*a).toLocaleString("en"),s<1?requestAnimationFrame(r):Va?(he("rbest").textContent="NEW BEST!",Te.confetti(120),be.star(3)):he("rbest").textContent="BEST "+ve.best[Gt].toLocaleString("en")};r();for(let s=0;s<G.stars;s++)setTimeout(()=>{ye==="result"&&(n[s].classList.add("on"),be.star(s),k.shake(.3))},450+s*330)}async function F1(){if(!(Vs||!G.over||ye!=="result")){if(ve.coins>=60)Lu(60),be.cash();else{Fs(!0);let n=await du.rewarded();if(Fs(!1),!n)return}Vs=!0,he("result").hidden=!0,fe.mesh.visible=!1,ye="play",ir("play"),an=1,Za=0,G.rescue(),Ir(),js(),tr=Ie}}function z1(){if(!er(zt))return;ye="book",ir("book"),he("book").hidden=!1,be.tap();let n=he("shelf");n.innerHTML="";for(let e=0;e<10;e++){let t=Da[Mt(e)],i=document.createElement("button"),r=e<=di();i.className=r?"":"no",i.setAttribute("aria-label",r?t:"Not found yet"),i.innerHTML=`<img src="${mt["cat"+Mt(e)].url}" alt="">`,i.onclick=()=>Tu(e),n.append(i)}Tu(di())}function Tu(n){Xa=n;let e=n<=di(),t=he("shelf").offsetHeight,i=(Xs("top")+k.h-t)/2;[...he("shelf").children].forEach((r,s)=>r.classList.toggle("sel",s===n)),fe.reset(Mt(n),$e((k.h-t)/k.ppu*.27,60,150),{hi:!0}),fe.z=290,fe.mesh.castShadow=!1,fe.x=0,fe.y=k.toWorld(0,i-10*De)[1],fe.mesh.visible=!0,fe.u.uDim.value=e?0:.985,fe.sx=1.25,fe.sy=.75,fe.yaw=-6.283,fe.spin=1,he("heroName").textContent=e?Da[Mt(n)]:"?",he("heroName").style.top=k.h-t-58*De+"px",e?Hi(n):be.tap()}function k1(){let n=he("hand");if(ye!=="play"||G.over){n.hidden=!0;return}let e=null;if(ln){let t=on.getBoundingClientRect(),i=r=>{let s=r.getBoundingClientRect();return[s.left-t.left+s.width/2,s.top-t.top+s.height*.3]};if(it){let r=G.cats.find(s=>s.tier===1);r&&(e=k.toScreen(r.x,r.y+r.r*.3))}else he("tray").classList.contains("open")?e=he("tools").firstChild&&i(he("tools").firstChild):e=i(he("bagBtn"))}n.hidden=!e&&!Pu,!n.hidden&&(n.classList.toggle("point",!!e),e?(n.style.left=e[0]+"px",n.style.top=e[1]+"px"):(n.style.left="50%",n.style.top=k.toScreen(0,k.cy+175)[1]+"px"))}var cn=()=>{he("tray").classList.remove("open"),he("modtray").classList.remove("open"),he("getSheet").classList.remove("open")},G1=n=>ve.coins>=n.cost?`<img src="${mt.coin.url}" alt="">${n.cost}`:`<img class="vid" src="${mt.video.url}" alt="Watch an ad">`;function vm(){if(ye!=="play"||G.over||it)return;let n=he("tools");n.innerHTML="";for(let e of am()){let t=document.createElement("button");t.className="tile",t.setAttribute("aria-label",`${e.name}, ${e.cost} coins`),t.innerHTML=`<img src="${mt[e.id].url}" alt=""><span>${G1(e)}</span>`,t.onclick=()=>H1(e,t),n.append(t)}he("tray").classList.add("open"),be.whoosh()}var V1=n=>{be.nope(),n.animate([0,-7,7,-5,5,0].map(e=>({transform:`translateX(${e*De}px)`})),260)};async function H1(n,e){let t=ve.coins<n.cost,i={shake:()=>G.cats.length,vacuum:()=>G.cats.some(r=>r.tier<G.low+2&&!r.kind&&!r.busy),rainbow:()=>!G.now.wild,swap:()=>!0,laser:()=>G.cats.some(r=>G.canHit("laser",r)),wand:()=>G.cats.some(r=>G.canHit("wand",r))}[n.id];if(!i())return V1(e);if(t){Fs(!0);let r=await du.rewarded();if(Fs(!1),!r)return}if(be.tap(),cn(),tr=Ie,n.id==="laser"||n.id==="wand")return nm=t,Un(n.id);t||Lu(n.cost),{shake:()=>G.shake(),swap:()=>G.swap(),rainbow:()=>G.wildcard(),vacuum:()=>G.vacuum()}[n.id]()}var Lu=n=>{ve.coins-=n,In=ve.coins,$n(),ei()};function Un(n=null){it=n,he("cancelBtn").hidden=!n,he("bagBtn").hidden=!!n||!am().length,n&&(rn.reset(n,34),Te?.light("ring",ft,G.dropY,60,10,80,"#ffffff",.4))}function W1(n,e){let t=null,i=1e9;for(let s of G.cats){let a=Math.hypot(s.x-n,s.y-e)-s.r;a<14&&a<i&&!s.busy&&(i=a,t=s)}if(!t)return;if(!G.canHit(it,t)||ln&&t.tier!==1)return ki(t).kick(5,-5,1),be.nope();let r=Pa.find(s=>s.id===it);nm||Lu(r.cost),ln&&(ln=!1,he("hand").hidden=!0),ve.bought=!0,ei(),it==="laser"?G.zap(t):G.growUp(t),Un(),tr=Ie}function X1(){let n=he("mods");n.innerHTML="";for(let e of qh){let t=document.createElement("button"),i=ve.mods.includes(e.id);t.className="tile"+(i?" on":""),t.setAttribute("aria-label",e.name),t.setAttribute("aria-pressed",i),t.innerHTML=`<img src="${mt[e.id].url}" alt="">`,t.onclick=()=>{let r=ve.mods.indexOf(e.id);r<0?ve.mods.push(e.id):ve.mods.splice(r,1),ei(),t.classList.toggle("on",r<0),t.setAttribute("aria-pressed",r<0),t.firstChild.animate([{transform:"scale(1.35) rotate(-12deg)"},{transform:"scale(1)"}],260),r<0?be.coin(2):be.tap(),ym()},n.append(t)}he("modtray").classList.add("open"),be.whoosh()}function ym(){let n=new Sr({mods:ve.mods}).mult,e=he("modMult");e.hidden=n===1,e.textContent="\xD7"+n.toFixed(2).replace(/0$/,"")}var Iu=n=>{let e=he("gl").getBoundingClientRect();return k.toWorld(n.clientX-e.left,n.clientY-e.top)},Nr=he("gl"),xm=n=>{let e=Nr.getBoundingClientRect();Gs.x=n.clientX-e.left,Gs.y=n.clientY-e.top,Yl=n.pointerType==="mouse"};Nr.addEventListener("pointerleave",()=>{Yl=!1});Nr.addEventListener("pointerdown",n=>{xm(n),$l=!0,Yn();let[e,t]=Iu(n);if(oi={x:e,y:t},document.querySelector(".sheet.open"))return cn(),tr=Ie,be.whoosh(-1);kt=n.pointerId;try{Nr.setPointerCapture(kt)}catch{}if(ye==="home"){if(!er(zt))return fe.kick(5,-5,1);let i=k.toScreen(0,k.low)[1];if(k.toScreen(0,t)[1]>i-62*k.ppu*k.near&&k.toScreen(0,t)[1]<i){let r=Math.round(e/k.near/k.gapOf(10)+4.5);r>0&&r<10&&r<=di()+1?(Ys(r),be.tap(),k.badge(r,!1,!1),k.badge(r,r<=di(),!0),Tt.get(G.cats.find(a=>a.tier===r)?.id)?.kick(6,-7,1.5),r<=di()&&Hi(r)):be.nope();return}for(let r of G.cats)if(Math.hypot(r.x-e,r.y-t)<r.r){let s=ki(r);s.kick(6,-7,1.6),s.feel("joy",.9),r.vy+=210,r.w+=(ht()-.5)*5,Hi(r.tier),Te.burst("heart",e,t,5,["#ff5d86","#ffb3c8"],{speed:200,size:7})}}else ye==="book"?(fe.kick(6,-7,1.6),fe.feel("joy",1),Xa<=di()&&Hi(Xa)):ye==="play"&&!it&&G.aim(e)});Nr.addEventListener("pointermove",n=>{xm(n);let[e,t]=Iu(n);(n.pointerType==="mouse"||kt!==null)&&(ye==="book"&&kt!==null&&(fe.yaw+=(e-oi.x)*.012),oi={x:e,y:t},ye==="play"&&!it&&G.aim(e))});Nr.addEventListener("pointerup",n=>{if(kt===null)return;kt=null;let[e,t]=Iu(n);if(!(ye!=="play"||G.over||he("tray").classList.contains("open"))){if(it)return W1(e,t);if(!(Ie-tr<.15||k.out>.3)){if(G.aim(e),Math.abs(G.x-k.cx)>k.half){Pn=G.x;return}Wa=.25}}});Nr.addEventListener("pointercancel",()=>{kt=null});var Wa=0;addEventListener("keydown",n=>{n.repeat&&n.code==="Space"||((n.code==="ArrowLeft"||n.code==="KeyA")&&(Ws=-1),(n.code==="ArrowRight"||n.code==="KeyD")&&(Ws=1),n.code==="Space"&&ye==="play"&&!it&&document.activeElement.tagName!=="BUTTON"&&(Wa=.25),n.code==="Escape"&&(it?Un():ye==="play"?ja(!0):ye==="pause"&&ja(!1)))});addEventListener("keyup",n=>{/Arrow|Key[AD]/.test(n.code)&&(Ws=0)});var Ut=(n,e)=>he(n).addEventListener("click",t=>{t.currentTarget.blur(),$l=!0,Yn(),e()});Ut("playBtn",()=>{on.classList.contains("busy")||dm()});Ut("prevW",()=>{Zs(zt+4),be.whoosh(-1)});Ut("nextW",()=>{Zs(zt+1),be.whoosh()});Ut("modsBtn",X1);Ut("getBtn",async()=>{if(he("getSheet").classList.contains("open"))return cn();be.tap(),cn(),await $f()&&be.whoosh()});Ut("bookBtn",z1);Ut("bookX",()=>{Qn(),be.tap()});Ut("pauseBtn",()=>ja(!0));Ut("resumeBtn",()=>ja(!1));Ut("againBtn",()=>{he("pause").hidden=!0,Ka(Vi,!0)});Ut("homeBtn",()=>{be.tap(),Qn()});Ut("bagBtn",vm);Ut("cancelBtn",()=>{Un(),be.tap(),tr=Ie});Ut("sfxBtn",()=>{Ci.sfx=ve.sfx=!ve.sfx,ei(),Ul(),he("sfxBtn").classList.toggle("off",!ve.sfx),be.tap()});Ut("musBtn",()=>{Ci.music=ve.music=!ve.music,ei(),Ul(),he("musBtn").classList.toggle("off",!ve.music),be.tap()});Ut("ragain",()=>Ka(Vi,!0));Ut("nextBtn",mm);Ut("rhome",()=>{be.tap(),Qn()});Ut("reviveBtn",F1);he("reveal").addEventListener("pointerdown",()=>{$l=!0,Yn(),qa?.()});addEventListener("resize",()=>{if(Ja(),ye==="home"){let n=Au;Zs(zt),er(zt)&&Ys(n)}else ye==="book"&&Tu(Xa)});document.addEventListener("visibilitychange",()=>{Fs(document.hidden),document.hidden&&ja(!0)});addEventListener("contextmenu",n=>n.preventDefault());function Ya(n){Ie+=n,om(n);let e=ye==="play"&&k.out<.3&&!he("tray").classList.contains("open")&&document.getElementById("ad").hidden;if((e||ye==="home"||ye==="win"||ye==="card")&&k.sync(n,Ie),Gi>0&&(Gi-=n),an+=(1-an)*(1-Math.exp(-n*(Za?.4:2.2))),k1(),e&&Ws&&!it&&G.aim(G.x+Ws*330*n),Wa>0&&(Wa-=n,e&&!it&&!ln&&Jn>.55&&G.drop()&&(Wa=0)),(e||ye==="home"||ye==="win")&&Gi<=0)for(Bl=Math.min(Bl+n*an,.1);Bl>=_l&&(Bl-=_l,!(G.over&&!G.demo||(G.step(),G.demo&&(G.over=!1,G.overT=0),tm(),Gi>0))););if(tm(),G.over&&!G.demo&&ye==="play"&&(rm-=n)<=0&&gm(),ye==="card"&&Ie>Dr.end&&qa?.(!0),nn&&(ye==="win"||ye==="result")){nn.t+=n;let h=$e(nn.t/.7,0,1),l=1-(1-h)**3;fe.x=ui(nn.x,k.X0,l),fe.y=ui(nn.y,k.toWorld(0,k.h*.435)[1],l)+Math.sin(h*3.14)*50,fe.z=290*l,fe.r=ui(nn.r,U1(.26,.165),l),h<1&&(fe.yaw=(1-l)*-6.28,fe.spin=0)}for(let h of wu)h.clear(),h.animate(n,Ie);for(let h of[...Tt.values(),fe])h.spin&&(h.yaw+=(0-h.yaw)*(1-Math.exp(-n*5)),Math.abs(h.yaw)<.01&&kt===null&&(h.yaw=0,h.spin=0));let t=ye==="home"&&!er(zt);if(P1(Gi>0?0:n*Math.max(.35,an)),t)for(let h of Tt.values())h.mesh.visible=!1;else for(let h of Tt.values())h.mesh.visible=!0;if(L1(n),fe.mesh.visible&&(fe.clear(),ye==="book"&&kt!==null&&(fe.spin=1),Jl(fe,kt!==null?oi.x:k.X0+Math.sin(Ie*.8)*200,kt!==null?oi.y:fe.y+60),fe.animate(n,Ie)),Cr&&(Cr.t-=n)>0){let h=Cr.x-ft,l=Cr.y-G.dropY,p=Math.hypot(h,l);Te.quad("bar",ft+h/2,G.dropY+l/2,90,p/2,9,Math.atan2(l,h),"#ff3355",Cr.t*7),Te.quad("bar",ft+h/2,G.dropY+l/2,91,p/2,3.5,Math.atan2(l,h),"#ffffff",Cr.t*7)}it==="laser"&&kt!==null&&(Te.quad("glow",oi.x,oi.y,95,26,26,0,"#ff2a44",.95),Te.quad("glow",oi.x,oi.y,96,9,9,0,"#ffffff",1));for(let h of G.cats)(h.gold||h.wild)&&ht()<n*5&&Te.light("spark",h.x+(ht()-.5)*h.r*1.7,h.y+(ht()-.5)*h.r*1.7,h.r,4,13+ht()*10,h.gold?"#fff3b0":"#ffd0f4",.5);G.feverT>0&&ht()<n*9&&Te.light("spark",k.X0+(ht()-.5)*2*Math.min(G.W,k.half),k.cy-245+ht()*560,80,6,24,En[ht()*5|0],.6),Te.update(n);let i=G.score;Cn+=(i-Cn)*(1-Math.exp(-n*11)),Math.abs(i-Cn)<1&&(Cn=i);let r=Math.round(Cn).toLocaleString("en");r!==Ya.last&&(he("score").textContent=Ya.last=r);let s=0;for(let h=0;h<3;h++)s+=$e((Cn-(Ca[h-1]||0))/(Ca[h]-(Ca[h-1]||0)),0,1)/3;he("starfill").style.width=s*96.6+"%";let a={pause:.62,card:.74,win:nn?.3:0,result:.74,book:.8}[ye]||0,o=he("boost"),c=G.feverT>0&&!G.demo?["x2",G.feverT/xl]:G.event&&!G.demo?[G.event.id==="float"?"moon":"magnet",G.event.t/10]:null;o.hidden=!c||ye!=="play",c&&(o.dataset.k!==c[0]&&(o.dataset.k=c[0],o.innerHTML=c[0]==="x2"?(Ve?`<img src="${mt.coin.url}">`:"")+"<b>\xD72</b>":`<img src="${mt[c[0]].url}">`),o.style.setProperty("--t",c[1])),k.update(n,Ie,{lookX:ye==="play"?$e((ft-k.X0)/k.half,-1,1)*-.55:Math.sin(Ie*.35)*.5,meter:G.feverT>0?G.feverT/xl:G.demo?.5+.5*Math.sin(Ie*.8):Ve&&!Ve.fever?1:G.fever/100,fever:G.feverT>0&&!G.over,danger:G.demo?0:$e(G.overT/Rs*1.3,0,1),dark:it?.55:G.overT>.4?.3:0,veil:a,line:ye!=="home",rays:ye==="card"||ye==="result"&&!(Ve&&!G.won)||ye==="win"&&nn||ye==="book"&&Xa<=di()?[fe.x,fe.y,fe.r*6.5]:null,push:G.feverT>0?.5:0})}var Eu=0;function _m(n){let e=(n-Eu)/1e3;Eu=n,Ya($e(e,.001,.05)),k.render(),e<.2&&ye==="play"&&(Fl=Fl*.97+e*.03,Fl>.024&&Wl>1.05&&Ie>4&&(Wl=Wl>1.5?1.5:1,Fl=.016,Ja())),requestAnimationFrame(_m)}er(ve.world)||(ve.world=0);await Promise.all([Bf(),tu(ve.world),document.fonts.load("20px Erica"),document.fonts.load("20px Dela","MAKE 0123456789\xD7,")]);k.faces=n=>mt["cat"+Mt(n)]?.canvas;Wf(mt);ou(ve.world,mt);Kn[ve.world]=Promise.resolve();Kn[ve.world].ok=!0;Gt=ve.world;document.querySelectorAll("img[data-i]").forEach(n=>{n.src=mt[n.dataset.i==="cat0"?"cat"+Mt(0):n.dataset.i].url});Te=new Ll(k.scene);ai=Or();vi=Or();fe=Or();rn=Or();It=Or();It.reset("paw",31);vi.mesh.castShadow=!1;vi.mesh.receiveShadow=fe.mesh.receiveShadow=!1;fe.mesh.renderOrder=12;Ur=new Ht;{let n=i=>new Ct({color:i,roughness:.45}),e=new Le(new wt(1,1,.12,56),n("#fff1d8")),t=new Le(new wn(1,.13,18,64),n("#ff5a4f"));e.rotation.x=Math.PI/2,Ur.add(e,t),k.scene.add(Ur)}jl=new Le(new wt(2.1,2.1,1e3,8),new Ct({color:"#fff1d8",roughness:.7}));k.scene.add(jl);G=new Sr;G.demo=!0;fe.reset(Mt(0),1);rn.reset("laser",34);Ja();Qn();Ir();js();ym();$n();k.r.compile(k.scene,k.cam);function Uu(){ve.done=[9,9,9,9,9],ve.met=[1,2,3,4],ve.bought=ve.taught=!0,ve.coins=In=5e3,$n(),ei(),ye==="home"&&Zs(zt)}{let n=0,e=0;he("logo").addEventListener("pointerdown",()=>{let t=performance.now();n=t-e<700?n+1:1,e=t,n===7&&(n=0,Uu(),Yn(),be.star(3),Te.confetti(150),k.shake(.6))})}/[?&]all\b/.test(location.search)&&ve.done.some(n=>n<9)&&Uu();A1&&(window.G={get g(){return G},get mode(){return ye},stage:k,fx:Te,save:ve,icons:mt,get set(){return Gt},camera:om,act:Kl,views:Tt,results:gm,start:Ka,card:Dr,won:fm,next:mm,choose:Ys,setWorld:Zs,get level(){return Ve},get lesson(){return ln},setTool:Un,openTray:vm,update:Ya,play:dm,goHome:Qn,wipe:Jf,S:()=>De,tick(n=1,e=1/60){for(let t=0;t<n;t++)Ya(e);k.render()},unlock:Uu});Eu=performance.now();requestAnimationFrame(_m);window.READY=!0;setTimeout(Qf,1500);
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
