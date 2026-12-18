var Mh=0,zl=1,Sh=2;var ji=1,bh=2,Os=3,Li=0,$e=1,dn=2,Qi=0,Bs=1,Nr=2,kl=3,Hl=4,Th=5;var ts=100,Eh=101,wh=102,Ah=103,Rh=104,Ch=200,Ph=201,Ih=202,Lh=203,Gl=204,Vl=205,Dh=206,Nh=207,Uh=208,Fh=209,Oh=210,Bh=211,zh=212,kh=213,Hh=214,Ia=0,La=1,Da=2,Ts=3,Na=4,Ua=5,Fa=6,Oa=7,Wl=0,Gh=1,Vh=2,Qn=0,Xl=1,ql=2,Yl=3,Zl=4,$l=5,Jl=6,zs=7;var Kl=300,es=301,ks=302,ao=303,oo=304,Es=1e3,An=1001,Ba=1002,Xe=1003,Wh=1004;var Ur=1005;var cn=1006,lo=1007;var kn=1008;var xn=1009,jl=1010,Ql=1011,Hs=1012,co=1013,Hn=1014,Pn=1015,Gn=1016,ho=1017,uo=1018,ns=1020,tc=35902,ec=35899,nc=1021,ic=1022,Vn=1023,di=1026,xi=1027,fo=1028,po=1029,Di=1030,mo=1031;var go=1033,Fr=33776,Or=33777,Br=33778,zr=33779,_o=35840,xo=35841,vo=35842,yo=35843,Mo=36196,So=37492,bo=37496,To=37488,Eo=37489,kr=37490,wo=37491,Ao=37808,Ro=37809,Co=37810,Po=37811,Io=37812,Lo=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Ho=36492,Go=36494,Vo=36495,Wo=36283,Xo=36284,Hr=36285,qo=36286;var fr=2300,za=2301,Ca=2302,Pl=2303,Il=2400,Ll=2401,Dl=2402;var Xh=3200;var Yo=0,qh=1,vi="",Ve="srgb",pr="srgb-linear",mr="linear",he="srgb";var Pa=7680;var Yh=519,Zh=512,$h=513,Jh=514,sc=515,Kh=516,jh=517,rc=518,ac=519,Qh=35044;var oc="300 es",Rn=2e3,ws=2001;function xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tu(){let i=gr("canvas");return i.style.display="block",i}var Xc={},As=null;function lc(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function eu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=eu(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=eu(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zi(...i){let t=i.join(" ");t in Xc||(Xc[t]=!0,zt(...i))}function nu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var iu={[Ia]:Ia,[Da]:Fa,[Na]:Na,[Ts]:Ua,[La]:La,[Fa]:Da,[Oa]:Oa,[Ua]:Ts},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qc=1234567,ur=Math.PI/180,Rs=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function cc(i,t){return(i%t+t)%t}function yd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Md(i,t,e){return i!==t?(e-i)/(t-i):0}function dr(i,t,e){return(1-e)*i+e*t}function Sd(i,t,e,n){return dr(i,t,1-Math.exp(-e*n))}function bd(i,t=1){return t-Math.abs(cc(i,t*2)-t)}function Td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ad(i,t){return i+Math.random()*(t-i)}function Rd(i){return i*(.5-Math.random())}function Cd(i){i!==void 0&&(qc=i);let t=qc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pd(i){return i*ur}function Id(i){return i*Rs}function Ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Nd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*h,o*l);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ru(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var se={DEG2RAD:ur,RAD2DEG:Rs,generateUUID:Gs,clamp:ee,euclideanModulo:cc,mapLinear:yd,inverseLerp:Md,lerp:dr,damp:Sd,pingpong:bd,smoothstep:Td,smootherstep:Ed,randInt:wd,randFloat:Ad,randFloatSpread:Rd,seededRandom:Cd,degToRad:Pd,radToDeg:Id,isPowerOfTwo:Ld,ceilPowerOfTwo:Dd,floorPowerOfTwo:hc,setQuaternionFromProperEuler:Nd,normalize:ru,denormalize:su},gc=class gc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gc.prototype.isVector2=!0;var qt=gc,en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(u!==S||c!==d||l!==f||h!==_){let m=c*d+l*f+h*_+u*S;m<0&&(d=-d,f=-f,_=-_,S=-S,m=-m);let p=1-o;if(m<.9995){let T=Math.acos(m),R=Math.sin(T);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R,c=c*p+d*o,l=l*p+f*o,h=h*p+_*o,u=u*p+S*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+_*o,u=u*p+S*o;let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*u+c*f-l*d,t[e+1]=c*_+h*d+l*u-o*f,t[e+2]=l*_+h*f+o*d-c*u,t[e+3]=h*_-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"YZX":this._x=d*h*u+l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u-d*f*_;break;case"XZY":this._x=d*h*u-l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u+d*f*_;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_c=class _c{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hl.copy(this).projectOnVector(t),this.sub(hl)}reflect(t){return this.sub(hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_c.prototype.isVector3=!0;var z=_c,hl=new z,Yc=new en,xc=class xc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],S=s[0],m=s[3],p=s[6],T=s[1],R=s[4],w=s[7],C=s[2],M=s[5],g=s[8];return r[0]=a*S+o*T+c*C,r[3]=a*m+o*R+c*M,r[6]=a*p+o*w+c*g,r[1]=l*S+h*T+u*C,r[4]=l*m+h*R+u*M,r[7]=l*p+h*w+u*g,r[2]=d*S+f*T+_*C,r[5]=d*m+f*R+_*M,r[8]=d*p+f*w+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,_=e*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=u*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(t,e)),this}rotate(t){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-t)),this}translate(t,e){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xc.prototype.isMatrix3=!0;var Wt=xc,ul=new Wt,Zc=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var ne=Ud();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=gr("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dl(s[a].image)):r.push(dl(s[a]))}else r=dl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Od=0,fl=new z,hn=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=An,s=An,r=cn,a=kn,o=Vn,c=xn,l=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Gs(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case An:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case An:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Kl;hn.DEFAULT_ANISOTROPY=1;var vc=class vc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],_=c[9],S=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,w=(f+1)/2,C=(p+1)/2,M=(h+d)/4,g=(u+S)/4,b=(_+m)/4;return R>w&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=M/n,r=g/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=b/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-_)*(m-_)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(u-S)/T,this.z=(d-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vc.prototype.isVector4=!0;var pe=vc,Ha=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_r=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ro=class ro{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,_,S,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,_,S,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,_=o*h,S=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+_*l,e[5]=d-S*l,e[9]=-o*c,e[2]=S-d*l,e[6]=_+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,_=l*h,S=l*u;e[0]=d+S*o,e[4]=_*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=S+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,_=l*h,S=l*u;e[0]=d-S*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=S-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,_=o*h,S=o*u;e[0]=c*h,e[4]=_*l-f,e[8]=d*l+S,e[1]=c*u,e[5]=S*l+d,e[9]=f*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,_=o*c,S=o*l;e[0]=c*h,e[4]=S-d*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+_,e[10]=d-S*u}else if(t.order==="XZY"){let d=a*c,f=a*l,_=o*c,S=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+S,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,zd)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Mi.crossVectors(n,vn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Mi.crossVectors(n,vn)),Mi.normalize(),aa.crossVectors(vn,Mi),s[0]=Mi.x,s[4]=aa.x,s[8]=vn.x,s[1]=Mi.y,s[5]=aa.y,s[9]=vn.y,s[2]=Mi.z,s[6]=aa.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],S=n[6],m=n[10],p=n[14],T=n[3],R=n[7],w=n[11],C=n[15],M=s[0],g=s[4],b=s[8],U=s[12],L=s[1],F=s[5],O=s[9],k=s[13],P=s[2],H=s[6],X=s[10],Y=s[14],j=s[3],q=s[7],et=s[11],ot=s[15];return r[0]=a*M+o*L+c*P+l*j,r[4]=a*g+o*F+c*H+l*q,r[8]=a*b+o*O+c*X+l*et,r[12]=a*U+o*k+c*Y+l*ot,r[1]=h*M+u*L+d*P+f*j,r[5]=h*g+u*F+d*H+f*q,r[9]=h*b+u*O+d*X+f*et,r[13]=h*U+u*k+d*Y+f*ot,r[2]=_*M+S*L+m*P+p*j,r[6]=_*g+S*F+m*H+p*q,r[10]=_*b+S*O+m*X+p*et,r[14]=_*U+S*k+m*Y+p*ot,r[3]=T*M+R*L+w*P+C*j,r[7]=T*g+R*F+w*H+C*q,r[11]=T*b+R*O+w*X+C*et,r[15]=T*U+R*k+w*Y+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],S=t[7],m=t[11],p=t[15],T=c*f-l*d,R=o*f-l*u,w=o*d-c*u,C=a*f-l*h,M=a*d-c*h,g=a*u-o*h;return e*(S*T-m*R+p*w)-n*(_*T-m*C+p*M)+s*(_*R-S*C+p*g)-r*(_*w-S*M+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],S=t[13],m=t[14],p=t[15],T=e*o-n*a,R=e*c-s*a,w=e*l-r*a,C=n*c-s*o,M=n*l-r*o,g=s*l-r*c,b=h*S-u*_,U=h*m-d*_,L=h*p-f*_,F=u*m-d*S,O=u*p-f*S,k=d*p-f*m,P=T*k-R*O+w*F+C*L-M*U+g*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(o*k-c*O+l*F)*H,t[1]=(s*O-n*k-r*F)*H,t[2]=(S*g-m*M+p*C)*H,t[3]=(d*M-u*g-f*C)*H,t[4]=(c*L-a*k-l*U)*H,t[5]=(e*k-s*L+r*U)*H,t[6]=(m*w-_*g-p*R)*H,t[7]=(h*g-d*w+f*R)*H,t[8]=(a*O-o*L+l*b)*H,t[9]=(n*L-e*O-r*b)*H,t[10]=(_*M-S*w+p*T)*H,t[11]=(u*w-h*M-f*T)*H,t[12]=(o*U-a*F-c*b)*H,t[13]=(e*F-n*U+s*b)*H,t[14]=(S*R-_*C-m*T)*H,t[15]=(h*C-u*R+d*T)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,_=r*u,S=a*h,m=a*u,p=o*u,T=c*l,R=c*h,w=c*u,C=n.x,M=n.y,g=n.z;return s[0]=(1-(S+p))*C,s[1]=(f+w)*C,s[2]=(_-R)*C,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(d+p))*M,s[6]=(m+T)*M,s[7]=0,s[8]=(_+R)*g,s[9]=(m-T)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),c=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let l=1/a,h=1/o,u=1/c;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Rn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),_,S;if(c)_=r/(a-r),S=a*r/(a-r);else if(o===Rn)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ws)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Rn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),_,S;if(c)_=1/(a-r),S=a/(a-r);else if(o===Rn)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===ws)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ro.prototype.isMatrix4=!0;var ie=ro,hs=new z,Fn=new ie,Bd=new z(0,0,0),zd=new z(1,1,1),Mi=new z,aa=new z,vn=new z,Jc=new ie,Kc=new en,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,jc=new z,us=new en,ai=new ie,oa=new z,rr=new z,Hd=new z,Gd=new en,Qc=new z(1,0,0),th=new z(0,1,0),eh=new z(0,0,1),nh={type:"added"},Vd={type:"removed"},ds={type:"childadded",child:null},pl={type:"childremoved",child:null},Ze=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new zn,n=new en,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Wt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Qc,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qc,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(rr,oa,this.up):ai.lookAt(oa,rr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ai),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),ds.child=t,this.dispatchEvent(ds),ds.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ze.DEFAULT_UP=new z(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ve=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),p=this._getHandJoint(l,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;l.inputState.pinching&&d>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},la={h:0,s:0,l:0};function ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=cc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ml(a,r,t+1/3),this.g=ml(a,r,t),this.b=ml(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=au[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ne.workingToColorSpace(Qe.copy(this),t),Math.round(ee(Qe.r*255,0,255))*65536+Math.round(ee(Qe.g*255,0,255))*256+Math.round(ee(Qe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=Ve){ne.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(la);let n=dr(Si.h,la.h,e),s=dr(Si.s,la.s,e),r=dr(Si.l,la.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ft;Ft.NAMES=au;var $i=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new z,oi=new z,gl=new z,li=new z,fs=new z,ps=new z,ih=new z,_l=new z,xl=new z,vl=new z,yl=new pe,Ml=new pe,Sl=new pe,wi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),oi.subVectors(n,e),gl.subVectors(t,e);let a=On.dot(On),o=On.dot(oi),c=On.dot(gl),l=oi.dot(oi),h=oi.dot(gl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return yl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),oi.subVectors(t,e),On.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),On.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),_l.subVectors(t,n);let c=fs.dot(_l),l=ps.dot(_l);if(c<=0&&l<=0)return e.copy(n);xl.subVectors(t,s);let h=fs.dot(xl),u=ps.dot(xl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(fs,a);vl.subVectors(t,r);let f=fs.dot(vl),_=ps.dot(vl);if(_>=0&&f<=_)return e.copy(r);let S=f*l-c*_;if(S<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(ps,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return ih.subVectors(r,s),o=(u-h)/(u-h+(f-_)),e.copy(s).addScaledVector(ih,o);let p=1/(m+S+d);return a=S*p,o=d*p,e.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qe=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),ha.subVectors(this.max,ar),ms.subVectors(t.a,ar),gs.subVectors(t.b,ar),_s.subVectors(t.c,ar),bi.subVectors(gs,ms),Ti.subVectors(_s,gs),Wi.subVectors(ms,_s);let e=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Wi.y,Wi.x,0];return!bl(e,ms,gs,_s,ha)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,ms,gs,_s,ha))?!1:(ua.crossVectors(bi,Ti),e=[ua.x,ua.y,ua.z],bl(e,ms,gs,_s,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new z,new z,new z,new z,new z,new z,new z,new z],Bn=new z,ca=new qe,ms=new z,gs=new z,_s=new z,bi=new z,Ti=new z,Wi=new z,ar=new z,ha=new z,ua=new z,Xi=new z;function bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),c=t.dot(Xi),l=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ue=new z,da=new qt,Xd=0,We=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):su(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ru(t,this.array)}};var xr=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},qd=new qe,or=new z,Tl=new z,fi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Tl)),this.expandByPoint(or.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yd=0,wn=new ie,El=new Ze,xs=new z,yn=new qe,lr=new qe,Ge=new z,Ye=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?vr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return El.lookAt(t),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(yn.min,lr.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,lr.max),yn.expandByPoint(Ge)):(yn.expandByPoint(lr.min),yn.expandByPoint(lr.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ge.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(t,l),Ge.add(xs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new z,c[U]=new z;let h=new z,u=new z,d=new z,f=new qt,_=new qt,S=new qt,m=new z,p=new z;function T(U,L,F){l[U]=l[L]=l[F]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,U),_.fromBufferAttribute(r,L),S.fromBufferAttribute(r,F),u.sub(h),d.sub(h),_.sub(f),S.sub(f);let O=1/(_.x*S.y-S.x*_.y);isFinite(O)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(O),p.copy(d).multiplyScalar(_.x).addScaledVector(u,-S.x).multiplyScalar(O),o[U].add(m),o[L].add(m),o[F].add(m),c[U].add(p),c[L].add(p),c[F].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let U=0,L=R.length;U<L;++U){let F=R[U],O=F.start,k=F.count;for(let P=O,H=O+k;P<H;P+=3)T(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let w=new z,C=new z,M=new z,g=new z;function b(U){M.fromBufferAttribute(s,U),g.copy(M);let L=o[U];w.copy(L),w.sub(M.multiplyScalar(M.dot(L))).normalize(),C.crossVectors(g,L);let O=C.dot(c[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,O)}for(let U=0,L=n.count;U<L;++U)l[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,_=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let p=0;p<h;p++)d[_++]=l[f++]}return new We(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wl=new z,Zd=new z,$d=new Wt,_n=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wl.subVectors(n,e).cross(Zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$d.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jd=0,pi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Bs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hi=new z,Al=new z,fa=new z,pa=new z,Ls=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Al.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Al);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=pa.dot(this.direction),c=-pa.dot(fa),l=pa.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*c-o,d=a*o-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let S=1/h;u*=S,d*=S,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Al).addScaledVector(fa,d),f}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,_=e.x-a.x,S=e.y-a.y,m=e.z-a.z,p=n.x-a.x,T=n.y-a.y,R=n.z-a.z,w=Math.abs(c),C=Math.abs(l),M=Math.abs(h),g,b,U,L,F,O,k,P,H,X,Y,j;if(w>=C&&w>=M?(U=c,O=u,H=_,j=p,c>=0?(g=l,b=h,L=d,F=f,k=S,P=m,X=T,Y=R):(g=h,b=l,L=f,F=d,k=m,P=S,X=R,Y=T)):C>=M?(U=l,O=d,H=S,j=T,l>=0?(g=h,b=c,L=f,F=u,k=m,P=_,X=R,Y=p):(g=c,b=h,L=u,F=f,k=_,P=m,X=p,Y=R)):(U=h,O=f,H=m,j=R,h>=0?(g=c,b=l,L=u,F=d,k=_,P=S,X=p,Y=T):(g=l,b=c,L=d,F=u,k=S,P=_,X=T,Y=p)),U===0)return null;let q=g/U,et=b/U,ot=1/U,Ct=L-q*O,Bt=F-et*O,tt=k-q*H,dt=P-et*H,st=X-q*j,ht=Y-et*j,Q=st*dt-ht*tt,Et=Ct*ht-Bt*st,Ut=tt*Bt-dt*Ct;if(s){if(Q<0||Et<0||Ut<0)return null}else if((Q<0||Et<0||Ut<0)&&(Q>0||Et>0||Ut>0))return null;let Mt=Q+Et+Ut;if(Mt===0)return null;let Jt=ot*(Q*O+Et*H+Ut*j);return(Mt>0?Jt<0:Jt>0)?null:this.at(Jt/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sh=new ie,qi=new Ls,ma=new fi,rh=new z,ga=new z,_a=new z,xa=new z,Rl=new z,va=new z,ah=new z,ya=new z,me=class extends Ze{constructor(t=new Ye,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Rl.fromBufferAttribute(u,t),a?va.addScaledVector(Rl,h):va.addScaledVector(Rl.sub(e),h))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(ma.containsPoint(qi.origin)===!1&&(qi.intersectSphere(ma,rh)===null||qi.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(sh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let m=d[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),R=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=T,C=R;w<C;w+=3){let M=o.getX(w),g=o.getX(w+1),b=o.getX(w+2);s=Ma(this,p,t,n,l,h,u,M,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=_,p=S;m<p;m+=3){let T=o.getX(m),R=o.getX(m+1),w=o.getX(m+2);s=Ma(this,a,t,n,l,h,u,T,R,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let m=d[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),R=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=T,C=R;w<C;w+=3){let M=w,g=w+1,b=w+2;s=Ma(this,p,t,n,l,h,u,M,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let m=_,p=S;m<p;m+=3){let T=m,R=m+1,w=m+2;s=Ma(this,a,t,n,l,h,u,T,R,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Kd(i,t,e,n,s,r,a,o){let c;if(t.side===$e?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Li,o),c===null)return null;ya.copy(o),ya.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ya);return l<e.near||l>e.far?null:{distance:l,point:ya.clone(),object:i}}function Ma(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ga),i.getVertexPosition(c,_a),i.getVertexPosition(l,xa);let h=Kd(i,t,e,n,ga,_a,xa,ah);if(h){let u=new z;wi.getBarycoord(ah,ga,_a,xa,u),s&&(h.uv=wi.getInterpolatedAttribute(s,o,c,l,u,new qt)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,c,l,u,new qt)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};wi.getNormal(ga,_a,xa,d.normal),h.face=d,h.barycoord=u}return h}var yr=class extends hn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Xe,h=Xe,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new ie,oh=new ie,Sa=[],lh=new qe,jd=new ie,cr=new me,hr=new fi,Sr=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),lh.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(lh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),hr.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),oh.multiplyMatrices(n,vs),cr.matrixWorld=oh,cr.raycast(t,Sa);for(let a=0,o=Sa.length;a<o;a++){let c=Sa[a];c.instanceId=r,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,fo,Pn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yi=new fi,Qd=new qt(.5,.5),ba=new z,Ai=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],S=r[9],m=r[10],p=r[11],T=r[12],R=r[13],w=r[14],C=r[15];if(s[0].setComponents(l-a,f-h,p-_,C-T).normalize(),s[1].setComponents(l+a,f+h,p+_,C+T).normalize(),s[2].setComponents(l+o,f+u,p+S,C+R).normalize(),s[3].setComponents(l-o,f-u,p-S,C-R).normalize(),n)s[4].setComponents(c,d,m,w).normalize(),s[5].setComponents(l-c,f-d,p-m,C-w).normalize();else if(s[4].setComponents(l-c,f-d,p-m,C-w).normalize(),e===Rn)s[5].setComponents(l+c,f+d,p+m,C+w).normalize();else if(e===ws)s[5].setComponents(c,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Qd.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ch=new ie,Va=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ai),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ds=class extends pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hh=new ie,Nl=new Ls,Ta=new fi,Ea=new z,br=class extends Ze{constructor(t=new Ye,e=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;hh.copy(s).invert(),Nl.copy(t.ray).applyMatrix4(hh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let _=d,S=f;_<S;_++){let m=l.getX(_);Ea.fromBufferAttribute(u,m),uh(Ea,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,S=f;_<S;_++)Ea.fromBufferAttribute(u,_),uh(Ea,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function uh(i,t,e,n,s,r,a){let o=Nl.distanceSqToPoint(i);if(o<e){let c=new z;Nl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends hn{constructor(t=[],e=es,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gi=class extends hn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends hn{constructor(t,e,n=Hn,s,r,a,o=Xe,c=Xe,l,h=di,u=1){if(h!==di&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends _i{constructor(t,e=Hn,n=es,s,r,a=Xe,o=Xe,c,l=di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function _(S,m,p,T,R,w,C,M,g,b,U){let L=w/g,F=C/b,O=w/2,k=C/2,P=M/2,H=g+1,X=b+1,Y=0,j=0,q=new z;for(let et=0;et<X;et++){let ot=et*F-k;for(let Ct=0;Ct<H;Ct++){let Bt=Ct*L-O;q[S]=Bt*T,q[m]=ot*R,q[p]=P,l.push(q.x,q.y,q.z),q[S]=0,q[m]=0,q[p]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ct/g),u.push(1-et/b),Y+=1}}for(let et=0;et<b;et++)for(let ot=0;ot<g;ot++){let Ct=d+ot+H*et,Bt=d+ot+H*(et+1),tt=d+(ot+1)+H*(et+1),dt=d+(ot+1)+H*et;c.push(Ct,Bt,dt),c.push(Bt,tt,dt),j+=6}o.addGroup(f,j,U),f+=j,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ar=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new z,h=new qt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,S=[],m=n/2,p=0;T(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(f,2));function T(){let w=new z,C=new z,M=0,g=(e-t)/n;for(let b=0;b<=r;b++){let U=[],L=b/r,F=L*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,P=k*c+o,H=Math.sin(P),X=Math.cos(P);C.x=F*H,C.y=-L*n+m,C.z=F*X,u.push(C.x,C.y,C.z),w.set(H,g,X).normalize(),d.push(w.x,w.y,w.z),f.push(k,1-L),U.push(_++)}S.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let L=S[U][b],F=S[U+1][b],O=S[U+1][b+1],k=S[U][b+1];(t>0||U!==0)&&(h.push(L,F,k),M+=3),(e>0||U!==r-1)&&(h.push(F,O,k),M+=3)}l.addGroup(p,M,0),p+=M}function R(w){let C=_,M=new qt,g=new z,b=0,U=w===!0?t:e,L=w===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*L,0),d.push(0,L,0),f.push(.5,.5),_++;let F=_;for(let O=0;O<=s;O++){let P=O/s*c+o,H=Math.cos(P),X=Math.sin(P);g.x=U*X,g.y=m*L,g.z=U*H,u.push(g.x,g.y,g.z),d.push(0,L,0),M.x=H*.5+.5,M.y=X*.5*L+.5,f.push(M.x,M.y),_++}for(let O=0;O<s;O++){let k=C+O,P=F+O;w===!0?h.push(P,P+1,k):h.push(P+1,P,k),b+=3}l.addGroup(p,b,w===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rr=class i extends Ye{constructor(t=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new z,d=new qt,f=new z,_=new z,S=new z,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,S.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),c.push(S.x,S.y,S.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),c.push(f.x,f.y,f.z),S.copy(_)}for(let T=0;T<=e;T++){let R=n+T*h*s,w=Math.sin(R),C=Math.cos(R);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*w,u.y=t[M].y,u.z=t[M].x*C,a.push(u.x,u.y,u.z),d.x=T/e,d.y=M/(t.length-1),o.push(d.x,d.y);let g=c[3*M+0]*w,b=c[3*M+1],U=c[3*M+0]*C;l.push(g,b,U)}}for(let T=0;T<e;T++)for(let R=0;R<t.length-1;R++){let w=R+T*t.length,C=w,M=w+t.length,g=w+t.length+1,b=w+1;r.push(C,M,b),r.push(g,b,M)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ri=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],_=[],S=[],m=[];for(let p=0;p<h;p++){let T=p*d-a;for(let R=0;R<l;R++){let w=R*u-r;_.push(w,-T,0),S.push(0,0,1),m.push(R/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<o;T++){let R=T+l*p,w=T+l*(p+1),C=T+1+l*(p+1),M=T+1+l*p;f.push(R,w,M),f.push(w,C,M)}this.setIndex(f),this.setAttribute("position",new be(_,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dh(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var ou={clone:is,merge:nn},ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ns=class extends pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},un=class extends Ns{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xa=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:r=t,o=2*e-n;break;case Dl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ll:a=t,c=2*n-e;break;case Dl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),S=_*_,m=S*_,p=-d*m+2*d*S-d*_,T=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*_+1,R=(-1-f)*m+(1.5+f)*S+.5*_,w=f*m-f*S;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+T*a[l+C]+R*a[c+C]+w*a[u+C];return r}},Za=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},$a=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-e)/(s-e),S=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*S+a[c+m]*_;return r}let d=o*2,f=t-1;for(let _=0;_!==o;++_){let S=a[l+_],m=a[c+_],p=f*d+_*2,T=u[p],R=u[p+1],w=t*d+_*2,C=h[w],M=h[w+1],g=rf(n,e,T,C,s);r[_]=lu(g,S,R,M,m)}return r}};function lu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=lu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=sf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wa(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case Pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wa(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wa(this.settings)&&(ph(this.settings.inTangents,t),ph(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&vd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let S=e[u+_];if(S!==e[d+_]||S!==e[f+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ph(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=za;var Pi=class extends Sn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=fr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="color";var ja=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)en.slerpFlat(r,0,a,l-o,a,l,c);return r}},Cr=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=fr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="vector";var eo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],_=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cu=new eo,no=class{constructor(t){this.manager=t!==void 0?t:cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Us=class extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cl=new ie,mh=new z,gh=new z,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mh.setFromMatrixPosition(t.matrixWorld),e.position.copy(mh),gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ws||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new z,Ra=new en,Jn=new z,Ir=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ra,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Aa,Ra,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new z,_h=new qt,xh=new qt,tn=class extends Ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,_h,xh),e.subVectors(xh,_h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lr=class extends Ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ul=class extends io{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,Ss=1,Fs=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new tn(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new tn(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new tn(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let c=new tn(Ms,Ss,t,e);c.layers=this.layers,this.add(c);let l=new tn(Ms,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},so=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",af=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",of="[^"+fc.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",pc),cf=/(WCOD+)?/.source.replace("WCOD",of),hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),df=new RegExp("^"+lf+cf+hf+uf+"$"),ff=["material","materials","bones","map"],Fl=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(af,"")}static parseTrackName(t){let e=df.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ff.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Fl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mm=new Float32Array(1);var vh=new ie,Dr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(t,e=!0,n=[]){return Ol(t,this,n,e),n.sort(yh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ol(t[s],this,n,e);return n.sort(yh),n}};function yh(i,t){return i.distance-t.distance}function Ol(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ol(r[a],t,e,!0)}}var yc=class yc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yc.prototype.isMatrix2=!0;var Bl=yc;function mc(i,t,e,n){let s=pf(n);switch(e){case nc:return i*t;case fo:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case ic:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case _o:case vo:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case So:case To:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case kr:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hr:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pf(i){switch(i){case xn:case jl:return{byteLength:1,components:1};case Hs:case Ql:case Gn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Hn:case co:case Pn:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Iu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gf(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],S=u[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,u[d]=S)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let S=u[f];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,pp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,e0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h0=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,b0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,E0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,N0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,F0=`#define NORMAL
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
}`,O0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B0=`#define PHONG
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
}`,z0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,k0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,G0=`#define TOON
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
}`,V0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Z0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:_f,alphahash_pars_fragment:xf,alphamap_fragment:vf,alphamap_pars_fragment:yf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:bf,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:wf,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:Pf,bumpmap_pars_fragment:If,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:Bf,color_vertex:zf,common:kf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Zf,envmap_common_pars_fragment:$f,envmap_pars_fragment:Jf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:tp,fog_fragment:ep,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:_p,lightprobes_pars_fragment:xp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:wp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Pp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Lp,morphtarget_vertex:Dp,normal_fragment_begin:Np,normal_fragment_maps:Up,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Vp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:Zp,dithering_pars_fragment:$p,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Kp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:h0,transmission_pars_fragment:u0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:_0,backgroundCube_vert:x0,backgroundCube_frag:v0,cube_vert:y0,cube_frag:M0,depth_vert:S0,depth_frag:b0,distance_vert:T0,distance_frag:E0,equirect_vert:w0,equirect_frag:A0,linedashed_vert:R0,linedashed_frag:C0,meshbasic_vert:P0,meshbasic_frag:I0,meshlambert_vert:L0,meshlambert_frag:D0,meshmatcap_vert:N0,meshmatcap_frag:U0,meshnormal_vert:F0,meshnormal_frag:O0,meshphong_vert:B0,meshphong_frag:z0,meshphysical_vert:k0,meshphysical_frag:H0,meshtoon_vert:G0,meshtoon_frag:V0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:Y0,sprite_vert:Z0,sprite_frag:$0},wt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},ei={basic:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:nn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:nn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:nn([wt.points,wt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:nn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:nn([wt.common,wt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:nn([wt.sprite,wt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:nn([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:nn([wt.lights,wt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ei.physical={uniforms:nn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Zo={r:0,b:0,g:0},J0=new ie,Lu=new Wt;Lu.set(-1,0,0,0,1,0,0,0,1);function K0(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(T){let R=T.isScene===!0?T.background:null;if(R&&R.isTexture){let w=T.backgroundBlurriness>0;R=t.get(R,w)}return R}function _(T){let R=!1,w=f(T);w===null?m(a,o):w&&w.isColor&&(m(w,1),R=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,R){let w=f(R);w&&w.isCubeTexture?(l===void 0&&(l=new me(new jn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:is(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,M,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(R.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lu),l.material.toneMapped=ne.getTransfer(w.colorSpace)!==he,(h!==w||u!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new me(new Ri(2,2),new Cn({name:"BackgroundMaterial",uniforms:is(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=ne.getTransfer(w.colorSpace)!==he,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,R){T.getRGB(Zo,dc(i)),e.buffers.color.setClear(Zo.r,Zo.g,Zo.b,R,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,R=1){a.set(T),o=R,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,m(a,o)},render:_,addToRenderList:S,dispose:p}}function j0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,O,k,P,H){let X=!1,Y=u(F,P,k,O);r!==Y&&(r=Y,l(r.object)),X=f(F,P,k,H),X&&_(F,P,k,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,w(F,O,k,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,O,k,P){let H=P.wireframe===!0,X=n[O.id];X===void 0&&(X={},n[O.id]=X);let Y=F.isInstancedMesh===!0?F.id:0,j=X[Y];j===void 0&&(j={},X[Y]=j);let q=j[k.id];q===void 0&&(q={},j[k.id]=q);let et=q[H];return et===void 0&&(et=d(c()),q[H]=et),et}function d(F){let O=[],k=[],P=[];for(let H=0;H<e;H++)O[H]=0,k[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,O,k,P){let H=r.attributes,X=O.attributes,Y=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let ot=H[q],Ct=X[q];if(Ct===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(Ct=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(Ct=F.instanceColor)),ot===void 0||ot.attribute!==Ct||Ct&&ot.data!==Ct.data)return!0;Y++}return r.attributesNum!==Y||r.index!==P}function _(F,O,k,P){let H={},X=O.attributes,Y=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let ot=X[q];ot===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(ot=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(ot=F.instanceColor));let Ct={};Ct.attribute=ot,ot&&ot.data&&(Ct.data=ot.data),H[q]=Ct,Y++}r.attributes=H,r.attributesNum=Y,r.index=P}function S(){let F=r.newAttributes;for(let O=0,k=F.length;O<k;O++)F[O]=0}function m(F){p(F,0)}function p(F,O){let k=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;k[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),H[F]!==O&&(i.vertexAttribDivisor(F,O),H[F]=O)}function T(){let F=r.newAttributes,O=r.enabledAttributes;for(let k=0,P=O.length;k<P;k++)O[k]!==F[k]&&(i.disableVertexAttribArray(k),O[k]=0)}function R(F,O,k,P,H,X,Y){Y===!0?i.vertexAttribIPointer(F,O,k,H,X):i.vertexAttribPointer(F,O,k,P,H,X)}function w(F,O,k,P){S();let H=P.attributes,X=k.getAttributes(),Y=O.defaultAttributeValues;for(let j in X){let q=X[j];if(q.location>=0){let et=H[j];if(et===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(et=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(et=F.instanceColor)),et!==void 0){let ot=et.normalized,Ct=et.itemSize,Bt=t.get(et);if(Bt===void 0)continue;let tt=Bt.buffer,dt=Bt.type,st=Bt.bytesPerElement,ht=dt===i.INT||dt===i.UNSIGNED_INT||et.gpuType===co;if(et.isInterleavedBufferAttribute){let Q=et.data,Et=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ut=et.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)p(q.location+Mt,Q.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)m(q.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<q.locationSize;Mt++)R(q.location+Mt,Ct/q.locationSize,dt,ot,Et*st,(Ut+Ct/q.locationSize*Mt)*st,ht)}else{if(et.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)p(q.location+Q,et.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Q=0;Q<q.locationSize;Q++)m(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Q=0;Q<q.locationSize;Q++)R(q.location+Q,Ct/q.locationSize,dt,ot,Ct*st,Ct/q.locationSize*Q*st,ht)}}else if(Y!==void 0){let ot=Y[j];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(q.location,ot);break;case 3:i.vertexAttrib3fv(q.location,ot);break;case 4:i.vertexAttrib4fv(q.location,ot);break;default:i.vertexAttrib1fv(q.location,ot)}}}}T()}function C(){U();for(let F in n){let O=n[F];for(let k in O){let P=O[k];for(let H in P){let X=P[H];for(let Y in X)h(X[Y].object),delete X[Y];delete P[H]}}delete n[F]}}function M(F){if(n[F.id]===void 0)return;let O=n[F.id];for(let k in O){let P=O[k];for(let H in P){let X=P[H];for(let Y in X)h(X[Y].object),delete X[Y];delete P[H]}}delete n[F.id]}function g(F){for(let O in n){let k=n[O];for(let P in k){let H=k[P];if(H[F.id]===void 0)continue;let X=H[F.id];for(let Y in X)h(X[Y].object),delete X[Y];delete H[F.id]}}}function b(F){for(let O in n){let k=n[O],P=F.isInstancedMesh===!0?F.id:0,H=k[P];if(H!==void 0){for(let X in H){let Y=H[X];for(let j in Y)h(Y[j].object),delete Y[j];delete H[X]}delete k[P],Object.keys(k).length===0&&delete n[O]}}}function U(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:T}}function Q0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Vn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==xn&&g!==Pn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:w,maxSamples:C,samples:M}}function e1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _n,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,R=T*4,w=p.clippingState||null;c.value=w,w=h(_,d,R,f);for(let C=0;C!==R;++C)w[C]=e[C];p.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=c.value,_!==!0||m===null){let p=f+S*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,w=f;R!==S;++R,w+=4)a.copy(u[R]).applyMatrix4(T,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var Wr=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Qi});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=cn),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hu=256,n1=3,i1=20,Du=256,Nu=16,s1=3,r1=new z,a1=new Ft,ss=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new me(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=r1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,_=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(a1));let m=new Fs(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hu,hc(t))}_fromTexture(t,e){t.mapping===es||t.mapping===ks?this._setSize(t.image.length===0?hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uu(t,!1,!1),n=Math.log2(t)-n1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===es||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=du()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=l1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Du*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function uu(i,t,e){return new Wr(i,{minFilter:kn,generateMipmaps:t,type:Gn,colorSpace:pr,depthBuffer:e})}function qr(i,t,e){return new Cn({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:$e,blending:Qi,depthTest:!1,depthWrite:!1})}function o1(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Du}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l1(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c1(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function du(){return qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fu(){return qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function h1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ao||f===oo)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let S=new Wr(_.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",l),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===ao||f===oo,S=f===es||f===ks;if(_||S){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new ss(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let T=d.image;return _&&T&&T.height>0||S&&T&&c(T)?(n===null&&(n=new ss(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ao?d.mapping=es:f===oo&&(d.mapping=ks),d}function c(d){let f=0,_=6;for(let S=0;S<_;S++)d[S]!==void 0&&f++;return f===_}function l(d){let f=d.target;f.removeEventListener("dispose",l);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function u1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zi("WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function u(_){let S=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let T=S!==null?S.array.length:m.array.length/3-1,R=m.count>=65535?vr:xr,w=new R(Math.ceil(T/3)*6,1),C=w.array;if(S!==null){let g=S.array;p=S.version;for(let b=0,U=0;b<T;b+=3){let L=g[b+0],F=g[b+1],O=g[b+2];C[U++]=L,C[U++]=F,C[U++]=F,C[U++]=O,C[U++]=O,C[U++]=L}}else{p=m.version;for(let g=0,b=0;g<T;g+=3){let U=g+0,L=g+1,F=g+2;C[b++]=U,C[b++]=L,C[b++]=L,C[b++]=F,C[b++]=F,C[b++]=U}}w.version=p;let M=r.get(_);M&&t.remove(M),r.set(_,w)}function d(_){let S=r.get(_);if(S){let m=_.index;m!==null&&S.version<m.version&&u(_)}else u(_);return r.get(_)}function f(){for(let _ in s){let S=s[_].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function f1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let S=0;for(let m=0;m<f;m++)S+=d[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function p1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m1(i,t,e){let n=new WeakMap,s=new pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;f===!0&&(R=1),_===!0&&(R=2),S===!0&&(R=3);let w=o.attributes.position.count*R,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*C*4*u),g=new _r(M,w,C,u);g.type=Pn,g.needsUpdate=!0;let b=R*4;for(let L=0;L<u;L++){let F=m[L],O=p[L],k=T[L],P=w*C*4*L;for(let H=0;H<F.count;H++){let X=H*b;f===!0&&(s.fromBufferAttribute(F,H),M[P+X+0]=s.x,M[P+X+1]=s.y,M[P+X+2]=s.z,M[P+X+3]=0),_===!0&&(s.fromBufferAttribute(O,H),M[P+X+4]=s.x,M[P+X+5]=s.y,M[P+X+6]=s.z,M[P+X+7]=0),S===!0&&(s.fromBufferAttribute(k,H),M[P+X+8]=s.x,M[P+X+9]=s.y,M[P+X+10]=s.z,M[P+X+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new qt(w,C)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function g1(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _1={[Xl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Zl]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[zs]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function x1(i,t,e,n,s,r){let a=new Mn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ye;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new me(h,u),f=new Lr(-1,1,1,-1,0,1),_=null,S=null,m=!1,p,T=null,R=[],w=!1;this.setSize=function(C,M){a.setSize(C,M),o!==null&&o.setSize(C,M),c!==null&&c.setSize(C,M);for(let g=0;g<R.length;g++){let b=R[g];b.setSize&&b.setSize(C,M)}},this.setEffects=function(C){R=C,w=R.length>0&&R[0].isRenderPass===!0;let M=a.width,g=a.height;R.length>0&&o===null&&(o=new Mn(M,g,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),c=new Mn(M,g,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&R.some(U=>U.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new _i(M,g),r===!0&&(l.format=xi,l.type=ns)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let U=0;U<R.length;U++){let L=R[U];L.setSize&&L.setSize(M,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(C,M){if(m||C.toneMapping===Qn&&R.length===0)return!1;if(T=M,M!==null){let g=M.width,b=M.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return w===!1&&C.setRenderTarget(a),p=C.toneMapping,C.toneMapping=Qn,!0},this.hasRenderPass=function(){return w},this.end=function(C,M){C.toneMapping=p,m=!0;let g=a,b=o;for(let U=0;U<R.length;U++){let L=R[U];L.enabled!==!1&&(L.render(C,b,g,M),L.needsSwap!==!1&&(g=b,b=b===o?c:o))}if(_!==C.outputColorSpace||S!==C.toneMapping){_=C.outputColorSpace,S=C.toneMapping,u.defines={},ne.getTransfer(_)===he&&(u.defines.SRGB_TRANSFER="");let U=_1[S];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,C.setRenderTarget(T),C.render(d,f),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Uu=new hn,Fu=new _i(1,1),Ou=new Er(1),Bu=new _r,zu=new Ga,ku=new Tr,pu=[],mu=[],gu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=mu[t];e===void 0&&(e=new Int32Array(t),mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),Be(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;_u.set(n),i.uniformMatrix3fv(this.addr,!1,_u),Be(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),Be(e,n)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Ko(i){return i.version===0&&(i.compareFunction=ac,i.needsUpdate=!0),i}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(Fu):r=Uu,e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zu,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(Ou):r=ku,e.setTextureCube(t||r,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bu,s)}function B1(i){switch(i){case 5126:return v1;case 35664:return y1;case 35665:return M1;case 35666:return S1;case 35674:return b1;case 35675:return T1;case 35676:return E1;case 5124:case 35670:return w1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function z1(i,t){i.uniform1fv(this.addr,t)}function k1(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function H1(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function G1(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function V1(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W1(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X1(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function Y1(i,t){i.uniform2iv(this.addr,t)}function Z1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function K1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function Q1(i,t){i.uniform4uiv(this.addr,t)}function t2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(Fu):a=Uu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function e2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zu,r[a])}function n2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(Ou):a=ku;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function i2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bu,r[a])}function s2(i){switch(i){case 5126:return z1;case 35664:return k1;case 35665:return H1;case 35666:return G1;case 35674:return V1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return J1;case 36294:return K1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}var bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s2(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function vu(i,t){i.seq.push(t),i.map[t.id]=t}function r2(i,t,e){let n=i.name,s=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),a=Mc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vu(e,l===void 0?new bc(o,i,t):new Tc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ec(o),vu(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);r2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a2=37297,o2=0;function l2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Mu=new Wt;function c2(i){ne._getMatrix(Mu,ne.workingColorSpace,i);let t=`mat3( ${Mu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Su(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l2(i.getShaderSource(t),o)}else return r}function h2(i,t){let e=c2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u2={[Xl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[Zl]:"ACESFilmic",[Jl]:"AgX",[zs]:"Neutral",[$l]:"Custom"};function d2(i,t){let e=u2[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new z;function f2(){ne.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function m2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Vr(i){return i!==""}function bu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _2=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(_2,x2)}function x2(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wc(e)}var v2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(i){return i.replace(v2,y2)}function y2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var M2={[ji]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function S2(i){return M2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b2={[ks]:"ENVMAP_MODE_REFRACTION"};function T2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E2={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Gh]:"ENVMAP_BLENDING_MIX",[Vh]:"ENVMAP_BLENDING_ADD"};function w2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E2[i.combine]||"ENVMAP_BLENDING_NONE"}function A2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=S2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=T2(e),u=w2(e),d=p2(e),f=m2(r),_=s.createProgram(),S,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vr).join(`
`),m.length>0&&(m+=`
`)):(S=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),m=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?d2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,h2("linearToOutputTexel",e.outputColorSpace),f2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),a=wc(a),a=bu(a,e),a=Tu(a,e),o=wc(o),o=bu(o,e),o=Tu(o,e),a=Eu(a),o=Eu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=p+S+a,R=p+m+o,w=yu(s,s.VERTEX_SHADER,T),C=yu(s,s.FRAGMENT_SHADER,R);s.attachShader(_,w),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(L){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(C)||"",P=F.trim(),H=O.trim(),X=k.trim(),Y=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,C);else{let q=Su(s,w,"vertex"),et=Su(s,C,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+q+`
`+et)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(j=!1);j&&(L.diagnostics={runnable:Y,programLog:P,vertexShader:{log:H,prefix:S},fragmentShader:{log:X,prefix:m}})}s.deleteShader(w),s.deleteShader(C),g=new Vs(s,_),b=g2(s,_)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,a2)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=C,this}var R2=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rc(t),e.set(t,n)),n}},Rc=class{constructor(t){this.id=R2++,this.code=t,this.usedTimes=0}};function C2(i){return i===Di||i===kr||i===Hr}function P2(i,t,e,n,s,r){let a=new Ps,o=new Ac,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,b,U,L,F,O){let k=L.fog,P=F.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=t.get(g.envMap||H,X),j=d[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&zt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ot=et!==void 0?et.length:0,Ct=0;P.morphAttributes.position!==void 0&&(Ct=1),P.morphAttributes.normal!==void 0&&(Ct=2),P.morphAttributes.color!==void 0&&(Ct=3);let Bt,tt,dt,st;if(j){let bt=ei[j];Bt=bt.vertexShader,tt=bt.fragmentShader}else{Bt=g.vertexShader,tt=g.fragmentShader;let bt=o.getVertexShaderStage(g),le=o.getFragmentShaderStage(g);o.update(g,bt,le),dt=bt.id,st=le.id}let ht=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),Et=F.isInstancedMesh===!0,Ut=F.isBatchedMesh===!0,Mt=!!g.map,Jt=!!g.matcap,ue=!!Y,Qt=ue&&Y.isPMREMTexture===!0,Le=!!g.aoMap,we=!!g.lightMap,Je=!!g.bumpMap&&g.wireframe===!1,xe=!!g.normalMap,Ae=!!g.displacementMap,Te=!!g.emissiveMap,ye=!!g.metalnessMap,rn=!!g.roughnessMap,an=g.anisotropy>0,B=g.clearcoat>0,Fe=g.diffuseRoughness>0,oe=g.dispersion>0,Me=g.retroreflectivity>0,_t=g.iridescence>0,Re=g.sheen>0,Ot=g.transmission>0,Ht=an&&!!g.anisotropyMap,A=B&&!!g.clearcoatMap,x=B&&!!g.clearcoatNormalMap,V=B&&!!g.clearcoatRoughnessMap,lt=Fe&&!!g.diffuseRoughnessMap,at=_t&&!!g.iridescenceMap,pt=_t&&!!g.iridescenceThicknessMap,yt=Re&&!!g.sheenColorMap,J=Re&&!!g.sheenRoughnessMap,nt=!!g.specularMap,mt=!!g.specularColorMap,I=!!g.specularIntensityMap,it=Ot&&!!g.transmissionMap,K=Ot&&!!g.thicknessMap,xt=!!g.gradientMap,ut=!!g.alphaMap,gt=g.alphaTest>0,It=!!g.alphaHash,Kt=!!g.extensions,ct=Qn;g.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Dt=Qt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Xt={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:Bt,fragmentShader:tt,defines:g.defines,customVertexShaderID:dt,customFragmentShaderID:st,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:Ut,batchingColor:Ut&&F._colorsTexture!==null,instancing:Et,instancingColor:Et&&F.instanceColor!==null,instancingMorph:Et&&F.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Mt,matcap:Jt,envMap:ue,envMapMode:ue&&Y.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Dt.length-1:null,envMapSize:Qt?Dt[0].width:null,aoMap:Le,lightMap:we,bumpMap:Je,normalMap:xe,displacementMap:Ae,emissiveMap:Te,normalMapObjectSpace:xe&&g.normalMapType===qh,normalMapTangentSpace:xe&&g.normalMapType===Yo,packedNormalMap:xe&&g.normalMapType===Yo&&C2(g.normalMap.format),metalnessMap:ye,roughnessMap:rn,anisotropy:an,anisotropyMap:Ht,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:V,diffuseRoughness:Fe,diffuseRoughnessMap:lt,dispersion:oe,retroreflection:Me,iridescence:_t,iridescenceMap:at,iridescenceThicknessMap:pt,sheen:Re,sheenColorMap:yt,sheenRoughnessMap:J,specularMap:nt,specularColorMap:mt,specularIntensityMap:I,transmission:Ot,transmissionMap:it,thicknessMap:K,gradientMap:xt,opaque:g.transparent===!1&&g.blending===Bs&&g.alphaToCoverage===!1,alphaMap:ut,alphaTest:gt,alphaHash:It,combine:g.combine,mapUv:Mt&&f(g.map.channel),aoMapUv:Le&&f(g.aoMap.channel),lightMapUv:we&&f(g.lightMap.channel),bumpMapUv:Je&&f(g.bumpMap.channel),normalMapUv:xe&&f(g.normalMap.channel),displacementMapUv:Ae&&f(g.displacementMap.channel),emissiveMapUv:Te&&f(g.emissiveMap.channel),metalnessMapUv:ye&&f(g.metalnessMap.channel),roughnessMapUv:rn&&f(g.roughnessMap.channel),anisotropyMapUv:Ht&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(g.sheenRoughnessMap.channel),specularMapUv:nt&&f(g.specularMap.channel),specularColorMapUv:mt&&f(g.specularColorMap.channel),specularIntensityMapUv:I&&f(g.specularIntensityMap.channel),transmissionMapUv:it&&f(g.transmissionMap.channel),thicknessMapUv:K&&f(g.thicknessMap.channel),alphaMapUv:ut&&f(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xe||an),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Mt||ut),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&xe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Q,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Mt&&g.map.isVideoTexture===!0&&ne.getTransfer(g.map.colorSpace)===he,decodeVideoTextureEmissive:Te&&g.emissiveMap.isVideoTexture===!0&&ne.getTransfer(g.emissiveMap.colorSpace)===he,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===dn,flipSided:g.side===$e,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function S(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)b.push(U),b.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function T(g){let b=d[g.type],U;if(b){let L=ei[b];U=ou.clone(L.uniforms)}else U=g.uniforms;return U}function R(g,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new A2(i,b,g,s),l.push(U),h.set(b,U)),U}function w(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:T,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:l,dispose:M}}function I2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ru(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,S,m,p){let T=i[t];return T===void 0?(T={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:p},i[t]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=_,T.materialVariant=a(d),T.groupOrder=S,T.renderOrder=d.renderOrder,T.z=m,T.group=p),t++,T}function c(d,f,_,S,m,p,T){T.reversedDepth===!0&&(m=-m);let R=o(d,f,_,S,m,p);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):e.push(R)}function l(d,f,_,S,m,p){let T=o(d,f,_,S,m,p);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function h(d,f){e.length>1&&e.sort(d||L2),n.length>1&&n.sort(f||Au),s.length>1&&s.sort(f||Au)}function u(){for(let d=t,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function D2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function N2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function U2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F2=0;function O2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B2(i){let t=new N2,e=U2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new ie,a=new ie;function o(l){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,_=0,S=0,m=0,p=0,T=0,R=0,w=0,C=0,M=0,g=0,b=0,U=0,L=0;l.sort(O2);for(let O=0,k=l.length;O<k;O++){let P=l[O],H=P.color,X=P.intensity,Y=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Di?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*X,u+=H.g*X,d+=H.b*X;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],X);L++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[_]=ot,n.sunShadowMap[_]=j;let Ct=et.getViewportCount();for(let Bt=0;Bt<Ct;Bt++)n.sunShadowMatrix[S+Bt]=et.getMatrix(Bt),n.sunShadowCascade[S+Bt]=et._cascadeData[Bt];S+=Ct,_++}n.sun[f]=q,f++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(H).multiplyScalar(X),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[T]=q;let et=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,et.updateMatrices(P),P.castShadow&&U++),n.spotLightMatrix[T]=et.matrix,P.castShadow){let ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.spotShadow[T]=ot,n.spotShadowMap[T]=j,g++}T++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(H).multiplyScalar(X),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=q,R++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,ot.shadowCameraNear=et.camera.near,ot.shadowCameraFar=et.camera.far,n.pointShadow[p]=ot,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=q,p++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(X),q.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[w]=q,w++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==T||F.rectAreaLength!==R||F.hemiLength!==w||F.numSunShadows!==_||F.numDirectionalShadows!==C||F.numPointShadows!==M||F.numSpotShadows!==g||F.numSpotMaps!==b||F.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=T,n.rectArea.length=R,n.point.length=p,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=L,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=T,F.rectAreaLength=R,F.hemiLength=w,F.numSunShadows=_,F.numDirectionalShadows=C,F.numPointShadows=M,F.numSpotShadows=g,F.numSpotMaps=b,F.numLightProbes=L,n.version=F2++)}function c(l,h){let u=0,d=0,f=0,_=0,S=0,m=0,p=h.matrixWorldInverse;for(let T=0,R=l.length;T<R;T++){let w=l[T];if(w.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(p),u++}else if(w.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),d++}else if(w.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),_++}else if(w.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Cu(i){let t=new B2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function z2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cu(i),t.set(s,[o])):r>=a.length?(o=new Cu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,G2=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],V2=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Pu=new ie,Gr=new z,Sc=new z;function W2(i,t,e){let n=new Ai,s=new qt,r=new qt,a=new pe,o=new Xa,c=new qa,l={},h=e.maxTextureSize,u={[Li]:$e,[$e]:Li,[dn]:dn},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:k2,fragmentShader:H2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Ye;_.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new me(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let p=this.type;this.render=function(M,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===bh&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Qi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=p!==this.type;k&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=M.length;P<H;P++){let X=M[P],Y=X.shadow;if(Y===void 0){zt("WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let j=Y.getFrameExtents();s.multiply(j),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,Y.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=q,Y.map===null||k===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Os){if(X.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Mn(s.x,s.y,{format:Di,type:Gn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),Y.map.texture.name=X.name+".shadowMap",Y.map.depthTexture=new _i(s.x,s.y,Pn),Y.map.depthTexture.name=X.name+".shadowMapDepth",Y.map.depthTexture.format=di,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Xe,Y.map.depthTexture.magFilter=Xe}else X.isPointLight?(Y.map=new Wr(s.x),Y.map.depthTexture=new Er(s.x,Hn)):(Y.map=new Mn(s.x,s.y),Y.map.depthTexture=new _i(s.x,s.y,Hn)),Y.map.depthTexture.name=X.name+".shadowMap",Y.map.depthTexture.format=di,this.type===ji?(Y.map.depthTexture.compareFunction=q?rc:sc,Y.map.depthTexture.minFilter=cn,Y.map.depthTexture.magFilter=cn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Xe,Y.map.depthTexture.magFilter=Xe);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let et=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();X.isPointLight!==!0&&Y.updateMatrices(X,b);let ot=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let Ct=0;Ct<et;Ct++){let Bt=Y.getCamera(Ct);if(X.isPointLight){let tt=Y.camera,dt=Y.matrix,st=X.distance||tt.far;st!==tt.far&&(tt.far=st,tt.updateProjectionMatrix()),Gr.setFromMatrixPosition(X.matrixWorld),tt.position.copy(Gr),Sc.copy(tt.position),Sc.add(G2[Ct]),tt.up.copy(V2[Ct]),tt.lookAt(Sc),tt.updateMatrixWorld(),dt.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Pu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Pu,tt.coordinateSystem,tt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(Y.map),i.clear());let tt=Y.getViewport(Ct);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),O.viewport(a)}n=Y.getFrustum(Ct),w(g,b,Bt,X,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Os&&T(Y,b),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(U,L,F)};function T(M,g){let b=t.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Mn(s.x,s.y,{format:Di,type:Gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,b,f,S,null)}function R(M,g,b,U){let L=null,F=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)L=F;else if(L=b.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=L.uuid,k=g.uuid,P=l[O];P===void 0&&(P={},l[O]=P);let H=P[k];H===void 0&&(H=L.clone(),P[k]=H,g.addEventListener("dispose",C)),L=H}if(L.visible=g.visible,L.wireframe=g.wireframe,U===Os?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:u[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=i.properties.get(L);O.light=b}return L}function w(M,g,b,U,L,F){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===Os)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let P=t.update(M),H=M.material;if(Array.isArray(H)){let X=P.groups;for(let Y=0,j=X.length;Y<j;Y++){let q=X[Y],et=H[q.materialIndex];if(et&&et.visible){let ot=R(M,et,U,F);M.onBeforeShadow(i,M,g,b,P,ot,q),i.renderBufferDirect(b,null,P,ot,M,q),M.onAfterShadow(i,M,g,b,P,ot,q)}}}else if(H.visible){let X=R(M,H,U,F);M.onBeforeShadow(i,M,g,b,P,X,null),i.renderBufferDirect(b,null,P,X,M,null),M.onAfterShadow(i,M,g,b,P,X,null)}}let k=M.children;for(let P=0,H=k.length;P<H;P++)w(k[P],g,b,U,L,F)}function C(M){M.target.removeEventListener("dispose",C);for(let b in l){let U=l[b],L=M.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function X2(i,t){function e(){let I=!1,it=new pe,K=null,xt=new pe(0,0,0,0);return{setMask:function(ut){K!==ut&&!I&&(i.colorMask(ut,ut,ut,ut),K=ut)},setLocked:function(ut){I=ut},setClear:function(ut,gt,It,Kt,ct){ct===!0&&(ut*=Kt,gt*=Kt,It*=Kt),it.set(ut,gt,It,Kt),xt.equals(it)===!1&&(i.clearColor(ut,gt,It,Kt),xt.copy(it))},reset:function(){I=!1,K=null,xt.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,K=null,xt=null,ut=null;return{setReversed:function(gt){if(it!==gt){let It=t.get("EXT_clip_control");gt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),it=gt;let Kt=ut;ut=null,this.setClear(Kt)}},getReversed:function(){return it},setTest:function(gt){gt?Q(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(gt){K!==gt&&!I&&(i.depthMask(gt),K=gt)},setFunc:function(gt){if(it&&(gt=iu[gt]),xt!==gt){switch(gt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){ut!==gt&&(ut=gt,it&&(gt=1-gt),i.clearDepth(gt))},reset:function(){I=!1,K=null,xt=null,ut=null,it=!1}}}function s(){let I=!1,it=null,K=null,xt=null,ut=null,gt=null,It=null,Kt=null,ct=null;return{setTest:function(Dt){I||(Dt?Q(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Dt){it!==Dt&&!I&&(i.stencilMask(Dt),it=Dt)},setFunc:function(Dt,Xt,bt){(K!==Dt||xt!==Xt||ut!==bt)&&(i.stencilFunc(Dt,Xt,bt),K=Dt,xt=Xt,ut=bt)},setOp:function(Dt,Xt,bt){(gt!==Dt||It!==Xt||Kt!==bt)&&(i.stencilOp(Dt,Xt,bt),gt=Dt,It=Xt,Kt=bt)},setLocked:function(Dt){I=Dt},setClear:function(Dt){ct!==Dt&&(i.clearStencil(Dt),ct=Dt)},reset:function(){I=!1,it=null,K=null,xt=null,ut=null,gt=null,It=null,Kt=null,ct=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],S=null,m=!1,p=null,T=null,R=null,w=null,C=null,M=null,g=null,b=new Ft(0,0,0),U=0,L=!1,F=null,O=null,k=null,P=null,H=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=j>=2);let et=null,ot={},Ct=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),tt=new pe().fromArray(Ct),dt=new pe().fromArray(Bt);function st(I,it,K,xt){let ut=new Uint8Array(4),gt=i.createTexture();i.bindTexture(I,gt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<K;It++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(it+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return gt}let ht={};ht[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Ts),Je(!1),xe(zl),Q(i.CULL_FACE),Le(Qi);function Q(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Et(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ut(I,it){return d[I]!==it?(i.bindFramebuffer(I,it),d[I]=it,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Mt(I,it){let K=_,xt=!1;if(I){K=f.get(it),K===void 0&&(K=[],f.set(it,K));let ut=I.textures;if(K.length!==ut.length||K[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,It=ut.length;gt<It;gt++)K[gt]=i.COLOR_ATTACHMENT0+gt;K.length=ut.length,xt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,xt=!0);xt&&i.drawBuffers(K)}function Jt(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let ue={[ts]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[wh]:i.FUNC_REVERSE_SUBTRACT};ue[Ah]=i.MIN,ue[Rh]=i.MAX;let Qt={[Ch]:i.ZERO,[Ph]:i.ONE,[Ih]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[Oh]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Dh]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[Fh]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[Bh]:i.CONSTANT_COLOR,[zh]:i.ONE_MINUS_CONSTANT_COLOR,[kh]:i.CONSTANT_ALPHA,[Hh]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(I,it,K,xt,ut,gt,It,Kt,ct,Dt){if(I===Qi){m===!0&&(Et(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),I!==Th){if(I!==p||Dt!==L){if((T!==ts||C!==ts)&&(i.blendEquation(i.FUNC_ADD),T=ts,C=ts),Dt)switch(I){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",I);break}else switch(I){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",I);break}R=null,w=null,M=null,g=null,b.set(0,0,0),U=0,p=I,L=Dt}return}ut=ut||it,gt=gt||K,It=It||xt,(it!==T||ut!==C)&&(i.blendEquationSeparate(ue[it],ue[ut]),T=it,C=ut),(K!==R||xt!==w||gt!==M||It!==g)&&(i.blendFuncSeparate(Qt[K],Qt[xt],Qt[gt],Qt[It]),R=K,w=xt,M=gt,g=It),(Kt.equals(b)===!1||ct!==U)&&(i.blendColor(Kt.r,Kt.g,Kt.b,ct),b.copy(Kt),U=ct),p=I,L=!1}function we(I,it){I.side===dn?Et(i.CULL_FACE):Q(i.CULL_FACE);let K=I.side===$e;it&&(K=!K),Je(K),I.blending===Bs&&I.transparent===!1?Le(Qi):Le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let xt=I.stencilWrite;o.setTest(xt),xt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Te(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Je(I){F!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),F=I)}function xe(I){I!==Mh?(Q(i.CULL_FACE),I!==O&&(I===zl?i.cullFace(i.BACK):I===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),O=I}function Ae(I){I!==k&&(Y&&i.lineWidth(I),k=I)}function Te(I,it,K){I?(Q(i.POLYGON_OFFSET_FILL),(P!==it||H!==K)&&(P=it,H=K,a.getReversed()&&(it=-it,K=-K),i.polygonOffset(it,K))):Et(i.POLYGON_OFFSET_FILL)}function ye(I){I?Q(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function rn(I){I===void 0&&(I=i.TEXTURE0+X-1),et!==I&&(i.activeTexture(I),et=I)}function an(I,it,K){K===void 0&&(et===null?K=i.TEXTURE0+X-1:K=et);let xt=ot[K];xt===void 0&&(xt={type:void 0,texture:void 0},ot[K]=xt),(xt.type!==I||xt.texture!==it)&&(et!==K&&(i.activeTexture(K),et=K),i.bindTexture(I,it||ht[I]),xt.type=I,xt.texture=it)}function B(){let I=ot[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Me(){try{i.texSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function _t(){try{i.texSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Ht(){try{i.texStorage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function A(){try{i.texStorage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function x(){try{i.texImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function V(){try{i.texImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function lt(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function at(I,it){u[I]!==it&&(i.pixelStorei(I,it),u[I]=it)}function pt(I){tt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function yt(I){dt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),dt.copy(I))}function J(I,it){let K=l.get(it);K===void 0&&(K=new WeakMap,l.set(it,K));let xt=K.get(I);xt===void 0&&(xt=i.getUniformBlockIndex(it,I.name),i.uniformBlockBinding(it,xt,xt),K.set(I,xt))}function nt(I,it,K){let ut=l.get(it).get(I);c[ut]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,K),c[ut]=K)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,ot={},d={},c={},f=new WeakMap,_=[],S=null,m=!1,p=null,T=null,R=null,w=null,C=null,M=null,g=null,b=new Ft(0,0,0),U=0,L=!1,F=null,O=null,k=null,P=null,H=null,tt.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:Et,bindFramebuffer:Ut,drawBuffers:Mt,useProgram:Jt,setBlending:Le,setMaterial:we,setFlipSided:Je,setCullFace:xe,setLineWidth:Ae,setPolygonOffset:Te,setScissorTest:ye,activeTexture:rn,bindTexture:an,unbindTexture:B,compressedTexImage2D:Fe,compressedTexImage3D:oe,texImage2D:x,texImage3D:V,pixelStorei:at,getParameter:lt,updateUBOMapping:J,uniformBlockBinding:nt,texStorage2D:Ht,texStorage3D:A,texSubImage2D:Me,texSubImage3D:_t,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ot,scissor:pt,viewport:yt,reset:mt}}function q2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,S=new FinalizationRegistry(A=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,x){return m?new OffscreenCanvas(A,x):gr("canvas")}function T(A,x,V){let lt=1,at=Ht(A);if((at.width>V||at.height>V)&&(lt=V/Math.max(at.width,at.height)),lt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pt=Math.floor(lt*at.width),yt=Math.floor(lt*at.height);d===void 0&&(d=p(pt,yt));let J=x?p(pt,yt):d;return J.width=pt,J.height=yt,J.getContext("2d").drawImage(A,0,0,pt,yt),zt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+pt+"x"+yt+")."),J}else return"data"in A&&zt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),A;return A}function R(A){return A.generateMipmaps}function w(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,x,V,lt,at,pt=!1){if(A!==null){if(i[A]!==void 0)return i[A];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&yt&&(J=yt.R16_EXT),V===i.SHORT&&yt&&(J=yt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),x===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&yt&&(J=yt.RG16_EXT),V===i.SHORT&&yt&&(J=yt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_SHORT&&yt&&(J=yt.RGB16_EXT),V===i.SHORT&&yt&&(J=yt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let nt=pt?mr:ne.getTransfer(at);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=nt===he?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&yt&&(J=yt.RGBA16_EXT),V===i.SHORT&&yt&&(J=yt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function g(A,x){let V;return A?x===null||x===Hn||x===ns?V=i.DEPTH24_STENCIL8:x===Pn?V=i.DEPTH32F_STENCIL8:x===Hs&&(V=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Hn||x===ns?V=i.DEPTH_COMPONENT24:x===Pn?V=i.DEPTH_COMPONENT32F:x===Hs&&(V=i.DEPTH_COMPONENT16),V}function b(A,x){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==Xe&&A.minFilter!==cn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function U(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),S.register(A,x,x)}function L(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),S.unregister(x))}function F(A){k(A.target)}function O(A){P(A.target)}function k(A){A.removeEventListener("dispose",F),L(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",O),L(A),j(A)}function H(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):k(x))}_.clear(),u.clear()}function X(A){let x=n.get(A);if(x.__webglInit===void 0)return;let V=A.source,lt=f.get(V);if(lt){let at=lt[x.__cacheKey];at.usedTimes--,at.usedTimes===0&&Y(A),Object.keys(lt).length===0&&f.delete(V)}n.remove(A)}function Y(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let V=A.source,lt=f.get(V);delete lt[x.__cacheKey],a.memory.textures--}function j(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&k(V),A.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(x.__webglFramebuffer[at]))for(let pt=0;pt<x.__webglFramebuffer[at].length;pt++)i.deleteFramebuffer(x.__webglFramebuffer[at][pt]);else i.deleteFramebuffer(x.__webglFramebuffer[at]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[at])}else{if(Array.isArray(x.__webglFramebuffer))for(let at=0;at<x.__webglFramebuffer.length;at++)i.deleteFramebuffer(x.__webglFramebuffer[at]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let at=0;at<x.__webglColorRenderbuffer.length;at++)x.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[at]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let lt=A.textures;for(let at=0,pt=lt.length;at<pt;at++){let yt=n.get(lt[at]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(lt[at])}n.remove(A)}let q=0;function et(){q=0}function ot(){return q}function Ct(A){q=A}function Bt(){let A=q;return A>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function tt(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function dt(A,x){let V=n.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let lt=A.image;if(lt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(V,A,x);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function st(A,x){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){we(V,A,x);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function ht(A,x){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){we(V,A,x);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function Q(A,x){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Je(V,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}let Et={[Es]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},Ut={[Xe]:i.NEAREST,[Wh]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},Mt={[Zh]:i.NEVER,[ac]:i.ALWAYS,[$h]:i.LESS,[sc]:i.LEQUAL,[Jh]:i.EQUAL,[rc]:i.GEQUAL,[Kh]:i.GREATER,[jh]:i.NOTEQUAL};function Jt(A,x){if(x.type===Pn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===cn||x.magFilter===lo||x.magFilter===Ur||x.magFilter===kn||x.minFilter===cn||x.minFilter===lo||x.minFilter===Ur||x.minFilter===kn)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Et[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Et[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Et[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ut[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ut[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Mt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Xe||x.minFilter!==Ur&&x.minFilter!==kn||x.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ue(A,x){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",F),U(x));let lt=x.source,at=f.get(lt);at===void 0&&(at={},f.set(lt,at));let pt=tt(x);if(pt!==A.__cacheKey){at[pt]===void 0&&(at[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),at[pt].usedTimes++;let yt=at[A.__cacheKey];yt!==void 0&&(at[A.__cacheKey].usedTimes--,yt.usedTimes===0&&Y(x)),A.__cacheKey=pt,A.__webglTexture=at[pt].texture}return V}function Qt(A,x,V){return Math.floor(Math.floor(A/V)/x)}function Le(A,x,V,lt){let pt=A.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,lt,x.data);else{pt.sort((I,it)=>I.start-it.start);let yt=0;for(let I=1;I<pt.length;I++){let it=pt[yt],K=pt[I],xt=it.start+it.count,ut=Qt(K.start,x.width,4),gt=Qt(it.start,x.width,4);K.start<=xt+1&&ut===gt&&Qt(K.start+K.count-1,x.width,4)===ut?it.count=Math.max(it.count,K.start+K.count-it.start):(++yt,pt[yt]=K)}pt.length=yt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let I=0,it=pt.length;I<it;I++){let K=pt[I],xt=Math.floor(K.start/4),ut=Math.ceil(K.count/4),gt=xt%x.width,It=Math.floor(xt/x.width),Kt=ut,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,gt,It,Kt,ct,V,lt,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function we(A,x,V){let lt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(lt=i.TEXTURE_3D);let at=ue(A,x),pt=x.source;e.bindTexture(lt,A.__webglTexture,i.TEXTURE0+V);let yt=n.get(pt);if(pt.version!==yt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ct=ne.getPrimaries(ne.workingColorSpace),Dt=x.colorSpace===vi?null:ne.getPrimaries(x.colorSpace),Xt=x.colorSpace===vi||ct===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let nt=T(x.image,!1,s.maxTextureSize);nt=Ot(x,nt);let mt=r.convert(x.format,x.colorSpace),I=r.convert(x.type),it=M(x.internalFormat,mt,I,x.normalized,x.colorSpace,x.isVideoTexture);Jt(lt,x);let K,xt=x.mipmaps,ut=x.isVideoTexture!==!0,gt=yt.__version===void 0||at===!0,It=pt.dataReady,Kt=b(x,nt);if(x.isDepthTexture)it=g(x.format===xi,x.type),gt&&(ut?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,mt,I,null));else if(x.isDataTexture)if(xt.length>0){ut&&gt&&e.texStorage2D(i.TEXTURE_2D,Kt,it,xt[0].width,xt[0].height);for(let ct=0,Dt=xt.length;ct<Dt;ct++)K=xt[ct],ut?It&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,I,K.data):e.texImage2D(i.TEXTURE_2D,ct,it,K.width,K.height,0,mt,I,K.data);x.generateMipmaps=!1}else ut?(gt&&e.texStorage2D(i.TEXTURE_2D,Kt,it,nt.width,nt.height),It&&Le(x,nt,mt,I)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,mt,I,nt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ut&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,it,xt[0].width,xt[0].height,nt.depth);for(let ct=0,Dt=xt.length;ct<Dt;ct++)if(K=xt[ct],x.format!==Vn)if(mt!==null)if(ut){if(It)if(x.layerUpdates.size>0){let Xt=mc(K.width,K.height,x.format,x.type);for(let bt of x.layerUpdates){let le=K.data.subarray(bt*Xt/K.data.BYTES_PER_ELEMENT,(bt+1)*Xt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,bt,K.width,K.height,1,mt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,nt.depth,mt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,it,K.width,K.height,nt.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,nt.depth,mt,I,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,it,K.width,K.height,nt.depth,0,mt,I,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ut&&gt&&e.texStorage2D(i.TEXTURE_2D,Kt,it,xt[0].width,xt[0].height);for(let ct=0,Dt=xt.length;ct<Dt;ct++)K=xt[ct],x.format!==Vn?mt!==null?ut?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,it,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?It&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,mt,I,K.data):e.texImage2D(i.TEXTURE_2D,ct,it,K.width,K.height,0,mt,I,K.data)}else if(x.isDataArrayTexture)if(ut){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,it,nt.width,nt.height,nt.depth),It)if(x.layerUpdates.size>0){let ct=mc(nt.width,nt.height,x.format,x.type);for(let Dt of x.layerUpdates){let Xt=nt.data.subarray(Dt*ct/nt.data.BYTES_PER_ELEMENT,(Dt+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Dt,nt.width,nt.height,1,mt,I,Xt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,I,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,mt,I,nt.data);else if(x.isData3DTexture)ut?(gt&&e.texStorage3D(i.TEXTURE_3D,Kt,it,nt.width,nt.height,nt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,I,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,mt,I,nt.data);else if(x.isFramebufferTexture){if(gt)if(ut)e.texStorage2D(i.TEXTURE_2D,Kt,it,nt.width,nt.height);else{let ct=nt.width,Dt=nt.height;for(let Xt=0;Xt<Kt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,it,ct,Dt,0,mt,I,null),ct>>=1,Dt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),nt.parentNode!==ct){ct.appendChild(nt),u.add(x),ct.onpaint=Dt=>{let Xt=Dt.changedElements;for(let bt of u)Xt.includes(bt.image)&&(bt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Xt=i.RGBA,bt=i.RGBA,le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xt,bt,le,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(ut&&gt){let ct=Ht(xt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,it,ct.width,ct.height)}for(let ct=0,Dt=xt.length;ct<Dt;ct++)K=xt[ct],ut?It&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,I,K):e.texImage2D(i.TEXTURE_2D,ct,it,mt,I,K);x.generateMipmaps=!1}else if(ut){if(gt){let ct=Ht(nt);e.texStorage2D(i.TEXTURE_2D,Kt,it,ct.width,ct.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,I,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,mt,I,nt);R(x)&&x.mipmapsAutoUpdate===!0&&w(lt),yt.__version=pt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Je(A,x,V){if(x.image.length!==6)return;let lt=ue(A,x),at=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let pt=n.get(at);if(at.version!==pt.__version||lt===!0){e.activeTexture(i.TEXTURE0+V);let yt=ne.getPrimaries(ne.workingColorSpace),J=x.colorSpace===vi?null:ne.getPrimaries(x.colorSpace),nt=x.colorSpace===vi||yt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let mt=x.isCompressedTexture||x.image[0].isCompressedTexture,I=x.image[0]&&x.image[0].isDataTexture,it=[];for(let bt=0;bt<6;bt++)!mt&&!I?it[bt]=T(x.image[bt],!0,s.maxCubemapSize):it[bt]=I?x.image[bt].image:x.image[bt],it[bt]=Ot(x,it[bt]);let K=it[0],xt=r.convert(x.format,x.colorSpace),ut=r.convert(x.type),gt=M(x.internalFormat,xt,ut,x.normalized,x.colorSpace),It=x.isVideoTexture!==!0,Kt=pt.__version===void 0||lt===!0,ct=at.dataReady,Dt=b(x,K);Jt(i.TEXTURE_CUBE_MAP,x);let Xt;if(x.isDepthTexture){if(gt=g(x.format===xi,x.type),Kt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,K.width,K.height,0,xt,ut,null)}else if(mt){It&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,gt,K.width,K.height);for(let bt=0;bt<6;bt++){Xt=it[bt].mipmaps;for(let le=0;le<Xt.length;le++){let Ee=Xt[le];x.format!==Vn?xt!==null?It?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le,0,0,Ee.width,Ee.height,xt,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le,gt,Ee.width,Ee.height,0,Ee.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le,0,0,Ee.width,Ee.height,xt,ut,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le,gt,Ee.width,Ee.height,0,xt,ut,Ee.data)}}}else{if(Xt=x.mipmaps,It&&Kt){Xt.length>0&&Dt++;let bt=Ht(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,gt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(I){It?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,it[bt].width,it[bt].height,xt,ut,it[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,it[bt].width,it[bt].height,0,xt,ut,it[bt].data);for(let le=0;le<Xt.length;le++){let Dn=Xt[le].image[bt].image;It?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le+1,0,0,Dn.width,Dn.height,xt,ut,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le+1,gt,Dn.width,Dn.height,0,xt,ut,Dn.data)}}else{It?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,xt,ut,it[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,xt,ut,it[bt]);for(let le=0;le<Xt.length;le++){let Ee=Xt[le];It?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le+1,0,0,xt,ut,Ee.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,le+1,gt,xt,ut,Ee.image[bt])}}}R(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),pt.__version=at.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function xe(A,x,V,lt,at,pt){let yt=r.convert(V.format,V.colorSpace),J=r.convert(V.type),nt=M(V.internalFormat,yt,J,V.normalized,V.colorSpace),mt=n.get(x),I=n.get(V);if(I.__renderTarget=x,!mt.__hasExternalTextures){let it=Math.max(1,x.width>>pt),K=Math.max(1,x.height>>pt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,pt,nt,it,K,x.depth,0,yt,J,null):e.texImage2D(at,pt,nt,it,K,0,yt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,at,I.__webglTexture,0,Me(x)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,at,I.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(A,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let lt=x.depthTexture,at=lt&&lt.isDepthTexture?lt.type:null,pt=g(x.stencilBuffer,at),yt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(x),pt,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(x),pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,A)}else{let lt=x.textures;for(let at=0;at<lt.length;at++){let pt=lt[at],yt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),nt=M(pt.internalFormat,yt,J,pt.normalized,pt.colorSpace);_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(x),nt,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(x),nt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,nt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(A,x,V){let lt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(x.depthTexture);at.__renderTarget=x;let pt=lt?x.depthTexture.image[0]:x.depthTexture.image;(!at.__webglTexture||pt.width!==x.width||pt.height!==x.height)&&(pt.width=x.width,pt.height=x.height,x.depthTexture.needsUpdate=!0),lt?Q(x.depthTexture,0):dt(x.depthTexture,0);let yt=at.__webglTexture,J=Me(x),nt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,mt=x.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===di)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,nt,yt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,nt,yt,0);else if(x.depthTexture.format===xi)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,nt,yt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,mt,nt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ye(A){let x=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let lt=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),lt){let at=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,lt.removeEventListener("dispose",at)};lt.addEventListener("dispose",at),x.__depthDisposeCallback=at}x.__boundDepthTexture=lt}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)Te(x.__webglFramebuffer[lt],A,lt);else A.texture.mipmaps.length>0?Te(x.__webglFramebuffer[0],A,0):Te(x.__webglFramebuffer,A,0);else if(V){x.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[lt]),x.__webglDepthbuffer[lt]===void 0)x.__webglDepthbuffer[lt]=i.createRenderbuffer(),Ae(x.__webglDepthbuffer[lt],A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ae(x.__webglDepthbuffer,A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(A,x,V){let lt=n.get(A);x!==void 0&&xe(lt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ye(A)}function an(A){let x=A.texture,V=n.get(A),lt=n.get(x);A.addEventListener("dispose",O),U(A);let at=A.textures,pt=A.isWebGLCubeRenderTarget===!0,yt=at.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=x.version,a.memory.textures++),pt){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let nt=0;nt<x.mipmaps.length;nt++)V.__webglFramebuffer[J][nt]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let J=0,nt=at.length;J<nt;J++){let mt=n.get(at[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_t(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<at.length;J++){let nt=at[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let mt=r.convert(nt.format,nt.colorSpace),I=r.convert(nt.type),it=M(nt.internalFormat,mt,I,nt.normalized,nt.colorSpace,A.isXRRenderTarget===!0),K=Me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,it,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let nt=0;nt<x.mipmaps.length;nt++)xe(V.__webglFramebuffer[J][nt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,nt);else xe(V.__webglFramebuffer[J],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let J=0,nt=at.length;J<nt;J++){let mt=at[J],I=n.get(mt),it=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,I.__webglTexture),Jt(it,mt),xe(V.__webglFramebuffer,A,mt,i.COLOR_ATTACHMENT0+J,it,0),R(mt)&&w(it)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,lt.__webglTexture),Jt(J,x),x.mipmaps.length>0)for(let nt=0;nt<x.mipmaps.length;nt++)xe(V.__webglFramebuffer[nt],A,x,i.COLOR_ATTACHMENT0,J,nt);else xe(V.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,J,0);R(x)?w(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ye(A)}function B(A){let x=A.textures;for(let V=0,lt=x.length;V<lt;V++){let at=x[V];if(R(at)&&at.mipmapsAutoUpdate===!0){let pt=C(A),yt=n.get(at).__webglTexture;e.bindTexture(pt,yt),w(pt),e.unbindTexture()}}}let Fe=[];function oe(A){if(A.samples>0){if(_t(A)===!1){let x=A.textures,V=A.width,lt=A.height,at=i.COLOR_BUFFER_BIT,pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(A),J=x.length>1;if(J)for(let mt=0;mt<x.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let I=n.get(x[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,V,lt,0,0,V,lt,at,i.NEAREST),c===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Fe.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<x.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);let I=n.get(x[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Me(A){return Math.min(s.maxSamples,A.samples)}function _t(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Re(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Ot(A,x){let V=A.colorSpace,lt=A.format,at=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==pr&&V!==vi&&(ne.getTransfer(V)===he?(lt!==Vn||at!==xn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",V)),x}function Ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Bt,this.resetTextureUnits=et,this.getTextureUnits=ot,this.setTextureUnits=Ct,this.setTexture2D=dt,this.setTexture2DArray=st,this.setTexture3D=ht,this.setTextureCube=Q,this.rebindTextures=rn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=_t,this.dispose=H}function Y2(i,t){function e(n,s=vi){let r,a=ne.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===Vn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===xo||n===vo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===So||n===bo||n===To||n===Eo||n===kr||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===So)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Go||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===Hr||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$2=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:Z2,fragmentShader:$2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,_=null,S=typeof XRWebGLBinding<"u",m=new Cc,p={},T=e.getContextAttributes(),R=null,w=null,C=[],M=[],g=new qt,b=null,U=null,L=new tn;L.viewport=new pe;let F=new tn;F.viewport=new pe;let O=[L,F],k=new so,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let dt=C[tt];return dt===void 0&&(dt=new Is,C[tt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(tt){let dt=C[tt];return dt===void 0&&(dt=new Is,C[tt]=dt),dt.getGripSpace()},this.getHand=function(tt){let dt=C[tt];return dt===void 0&&(dt=new Is,C[tt]=dt),dt.getHandSpace()};function X(tt){let dt=M.indexOf(tt.inputSource);if(dt===-1)return;let st=C[dt];st!==void 0&&(st.update(tt.inputSource,tt.frame,l||a),st.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",j);for(let tt=0;tt<C.length;tt++){let dt=M[tt];dt!==null&&(M[tt]=null,C[tt].disconnect(dt))}P=null,H=null,m.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(R),f=null,d=null,u=null,s=null,w=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),U!==null){let tt=U.camera;tt.fov=U.fov,tt.zoom=U.zoom,tt.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ht=null,Q=null;T.depth&&(Q=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=T.stencil?xi:di,ht=T.stencil?ns:Hn);let Et={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Mn(d.textureWidth,d.textureHeight,{format:Vn,type:xn,depthTexture:new _i(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(tt){for(let dt=0;dt<tt.removed.length;dt++){let st=tt.removed[dt],ht=M.indexOf(st);ht>=0&&(M[ht]=null,C[ht].disconnect(st))}for(let dt=0;dt<tt.added.length;dt++){let st=tt.added[dt],ht=M.indexOf(st);if(ht===-1){for(let Et=0;Et<C.length;Et++)if(Et>=M.length){M.push(st),ht=Et;break}else if(M[Et]===null){M[Et]=st,ht=Et;break}if(ht===-1)break}let Q=C[ht];Q&&Q.connect(st)}}function q(tt,dt){dt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(dt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let dt=tt.near,st=tt.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(st=m.depthFar)),k.near=F.near=L.near=dt,k.far=F.far=L.far=st,(P!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,H=k.far),k.layers.mask=tt.layers.mask|6,L.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;let ht=tt.parent,Q=k.cameras;q(k,ht);for(let Et=0;Et<Q.length;Et++)q(Q[Et],ht);k.projectionMatrix.copy(L.projectionMatrix),k.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&tt.isPerspectiveCamera&&(U={camera:tt,fov:tt.fov,zoom:tt.zoom}),et(tt,k,ht)};function et(tt,dt,st){st===null?tt.matrix.copy(dt.matrixWorld):(tt.matrix.copy(st.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(dt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Rs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(tt){return p[tt]};let ot=null;function Ct(tt,dt){if(h=dt.getViewerPose(l||a),_=dt,h!==null){let st=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let ht=!1;st.length!==k.cameras.length&&(k.cameras.length=0,ht=!0);for(let Mt=0;Mt<st.length;Mt++){let Jt=st[Mt],ue=null;if(f!==null)ue=f.getViewport(Jt);else{let Le=u.getViewSubImage(d,Jt);ue=Le.viewport,Mt===0&&(t.setRenderTargetTextures(w,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(w))}let Qt=O[Mt];Qt===void 0&&(Qt=new tn,Qt.layers.enable(Mt),Qt.viewport=new pe,O[Mt]=Qt),Qt.matrix.fromArray(Jt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(Jt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ue.x,ue.y,ue.width,ue.height),Mt===0&&(k.matrix.copy(Qt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ht===!0&&k.cameras.push(Qt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let Mt=u.getDepthInformation(st[0]);Mt&&Mt.isValid&&Mt.texture&&m.init(Mt,s.renderState)}if(Q&&Q.includes("camera-access")&&S){t.state.unbindTexture(),u=n.getBinding();for(let Mt=0;Mt<st.length;Mt++){let Jt=st[Mt].camera;if(Jt){let ue=p[Jt];ue||(ue=new wr,p[Jt]=ue);let Qt=u.getCameraImage(Jt);ue.sourceTexture=Qt}}}}for(let st=0;st<C.length;st++){let ht=M[st],Q=C[st];ht!==null&&Q!==void 0&&Q.update(ht,dt,l||a)}ot&&ot(tt,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),_=null}let Bt=new Iu;Bt.setAnimationLoop(Ct),this.setAnimationLoop=function(tt){ot=tt},this.dispose=function(){}}},J2=new ie,Hu=new Wt;Hu.set(-1,0,0,0,1,0,0,0,1);function K2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,R,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,T,R):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),R=T.envMap,w=T.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(w)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=R*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j2(i,t,e,n){let s={},r={};function a(T,R){let w=R.program;n.uniformBlockBinding(T,w,s[T.id])}function o(T,R){let w=s[T.id];w===void 0&&(_(T),w=c(T),s[T.id]=w,T.addEventListener("dispose",m));let C=R.program;n.updateUBOMapping(T,C);let M=t.render.frame;r[T.id]!==M&&(l(T),r[T.id]=M)}function c(T){let R=i.createBuffer(),w=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(T){let R=s[T.id],w=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let M=0,g=w.length;M<g;M++){let b=w[M];if(Array.isArray(b))for(let U=0,L=b.length;U<L;U++)h(b[U],M,U,C);else h(b,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,R,w,C){if(d(T,R,w,C)===!0){let M=T.__offset,g=T.value;if(Array.isArray(g)){let b=0;for(let U=0;U<g.length;U++){let L=g[U],F=S(L,!0);u(L,T.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,T.__data)}}function u(T,R,w){typeof T=="number"||typeof T=="boolean"?R[w]=T:T.isMatrix3?(R[w]=T.elements[0],R[w+1]=T.elements[1],R[w+2]=T.elements[2],R[w+3]=0,R[w+4]=T.elements[3],R[w+5]=T.elements[4],R[w+6]=T.elements[5],R[w+7]=0,R[w+8]=T.elements[6],R[w+9]=T.elements[7],R[w+10]=T.elements[8],R[w+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-w),w):T.toArray(R,w)}function d(T,R,w,C){let M=T.value,g=R+"_"+w;if(Array.isArray(M)){C[g]===void 0&&(C[g]=[]);let b=C[g],U=!1;for(let L=0;L<M.length;L++)f(M[L],b,L)===!0&&(U=!0);return U}return f(M,C,g)}function f(T,R,w){if(R[w]===void 0)return typeof T=="number"||typeof T=="boolean"?R[w]=T:ArrayBuffer.isView(T)?R[w]=T.slice():R[w]=T.clone(),!0;{let C=R[w];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[w]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(C.equals(T)===!1)return C.copy(T),!0}}return!1}function _(T){let R=T.uniforms,w=0,C=16;for(let g=0,b=R.length;g<b;g++){let U=Array.isArray(R[g])?R[g]:[R[g]];for(let L=0,F=U.length;L<F;L++){let O=U[L],k=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(R[g])||Array.isArray(O.value),H=w;for(let Y=0,j=k.length;Y<j;Y++){let q=k[Y],et=S(q,P),ot=w%C,Ct=ot%et.boundary,Bt=ot+Ct;w+=Ct,Bt!==0&&C-Bt<et.storage&&(w+=C-Bt),Y===0&&(H=w),w+=et.storage}let X=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new X((w-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let M=w%C;return M>0&&(w+=C-M),T.__size=w,T.__cache={},this}function S(T,R){let w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=16,w.storage=48):T.isMatrix4?(w.boundary=16,w.storage=64):T.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(w.boundary=16,w.storage=T.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(T){let R=T.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:p}}var Q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ti=null;function tm(){return ti===null&&(ti=new yr(Q2,16,16,Di,Gn),ti.name="DFG_LUT",ti.minFilter=cn,ti.magFilter=cn,ti.wrapS=An,ti.wrapT=An,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}var Xr=class{constructor(t={}){let{canvas:e=tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=f,m=new Set([go,mo,po]),p=new Set([xn,Hn,Hs,ns,ho,uo]),T=new Uint32Array(4),R=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},C=null,M=null,g=[],b=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,O=null,k=null,P=null,H=null;this._outputColorSpace=Ve;let X=0,Y=0,j=null,q=-1,et=null,ot=new pe,Ct=new pe,Bt=null,tt=new Ft(0),dt=0,st=e.width,ht=e.height,Q=1,Et=null,Ut=null,Mt=new pe(0,0,st,ht),Jt=new pe(0,0,st,ht),ue=!1,Qt=new Ai,Le=new Va,we=!1,Je=!1,xe=new ie,Ae=new z,Te=new pe,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return j===null?Q:1}let B=n;function Fe(y,D){return e.getContext(y,D)}let oe,Me,_t,Re,Ot,Ht,A,x,V,lt,at,pt,yt,J,nt,mt,I,it,K,xt,ut,gt,It;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),B===null){let D="webgl2";if(B=Fe(D,y),B===null)throw Fe(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(y){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),kt("WebGLRenderer: "+y.message),y}function Kt(){oe=new u1(B),oe.init(),ut=new Y2(B,oe),Me=new t1(B,oe,t,ut),_t=new X2(B,oe),Me.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),k=B.createFramebuffer(),P=B.createFramebuffer(),H=B.createFramebuffer(),Re=new p1(B),Ot=new I2,Ht=new q2(B,oe,_t,Ot,Me,ut,Re),A=new h1(L),x=new gf(B),gt=new j0(B,x),V=new d1(B,x,Re,gt),lt=new g1(B,V,x,gt,Re),it=new m1(B,Me,Ht),nt=new e1(Ot),at=new P2(L,A,oe,Me,gt,nt),pt=new K2(L,Ot),yt=new D2,J=new z2(oe),I=new K0(L,A,_t,lt,_,c),mt=new W2(L,lt,Me),It=new j2(B,Re,Me,_t),K=new Q0(B,oe,Re),xt=new f1(B,oe,Re),Re.programs=at.programs,L.capabilities=Me,L.extensions=oe,L.properties=Ot,L.renderLists=yt,L.shadowMap=mt,L.state=_t,L.info=Re}S!==xn&&(U=new x1(S,e.width,e.height,o,s,r));let ct=new Pc(L,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=oe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=oe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(y){y!==void 0&&(Q=y,this.setSize(st,ht,!1))},this.getSize=function(y){return y.set(st,ht)},this.setSize=function(y,D,Z=!0){if(ct.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=y,ht=D,e.width=Math.floor(y*Q),e.height=Math.floor(D*Q),Z===!0&&(e.style.width=y+"px",e.style.height=D+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(st*Q,ht*Q).floor()},this.setDrawingBufferSize=function(y,D,Z){st=y,ht=D,Q=Z,e.width=Math.floor(y*Z),e.height=Math.floor(D*Z),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(S===xn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ot)},this.getViewport=function(y){return y.copy(Mt)},this.setViewport=function(y,D,Z,G){y.isVector4?Mt.set(y.x,y.y,y.z,y.w):Mt.set(y,D,Z,G),_t.viewport(ot.copy(Mt).multiplyScalar(an()).round())},this.getScissor=function(y){return y.copy(Jt)},this.setScissor=function(y,D,Z,G){y.isVector4?Jt.set(y.x,y.y,y.z,y.w):Jt.set(y,D,Z,G),_t.scissor(Ct.copy(Jt).multiplyScalar(an()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(y){_t.setScissorTest(ue=y)},this.setOpaqueSort=function(y){Et=y},this.setTransparentSort=function(y){Ut=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,Z=!0){let G=0;if(y){let W=!1;if(j!==null){let vt=j.texture.format;W=m.has(vt)}if(W){let vt=j.texture.type,Rt=p.has(vt),ft=I.getClearColor(),St=I.getClearAlpha(),Lt=ft.r,Gt=ft.g,te=ft.b;Rt?(T[0]=Lt,T[1]=Gt,T[2]=te,T[3]=St,B.clearBufferuiv(B.COLOR,0,T)):(R[0]=Lt,R[1]=Gt,R[2]=te,R[3]=St,B.clearBufferiv(B.COLOR,0,R))}else G|=B.COLOR_BUFFER_BIT}D&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),I.dispose(),yt.dispose(),J.dispose(),Ht.dispose(),Ot.dispose(),A.dispose(),lt.dispose(),V.dispose(),gt.dispose(),It.dispose(),at.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",zi),ct.removeEventListener("sessionend",Xn),Pe.stop()};function Dt(y){y.preventDefault(),lc("WebGLRenderer: Context Lost."),F=!0}function Xt(){lc("WebGLRenderer: Context Restored."),F=!1;let y=Re.autoReset,D=mt.enabled,Z=mt.autoUpdate,G=mt.needsUpdate,W=mt.type;Kt(),Re.autoReset=y,mt.enabled=D,mt.autoUpdate=Z,mt.needsUpdate=G,mt.type=W}function bt(y){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function le(y){let D=y.target;D.removeEventListener("dispose",le),Ee(D)}function Ee(y){Dn(y),Ot.remove(y)}function Dn(y){let D=Ot.get(y).programs;D!==void 0&&(D.forEach(function(Z){at.releaseProgram(Z)}),y.isShaderMaterial&&at.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,Z,G,W,vt){D===null&&(D=ye);let Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=ta(y,D,Z,G,W);_t.setMaterial(G,Rt);let St=Z.index,Lt=1;if(G.wireframe===!0){if(St=V.getWireframeAttribute(Z),St===void 0)return;Lt=2}let Gt=Z.drawRange,te=Z.attributes.position,Pt=Gt.start*Lt,Zt=(Gt.start+Gt.count)*Lt;vt!==null&&(Pt=Math.max(Pt,vt.start*Lt),Zt=Math.min(Zt,(vt.start+vt.count)*Lt)),St!==null?(Pt=Math.max(Pt,0),Zt=Math.min(Zt,St.count)):te!=null&&(Pt=Math.max(Pt,0),Zt=Math.min(Zt,te.count));let _e=Zt-Pt;if(_e<0||_e===1/0)return;gt.setup(W,G,ft,Z,St);let de,ce=K;if(St!==null&&(de=x.get(St),ce=xt,ce.setIndex(de)),W.isMesh)G.wireframe===!0?(_t.setLineWidth(G.wireframeLinewidth*an()),ce.setMode(B.LINES)):ce.setMode(B.TRIANGLES);else if(W.isLine){let De=G.linewidth;De===void 0&&(De=1),_t.setLineWidth(De*an()),W.isLineSegments?ce.setMode(B.LINES):W.isLineLoop?ce.setMode(B.LINE_LOOP):ce.setMode(B.LINE_STRIP)}else W.isPoints?ce.setMode(B.POINTS):W.isSprite&&ce.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let De=W._multiDrawStarts,At=W._multiDrawCounts,ze=W._multiDrawCount,ae=St?x.get(St).bytesPerElement:1,si=Ot.get(G).currentProgram.getUniforms();for(let Ne=0;Ne<ze;Ne++)si.setValue(B,"_gl_DrawID",Ne),ce.render(De[Ne]/ae,At[Ne])}else if(W.isInstancedMesh)ce.renderInstances(Pt,_e,W.count);else if(Z.isInstancedBufferGeometry){let De=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,At=Math.min(Z.instanceCount,De);ce.renderInstances(Pt,_e,At)}else ce.render(Pt,_e)};function Ks(y,D,Z,G){O!==null&&y.isNodeMaterial&&O.setObject(G,y),we===!0&&nt.setState(y,Z,!1),y.transparent===!0&&y.side===dn&&y.forceSinglePass===!1?(y.side=$e,y.needsUpdate=!0,ii(y,D,G),y.side=Li,y.needsUpdate=!0,ii(y,D,G),y.side=dn):ii(y,D,G)}this.compile=function(y,D,Z=null){Z===null&&(Z=y),O!==null&&O.renderStart(y,D,Z),M=J.get(Z),M.init(D),b.push(M),Z.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),y!==Z&&y.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),Je=this.localClippingEnabled,we=nt.init(this.clippingPlanes,Je),we===!0&&nt.setGlobalState(this.clippingPlanes,D),O!==null&&mt.render(M.state.shadowsArray,Z,D);let G=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let vt=W.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let ft=vt[Rt];Ks(ft,Z,D,W),G.add(ft)}else Ks(vt,Z,D,W),G.add(vt)}),M=b.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(y,D,Z=null){let G=this.compile(y,D,Z);return new Promise(W=>{function vt(){if(G.forEach(function(Rt){let St=Ot.get(Rt).currentProgram;(St===void 0||St.isReady())&&G.delete(Rt)}),G.size===0){W(y);return}setTimeout(vt,10)}oe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Nn=null;function Bi(y){Nn&&Nn(y)}function zi(){Pe.stop()}function Xn(){Pe.start()}let Pe=new Iu;Pe.setAnimationLoop(Bi),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(y){Nn=y,ct.setAnimationLoop(y),y===null?Pe.stop():Pe.start()},ct.addEventListener("sessionstart",zi),ct.addEventListener("sessionend",Xn),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(y,D);let Z=ct.enabled===!0&&ct.isPresenting===!0,G=U!==null&&(j===null||Z)&&U.begin(L,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(D),D=ct.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,D,j),M=J.get(y,b.length),M.init(D),M.state.textureUnits=Ht.getTextureUnits(),b.push(M),xe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Le.setFromArrayCamera(D):Qt.setFromProjectionMatrix(xe,Rn,D.reversedDepth),Je=this.localClippingEnabled,we=nt.init(this.clippingPlanes,Je),C=yt.get(y,g.length),C.init(),g.push(C),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Rt=L.xr.getDepthSensingMesh();Rt!==null&&js(Rt,D,-1/0,L.sortObjects)}js(y,D,0,L.sortObjects),C.finish(),O!==null&&O.updateLights(M.state.lightsArray),L.sortObjects===!0&&C.sort(Et,Ut),rn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,rn&&I.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),we===!0&&nt.beginShadows();let W=M.state.shadowsArray;if(mt.render(W,y,D),we===!0&&nt.endShadows(),(G&&U.hasRenderPass())===!1){let Rt=C.opaque,ft=C.transmissive;if(M.setupLights(),D.isArrayCamera){let St=D.cameras;if(ft.length>0)for(let Lt=0,Gt=St.length;Lt<Gt;Lt++){let te=St[Lt];ni(Rt,ft,y,te)}rn&&I.render(y);for(let Lt=0,Gt=St.length;Lt<Gt;Lt++){let te=St[Lt];Qs(C,y,te,te.viewport)}}else ft.length>0&&ni(Rt,ft,y,D),rn&&I.render(y),Qs(C,y,D)}j!==null&&Y===0&&(Ht.updateMultisampleRenderTarget(j),Ht.updateRenderTargetMipmap(j)),G&&U.end(L),y.isScene===!0&&y.onAfterRender(L,y,D),gt.resetDefaultState(),q=-1,et=null,b.pop(),b.length>0?(M=b[b.length-1],Ht.setTextureUnits(M.state.textureUnits),we===!0&&nt.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,O!==null&&O.renderEnd()};function js(y,D,Z,G){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let Rt=D.isArrayCamera?Le:Qt;if(!y.frustumCulled||y.intersectsFrustum(Rt)){G&&Te.setFromMatrixPosition(y.matrixWorld).applyMatrix4(xe);let ft=lt.update(y),St=y.material;St.visible&&C.push(y,ft,St,Z,Te.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Rt=D.isArrayCamera?Le:Qt;if(!y.frustumCulled||y.intersectsFrustum(Rt)){let ft=lt.update(y),St=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Te.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Te.copy(ft.boundingSphere.center)),Te.applyMatrix4(y.matrixWorld).applyMatrix4(xe)),Array.isArray(St)){let Lt=ft.groups;for(let Gt=0,te=Lt.length;Gt<te;Gt++){let Pt=Lt[Gt],Zt=St[Pt.materialIndex];Zt&&Zt.visible&&C.push(y,ft,Zt,Z,Te.z,Pt,D)}}else St.visible&&C.push(y,ft,St,Z,Te.z,null,D)}}}let vt=y.children;for(let Rt=0,ft=vt.length;Rt<ft;Rt++)js(vt[Rt],D,Z,G)}function Qs(y,D,Z,G){let{opaque:W,transmissive:vt,transparent:Rt}=y;M.setupLightsView(Z),we===!0&&nt.setGlobalState(L.clippingPlanes,Z),G&&_t.viewport(ot.copy(G)),W.length>0&&ki(W,D,Z),vt.length>0&&ki(vt,D,Z),Rt.length>0&&ki(Rt,D,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ni(y,D,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Pt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new Mn(1,1,{generateMipmaps:!0,type:Pt?Gn:xn,minFilter:kn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let vt=M.state.transmissionRenderTarget[G.id],Rt=G.viewport||ot;vt.setSize(Rt.z*L.transmissionResolutionScale,Rt.w*L.transmissionResolutionScale);let ft=L.getRenderTarget(),St=L.getActiveCubeFace(),Lt=L.getActiveMipmapLevel();L.setRenderTarget(vt),L.getClearColor(tt),dt=L.getClearAlpha(),dt<1&&L.setClearColor(16777215,.5),L.clear(),rn&&I.render(Z);let Gt=L.toneMapping;L.toneMapping=Qn;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),we===!0&&nt.setGlobalState(L.clippingPlanes,G),ki(y,Z,G),Ht.updateMultisampleRenderTarget(vt),Ht.updateRenderTargetMipmap(vt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Zt=0,_e=D.length;Zt<_e;Zt++){let de=D[Zt],{object:ce,geometry:De,material:At,group:ze}=de;if(At.side===dn&&ce.layers.test(G.layers)){let ae=At.side;At.side=$e,At.needsUpdate=!0,tr(ce,Z,G,De,At,ze),At.side=ae,At.needsUpdate=!0,Pt=!0}}Pt===!0&&(Ht.updateMultisampleRenderTarget(vt),Ht.updateRenderTargetMipmap(vt))}L.setRenderTarget(ft,St,Lt),L.setClearColor(tt,dt),te!==void 0&&(G.viewport=te),L.toneMapping=Gt}function ki(y,D,Z){let G=D.isScene===!0?D.overrideMaterial:null;for(let W=0,vt=y.length;W<vt;W++){let Rt=y[W],{object:ft,geometry:St,group:Lt}=Rt,Gt=Rt.material;Gt.allowOverride===!0&&G!==null&&(Gt=G),ft.layers.test(Z.layers)&&tr(ft,D,Z,St,Gt,Lt)}}function tr(y,D,Z,G,W,vt){O!==null&&W.isNodeMaterial&&O.setObject(y,W),y.onBeforeRender(L,D,Z,G,W,vt),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(L,D,Z,G,y,vt),W.transparent===!0&&W.side===dn&&W.forceSinglePass===!1?(W.side=$e,W.needsUpdate=!0,L.renderBufferDirect(Z,D,G,W,y,vt),W.side=Li,W.needsUpdate=!0,L.renderBufferDirect(Z,D,G,W,y,vt),W.side=dn):L.renderBufferDirect(Z,D,G,W,y,vt),y.onAfterRender(L,D,Z,G,W,vt)}function Hi(y){let D=0;for(let Z of y)Z.texture!==null&&D++;return D}function ii(y,D,Z){D.isScene!==!0&&(D=ye);let G=Ot.get(y),W=M.state.lights,vt=M.state.shadowsArray,Rt=W.state.version,ft=at.getParameters(y,W.state,vt,D,Z,M.state.lightProbeGridArray),St=at.getProgramCacheKey(ft),Lt=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Gt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=A.get(y.envMap||G.environment,Gt),G.envMapRotation=G.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Lt===void 0&&(y.addEventListener("dispose",le),Lt=new Map,G.programs=Lt,G.programVariants=new Map);let te=Lt.get(St);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===Rt)return os(y,ft),te}else ft.uniforms=at.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,Z,ft),y.onBeforeCompile(ft,L),te=at.acquireProgram(ft,St),Lt.set(St,te),G.uniforms=ft.uniforms;let Pt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=nt.uniform),os(y,ft),G.needsLights=ll(y),G.lightsStateVersion=Rt,G.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.sunLights.value=W.state.sun,Pt.sunLightShadows.value=W.state.sunShadow,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.sunShadowMatrix.value=W.state.sunShadowMatrix,Pt.sunShadowCascade.value=W.state.sunShadowCascade,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Hi(M.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function Qr(y,D,Z,G,W){let vt=Ot.get(y),Rt=vt.currentProgram.id+","+G+","+W,ft=vt.programVariants.get(Rt);return ft===void 0?(ft=ii(y,D,Z),vt.programVariants.set(Rt,ft)):(vt.currentProgram=ft,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=W),ft}function er(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Vs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function os(y,D){let Z=Ot.get(y);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function ta(y,D,Z,G,W){D.isScene!==!0&&(D=ye),Ht.resetTextureUnits();let vt=D.fog,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,ft=j===null?L.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ne.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Lt=A.get(G.envMap||Rt,St),Gt=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!Z.morphAttributes.position,Zt=!!Z.morphAttributes.normal,_e=!!Z.morphAttributes.color,de=Qn;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=L.toneMapping);let ce=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,De=ce!==void 0?ce.length:0,At=Ot.get(G),ze=M.state.lights;if(we===!0&&(Je===!0||y!==et)){let fe=y===et&&G.id===q;nt.setState(G,y,fe)}let ae=!1,si=!1;G.version===At.__version?At.needsLights&&At.lightsStateVersion!==ze.state.version||W.isBatchedMesh&&At.batching===!1||!W.isBatchedMesh&&At.batching===!0||W.isBatchedMesh&&At.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&At.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&At.instancing===!1||!W.isInstancedMesh&&At.instancing===!0||W.isSkinnedMesh&&At.skinning===!1||!W.isSkinnedMesh&&At.skinning===!0||W.isInstancedMesh&&At.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&At.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&At.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&At.instancingMorph===!1&&W.morphTexture!==null||At.envMap!==Lt||G.fog===!0&&At.fog!==vt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Gt||At.vertexTangents!==te||At.morphTargets!==Pt||At.morphNormals!==Zt||At.morphColors!==_e||At.morphTargetsCount!==De||At.numLightProbeGrids!==Hi(M.state.lightProbeGridArray)?ae=!0:(At.outputColorSpace!==ft||At.toneMapping!==de)&&(si=!0):(ae=!0,At.__version=G.version);let Ne=At.currentProgram;(ae===!0||si===!0)&&(Ne=si===!0?Qr(G,D,W,ft,de):ii(G,D,W),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Ne,At));let on=!1,pn=!1,qn=!1,Nt=Ne.getUniforms(),Ce=At.uniforms;if(_t.useProgram(Ne.program)&&(on=!0,pn=!0,qn=!0),G.id!==q&&(q=G.id,pn=!0),on||et!==y){_t.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Nt.setValue(B,"projectionMatrix",y.projectionMatrix),Nt.setValue(B,"viewMatrix",y.matrixWorldInverse);let Ie=Nt.map.cameraPosition;Ie!==void 0&&Ie.setValue(B,Ae.setFromMatrixPosition(y.matrixWorld)),Me.logarithmicDepthBuffer&&Nt.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Nt.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),et!==y&&(et=y,pn=!0,qn=!0)}if(At.needsLights&&(ze.state.sunShadowMap.length>0&&Nt.setValue(B,"sunShadowMap",ze.state.sunShadowMap,Ht),ze.state.directionalShadowMap.length>0&&Nt.setValue(B,"directionalShadowMap",ze.state.directionalShadowMap,Ht),ze.state.spotShadowMap.length>0&&Nt.setValue(B,"spotShadowMap",ze.state.spotShadowMap,Ht),ze.state.pointShadowMap.length>0&&Nt.setValue(B,"pointShadowMap",ze.state.pointShadowMap,Ht)),W.isSkinnedMesh){Nt.setOptional(B,W,"bindMatrix"),Nt.setOptional(B,W,"bindMatrixInverse");let fe=W.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),Nt.setValue(B,"boneTexture",fe.boneTexture,Ht))}W.isBatchedMesh&&(Nt.setOptional(B,W,"batchingTexture"),Nt.setValue(B,"batchingTexture",W._matricesTexture,Ht),Nt.setOptional(B,W,"batchingIdTexture"),Nt.setValue(B,"batchingIdTexture",W._indirectTexture,Ht),Nt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Nt.setValue(B,"batchingColorTexture",W._colorsTexture,Ht));let Ke=Z.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&it.update(W,Z,Ne),(pn||At.receiveShadow!==W.receiveShadow)&&(At.receiveShadow=W.receiveShadow,Nt.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(Ce.envMapIntensity.value=D.environmentIntensity),Ce.dfgLUT!==void 0&&(Ce.dfgLUT.value=tm()),pn){if(Nt.setValue(B,"toneMappingExposure",L.toneMappingExposure),At.needsLights&&ea(Ce,qn),vt&&G.fog===!0&&pt.refreshFogUniforms(Ce,vt),pt.refreshMaterialUniforms(Ce,G,Q,ht,M.state.transmissionRenderTarget[y.id]),At.needsLights&&At.numLightProbeGrids>0){let fe=w,Ie=0;for(let ln of M.state.lightProbeGridArray)ln.texture!==null&&(fe.textures[Ie]=ln.texture,fe.min[Ie]=ln.boundingBox.min,fe.max[Ie]=ln.boundingBox.max,fe.resolution[Ie]=ln.resolution,Ie++);for(let ln in fe)fe[ln].length=Ie;Ce.probesSH.value=fe.textures,Ce.probesMin.value=fe.min,Ce.probesMax.value=fe.max,Ce.probesResolution.value=fe.resolution}Vs.upload(B,er(At),Ce,Ht)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Vs.upload(B,er(At),Ce,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Nt.setValue(B,"center",W.center),Nt.setValue(B,"modelViewMatrix",W.modelViewMatrix),Nt.setValue(B,"normalMatrix",W.normalMatrix),Nt.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let fe=G.uniformsGroups;for(let Ie=0,ln=fe.length;Ie<ln;Ie++){let ia=fe[Ie];It.update(ia,Ne),It.bind(ia,Ne)}}return Ne}function ea(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function ll(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,D,Z){let G=Ot.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ot.get(y.texture).__webglTexture=D,Ot.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let Z=Ot.get(y);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,Z=0){j=y,X=D,Y=Z;let G=null,W=!1,vt=!1;if(y){let ft=Ot.get(y);if(ft.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(B.FRAMEBUFFER,ft.__webglFramebuffer),ot.copy(y.viewport),Ct.copy(y.scissor),Bt=y.scissorTest,_t.viewport(ot),_t.scissor(Ct),_t.setScissorTest(Bt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(y);else if(ft.__hasExternalTextures)Ht.rebindTextures(y,Ot.get(y.texture).__webglTexture,Ot.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Gt=y.depthTexture;if(ft.__boundDepthTexture!==Gt){if(Gt!==null&&Ot.has(Gt)&&(y.width!==Gt.image.width||y.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(y)}}let St=y.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(vt=!0);let Lt=Ot.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Lt[D])?G=Lt[D][Z]:G=Lt[D],W=!0):y.samples>0&&Ht.useMultisampledRTT(y)===!1?G=Ot.get(y).__webglMultisampledFramebuffer:Array.isArray(Lt)?G=Lt[Z]:G=Lt,ot.copy(y.viewport),Ct.copy(y.scissor),Bt=y.scissorTest}else ot.copy(Mt).multiplyScalar(Q).floor(),Ct.copy(Jt).multiplyScalar(Q).floor(),Bt=ue;if(Z!==0&&(G=k),_t.bindFramebuffer(B.FRAMEBUFFER,G)&&_t.drawBuffers(y,G),_t.viewport(ot),_t.scissor(Ct),_t.setScissorTest(Bt),W){let ft=Ot.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,Z)}else if(vt){let ft=D;for(let St=0;St<y.textures.length;St++){let Lt=Ot.get(y.textures[St]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+St,Lt.__webglTexture,Z,ft)}}else if(y!==null&&Z!==0){let ft=Ot.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,Z)}q=-1};function na(y){let D=Ot.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=Me.textureFormatReadable(y.format),D.__typeReadable=Me.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,Z,G,W,vt,Rt,ft=0){if(!(y&&y.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St){_t.bindFramebuffer(B.FRAMEBUFFER,St);try{let Lt=y.textures[ft],Gt=Lt.format,te=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Pt=na(Lt);if(Pt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-G&&Z>=0&&Z<=y.height-W&&B.readPixels(D,Z,G,W,ut.convert(Gt),ut.convert(te),vt)}finally{let Lt=j!==null?Ot.get(j).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(y,D,Z,G,W,vt,Rt,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ot.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt],Array.isArray(St)&&(St=St[0])),St)if(D>=0&&D<=y.width-G&&Z>=0&&Z<=y.height-W){_t.bindFramebuffer(B.FRAMEBUFFER,St);let Lt=y.textures[ft],Gt=Lt.format,te=Lt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Pt=na(Lt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(D,Z,G,W,ut.convert(Gt),ut.convert(te),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let _e=j!==null?Ot.get(j).__webglFramebuffer:null;_t.bindFramebuffer(B.FRAMEBUFFER,_e);let de=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await nu(B,de,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Zt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Zt),B.deleteSync(de),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,Z=0){let G=Math.pow(2,-Z),W=Math.floor(y.image.width*G),vt=Math.floor(y.image.height*G),Rt=D!==null?D.x:0,ft=D!==null?D.y:0;Ht.setTexture2D(y,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Rt,ft,W,vt),_t.unbindTexture()},this.copyTextureToTexture=function(y,D,Z=null,G=null,W=0,vt=0){let Rt,ft,St,Lt,Gt,te,Pt,Zt,_e,de=y.isCompressedTexture?y.mipmaps[vt]:y.image;if(Z!==null)Rt=Z.max.x-Z.min.x,ft=Z.max.y-Z.min.y,St=Z.isBox3?Z.max.z-Z.min.z:1,Lt=Z.min.x,Gt=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let Nt=Math.pow(2,-W);Rt=Math.floor(de.width*Nt),ft=Math.floor(de.height*Nt),y.isDataArrayTexture?St=de.depth:y.isData3DTexture?St=Math.floor(de.depth*Nt):St=1,Lt=0,Gt=0,te=0}G!==null?(Pt=G.x,Zt=G.y,_e=G.z):(Pt=0,Zt=0,_e=0);let ce=ut.convert(D.format),De=ut.convert(D.type),At;D.isData3DTexture?(Ht.setTexture3D(D,0),At=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ht.setTexture2DArray(D,0),At=B.TEXTURE_2D_ARRAY):(Ht.setTexture2D(D,0),At=B.TEXTURE_2D),_t.activeTexture(B.TEXTURE0),_t.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),_t.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_t.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let ze=_t.getParameter(B.UNPACK_ROW_LENGTH),ae=_t.getParameter(B.UNPACK_IMAGE_HEIGHT),si=_t.getParameter(B.UNPACK_SKIP_PIXELS),Ne=_t.getParameter(B.UNPACK_SKIP_ROWS),on=_t.getParameter(B.UNPACK_SKIP_IMAGES);_t.pixelStorei(B.UNPACK_ROW_LENGTH,de.width),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de.height),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,Lt),_t.pixelStorei(B.UNPACK_SKIP_ROWS,Gt),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,te);let pn=y.isDataArrayTexture||y.isData3DTexture,qn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Nt=Ot.get(y),Ce=Ot.get(D),Ke=Ot.get(Nt.__renderTarget),fe=Ot.get(Ce.__renderTarget);_t.bindFramebuffer(B.READ_FRAMEBUFFER,Ke.__webglFramebuffer),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ie=0;Ie<St;Ie++)pn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(y).__webglTexture,W,te+Ie),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(D).__webglTexture,vt,_e+Ie)),B.blitFramebuffer(Lt,Gt,Lt+Rt,Gt+ft,Pt,Zt,Pt+Rt,Zt+ft,B.DEPTH_BUFFER_BIT,B.NEAREST);_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||Ot.has(y)){let Nt=Ot.get(y),Ce=Ot.get(D);_t.bindFramebuffer(B.READ_FRAMEBUFFER,P),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Ke=0;Ke<St;Ke++)pn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,W,te+Ke):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,W),qn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,vt,_e+Ke):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,vt),W!==0?B.blitFramebuffer(Lt,Gt,Lt+Rt,Gt+ft,Pt,Zt,Pt+Rt,Zt+ft,B.COLOR_BUFFER_BIT,B.NEAREST):qn?B.copyTexSubImage3D(At,vt,Pt,Zt,_e+Ke,Lt,Gt,Rt,ft):B.copyTexSubImage2D(At,vt,Pt,Zt,Lt,Gt,Rt,ft);_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qn?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(At,vt,Pt,Zt,_e,Rt,ft,St,ce,De,de.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(At,vt,Pt,Zt,_e,Rt,ft,St,ce,de.data):B.texSubImage3D(At,vt,Pt,Zt,_e,Rt,ft,St,ce,De,de):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Pt,Zt,Rt,ft,ce,De,de.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Pt,Zt,de.width,de.height,ce,de.data):B.texSubImage2D(B.TEXTURE_2D,vt,Pt,Zt,Rt,ft,ce,De,de);_t.pixelStorei(B.UNPACK_ROW_LENGTH,ze),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ae),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,si),_t.pixelStorei(B.UNPACK_SKIP_ROWS,Ne),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,on),vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(At),_t.unbindTexture()},this.initRenderTarget=function(y){Ot.get(y).__webglFramebuffer===void 0&&Ht.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ht.setTextureCube(y,0):y.isData3DTexture?Ht.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ht.setTexture2DArray(y,0):Ht.setTexture2D(y,0),_t.unbindTexture()},this.resetState=function(){X=0,Y=0,j=null,_t.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};function Gu(i,t,e,n,s){let r=i.length/3,a=new Int32Array(r),o=new Map,c=0;for(let M=0;M<r;M++){let g=i[M*3]+","+i[M*3+1]+","+i[M*3+2],b=o.get(g);b===void 0&&(b=c++,o.set(g,b)),a[M]=b}let l=new Float64Array(c*3),h=new Map,u=(M,g)=>M<g?M*1048576+g:g*1048576+M;for(let M=0;M<n.length;M+=3){let g=n[M]*3,b=n[M+1]*3,U=n[M+2]*3,L=i[b]-i[g],F=i[b+1]-i[g+1],O=i[b+2]-i[g+2],k=i[U]-i[g],P=i[U+1]-i[g+1],H=i[U+2]-i[g+2],X=F*H-O*P,Y=O*k-L*H,j=L*P-F*k;for(let q=0;q<3;q++){let et=a[n[M+q]]*3;l[et]+=X,l[et+1]+=Y,l[et+2]+=j}for(let q=0;q<3;q++){let et=u(a[n[M+q]],a[n[M+(q+1)%3]]);h.set(et,(h.get(et)||0)+1)}}for(let M=0;M<c;M++){let g=Math.hypot(l[M*3],l[M*3+1],l[M*3+2])||1;l[M*3]/=g,l[M*3+1]/=g,l[M*3+2]/=g}let d=new Map,f=[],_=[],S=[],m=[],p=(M,g,b,U,L,F,O)=>{let k=Math.hypot(U,L,F)||1;U/=k,L/=k,F/=k;let P=Math.round(M*2e3)+","+Math.round(g*2e3)+","+Math.round(b*2e3)+","+Math.round(U*300)+","+Math.round(L*300)+","+Math.round(F*300),H=d.get(P);return H===void 0&&(H=S.length,d.set(P,H),f.push(M,g,b),_.push(U,L,F),S.push(O)),H},T=[0,0,0],R=[0,0,0],w=[0,0,0],C=[];for(let M=0;M<n.length;M+=3){let g=[n[M],n[M+1],n[M+2]],b=g.map(st=>a[st]),U=g.map(st=>[i[st*3],i[st*3+1],i[st*3+2]]),L=b.map(st=>[l[st*3],l[st*3+1],l[st*3+2]]),F=g.map(st=>[t[st*3],t[st*3+1],t[st*3+2]]),O=g.map(st=>e[st]),k=(st,ht)=>{let Q=h.get(u(b[st],b[ht]))===2,Et=U[st],Ut=U[ht],Mt=L[st],Jt=Q?(Ut[0]-Et[0])*Mt[0]+(Ut[1]-Et[1])*Mt[1]+(Ut[2]-Et[2])*Mt[2]:0;return[(2*Et[0]+Ut[0]-Jt*Mt[0])/3,(2*Et[1]+Ut[1]-Jt*Mt[1])/3,(2*Et[2]+Ut[2]-Jt*Mt[2])/3]},P=k(0,1),H=k(1,0),X=k(1,2),Y=k(2,1),j=k(2,0),q=k(0,2),et=[0,1,2].map(st=>{let ht=(P[st]+H[st]+X[st]+Y[st]+j[st]+q[st])/6,Q=(U[0][st]+U[1][st]+U[2][st])/3;return ht+(ht-Q)/2}),ot=(st,ht)=>{let Q=F[st],Et=F[ht],Ut=[U[ht][0]-U[st][0],U[ht][1]-U[st][1],U[ht][2]-U[st][2]],Mt=Ut[0]*Ut[0]+Ut[1]*Ut[1]+Ut[2]*Ut[2]||1,Jt=2*(Ut[0]*(Q[0]+Et[0])+Ut[1]*(Q[1]+Et[1])+Ut[2]*(Q[2]+Et[2]))/Mt;return[Q[0]+Et[0]-Jt*Ut[0],Q[1]+Et[1]-Jt*Ut[1],Q[2]+Et[2]-Jt*Ut[2]]},Ct=ot(0,1),Bt=ot(1,2),tt=ot(2,0);C.length=0;for(let st=0;st<=s;st++)for(let ht=0;ht<=s-st;ht++){let Q=st/s,Et=ht/s,Ut=1-Q-Et;for(let Mt=0;Mt<3;Mt++)T[Mt]=U[0][Mt]*Ut*Ut*Ut+U[1][Mt]*Q*Q*Q+U[2][Mt]*Et*Et*Et+3*(P[Mt]*Ut*Ut*Q+H[Mt]*Ut*Q*Q+q[Mt]*Ut*Ut*Et+X[Mt]*Q*Q*Et+j[Mt]*Ut*Et*Et+Y[Mt]*Q*Et*Et)+6*et[Mt]*Ut*Q*Et,w[Mt]=F[0][Mt]*Ut*Ut+F[1][Mt]*Q*Q+F[2][Mt]*Et*Et+Ct[Mt]*Ut*Q+Bt[Mt]*Q*Et+tt[Mt]*Ut*Et;C.push(p(T[0],T[1],T[2],w[0],w[1],w[2],O[0]*Ut+O[1]*Q+O[2]*Et))}let dt=(st,ht)=>C[st*(s+1)-st*(st-1)/2+ht];for(let st=0;st<s;st++)for(let ht=0;ht<s-st;ht++)m.push(dt(st,ht),dt(st+1,ht),dt(st,ht+1)),ht<s-st-1&&m.push(dt(st+1,ht),dt(st+1,ht+1),dt(st,ht+1))}return{pos:new Float32Array(f),nor:new Float32Array(_),ao:new Float32Array(S),index:S.length>65535?new Uint32Array(m):new Uint16Array(m)}}var Vu={head:3,hairWavy:2,hairSide:2,hairBob:2,hairStraight:2,hairPony:2,hairBraid:2,hairCurls:2,hairBigBun:2,hairKnot:2,hairTopBun:2,hairBraidR:2,hairIceBraid:2,hairBelle:2,hairHalf:2,hairClip:2};async function Wu(i){let t=await fetch(i),e=/\.txt([?#]|$)/.test(i)?Uint8Array.from(atob((await t.text()).trim()),o=>o.charCodeAt(0)).buffer:await t.arrayBuffer(),n=new Uint32Array(e,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n+(4-(4+n)%4)%4,a={};for(let[o,c]of Object.entries(s)){let l=()=>c.map(u=>{let d=new Int16Array(e,r+u.p,u.n*3),f=new Int8Array(e,r+u.nm,u.n*3),_=u.big?new Uint32Array(e,r+u.ix,u.i):new Uint16Array(e,r+u.ix,u.i),S=new Float32Array(u.n*3),m=new Float32Array(u.n*3),p=new Float32Array(u.n),T=_.slice();for(let w=0;w<S.length;w++)S[w]=d[w]/100;for(let w=0;w<m.length;w+=3){let C=f[w],M=f[w+1],g=f[w+2],b=Math.hypot(C,M,g)||1;m[w]=C/b,m[w+1]=M/b,m[w+2]=g/b}if(u.ao!==void 0){let w=new Uint8Array(e,r+u.ao,u.n);for(let C=0;C<u.n;C++)p[C]=w[C]/255}else p.fill(1);Vu[o]&&({pos:S,nor:m,ao:p,index:T}=Gu(S,m,p,T,Vu[o]));let R=new Ye;return R.setAttribute("position",new We(S,3)),R.setAttribute("normal",new We(m,3)),R.setIndex(new We(T,1)),R.setAttribute("ao",new We(p,1)),R.computeBoundingBox(),R.computeBoundingSphere(),R.userData.shared=!0,{code:u.code,geo:R}}),h=null;Object.defineProperty(a,o,{enumerable:!0,get:()=>h||(h=l())})}return a}var Zr={bright:{file:"92198p23.dat",eyes:{x:2.56,y:-5.41,w:2.85,h:1.6},inks:[["#cda4de",[[319,-371,300,-374,351,-374,336,-371],[448,-406,418,-397,419,-412,453,-410],[-409,-409,-396,-443,-370,-444,-366,-443],[-110,-477,-196,-407,-142,-453],[-289,-422,-261,-420,-196,-407,-409,-409],[-415,-464,-413,-451,-416,-445,-470,-450],[402,-446,422,-439,419,-412,387,-447],[425,-467,423,-451,419,-468],[419,-412,305,-425,335,-432],[-413,-451,-415,-464,-409,-466],[-196,-407,-196,-376,-234,-359],[157,-451,121,-479,135,-472],[157,-451,189,-435,206,-410],[-299,-356,-409,-409,-196,-407,-234,-359],[173,-408,206,-410,206,-398],[-196,-407,-151,-404,-162,-393,-196,-376],[470,-425,425,-447,437,-464,479,-452],[300,-374,206,-398,206,-410],[300,-374,206,-410,419,-412,351,-374],[419,-412,418,-397,399,-388,351,-374],[-412,-436,-396,-443,-409,-409],[-195,-427,-182,-431,-196,-407],[-182,-431,-161,-440,-196,-407],[-106,-494,-110,-477,-125,-469],[-161,-440,-142,-453,-196,-407],[-125,-469,-110,-477,-142,-453],[-409,-409,-366,-443,-343,-437,-317,-428],[-196,-407,-206,-425,-195,-427],[-196,-407,-233,-421,-206,-425],[-289,-422,-409,-409,-317,-428],[-196,-407,-261,-420,-233,-421],[-412,-436,-409,-409,-455,-405,-467,-422],[-467,-422,-470,-450,-416,-445,-412,-436],[387,-447,419,-412,377,-445],[205,-430,225,-426,206,-410],[225,-426,263,-423,206,-410],[377,-445,419,-412,335,-432],[305,-425,419,-412,206,-410,263,-423],[-409,-409,-407,-381,-434,-391,-455,-405],[149,-428,206,-410,173,-408,166,-410],[206,-410,149,-428,133,-452,157,-451],[121,-479,116,-498,135,-472],[189,-435,205,-430,206,-410],[-196,-407,-110,-477,-119,-452,-131,-430],[-151,-404,-196,-407,-131,-430],[-409,-409,-299,-356,-328,-358,-362,-364],[-409,-409,-362,-364,-400,-377,-407,-381],[423,-451,425,-467,437,-464,425,-447],[424,-440,470,-425,453,-410,419,-412],[419,-412,422,-439,424,-440],[470,-425,424,-440,425,-447],[133,-452,121,-479,157,-451]],2],["#1b2a34",[[135,-479,180,-443,155,-457,143,-468],[-414,-512,-393,-510,-390,-499,-427,-495],[-343,-514,-336,-525,-320,-508,-340,-500],[-292,-534,-254,-567,-239,-568,-295,-516],[-310,-505,-282,-485,-314,-464,-332,-485],[-280,-503,-284,-494,-301,-506,-295,-515],[202,-492,179,-510,186,-511,202,-501],[-116,-493,-154,-450,-179,-437,-191,-433],[-149,-494,-173,-508,-168,-509,-145,-514],[460,-485,443,-461,424,-467,428,-510],[339,-484,312,-508,319,-508,342,-489],[396,-498,428,-510,418,-469,384,-488],[322,-463,247,-490,249,-499,339,-484],[-423,-458,-454,-466,-442,-482,-427,-495],[-371,-483,-354,-473,-398,-438,-404,-467],[-398,-438,-410,-433,-411,-444,-404,-467],[-404,-467,-423,-458,-427,-495,-390,-499],[-393,-510,-414,-512,-402,-539,-389,-542],[-389,-542,-402,-539,-394,-546,-389,-548],[-404,-467,-386,-495,-371,-483],[-386,-495,-404,-467,-390,-499],[-320,-508,-310,-505,-334,-488,-340,-500],[-342,-529,-336,-525,-343,-514],[-295,-516,-239,-568,-226,-567],[-268,-562,-292,-534,-287,-545,-279,-555],[-254,-567,-292,-534,-268,-562],[-235,-494,-201,-555,-206,-429,-236,-485],[-206,-429,-241,-424,-242,-477,-236,-485],[-264,-473,-241,-424,-276,-423,-275,-477],[-276,-423,-311,-427,-313,-461,-275,-477],[-315,-460,-313,-461,-311,-427],[-315,-460,-311,-427,-326,-430,-330,-464],[-330,-464,-326,-430,-369,-447,-352,-472],[-354,-473,-383,-445,-398,-438],[-369,-447,-383,-445,-354,-473,-352,-472],[-242,-477,-241,-424,-252,-473],[-241,-424,-264,-473,-252,-473],[-313,-461,-314,-464,-282,-485,-275,-477],[-310,-505,-332,-485,-334,-488],[-282,-485,-310,-505,-284,-494],[-295,-516,-226,-567,-260,-511,-272,-509],[-226,-567,-225,-566,-249,-509,-260,-511],[-249,-509,-225,-566,-211,-562,-201,-555],[-201,-555,-235,-494,-240,-503],[-201,-555,-240,-503,-249,-509],[-295,-515,-295,-516,-272,-509],[-310,-505,-309,-505,-284,-494],[-272,-509,-280,-503,-295,-515],[-309,-505,-301,-506,-284,-494],[154,-498,180,-443,135,-479,120,-504],[120,-504,114,-525,134,-525,154,-498],[134,-525,114,-525,115,-545,123,-549],[123,-549,115,-545,118,-549],[168,-517,154,-498,152,-520,159,-529],[152,-520,152,-533,159,-529],[204,-490,206,-433,180,-443,154,-498],[202,-492,204,-490,154,-498,179,-510],[203,-503,202,-501,186,-511,193,-519],[203,-503,193,-519,202,-548],[173,-512,154,-498,168,-517],[173,-512,179,-510,154,-498],[-154,-450,-116,-493,-134,-467],[-116,-493,-191,-433,-149,-494,-140,-503],[-179,-508,-149,-494,-191,-433,-206,-429],[-186,-517,-206,-429,-201,-555,-193,-543],[-109,-508,-116,-493,-140,-503,-126,-525],[-126,-525,-107,-545,-105,-529,-109,-508],[-107,-545,-126,-525,-112,-548],[-186,-517,-179,-508,-206,-429],[-152,-528,-146,-532,-145,-514,-168,-509],[-179,-508,-173,-508,-149,-494],[443,-461,460,-485,472,-469,470,-450],[472,-469,475,-452,470,-450],[227,-566,312,-508,339,-484,246,-508],[227,-566,234,-569,246,-570,304,-516],[312,-508,227,-566,304,-516],[299,-542,246,-570,259,-570,272,-567],[299,-542,272,-567,283,-561,292,-553],[246,-570,299,-542,304,-516],[328,-512,349,-503,342,-489,319,-508],[328,-512,350,-531,353,-520,349,-503],[364,-476,382,-451,355,-472],[382,-451,364,-476,384,-488,388,-451],[417,-464,388,-451,384,-488,418,-469],[421,-441,420,-437,401,-447],[401,-447,388,-451,417,-464,421,-446],[428,-510,396,-498,403,-509,424,-515],[421,-441,401,-447,421,-446],[403,-509,404,-514,424,-515],[404,-514,401,-549,412,-543,424,-515],[424,-467,418,-469,428,-510],[203,-503,202,-548,207,-510],[227,-517,202,-548,212,-559,227,-566],[216,-515,207,-510,202,-548],[249,-499,246,-508,339,-484],[341,-435,343,-468,355,-472,382,-451],[322,-463,343,-468,341,-435,303,-428],[322,-463,303,-428,274,-426,247,-490],[239,-483,274,-426,246,-427,229,-479],[229,-479,246,-427,219,-430,217,-479],[217,-479,219,-430,206,-433,208,-484],[208,-484,206,-433,204,-490],[216,-515,202,-548,227,-517],[227,-566,246,-508,238,-514],[238,-514,227,-517,227,-566],[274,-426,239,-483,247,-490],[-454,-466,-423,-458,-451,-447,-456,-448]]],["#f4f4f4",[[339,-565,299,-542,292,-553,327,-581],[227,-566,212,-559,200,-586],[200,-586,179,-586,187,-593,199,-600],[-241,-608,-239,-568,-254,-567,-268,-606],[-200,-586,-211,-562,-225,-566],[-310,-505,-301,-506,-309,-505],[-272,-509,-275,-477,-282,-485,-280,-503],[202,-501,203,-503,204,-490,202,-492],[159,-529,156,-548,202,-548,193,-519],[-159,-569,-193,-543,-201,-555,-174,-585],[217,-479,208,-484,204,-490,203,-503],[234,-569,227,-566,200,-586,226,-609],[226,-609,200,-586,199,-600],[226,-609,249,-611,246,-570,234,-569],[259,-570,249,-611,272,-609,272,-567],[272,-567,272,-609,294,-604,283,-561],[283,-561,294,-604,312,-594,292,-553],[327,-581,292,-553,312,-594],[299,-542,339,-565,347,-549,350,-531],[299,-542,350,-531,328,-512,304,-516],[304,-516,328,-512,319,-508,312,-508],[259,-570,246,-570,249,-611],[202,-548,200,-586,212,-559],[-295,-516,-310,-505,-320,-508,-292,-534],[-336,-525,-342,-529,-337,-549,-292,-534],[-320,-508,-336,-525,-292,-534],[-337,-549,-327,-568,-287,-545,-292,-534],[-279,-555,-327,-568,-312,-585,-292,-598],[-268,-562,-279,-555,-292,-598,-268,-606],[-254,-567,-268,-562,-268,-606],[-241,-608,-215,-606,-226,-567,-239,-568],[-215,-606,-199,-601,-200,-586,-226,-567],[-279,-555,-287,-545,-327,-568],[-200,-586,-201,-555,-211,-562],[-225,-566,-226,-567,-200,-586],[-310,-505,-295,-516,-295,-515],[-295,-515,-301,-506,-310,-505],[-284,-494,-280,-503,-282,-485],[-275,-477,-272,-509,-260,-511,-264,-473],[-264,-473,-260,-511,-249,-509,-252,-473],[-252,-473,-249,-509,-240,-503,-242,-477],[-242,-477,-240,-503,-235,-494,-236,-485],[173,-580,200,-586,202,-548,163,-565],[193,-519,186,-511,179,-510,173,-512],[168,-517,159,-529,193,-519,173,-512],[152,-533,156,-548,159,-529],[163,-565,202,-548,156,-548],[179,-586,200,-586,173,-580],[-174,-585,-200,-586,-199,-601],[-174,-585,-201,-555,-200,-586],[-193,-543,-159,-569,-150,-549,-152,-528],[-152,-528,-150,-549,-146,-532],[-186,-517,-152,-528,-168,-509,-173,-508],[-186,-517,-193,-543,-152,-528],[-186,-517,-173,-508,-179,-508],[217,-479,203,-503,207,-510,216,-515],[229,-479,216,-515,227,-517,239,-483],[239,-483,227,-517,238,-514,247,-490],[247,-490,238,-514,246,-508,249,-499],[216,-515,229,-479,217,-479]]],["#5f3109",[[187,-784,185,-782,184,-792],[-205,-816,-201,-816,-207,-814],[184,-792,181,-782,172,-787,180,-797],[389,-381,418,-396,417,-377,408,-368],[-82,-848,-43,-856,-65,-826,-129,-807],[177,-801,180,-797,172,-787,141,-801],[-399,-357,-398,-384,-361,-371,-368,-340],[161,-338,94,-391,206,-373,205,-330],[-142,-779,-158,-780,-157,-797,-136,-789],[-102,-397,-91,-378,-104,-358,-206,-377],[438,-396,425,-383,418,-396],[98,-845,128,-807,79,-825,74,-852],[247,-368,264,-325,205,-330,206,-373],[-191,-794,-197,-799,-183,-800],[-446,-398,-452,-409,-417,-394,-417,-373],[-183,-806,-183,-800,-197,-799,-201,-816],[-201,-816,-197,-799,-205,-806,-207,-814],[184,-792,185,-782,181,-782],[282,-325,247,-368,308,-364,323,-327],[323,-327,308,-364,333,-365,354,-335],[364,-372,373,-343,354,-335,333,-365],[389,-381,408,-368,394,-356,364,-372],[364,-372,394,-356,373,-343],[-147,-801,-177,-804,-161,-816,-138,-828],[-129,-807,-147,-801,-138,-828,-82,-848],[-183,-800,-183,-806,-177,-804],[-147,-801,-183,-800,-177,-804],[0,-860,0,-834,-22,-833,-43,-856],[-22,-833,-65,-826,-43,-856],[-183,-800,-184,-789,-191,-794],[-244,-372,-206,-377,-205,-335,-279,-328],[-183,-800,-168,-782,-184,-789],[-300,-366,-244,-372,-279,-328,-300,-328],[-300,-366,-300,-328,-325,-329,-336,-367],[-336,-367,-325,-329,-347,-333,-368,-340],[-398,-384,-399,-357,-417,-373,-417,-394],[-336,-367,-368,-340,-361,-371],[94,-391,161,-338,105,-351,87,-380],[84,-368,105,-351,87,-356,84,-361],[91,-389,94,-391,87,-380],[87,-380,105,-351,84,-368],[-142,-779,-136,-789,-132,-785,-132,-782],[-147,-801,-157,-797,-183,-800],[-157,-797,-158,-780,-168,-782,-183,-800],[-102,-397,-99,-396,-95,-392,-91,-378],[-104,-358,-91,-378,-90,-368,-93,-362],[-206,-377,-104,-358,-205,-335],[425,-383,417,-377,418,-396],[438,-396,418,-396,444,-408],[8,-835,0,-834,0,-860,47,-857],[45,-832,47,-857,74,-852,79,-825],[128,-807,98,-845,151,-823,141,-801],[151,-823,177,-801,141,-801],[8,-835,47,-857,45,-832],[247,-368,282,-325,264,-325]]],["#901f76",[[0,-834,0,-805,-6,-803,-22,-833],[-43,-856,-82,-848,-77,-887,-55,-897],[74,-794,46,-798,31,-803,109,-797],[-6,-803,-42,-798,-58,-799,-86,-802],[116,-871,98,-845,74,-852,95,-886],[141,-801,31,-803,128,-807],[-65,-826,-6,-803,-86,-802,-129,-807],[-65,-826,-22,-833,-6,-803],[-14,-908,0,-910,0,-860,-37,-903],[-37,-903,0,-860,-43,-856,-55,-897],[-138,-828,-103,-867,-82,-848],[-103,-867,-77,-887,-82,-848],[31,-803,141,-801,109,-797],[0,-860,0,-910,26,-908,47,-857],[47,-857,26,-908,55,-902,95,-886],[74,-852,47,-857,95,-886],[98,-845,116,-871,125,-862,141,-842],[141,-842,151,-823,98,-845],[12,-810,0,-805,0,-834,8,-835],[12,-810,8,-835,45,-832,31,-803],[31,-803,45,-832,79,-825,128,-807]]],["#68c3e2",[[185,-616,199,-600,187,-593,165,-608],[-248,-620,-241,-608,-268,-606,-274,-618],[-332,-485,-330,-464,-352,-472,-334,-488],[123,-549,156,-548,152,-533,134,-525],[-112,-548,-146,-532,-150,-549,-110,-558],[294,-604,272,-609,287,-620,313,-616],[339,-484,355,-472,343,-468,322,-463],[179,-586,134,-585,146,-596,165,-608],[199,-600,185,-616,198,-619],[165,-608,187,-593,179,-586],[-340,-500,-334,-488,-354,-473,-371,-483],[-371,-483,-386,-495,-343,-514,-340,-500],[-386,-495,-390,-499,-393,-510,-343,-514],[-343,-514,-393,-510,-389,-542,-342,-529],[-342,-529,-389,-542,-389,-548,-337,-549],[-337,-549,-389,-548,-379,-566,-364,-583],[-364,-583,-346,-597,-327,-568,-337,-549],[-312,-585,-346,-597,-324,-607,-292,-598],[-292,-598,-324,-607,-300,-614],[-292,-598,-300,-614,-274,-618,-268,-606],[-241,-608,-248,-620,-222,-621,-215,-606],[-215,-606,-222,-621,-198,-619,-199,-601],[-312,-585,-327,-568,-346,-597],[-354,-473,-334,-488,-352,-472],[-330,-464,-332,-485,-314,-464,-315,-460],[-313,-461,-315,-460,-314,-464],[134,-585,179,-586,173,-580],[134,-585,173,-580,163,-565,118,-562],[118,-562,163,-565,156,-548,123,-549],[123,-549,119,-556,118,-562],[154,-498,134,-525,152,-520],[152,-533,152,-520,134,-525],[-199,-601,-198,-619,-175,-614,-174,-585],[-174,-585,-175,-614,-155,-605,-137,-592],[-137,-592,-129,-585,-174,-585],[-159,-569,-174,-585,-129,-585,-121,-577],[-121,-577,-110,-558,-150,-549,-159,-569],[-146,-532,-112,-548,-126,-525,-145,-514],[-145,-514,-126,-525,-140,-503,-149,-494],[355,-472,339,-484,342,-489,364,-476],[364,-476,342,-489,349,-503,384,-488],[404,-514,403,-509,396,-498,353,-520],[353,-520,396,-498,384,-488,349,-503],[401,-549,404,-514,353,-520,350,-531],[347,-549,378,-585,391,-568,401,-549],[378,-585,347,-549,339,-565,359,-598],[327,-581,337,-609,359,-598,339,-565],[313,-616,337,-609,312,-594,294,-604],[249,-611,234,-622,261,-622,272,-609],[287,-620,272,-609,261,-622],[199,-600,198,-619,208,-621,226,-609],[226,-609,208,-621,234,-622,249,-611],[401,-549,350,-531,347,-549],[312,-594,337,-609,327,-581]],1]]},happy:{file:"92198p22.dat",eyes:{x:2.44,y:-5.53,w:2.7,h:1.45},inks:[["#1b2a34",[[183,-800,178,-800,183,-802],[174,-779,164,-777,183,-800,185,-784],[194,-791,183,-800,203,-798],[437,-421,418,-405,419,-422,445,-435],[-273,-509,-270,-499,-312,-486,-321,-497],[-201,-569,-227,-516,-239,-523,-216,-575],[66,-850,74,-823,0,-833,0,-856],[-238,-379,-206,-382,-205,-340,-275,-333],[235,-575,284,-545,287,-527,219,-572],[331,-529,327,-511,327,-532,330,-543],[390,-545,413,-515,378,-524,373,-558],[183,-800,194,-791,187,-786,185,-784],[175,-519,182,-525,193,-507,148,-490],[223,-450,219,-491,230,-497,255,-444],[230,-390,265,-346,206,-351,206,-393],[161,-792,141,-801,178,-800],[-83,-419,-77,-416,-77,-410,-96,-417],[-424,-473,-446,-476,-439,-491,-428,-504],[-499,-446,-439,-421,-473,-419,-497,-438],[-158,-355,-206,-382,-161,-392,-129,-368],[-317,-379,-238,-379,-275,-333,-321,-337],[-441,-397,-439,-421,-418,-412,-417,-386],[203,-810,205,-800,203,-798,183,-802],[77,-417,77,-430,94,-427,85,-411],[424,-467,426,-484,427,-482,428,-466],[437,-421,445,-435,443,-426],[172,-360,164,-403,206,-393,206,-351],[295,-388,338,-392,334,-353,313,-347],[-59,-833,-87,-852,-39,-857,0,-833],[-393,-483,-416,-479,-428,-504,-420,-520],[-216,-575,-293,-519,-287,-526,-233,-576],[-168,-520,-155,-526,-135,-523,-151,-478],[-229,-496,-224,-505,-205,-451,-226,-447],[-226,-447,-264,-445,-242,-491,-229,-496],[-311,-481,-264,-445,-314,-451,-334,-488],[-314,-451,-362,-466,-334,-488],[-264,-445,-311,-481,-258,-491,-242,-491],[-311,-481,-312,-486,-270,-499,-258,-491],[-321,-497,-268,-518,-273,-509],[-268,-518,-321,-497,-216,-575,-256,-524],[-201,-569,-205,-451,-224,-505,-227,-516],[-256,-524,-216,-575,-239,-523],[74,-823,66,-850,100,-841,126,-806],[126,-806,100,-841,143,-825,141,-801],[143,-825,178,-800,141,-801],[293,-518,219,-572,287,-527],[284,-545,235,-575,257,-572,275,-561],[320,-498,293,-518,301,-517,327,-511],[301,-517,327,-532,327,-511],[366,-464,335,-487,345,-491],[366,-464,345,-491,362,-502,389,-481],[366,-464,389,-481,393,-453],[389,-481,362,-502,374,-514,413,-515],[426,-484,424,-467,389,-481,413,-515],[374,-514,378,-524,413,-515],[204,-493,205,-455,194,-459,170,-473],[170,-473,148,-490,193,-507,197,-497],[163,-525,148,-490,129,-510,145,-530],[136,-531,129,-510,114,-533,116,-557],[116,-557,114,-533,110,-551,111,-555],[136,-531,140,-529,129,-510],[204,-493,170,-473,197,-497],[140,-529,145,-530,129,-510],[151,-538,145,-530,149,-545],[163,-525,169,-520,148,-490],[196,-559,201,-563,203,-521,188,-543],[203,-521,197,-517,182,-525,188,-543],[163,-525,145,-530,151,-538],[193,-507,182,-525,197,-517],[169,-520,175,-519,148,-490],[201,-563,206,-523,203,-521],[201,-563,213,-571,219,-572,219,-523],[206,-523,201,-563,219,-523],[219,-572,320,-498,230,-517,219,-523],[320,-498,313,-485,234,-508,230,-517],[289,-444,313,-485,316,-481,322,-451],[322,-451,322,-482,335,-487,358,-464],[358,-464,335,-487,366,-464],[322,-451,316,-481,322,-482],[230,-497,234,-508,313,-485,255,-444],[255,-444,313,-485,289,-444],[219,-491,223,-450,205,-455,206,-492],[206,-492,205,-455,204,-493],[178,-800,183,-800,164,-777,161,-792],[161,-792,164,-777,155,-775,141,-778],[141,-778,137,-783,161,-792],[-96,-417,-77,-410,-108,-413],[-424,-473,-446,-465,-446,-476],[-108,-413,-77,-410,-81,-403,-104,-384],[-108,-413,-104,-384,-129,-368,-161,-392],[-205,-340,-206,-382,-158,-355],[-317,-379,-321,-337,-348,-343,-356,-385],[-356,-385,-348,-343,-400,-373,-395,-399],[-395,-399,-400,-373,-417,-386,-418,-412],[-473,-419,-439,-421,-441,-397],[183,-802,203,-798,183,-800],[203,-810,208,-807,205,-800],[131,-415,85,-411,94,-427],[77,-430,77,-417,74,-425],[164,-403,172,-360,145,-372,131,-415],[131,-415,145,-372,100,-399,85,-411],[230,-390,249,-388,265,-346],[265,-346,249,-388,295,-388,289,-344],[313,-347,289,-344,295,-388],[360,-398,388,-383,334,-353,338,-392],[419,-422,418,-405,388,-383,360,-398],[0,-856,0,-833,-39,-857],[-87,-852,-59,-833,-115,-825,-120,-845],[-144,-834,-115,-825,-142,-823,-149,-826],[-120,-845,-115,-825,-144,-834],[-344,-491,-334,-488,-362,-466,-366,-468],[-400,-465,-372,-467,-390,-456,-400,-454],[-366,-468,-372,-467,-393,-483,-377,-513],[-377,-513,-344,-491,-366,-468],[-400,-465,-393,-483,-372,-467],[-388,-555,-381,-557,-378,-555,-381,-523],[-420,-520,-381,-523,-377,-513,-393,-483],[-381,-523,-420,-520,-388,-555],[-428,-504,-416,-479,-424,-473],[-306,-519,-321,-497,-332,-517,-322,-533],[-333,-538,-322,-533,-332,-517],[-216,-575,-321,-497,-293,-519],[-249,-574,-233,-576,-287,-526,-277,-555],[-262,-569,-249,-574,-277,-555],[-321,-497,-306,-519,-299,-518],[-321,-497,-299,-518,-293,-519],[-175,-525,-205,-451,-201,-569,-185,-553],[-178,-462,-205,-451,-172,-521,-151,-478],[-115,-510,-151,-478,-135,-523,-125,-530],[-109,-549,-97,-552,-101,-533,-125,-530],[-125,-530,-101,-533,-115,-510],[-105,-555,-99,-555,-97,-552,-109,-549],[-172,-521,-205,-451,-175,-525],[-168,-520,-151,-478,-172,-521],[-139,-542,-135,-523,-155,-526]]],["#f4f4f4",[[-242,-491,-256,-524,-239,-523,-229,-496],[-334,-488,-321,-497,-312,-486,-311,-481],[306,-589,288,-602,316,-612,342,-601],[193,-507,197,-517,203,-521,204,-493],[149,-545,136,-531,116,-557,152,-561],[219,-523,219,-491,204,-493,203,-521],[322,-482,313,-485,320,-498,335,-487],[-185,-624,-177,-601,-198,-610,-197,-625],[171,-615,199,-607,176,-594,148,-604],[-337,-604,-312,-584,-325,-568,-361,-587],[-104,-563,-109,-549,-141,-556,-114,-584],[-227,-516,-224,-505,-229,-496,-239,-523],[-256,-524,-242,-491,-258,-491,-270,-499],[-270,-499,-273,-509,-268,-518,-256,-524],[335,-487,320,-498,327,-511,345,-491],[327,-511,331,-529,362,-502,345,-491],[331,-529,378,-524,374,-514,362,-502],[329,-554,361,-582,373,-558,330,-543],[330,-543,373,-558,378,-524,331,-529],[342,-601,361,-582,319,-572,306,-589],[266,-611,257,-625,287,-620,288,-602],[287,-620,316,-612,288,-602],[197,-623,226,-626,216,-612,199,-607],[226,-626,257,-625,241,-614,216,-612],[257,-625,266,-611,241,-614],[329,-554,319,-572,361,-582],[193,-507,204,-493,197,-497],[162,-579,126,-585,168,-585],[136,-531,149,-545,145,-530,140,-529],[126,-585,162,-579,152,-561,115,-566],[115,-566,152,-561,116,-557],[219,-523,203,-521,206,-523],[230,-497,219,-523,230,-517,234,-508],[230,-497,219,-491,219,-523],[219,-491,206,-492,204,-493],[313,-485,322,-482,316,-481],[-177,-601,-185,-624,-159,-617,-159,-587],[-159,-587,-159,-617,-135,-604,-158,-585],[-158,-585,-135,-604,-115,-586,-114,-584],[168,-585,126,-585,128,-587,148,-604],[199,-607,171,-615,196,-623,197,-623],[148,-604,176,-594,168,-585],[-321,-497,-334,-488,-344,-491,-332,-517],[-332,-517,-344,-491,-377,-513,-333,-538],[-333,-538,-377,-513,-381,-523,-378,-555],[-378,-555,-376,-566,-332,-549,-333,-538],[-332,-549,-376,-566,-361,-587,-325,-568],[-312,-584,-337,-604,-310,-615,-296,-597],[-296,-597,-310,-615,-279,-622,-276,-607],[-249,-614,-279,-622,-247,-625,-222,-614],[-222,-614,-247,-625,-215,-626,-198,-610],[-197,-625,-198,-610,-215,-626],[-276,-607,-279,-622,-249,-614],[-114,-584,-147,-570,-158,-585],[-147,-570,-114,-584,-141,-556],[-104,-563,-105,-555,-109,-549],[-139,-542,-109,-549,-125,-530,-135,-523],[-141,-556,-109,-549,-139,-542]]],["#ff6d77",[[33,-803,90,-802,67,-799,46,-800],[123,-859,143,-825,100,-841,104,-879],[33,-803,0,-808,0,-833,74,-823],[-39,-806,-59,-833,0,-833,0,-808],[-71,-891,-43,-904,-39,-857,-87,-852],[0,-856,0,-912,19,-912,50,-905],[50,-905,79,-895,66,-850,0,-856],[66,-850,79,-895,104,-879,100,-841],[74,-823,126,-806,90,-802,33,-803],[-59,-833,-39,-806,-77,-812,-115,-825],[0,-912,0,-856,-39,-857,-43,-904],[-87,-852,-120,-845,-95,-875],[-95,-875,-71,-891,-87,-852]]],["#5f3109",[[288,-602,275,-561,257,-572,266,-611],[213,-571,201,-563,200,-586],[-216,-575,-200,-586,-201,-569],[188,-543,151,-538,149,-545,152,-561],[-159,-587,-158,-585,-200,-586,-177,-601],[-249,-574,-262,-569,-276,-607,-249,-614],[216,-612,219,-572,200,-586,199,-607],[216,-612,241,-614,235,-575,219,-572],[241,-614,266,-611,257,-572,235,-575],[275,-561,288,-602,306,-589,319,-572],[284,-545,319,-572,329,-554,330,-543],[284,-545,330,-543,327,-532,287,-527],[287,-527,327,-532,301,-517,293,-518],[284,-545,275,-561,319,-572],[219,-572,213,-571,200,-586],[200,-586,201,-563,196,-559,168,-585],[163,-525,188,-543,182,-525,169,-520],[169,-520,182,-525,175,-519],[196,-559,188,-543,152,-561,162,-579],[168,-585,196,-559,162,-579],[163,-525,151,-538,188,-543],[-198,-610,-177,-601,-200,-586],[200,-586,168,-585,176,-594,199,-607],[-222,-614,-200,-586,-216,-575,-233,-576],[-198,-610,-200,-586,-222,-614],[-249,-614,-222,-614,-233,-576,-249,-574],[-277,-555,-312,-584,-296,-597,-262,-569],[-296,-597,-276,-607,-262,-569],[-332,-549,-325,-568,-322,-533,-333,-538],[-325,-568,-312,-584,-277,-555,-322,-533],[-287,-526,-299,-518,-306,-519,-322,-533],[-287,-526,-293,-519,-299,-518],[-277,-555,-287,-526,-322,-533],[-201,-569,-200,-586,-158,-585,-185,-553],[-185,-553,-158,-585,-147,-570,-141,-556],[-141,-556,-139,-542,-155,-526,-185,-553],[-155,-526,-168,-520,-175,-525,-185,-553],[-168,-520,-172,-521,-175,-525]],1]]},grin:{file:"92198p28.dat",eyes:{x:2.31,y:-5.34,w:2.72,h:1.66},inks:[["#1b2a34",[[190,-434,156,-447,144,-457,122,-482],[289,-417,258,-421,388,-422,339,-415],[415,-341,416,-345,420,-345],[-270,-553,-258,-561,-283,-525,-279,-542],[-101,-505,-192,-432,-150,-481,-136,-492],[-293,-453,-311,-474,-269,-481,-263,-476],[-274,-494,-296,-505,-292,-506,-272,-501],[288,-543,257,-562,270,-559,281,-552],[155,-493,152,-508,175,-505,161,-480],[388,-422,258,-421,304,-451,352,-453],[259,-331,277,-331,263,-285,230,-285],[116,-493,190,-434,122,-482],[167,-341,171,-295,145,-306,121,-320],[125,-350,167,-341,121,-320,98,-337],[83,-361,125,-350,98,-337,79,-356],[83,-361,79,-356,76,-361],[205,-335,205,-288,171,-295,167,-341],[309,-330,330,-294,309,-290,277,-331],[359,-335,388,-320,361,-304,330,-294],[406,-344,416,-345,415,-341,413,-337],[406,-344,413,-337,388,-320,359,-335],[339,-415,388,-422,362,-416],[-187,-279,-205,-326,-167,-328,-160,-286],[-123,-333,-89,-329,-111,-311,-134,-297],[-80,-341,-81,-338,-89,-329,-123,-333],[-167,-328,-123,-333,-134,-297,-160,-286],[-382,-483,-362,-479,-361,-467,-383,-450],[-361,-505,-362,-479,-382,-483,-369,-521],[-356,-535,-362,-533,-356,-537],[-355,-534,-361,-505,-369,-521,-362,-533],[-324,-505,-316,-521,-306,-508,-322,-497],[-316,-521,-324,-505,-326,-527],[-244,-565,-230,-564,-283,-525,-258,-561],[-177,-503,-150,-481,-192,-432,-206,-428],[-187,-531,-182,-510,-201,-555,-192,-543],[-91,-560,-89,-564,-86,-560,-87,-553],[-111,-523,-91,-560,-87,-553,-94,-521],[-111,-523,-94,-521,-101,-505,-123,-505],[-144,-498,-150,-481,-168,-504,-160,-509],[-154,-515,-143,-519,-144,-498,-160,-509],[-101,-505,-136,-492,-123,-505],[-229,-495,-201,-555,-206,-428,-229,-488],[-370,-422,-383,-425,-383,-450,-357,-456],[-383,-450,-361,-467,-360,-462],[-311,-452,-255,-421,-370,-422,-357,-456],[-360,-462,-357,-456,-383,-450],[-206,-428,-233,-482,-229,-488],[-206,-428,-211,-427,-238,-477,-233,-482],[-274,-494,-273,-487,-311,-474,-319,-487],[-211,-427,-255,-421,-246,-474,-238,-477],[-254,-474,-255,-421,-293,-453,-263,-476],[-230,-564,-213,-561,-244,-511,-252,-512],[-236,-507,-213,-561,-201,-555,-231,-502],[-231,-502,-201,-555,-229,-495],[-283,-525,-261,-511,-268,-507,-286,-514],[-283,-525,-230,-564,-252,-512,-261,-511],[-286,-514,-268,-507,-272,-501,-292,-506],[-306,-508,-296,-505,-319,-487,-322,-497],[293,-532,234,-561,243,-563,257,-562],[335,-506,330,-490,311,-504,327,-517],[335,-506,327,-517,336,-522],[391,-489,394,-464,370,-460,372,-494],[381,-518,391,-489,372,-494,365,-532],[365,-532,368,-534,373,-533,381,-518],[128,-511,116,-493,108,-508,99,-538],[101,-562,98,-556,98,-560],[98,-556,101,-562,107,-549,99,-538],[161,-480,190,-434,116,-493,150,-487],[190,-434,161,-480,204,-482,206,-429],[161,-480,203,-483,204,-482],[202,-491,182,-503,189,-505,203,-498],[203,-498,193,-512,200,-537,202,-541],[203,-483,161,-480,182,-503,202,-491],[209,-505,203,-498,202,-541],[227,-510,217,-509,202,-541,206,-547],[202,-541,217,-509,209,-505],[216,-555,229,-560,227,-510,206,-547],[234,-561,236,-508,227,-510,229,-560],[297,-515,243,-503,236,-508,234,-561],[298,-508,247,-488,247,-496,297,-515],[243,-503,297,-515,247,-496],[305,-504,311,-504,320,-471,305,-454],[298,-508,305,-504,305,-454,247,-488],[243,-481,305,-454,304,-451,258,-421],[226,-473,258,-421,206,-429,217,-474],[208,-477,206,-429,204,-482],[217,-474,206,-429,208,-477],[395,-440,394,-426,388,-422,369,-455],[369,-455,388,-422,352,-453],[369,-455,370,-460,395,-440],[277,-331,309,-290,297,-288,263,-285],[205,-335,259,-331,230,-285,205,-288],[-248,-278,-278,-330,-205,-326,-205,-277],[-281,-283,-309,-290,-278,-330,-248,-278],[-163,-441,-101,-505,-104,-496,-115,-477],[-135,-455,-146,-447,-163,-441,-115,-477],[-309,-290,-343,-302,-312,-334,-278,-330],[-343,-302,-370,-318,-362,-346,-312,-334],[-394,-337,-408,-362,-362,-346,-370,-318],[-409,-353,-413,-362,-408,-362,-394,-337],[-370,-422,-255,-421,-301,-416,-330,-416],[-330,-416,-361,-419,-370,-422],[-356,-537,-355,-534,-356,-535],[368,-534,367,-535,370,-535,373,-533],[-269,-481,-311,-474,-273,-487],[-296,-505,-274,-494,-319,-487],[154,-523,175,-505,152,-508],[309,-330,359,-335,330,-294],[-205,-277,-205,-326,-187,-279],[-201,-555,-182,-510,-206,-428],[-206,-428,-182,-510,-177,-503],[-168,-504,-150,-481,-177,-503],[-311,-452,-293,-453,-255,-421],[-255,-421,-254,-474,-246,-474],[-244,-511,-213,-561,-236,-507],[293,-532,297,-515,234,-561],[257,-562,288,-543,293,-532],[370,-460,394,-464,395,-440],[368,-534,365,-532,366,-535,367,-535],[150,-487,116,-493,128,-511],[98,-556,101,-562,101,-562],[107,-549,128,-511,99,-538],[203,-498,189,-505,193,-512],[161,-480,175,-505,182,-503],[311,-504,330,-490,320,-471],[305,-454,243,-481,247,-488],[243,-481,258,-421,235,-475],[258,-421,226,-473,235,-475],[-163,-441,-192,-432,-101,-505],[-355,-534,-362,-533,-356,-535]]],["#f4f4f4",[[0,-836,-73,-832,-38,-874,0,-881],[-254,-474,-263,-476,-269,-481,-273,-487],[0,-836,0,-881,36,-881,56,-835],[204,-482,202,-491,203,-498],[-73,-832,-137,-832,-107,-849,-74,-863],[-268,-507,-273,-487,-274,-494,-272,-501],[-261,-511,-254,-474,-273,-487,-268,-507],[-254,-474,-252,-512,-244,-511,-246,-474],[-238,-477,-246,-474,-244,-511,-236,-507],[-236,-507,-229,-488,-233,-482,-238,-477],[-236,-507,-231,-502,-229,-495,-229,-488],[56,-835,36,-881,73,-874,108,-861],[140,-846,162,-826,56,-835,108,-861],[170,-830,172,-826,162,-826,140,-846],[202,-491,204,-482,203,-483],[217,-474,208,-477,204,-482,203,-498],[217,-474,209,-505,217,-509,226,-473],[227,-510,235,-475,226,-473,217,-509],[243,-481,235,-475,236,-508,247,-488],[243,-503,247,-496,247,-488,236,-508],[-361,-467,-319,-487,-311,-474,-357,-456],[155,-493,161,-480,150,-487],[152,-508,155,-493,150,-487,128,-511],[107,-549,163,-552,157,-537,128,-511],[128,-511,154,-523,152,-508],[128,-511,157,-537,154,-523],[-179,-586,-105,-585,-105,-584,-170,-578],[-361,-505,-324,-505,-322,-497,-362,-479],[-361,-505,-355,-534,-326,-527,-324,-505],[-278,-595,-295,-586,-300,-598,-272,-610],[-361,-467,-362,-479,-322,-497],[-159,-565,-170,-578,-105,-584],[-111,-523,-143,-519,-145,-535,-91,-560],[-136,-492,-150,-481,-144,-498,-123,-505],[-123,-505,-144,-498,-143,-519,-111,-523],[-361,-467,-322,-497,-319,-487],[-311,-452,-357,-456,-311,-474,-293,-453],[365,-532,372,-494,335,-506,336,-522],[372,-494,370,-460,330,-490,335,-506],[332,-539,366,-535,365,-532,336,-522],[191,-586,175,-571,118,-584],[370,-460,369,-455,352,-453,330,-490],[330,-490,352,-453,320,-471],[352,-453,304,-451,305,-454,320,-471],[285,-610,285,-595,260,-600,254,-616],[191,-615,200,-591,192,-587,165,-611],[-73,-832,-74,-863,-38,-874],[-149,-822,-137,-832,-73,-832],[-252,-512,-254,-474,-261,-511],[203,-498,209,-505,217,-474],[235,-475,227,-510,236,-508],[-180,-616,-183,-589,-199,-597,-198,-617],[-183,-589,-180,-616,-153,-611,-179,-586],[-179,-586,-153,-611,-127,-601,-105,-585],[-356,-537,-320,-543,-326,-527,-355,-534],[-320,-543,-356,-537,-342,-559,-314,-559],[-314,-559,-342,-559,-324,-580,-307,-573],[-307,-573,-324,-580,-300,-598,-295,-586],[-272,-610,-241,-616,-259,-601,-278,-595],[-218,-601,-241,-616,-209,-617,-199,-597],[-198,-617,-199,-597,-209,-617],[-218,-601,-238,-602,-241,-616],[-241,-616,-238,-602,-259,-601],[-91,-560,-145,-535,-151,-551,-105,-584],[-105,-584,-89,-564,-91,-560],[-159,-565,-105,-584,-151,-551],[118,-584,175,-571,163,-552,107,-549],[107,-549,101,-562,118,-584],[210,-596,200,-591,198,-616,222,-617],[232,-601,222,-617,254,-616,260,-600],[285,-595,285,-610,313,-598,302,-586],[313,-598,336,-580,316,-573,302,-586],[326,-556,336,-580,354,-559,332,-539],[367,-535,366,-535,354,-559],[366,-535,332,-539,354,-559],[222,-617,232,-601,210,-596],[336,-580,326,-556,316,-573],[191,-586,118,-584,140,-601,165,-611],[200,-591,191,-615,198,-616],[165,-611,192,-587,191,-586]]],["#5f3109",[[216,-555,206,-547,200,-586],[-230,-564,-200,-586,-213,-561],[-179,-586,-200,-586,-183,-589],[200,-586,191,-586,192,-587],[200,-586,200,-591,210,-596,234,-561],[243,-563,232,-601,260,-600,257,-562],[285,-595,302,-586,270,-559,257,-562],[281,-552,302,-586,316,-573,288,-543],[327,-517,311,-504,297,-515,293,-532],[326,-556,332,-539,293,-532,288,-543],[332,-539,336,-522,327,-517,293,-532],[200,-586,234,-561,229,-560],[200,-586,229,-560,216,-555],[206,-547,202,-541,200,-586],[-283,-525,-306,-508,-316,-521,-320,-543],[-320,-543,-316,-521,-326,-527],[-320,-543,-314,-559,-279,-542,-283,-525],[-270,-553,-279,-542,-307,-573,-295,-586],[-244,-565,-258,-561,-259,-601,-238,-602],[-218,-601,-199,-597,-200,-586,-230,-564],[-238,-602,-218,-601,-230,-564,-244,-565],[-258,-561,-295,-586,-278,-595,-259,-601],[-179,-586,-170,-578,-201,-555,-200,-586],[-170,-578,-159,-565,-192,-543,-201,-555],[-151,-551,-187,-531,-192,-543,-159,-565],[-154,-515,-187,-531,-145,-535,-143,-519],[-187,-531,-154,-515,-160,-509,-182,-510],[-182,-510,-160,-509,-168,-504,-177,-503],[-201,-555,-213,-561,-200,-586],[-306,-508,-283,-525,-286,-514,-296,-505],[175,-571,191,-586,200,-586,202,-541],[163,-552,202,-541,200,-537,157,-537],[157,-537,193,-512,175,-505,154,-523],[193,-512,189,-505,182,-503,175,-505],[297,-515,311,-504,305,-504,298,-508],[-183,-589,-200,-586,-199,-597],[200,-591,200,-586,192,-587],[234,-561,210,-596,232,-601,243,-563],[257,-562,260,-600,285,-595],[270,-559,302,-586,281,-552],[326,-556,288,-543,316,-573],[-314,-559,-307,-573,-279,-542],[-270,-553,-295,-586,-258,-561],[-187,-531,-151,-551,-145,-535],[-292,-506,-296,-505,-286,-514],[163,-552,175,-571,202,-541],[157,-537,200,-537,193,-512]],1],["#bb805a",[[133,-879,177,-857,140,-846,108,-861],[183,-800,184,-797,181,-797],[183,-800,242,-792,231,-790,188,-796],[-137,-832,-163,-852,-126,-872,-107,-849],[-183,-800,-170,-791,-165,-778],[-206,-781,-183,-800,-185,-777],[160,-801,183,-800,181,-797],[184,-797,183,-800,188,-796],[242,-814,249,-808,250,-802,242,-792],[172,-826,183,-800,160,-801,162,-826],[144,-803,162,-826,160,-801],[172,-826,177,-857,183,-800],[91,-894,108,-861,73,-874,47,-903],[36,-881,0,-881,0,-906,47,-903],[34,-810,0,-808,0,-836,56,-835],[162,-826,144,-803,75,-809,56,-835],[75,-809,34,-810,56,-835],[170,-830,177,-857,172,-826],[-249,-791,-239,-803,-232,-805,-183,-800],[-198,-830,-179,-842,-183,-800,-232,-805],[-268,-803,-239,-803,-249,-791,-267,-796],[-268,-803,-267,-796,-273,-799],[-268,-803,-273,-799,-275,-801],[-149,-822,-183,-800,-179,-842,-163,-852],[-85,-887,-74,-863,-107,-849,-126,-872],[-42,-899,0,-906,0,-881,-38,-874],[-104,-802,-183,-800,-149,-822,-73,-832],[-73,-832,0,-836,-60,-806,-104,-802],[-85,-887,-42,-899,-38,-874,-74,-863],[-150,-780,-165,-778,-148,-785,-144,-782],[-104,-802,-170,-791,-183,-800],[-185,-777,-183,-800,-165,-778],[-183,-800,-206,-781,-226,-784,-249,-791],[183,-800,177,-857,208,-840,242,-814],[242,-792,183,-800,242,-814],[140,-846,177,-857,170,-830],[133,-879,108,-861,91,-894],[73,-874,36,-881,47,-903],[-60,-806,0,-836,0,-808],[-163,-852,-137,-832,-149,-822],[-165,-778,-170,-791,-148,-785]]]]},sweet:{file:"92198p03.dat",eyes:{x:2.5,y:-5.41,w:2.87,h:1.46},inks:[["#1b2a34",[[0,-872,0,-878,26,-878,18,-872],[21,-900,0,-900,0,-920,34,-914],[47,-892,21,-900,34,-914,62,-902],[73,-880,47,-892,62,-902,90,-884],[91,-866,73,-880,90,-884,104,-874],[142,-830,147,-850,153,-842,150,-834],[142,-830,131,-830,135,-852,147,-850],[125,-838,123,-844,128,-850,131,-830],[18,-872,26,-878,56,-874,51,-870],[84,-862,51,-870,56,-874,91,-866],[91,-866,107,-854,84,-862],[107,-854,91,-866,104,-874,128,-850],[128,-850,123,-844,107,-854],[135,-852,131,-830,128,-850],[219,-572,234,-580,257,-580,279,-574],[219,-572,279,-574,299,-560,305,-542],[305,-542,305,-528,219,-572],[219,-572,305,-528,317,-518,340,-483],[348,-500,340,-483,317,-518,332,-518],[332,-518,345,-528,354,-520,348,-500],[345,-528,350,-540,355,-538,354,-520],[430,-522,391,-524,393,-534,409,-540],[405,-478,372,-486,385,-504,413,-490],[415,-450,416,-432,407,-440,411,-468],[411,-468,407,-440,391,-444,405,-478],[372,-486,405,-478,391,-444,349,-476],[385,-504,391,-524,430,-522,413,-490],[426,-486,413,-490,430,-522],[393,-534,392,-542,409,-540],[204,-488,206,-434,183,-440,197,-498],[197,-498,183,-440,152,-488,146,-502],[195,-510,197,-498,146,-502,140,-518],[195,-510,140,-518,164,-524,181,-522],[140,-518,138,-534,158,-530,164,-524],[145,-540,151,-540,158,-530,138,-534],[203,-518,195,-510,181,-522,189,-526],[203,-518,189,-526,196,-534],[196,-550,201,-560,203,-518,196,-534],[152,-488,183,-440,109,-499,129,-506],[109,-499,101,-522,114,-528,129,-506],[114,-528,101,-522,97,-546,106,-550],[97,-546,99,-562,108,-568,106,-550],[183,-440,151,-454,126,-474,109,-499],[349,-476,364,-442,336,-434,291,-426],[364,-442,349,-476,391,-444],[291,-426,326,-468,349,-476],[206,-434,204,-488,217,-484,251,-426],[234,-484,251,-426,217,-484],[251,-426,234,-484,244,-488,291,-426],[326,-468,291,-426,244,-488,250,-496],[340,-483,326,-468,250,-496,248,-508],[340,-483,248,-508,236,-518,219,-572],[201,-560,219,-572,236,-518,219,-520],[219,-520,203,-518,201,-560],[445,-476,426,-486,442,-508,447,-490],[442,-508,426,-486,430,-522],[97,-384,106,-404,123,-396,114,-372],[114,-372,123,-396,161,-386,161,-360],[161,-360,161,-386,206,-378,206,-352],[93,-394,97,-402,106,-404,97,-384],[264,-347,243,-373,321,-372,350,-352],[321,-372,365,-376,389,-368,350,-352],[417,-392,389,-368,365,-376],[206,-352,206,-378,243,-373,264,-347],[-26,-878,0,-878,0,-872,-18,-872],[0,-920,0,-900,-21,-900,-34,-914],[-34,-914,-21,-900,-47,-892,-62,-902],[-62,-902,-47,-892,-73,-880,-90,-884],[-90,-884,-73,-880,-91,-866,-104,-874],[-153,-842,-147,-850,-142,-830,-150,-834],[-135,-852,-131,-830,-142,-830,-147,-850],[-128,-850,-123,-844,-125,-838,-131,-830],[-56,-874,-26,-878,-18,-872,-51,-870],[-56,-874,-51,-870,-84,-862,-91,-866],[-107,-854,-91,-866,-84,-862],[-104,-874,-91,-866,-107,-854,-128,-850],[-123,-844,-128,-850,-107,-854],[-131,-830,-135,-852,-128,-850],[-257,-580,-234,-580,-219,-572,-279,-574],[-299,-560,-279,-574,-219,-572,-305,-542],[-305,-528,-305,-542,-219,-572],[-317,-518,-305,-528,-219,-572,-340,-483],[-317,-518,-340,-483,-348,-500,-332,-518],[-354,-520,-345,-528,-332,-518,-348,-500],[-355,-538,-350,-540,-345,-528,-354,-520],[-393,-534,-391,-524,-430,-522,-409,-540],[-385,-504,-372,-486,-405,-478,-413,-490],[-407,-440,-416,-432,-415,-450,-411,-468],[-391,-444,-407,-440,-411,-468,-405,-478],[-391,-444,-405,-478,-372,-486,-349,-476],[-430,-522,-391,-524,-385,-504,-413,-490],[-430,-522,-413,-490,-426,-486],[-409,-540,-392,-542,-393,-534],[-183,-440,-206,-434,-205,-454],[-205,-459,-183,-440,-205,-454],[-205,-459,-204,-488,-152,-488,-183,-440],[-204,-488,-204,-493,-146,-502,-152,-488],[-203,-499,-146,-502,-204,-493],[-203,-504,-203,-509,-164,-524,-140,-518],[-158,-530,-138,-534,-140,-518,-164,-524],[-158,-530,-151,-540,-145,-540,-138,-534],[-203,-509,-203,-511,-181,-522,-164,-524],[-203,-516,-181,-522,-203,-511],[-203,-516,-203,-521,-189,-526,-181,-522],[-203,-521,-202,-530,-196,-534,-189,-526],[-202,-544,-201,-560,-196,-550],[-202,-530,-202,-544,-196,-550,-196,-534],[-109,-499,-183,-440,-152,-488,-129,-506],[-114,-528,-101,-522,-109,-499,-129,-506],[-97,-546,-101,-522,-114,-528,-106,-550],[-108,-568,-99,-562,-97,-546,-106,-550],[-203,-499,-203,-504,-140,-518,-146,-502],[-126,-474,-151,-454,-183,-440,-109,-499],[-336,-434,-364,-442,-349,-476,-291,-426],[-391,-444,-349,-476,-364,-442],[-349,-476,-326,-468,-291,-426],[-271,-521,-219,-572,-201,-560,-254,-516],[-241,-508,-254,-516,-201,-560,-202,-544],[-260,-483,-205,-454,-206,-434,-251,-426],[-205,-459,-205,-454,-260,-483,-247,-488],[-204,-488,-205,-459,-247,-488],[-204,-493,-204,-488,-247,-488],[-203,-499,-204,-493,-247,-488,-237,-497],[-203,-509,-203,-504,-237,-497],[-203,-511,-203,-509,-237,-497],[-203,-516,-203,-511,-237,-497,-241,-508],[-203,-521,-203,-516,-241,-508],[-202,-530,-203,-521,-241,-508],[-241,-508,-202,-544,-202,-530],[-237,-497,-203,-504,-203,-499],[-275,-485,-260,-483,-251,-426,-291,-426],[-275,-485,-291,-426,-326,-468,-290,-492],[-290,-492,-326,-468,-340,-483,-297,-499],[-340,-483,-297,-508,-297,-499],[-340,-483,-288,-517,-297,-508],[-340,-483,-219,-572,-288,-517],[-288,-517,-219,-572,-271,-521],[-441,-508,-426,-486,-445,-476,-446,-490],[-426,-486,-441,-508,-430,-522],[-123,-396,-106,-404,-97,-384,-114,-372],[-161,-386,-123,-396,-114,-372,-161,-360],[-206,-378,-161,-386,-161,-360,-206,-352],[-106,-404,-97,-402,-93,-394,-97,-384],[-321,-372,-243,-373,-264,-347,-350,-352],[-389,-368,-365,-376,-321,-372,-350,-352],[-389,-368,-417,-392,-365,-376],[-243,-373,-206,-378,-206,-352,-264,-347]]],["#f4f4f4",[[0,-878,0,-900,21,-900,26,-878],[26,-878,21,-900,47,-892,56,-874],[56,-874,47,-892,73,-880,91,-866],[159,-585,120,-584,153,-602,179,-602],[179,-610,198,-612,179,-602,153,-602],[349,-476,340,-483,348,-500,372,-486],[348,-500,354,-520,385,-504,372,-486],[354,-520,355,-538,391,-524,385,-504],[392,-542,355,-538,356,-554,384,-562],[356,-554,350,-572,363,-578,384,-562],[363,-578,350,-572,338,-590],[393,-534,391,-524,355,-538,392,-542],[197,-498,195,-510,203,-518,204,-488],[146,-502,152,-488,129,-506],[129,-506,114,-528,140,-518,146,-502],[138,-534,140,-518,114,-528],[114,-528,106,-550,141,-544,138,-534],[106,-550,108,-568,148,-568,141,-544],[148,-568,108,-568,120,-584,159,-585],[349,-476,326,-468,340,-483],[236,-518,248,-508,234,-484,217,-484],[219,-520,236,-518,217,-484,204,-488],[204,-488,203,-518,219,-520],[234,-484,248,-508,250,-496,244,-488],[-21,-900,0,-900,0,-878,-26,-878],[-47,-892,-21,-900,-26,-878,-56,-874],[-73,-880,-47,-892,-56,-874,-91,-866],[-153,-602,-120,-584,-159,-585,-179,-602],[-179,-602,-198,-612,-179,-610,-153,-602],[-348,-500,-340,-483,-349,-476,-372,-486],[-385,-504,-354,-520,-348,-500,-372,-486],[-391,-524,-355,-538,-354,-520,-385,-504],[-356,-554,-355,-538,-392,-542,-384,-562],[-363,-578,-350,-572,-356,-554,-384,-562],[-350,-572,-363,-578,-338,-590],[-355,-538,-391,-524,-393,-534,-392,-542],[-152,-488,-146,-502,-129,-506],[-140,-518,-114,-528,-129,-506,-146,-502],[-140,-518,-138,-534,-114,-528],[-141,-544,-106,-550,-114,-528,-138,-534],[-148,-568,-108,-568,-106,-550,-141,-544],[-120,-584,-108,-568,-148,-568,-159,-585],[-326,-468,-349,-476,-340,-483],[-290,-492,-288,-517,-271,-521,-275,-485],[-275,-485,-271,-521,-254,-516,-260,-483],[-260,-483,-254,-516,-241,-508,-247,-488],[-241,-508,-237,-497,-247,-488],[-297,-508,-288,-517,-290,-492,-297,-499]]],["#ff9ecd",[[0,-924,0,-946,35,-940,63,-924],[0,-848,0,-872,18,-872,34,-848],[62,-902,34,-914,63,-924,82,-908],[90,-884,62,-902,82,-908,98,-892],[90,-884,98,-892,104,-874],[74,-846,84,-862,107,-854,109,-844],[74,-846,34,-848,51,-870,84,-862],[18,-872,51,-870,34,-848],[0,-920,0,-924,63,-924,34,-914],[109,-844,107,-854,123,-844],[104,-874,98,-892,128,-850],[-35,-940,0,-946,0,-924,-63,-924],[-18,-872,0,-872,0,-848,-34,-848],[-63,-924,-34,-914,-62,-902,-82,-908],[-82,-908,-62,-902,-90,-884,-98,-892],[-90,-884,-104,-874,-98,-892],[-107,-854,-84,-862,-74,-846,-109,-844],[-51,-870,-34,-848,-74,-846,-84,-862],[-18,-872,-34,-848,-51,-870],[-63,-924,0,-924,0,-920,-34,-914],[-109,-844,-123,-844,-107,-854],[-104,-874,-128,-850,-98,-892]]],["#543324",[[200,-586,159,-585,179,-602,198,-612],[219,-572,200,-586,198,-612,235,-614],[234,-580,219,-572,235,-614],[257,-580,234,-580,235,-614,278,-610],[279,-574,257,-580,278,-610,314,-602],[299,-560,279,-574,314,-602,338,-590],[317,-518,350,-540,345,-528,332,-518],[299,-560,338,-590,350,-572,305,-542],[305,-542,350,-572,356,-554,305,-528],[350,-540,317,-518,305,-528,356,-554],[356,-554,355,-538,350,-540],[145,-540,138,-534,141,-544,148,-568],[148,-568,151,-540,145,-540],[148,-568,159,-585,200,-586,201,-560],[181,-522,196,-550,196,-534,189,-526],[164,-524,158,-530,151,-540,181,-522],[196,-550,181,-522,148,-568,201,-560],[148,-568,181,-522,151,-540],[219,-572,201,-560,200,-586],[-179,-602,-159,-585,-200,-586,-198,-612],[-198,-612,-200,-586,-219,-572,-235,-614],[-219,-572,-234,-580,-235,-614],[-235,-614,-234,-580,-257,-580,-278,-610],[-278,-610,-257,-580,-279,-574,-314,-602],[-314,-602,-279,-574,-299,-560,-338,-590],[-345,-528,-350,-540,-317,-518,-332,-518],[-350,-572,-338,-590,-299,-560,-305,-542],[-356,-554,-350,-572,-305,-542,-305,-528],[-305,-528,-317,-518,-350,-540,-356,-554],[-355,-538,-356,-554,-350,-540],[-141,-544,-138,-534,-145,-540,-148,-568],[-151,-540,-148,-568,-145,-540],[-200,-586,-159,-585,-148,-568,-201,-560],[-196,-534,-196,-550,-181,-522,-189,-526],[-151,-540,-158,-530,-164,-524,-181,-522],[-148,-568,-181,-522,-196,-550,-201,-560],[-181,-522,-148,-568,-151,-540],[-201,-560,-219,-572,-200,-586]],1]]},wink:{file:"92198p36.dat",eyes:{x:2.53,y:-5.5,w:2.6,h:1.48},inks:[["#1b2a34",[[-180,-515,-165,-531,-158,-534,-153,-524],[-148,-528,-121,-552,-132,-513],[-123,-562,-121,-552,-148,-528,-131,-558],[-153,-524,-148,-528,-132,-513],[-193,-516,-180,-515,-143,-488,-161,-465],[-132,-513,-143,-488,-180,-515,-153,-524],[-305,-434,-273,-480,-239,-428,-278,-429],[-291,-495,-327,-477,-332,-489,-312,-504],[-327,-477,-291,-495,-285,-485],[-290,-508,-291,-495,-312,-504],[-281,-518,-290,-508,-312,-504],[-273,-480,-305,-434,-327,-477,-285,-485],[-202,-533,-249,-507,-256,-518],[-401,-490,-405,-547,-384,-551,-366,-513],[-404,-464,-406,-471,-400,-484,-395,-463],[-427,-498,-430,-527,-420,-538,-420,-497],[-420,-497,-420,-538,-405,-547,-401,-490],[-374,-457,-395,-463,-400,-484,-366,-513],[-366,-513,-400,-484,-401,-490],[-322,-515,-339,-507,-342,-533,-336,-530],[-332,-489,-339,-507,-322,-515,-312,-504],[-312,-504,-322,-515,-310,-514],[-441,-499,-444,-505,-436,-520,-427,-498],[123,-570,144,-529,126,-523,120,-551],[136,-499,126,-523,144,-529,152,-518],[152,-531,162,-531,179,-515,152,-518],[136,-499,152,-518,179,-515,158,-469],[202,-541,217,-520,209,-509],[312,-504,330,-490,322,-475],[231,-522,204,-550,213,-562],[245,-488,242,-429,234,-481],[217,-520,202,-541,204,-550,231,-522],[322,-475,245,-488,249,-501,312,-504],[322,-475,290,-430,242,-429,245,-488],[342,-521,334,-531,341,-532],[334,-531,342,-521,338,-505,318,-514],[338,-505,330,-490,312,-504],[223,-569,301,-524,308,-514,312,-504],[338,-505,312,-504,308,-514,318,-514],[398,-489,404,-546,420,-537,414,-496],[427,-497,414,-496,420,-537,430,-526],[406,-470,404,-464,375,-456,398,-483],[404,-546,398,-489,357,-503,383,-550],[398,-483,357,-503,398,-489],[442,-498,440,-514,445,-503],[430,-526,440,-514,442,-498,427,-497],[-427,-498,-436,-520,-430,-527],[-161,-465,-205,-437,-200,-523,-193,-516],[-205,-437,-202,-533,-200,-523],[-202,-533,-251,-494,-249,-507],[-305,-434,-374,-457,-340,-483,-327,-477],[-202,-533,-256,-518,-214,-560,-205,-545],[-224,-568,-281,-518,-312,-504],[-224,-568,-268,-522,-281,-518],[-273,-480,-260,-484,-205,-437,-239,-428],[-214,-560,-256,-518,-268,-522,-224,-568],[-260,-484,-251,-494,-202,-533,-205,-437],[-252,-575,-298,-550,-289,-564,-273,-573],[-230,-572,-224,-568,-252,-575],[-298,-550,-252,-575,-224,-568,-303,-524],[-310,-514,-303,-524,-224,-568,-312,-504],[-374,-457,-366,-513,-340,-483],[198,-522,202,-541,206,-433],[183,-445,190,-515,198,-522,206,-433],[183,-445,158,-469,179,-515,190,-515],[243,-515,231,-522,213,-562,223,-569],[249,-501,243,-515,223,-569,312,-504],[339,-484,375,-456,290,-430,322,-475],[206,-433,202,-541,209,-509,211,-495],[220,-484,206,-433,211,-495],[242,-429,206,-433,220,-484,234,-481],[290,-560,297,-545,252,-577,271,-574],[301,-524,223,-569,252,-577,297,-545],[339,-484,357,-503,398,-483,375,-456]]],["#d3359d",[[45,-803,86,-802,72,-800],[72,-800,46,-800,20,-803,45,-803],[-32,-799,-44,-800,-14,-803],[45,-803,0,-835,120,-824,86,-802],[86,-802,120,-824,168,-812,134,-807],[-33,-829,-72,-802,-132,-808,-127,-818],[-56,-800,-72,-802,-14,-803,-44,-800],[0,-807,-14,-803,-72,-802,-33,-829],[0,-807,-33,-829,0,-835],[33,-914,0,-920,0,-924],[140,-870,131,-902,178,-844],[87,-896,131,-902,140,-870],[33,-914,106,-924,131,-902,87,-896],[-143,-857,-160,-839,-180,-830,-179,-839],[-96,-924,-85,-892,-103,-880,-127,-896],[-96,-924,0,-924,0,-920,-43,-912],[-179,-839,-180,-830,-190,-825],[134,-807,168,-812,183,-800],[-127,-818,-132,-808,-183,-800,-165,-809],[-103,-880,-143,-857,-179,-839,-127,-896],[106,-924,33,-914,0,-924],[0,-960,46,-952,106,-924,0,-924],[-85,-892,-96,-924,-43,-912],[0,-960,0,-924,-96,-924,-36,-952],[45,-803,20,-803,0,-807,0,-835]]],["#f4f4f4",[[243,-515,209,-509,217,-520,231,-522],[249,-501,245,-488,234,-481,220,-484],[209,-509,243,-515,249,-501,211,-495],[211,-495,249,-501,220,-484],[-256,-518,-249,-507,-281,-518,-268,-522],[-290,-508,-281,-518,-249,-507,-251,-494],[-291,-495,-260,-484,-273,-480,-285,-485],[-251,-494,-260,-484,-291,-495,-290,-508],[330,-490,339,-484,322,-475],[357,-503,339,-484,330,-490,338,-505],[327,-579,371,-576,383,-550,337,-560],[338,-505,342,-521,383,-550,357,-503],[337,-560,383,-550,341,-532],[341,-532,383,-550,342,-521],[371,-576,327,-579,355,-594,370,-579],[318,-597,342,-598,355,-594,327,-579],[-340,-483,-332,-489,-327,-477],[-338,-560,-357,-595,-328,-583],[-384,-551,-367,-582,-357,-595,-338,-560],[-131,-558,-148,-528,-153,-524,-158,-534],[-131,-558,-134,-585,-123,-562],[-163,-559,-131,-558,-158,-534],[-197,-625,-166,-613,-180,-586,-199,-602],[123,-570,164,-567,152,-531],[152,-518,144,-529,123,-570,152,-531],[199,-601,198,-622,222,-613],[103,-849,55,-855,31,-888,83,-870],[-82,-866,-60,-850,-116,-842,-107,-851],[-82,-866,-75,-870,-44,-884,-60,-850],[0,-893,-17,-857,-60,-850,-44,-884],[-328,-583,-357,-595,-312,-601],[-332,-489,-340,-483,-366,-513,-339,-507],[-197,-625,-199,-602,-234,-617],[177,-586,181,-619,198,-622,199,-601],[-342,-545,-366,-513,-384,-551,-338,-560],[-342,-533,-366,-513,-342,-545],[-339,-507,-366,-513,-342,-533],[-180,-586,-134,-585,-131,-558,-163,-559],[-134,-585,-180,-586,-166,-613,-136,-590],[123,-570,131,-585,177,-586,164,-567],[83,-870,134,-843,103,-849],[55,-855,0,-859,0,-893,31,-888],[0,-893,0,-859,-17,-857],[181,-619,177,-586,131,-585,144,-598]]],["#9dc3f7",[[-165,-531,-163,-559,-158,-534],[-193,-516,-200,-523,-202,-533,-180,-515],[-214,-560,-224,-568,-200,-586],[-310,-514,-322,-515,-336,-530,-303,-524],[-298,-550,-336,-530,-342,-533,-342,-545],[-328,-583,-312,-601,-289,-564,-338,-560],[-199,-602,-200,-586,-224,-568,-230,-572],[-303,-524,-336,-530,-298,-550],[-252,-575,-234,-617,-199,-602,-230,-572],[-273,-573,-234,-617,-252,-575],[-342,-545,-338,-560,-289,-564,-298,-550],[-234,-617,-273,-573,-289,-564,-312,-601],[-180,-586,-200,-586,-199,-602],[202,-541,162,-531,152,-531,164,-567],[179,-515,198,-522,190,-515],[202,-541,198,-522,179,-515,162,-531],[200,-586,177,-586,199,-601],[200,-586,223,-569,213,-562],[200,-586,213,-562,204,-550],[334,-531,318,-514,308,-514,301,-524],[334,-531,337,-560,341,-532],[252,-577,223,-569,200,-586],[337,-560,334,-531,301,-524,297,-545],[222,-613,200,-586,199,-601],[-180,-515,-202,-533,-163,-559,-165,-531],[-180,-586,-163,-559,-202,-533,-200,-586],[-205,-545,-200,-586,-202,-533],[-214,-560,-200,-586,-205,-545],[202,-541,164,-567,177,-586,200,-586],[204,-550,202,-541,200,-586],[222,-613,327,-579,252,-577,200,-586],[290,-560,327,-579,337,-560,297,-545],[271,-574,252,-577,327,-579],[271,-574,327,-579,290,-560],[327,-579,222,-613,318,-597]],1],["#91501c",[[-66,-327,-65,-323,-72,-315,-76,-315],[-133,-307,-89,-357,-72,-343,-76,-315],[-66,-327,-76,-315,-72,-343,-66,-333],[-205,-303,-206,-351,-89,-357,-133,-307],[-300,-302,-262,-349,-206,-351,-273,-298],[-273,-298,-206,-351,-205,-303],[-378,-344,-394,-369,-336,-355],[-378,-344,-336,-355,-340,-313,-361,-327],[-340,-313,-336,-355,-262,-349,-300,-302],[301,-301,205,-305,206,-354,261,-351],[376,-333,361,-357,404,-367,394,-353],[354,-314,332,-305,301,-301,304,-350],[301,-301,261,-351,304,-350],[376,-333,354,-314,304,-350,361,-357],[88,-332,93,-347,109,-359,100,-317],[88,-332,100,-317,89,-322],[205,-305,160,-308,125,-361,206,-354],[109,-359,125,-361,160,-308,100,-317],[-316,-655,-311,-661,-303,-662,-297,-657],[-316,-647,-316,-655,-297,-657,-296,-649],[-296,-649,-301,-643,-309,-642,-316,-647],[241,-659,233,-652,226,-656,227,-665],[242,-668,241,-659,227,-665,235,-671],[-224,-673,-215,-672,-212,-664],[-230,-666,-218,-658,-227,-658],[-212,-664,-218,-658,-230,-666,-224,-673],[333,-656,315,-667,323,-674,328,-673],[328,-673,337,-665,333,-656],[315,-667,333,-656,323,-652,315,-657],[-180,-691,-180,-700,-165,-695,-172,-688],[-165,-704,-165,-695,-180,-700,-172,-706],[-251,-696,-260,-693,-249,-705,-251,-697],[-256,-712,-270,-697,-273,-706,-266,-712],[-249,-705,-260,-693,-270,-697,-256,-712],[277,-697,284,-703,290,-701,290,-693],[277,-689,277,-697,290,-693,283,-687],[340,-709,345,-702,339,-696],[339,-696,330,-699,330,-708,340,-709],[-327,-716,-319,-712,-319,-705,-334,-711],[-334,-703,-334,-711,-319,-705,-326,-700],[-237,-739,-229,-741,-225,-736],[-240,-732,-231,-727,-236,-726],[-240,-732,-237,-739,-225,-736,-231,-727],[-227,-728,-231,-727,-225,-736],[258,-731,255,-723,241,-734,251,-736],[238,-726,241,-734,255,-723,245,-720],[183,-800,185,-782,177,-782,176,-788],[211,-819,228,-822,226,-808],[226,-829,228,-822,211,-819,217,-832],[206,-820,211,-819,226,-808,220,-795],[0,-893,0,-920,31,-888],[31,-888,0,-920,83,-870],[168,-812,120,-824,103,-849,134,-843],[0,-859,55,-855,120,-824,0,-835],[103,-849,120,-824,55,-855],[87,-896,83,-870,0,-920,33,-914],[168,-812,134,-843,140,-870,178,-844],[134,-843,83,-870,87,-896,140,-870],[-183,-800,-185,-784,-200,-786],[-169,-783,-174,-782,-185,-784,-183,-800],[-82,-866,-107,-851,-143,-857,-103,-880],[-116,-842,-60,-850,-33,-829,-127,-818],[-107,-851,-116,-842,-160,-839,-143,-857],[-165,-809,-160,-839,-116,-842,-127,-818],[-85,-892,-75,-870,-82,-866,-103,-880],[-44,-884,-43,-912,0,-920,0,-893],[-43,-912,-44,-884,-75,-870,-85,-892],[-60,-850,-17,-857,0,-835,-33,-829],[-218,-813,-216,-824,-209,-827,-198,-822],[-190,-825,-180,-830,-183,-800],[-198,-822,-190,-825,-183,-800],[-218,-813,-198,-822,-183,-800,-213,-796],[185,-782,183,-800,201,-785],[220,-795,201,-785,183,-800],[220,-795,183,-800,178,-844,206,-820],[178,-844,183,-800,168,-812],[-200,-786,-213,-796,-183,-800],[-183,-800,-166,-791,-169,-783],[-160,-839,-165,-809,-183,-800,-180,-830],[0,-859,0,-835,-17,-857],[182,-708,191,-709,192,-691],[182,-708,192,-691,182,-690,177,-699],[191,-709,201,-701,192,-691]]]]},freckles:{file:"92198p18.dat",eyes:{x:2.73,y:-5.39,w:3.11,h:1.99},inks:[["#1b2a34",[[206,-420,323,-397,295,-390,262,-388],[206,-397,206,-420,229,-391],[-371,-459,-419,-422,-390,-470],[-160,-500,-166,-517,-161,-519,-159,-508],[-287,-505,-299,-496,-320,-498,-238,-558],[-477,-504,-428,-505,-467,-473,-521,-499],[108,-495,107,-500,206,-420,116,-471],[-352,-490,-351,-518,-334,-500,-345,-479],[-238,-558,-311,-507,-275,-559,-257,-562],[-352,-490,-359,-508,-358,-520,-351,-518],[-206,-420,-252,-478,-250,-486,-202,-523],[155,-487,174,-497,182,-496,200,-476],[154,-517,158,-515,174,-497,151,-506],[-145,-446,-174,-418,-206,-420,-135,-463],[-364,-407,-389,-422,-206,-420,-322,-393],[-174,-418,-206,-401,-206,-420],[451,-509,439,-503,431,-530,449,-534],[-521,-499,-537,-486,-535,-496],[-525,-518,-530,-526,-520,-531,-505,-513],[285,-546,296,-530,297,-515,237,-559],[410,-442,416,-429,414,-426,363,-466],[345,-515,344,-498,338,-485],[370,-422,309,-440,320,-444,334,-448],[206,-420,262,-388,229,-391],[206,-420,370,-422,348,-407,323,-397],[-428,-505,-390,-470,-419,-422],[-202,-523,-201,-511,-206,-420],[-201,-511,-194,-500,-206,-420],[-155,-498,-120,-504,-127,-485,-206,-420],[-119,-540,-120,-504,-129,-545,-125,-546],[-155,-498,-129,-545,-120,-504],[-206,-420,-194,-500,-187,-498],[-177,-501,-166,-517,-160,-500],[-155,-498,-206,-420,-187,-498,-160,-500],[-160,-500,-187,-498,-177,-501],[-389,-422,-319,-439,-206,-420],[-389,-422,-393,-424,-371,-459,-361,-453],[-319,-439,-389,-422,-341,-446],[-393,-424,-419,-422,-371,-459],[-361,-453,-341,-446,-389,-422],[-316,-446,-284,-466,-274,-464,-319,-439],[-206,-420,-319,-439,-274,-464,-262,-467],[-298,-478,-284,-466,-316,-446,-337,-468],[-337,-468,-345,-479,-320,-498,-298,-478],[-320,-498,-299,-496,-298,-478],[-266,-505,-287,-505,-238,-558,-225,-553],[-436,-446,-428,-505,-419,-422,-436,-423],[-436,-423,-444,-432,-436,-446],[-467,-473,-436,-446,-510,-436,-503,-461],[-510,-436,-519,-437,-520,-446,-503,-461],[-521,-499,-467,-473,-520,-478,-537,-486],[-477,-504,-505,-513,-481,-534,-448,-527],[-448,-527,-440,-524,-428,-505,-477,-504],[-467,-473,-428,-505,-436,-446],[206,-420,163,-417,141,-433,116,-471],[-345,-479,-334,-500,-320,-498],[-311,-507,-238,-558,-320,-498],[-275,-559,-311,-507,-306,-536,-294,-550],[-210,-540,-252,-494,-266,-505,-225,-553],[-252,-494,-210,-540,-202,-523,-250,-486],[-252,-478,-206,-420,-262,-467],[152,-484,206,-420,107,-500],[107,-500,103,-524,137,-502,152,-484],[103,-524,109,-549,117,-542,137,-502],[200,-476,204,-472,206,-420,152,-484],[202,-538,203,-495,195,-517],[203,-495,200,-491,189,-501,195,-517],[182,-496,189,-501,200,-491,200,-476],[174,-497,155,-487,151,-506],[152,-484,155,-487,200,-476],[-135,-463,-206,-420,-127,-485],[-206,-420,-224,-397,-260,-391,-322,-393],[434,-471,421,-440,431,-530,439,-503],[451,-509,449,-534,471,-531,477,-514],[471,-531,482,-524,477,-514],[473,-452,481,-443,477,-434,421,-440],[434,-471,473,-452,421,-440],[488,-495,497,-485,487,-478,439,-503],[439,-503,487,-478,434,-471],[-505,-513,-520,-531,-481,-534],[285,-546,237,-559,264,-557],[382,-480,410,-442,363,-466],[410,-442,382,-480,416,-519,421,-440],[416,-519,431,-530,421,-440],[210,-501,203,-495,202,-538],[202,-538,212,-549,224,-504,210,-501],[224,-504,212,-549,229,-557,237,-559],[237,-500,237,-559,297,-515,245,-491],[245,-491,297,-515,298,-506,246,-479],[328,-468,307,-496,319,-498,338,-485],[246,-479,298,-506,307,-496,309,-450],[237,-500,224,-504,237,-559],[307,-496,328,-468,317,-456,309,-450],[246,-479,309,-450,307,-446,239,-469],[239,-469,307,-446,305,-442,206,-420],[206,-420,305,-442,309,-440],[206,-420,227,-464,239,-469],[206,-420,211,-465,227,-464],[211,-465,206,-420,204,-472],[363,-466,414,-426,370,-422,334,-448],[206,-420,309,-440,370,-422],[-206,-401,-208,-400,-224,-397,-206,-420],[206,-397,178,-406,163,-417,206,-420],[319,-498,341,-519,345,-515,338,-485]]],["#f4f4f4",[[-155,-498,-160,-500,-159,-508,-129,-545],[197,-632,200,-591,192,-586,149,-610],[-317,-586,-343,-562,-379,-605,-349,-624],[137,-502,151,-506,155,-487,152,-484],[-125,-563,-129,-545,-174,-555,-136,-585],[311,-579,293,-591,321,-624,347,-610],[416,-519,382,-480,363,-466,344,-498],[203,-495,224,-504,227,-464,204,-472],[328,-468,338,-485,363,-466,320,-444],[309,-440,308,-442,320,-444],[305,-442,308,-442,309,-440],[308,-442,305,-442,307,-446,320,-444],[334,-448,320,-444,363,-466],[307,-446,309,-450,317,-456,320,-444],[192,-586,124,-584,149,-610],[-371,-459,-428,-505,-359,-508,-352,-490],[-358,-520,-428,-505,-432,-543,-421,-561],[-353,-542,-421,-561,-379,-605,-343,-562],[-317,-586,-349,-624,-308,-637,-293,-598],[-293,-598,-308,-637,-274,-640,-274,-601],[-256,-601,-274,-640,-242,-639,-239,-600],[-242,-639,-197,-630,-223,-597,-239,-600],[-223,-597,-197,-630,-200,-586],[-421,-561,-353,-542,-358,-520],[-352,-490,-345,-479,-371,-459],[-428,-505,-358,-520,-359,-508],[-274,-640,-256,-601,-274,-601],[-390,-470,-428,-505,-371,-459],[-371,-459,-345,-479,-337,-468,-341,-446],[-341,-446,-337,-468,-316,-446,-319,-439],[192,-586,177,-573,124,-584],[117,-542,109,-549,124,-584,163,-556],[137,-502,117,-542,154,-517,151,-506],[163,-556,124,-584,177,-573],[117,-542,155,-534,154,-517],[117,-542,163,-556,155,-534],[-200,-586,-197,-630,-188,-628,-168,-616],[-200,-586,-168,-616,-151,-602,-136,-585],[-136,-585,-174,-555,-200,-586],[-125,-563,-125,-546,-129,-545],[-129,-545,-159,-508,-161,-519],[-129,-545,-161,-519,-174,-555],[344,-498,363,-466,338,-485],[345,-515,341,-519,342,-530,402,-554],[416,-519,344,-498,345,-515,415,-529],[335,-551,370,-591,402,-554,342,-530],[402,-554,415,-529,345,-515],[311,-579,347,-610,370,-591,335,-551],[275,-597,254,-637,294,-633,293,-591],[293,-591,294,-633,321,-624],[197,-632,216,-595,200,-591],[197,-632,254,-637,237,-600,216,-595],[237,-600,254,-637,275,-597],[224,-504,203,-495,210,-501],[239,-469,224,-504,237,-500,246,-479],[245,-491,246,-479,237,-500],[239,-469,227,-464,224,-504],[227,-464,211,-465,204,-472],[320,-444,317,-456,328,-468],[-428,-505,-440,-524,-432,-543],[-371,-459,-341,-446,-361,-453],[204,-472,200,-476,200,-491,203,-495],[-78,-866,-113,-876,-70,-897,0,-863],[-262,-467,-274,-464,-284,-466,-266,-505],[-252,-494,-252,-478,-262,-467,-266,-505],[46,-904,75,-853,0,-863,10,-911],[-113,-876,-78,-866,-127,-862],[-23,-910,0,-911,0,-863,-70,-897],[-287,-505,-284,-466,-298,-478,-299,-496],[-284,-466,-287,-505,-266,-505],[-250,-486,-252,-478,-252,-494],[0,-911,10,-911,0,-863],[75,-853,46,-904,78,-890,102,-869],[119,-840,75,-853,102,-869]]],["#bb805a",[[330,-668,330,-672,341,-662],[254,-735,252,-741,265,-729],[-319,-692,-302,-696,-325,-679],[-304,-740,-304,-752,-293,-759,-293,-731],[-360,-732,-375,-729,-386,-737,-387,-750],[-380,-698,-391,-691,-402,-696,-377,-708],[-422,-617,-427,-607,-423,-620],[-387,-659,-382,-631,-393,-630,-405,-637],[-356,-684,-355,-665,-371,-660,-368,-689],[-328,-720,-329,-705,-352,-715,-337,-725],[135,-697,150,-706,160,-693,137,-688],[177,-678,184,-685,192,-687,179,-668],[173,-716,178,-726,189,-729,191,-700],[-56,-836,0,-833,0,-804,-68,-802],[-208,-660,-215,-685,-203,-689,-194,-665],[-215,-704,-215,-726,-202,-730,-201,-699],[-286,-689,-287,-663,-319,-665,-302,-696],[-243,-713,-235,-689,-247,-688,-256,-696],[65,-792,42,-792,0,-804,104,-799],[-185,-714,-191,-703,-189,-725],[-189,-673,-194,-665,-193,-683],[-161,-707,-147,-696,-172,-694,-170,-703],[52,-933,0,-943,0,-974,69,-962],[446,-736,450,-727,448,-724,431,-741],[-49,-797,-68,-802,0,-804],[426,-715,417,-738,426,-740,441,-718],[-35,-938,-85,-952,-37,-970,0,-943],[-477,-737,-458,-741,-462,-714,-479,-720],[271,-760,283,-734,265,-729,252,-741],[338,-688,341,-662,330,-672,330,-679],[383,-657,389,-647,385,-637,374,-632],[404,-624,416,-630,421,-627,425,-612],[333,-744,337,-756,366,-736,351,-729],[389,-716,382,-695,364,-721,379,-724],[329,-703,308,-714,324,-724,335,-711],[-458,-613,-452,-629,-431,-626,-444,-604],[-500,-666,-499,-677,-480,-681,-492,-656],[140,-906,155,-857,120,-897,123,-924],[78,-823,113,-802,0,-804,12,-833],[358,-634,353,-644,355,-649,374,-632],[206,-712,199,-702,191,-700,203,-724],[207,-672,201,-663,194,-662,205,-682],[233,-711,241,-705,241,-696,233,-689],[292,-696,309,-674,299,-662,275,-692],[-277,-760,-266,-751,-266,-740,-276,-732],[-276,-732,-293,-731,-293,-759,-277,-760],[-387,-750,-381,-759,-366,-761,-360,-732],[-360,-732,-366,-761,-353,-753,-352,-741],[-377,-708,-402,-696,-395,-723,-381,-719],[-405,-637,-408,-648,-401,-658,-387,-659],[-387,-659,-376,-651,-374,-640,-382,-631],[-368,-689,-382,-667,-384,-677,-380,-686],[-382,-667,-368,-689,-371,-660],[-356,-684,-351,-674,-355,-665],[-329,-705,-328,-720,-325,-712],[-329,-705,-341,-701,-350,-707,-352,-715],[-352,-715,-347,-723,-337,-725],[155,-685,144,-682,137,-688,160,-693],[140,-704,150,-706,135,-697],[158,-702,160,-693,150,-706],[179,-668,192,-687,194,-662,186,-660],[191,-700,185,-698,175,-705,173,-716],[-56,-836,-68,-802,-93,-809,-119,-837],[-143,-835,-119,-837,-93,-809],[-193,-683,-194,-665,-203,-689],[-215,-685,-208,-660,-218,-666,-221,-677],[-202,-730,-189,-725,-191,-703,-201,-699],[-215,-704,-221,-715,-215,-726],[-325,-679,-302,-696,-319,-665],[-287,-663,-286,-689,-280,-676],[-319,-665,-287,-663,-303,-657],[-255,-707,-243,-713,-256,-696],[-235,-689,-243,-713,-231,-708,-228,-698],[104,-799,0,-804,113,-802],[-150,-687,-158,-682,-168,-686,-172,-694],[-151,-705,-147,-696,-161,-707],[-150,-687,-172,-694,-147,-696],[69,-962,110,-938,77,-924,52,-933],[123,-924,77,-924,110,-938],[426,-740,431,-741,448,-724],[419,-672,427,-677,418,-659],[437,-652,426,-652,418,-659,427,-677],[437,-652,427,-677,441,-678,453,-660],[453,-660,441,-678,457,-671],[448,-724,441,-718,426,-740],[417,-738,426,-715,412,-720,409,-729],[0,-943,-37,-970,0,-974],[-85,-952,-71,-929,-83,-924,-122,-924],[-71,-929,-85,-952,-35,-938],[-442,-735,-439,-731,-462,-714,-458,-741],[-484,-729,-477,-737,-479,-720],[252,-741,250,-746,256,-757,271,-760],[283,-734,271,-760,285,-756,289,-745],[354,-664,338,-688,352,-689,363,-672],[352,-689,363,-683,363,-672],[338,-688,354,-664,341,-662],[370,-660,374,-632,355,-649,358,-654],[370,-660,383,-657,374,-632],[403,-613,425,-612,420,-605,409,-604],[425,-612,403,-613,404,-624],[366,-736,351,-762,364,-758,371,-748],[337,-756,351,-762,366,-736],[333,-744,351,-729,337,-733],[391,-704,382,-695,389,-716],[382,-695,367,-692,357,-700,364,-721],[357,-700,355,-712,364,-721],[335,-711,324,-724,333,-719],[329,-703,318,-700,310,-706,308,-714],[324,-724,308,-714,313,-722],[-431,-626,-423,-620,-427,-607,-444,-604],[-452,-629,-458,-613,-463,-623],[-471,-649,-480,-681,-457,-674,-448,-654],[-445,-665,-448,-654,-457,-674],[-471,-649,-492,-656,-480,-681],[92,-918,77,-924,123,-924],[123,-924,120,-897,92,-918],[0,-833,12,-833,0,-804],[113,-802,78,-823,112,-814,132,-808],[374,-632,370,-630,358,-634],[191,-700,189,-729,203,-724],[205,-682,194,-662,192,-687],[214,-704,233,-689,221,-688,214,-695],[233,-689,214,-704,221,-711,233,-711],[299,-662,282,-657,268,-666,265,-680],[265,-680,275,-692,299,-662],[309,-674,292,-696,307,-688],[-122,-924,-117,-910,-155,-886],[-117,-910,-122,-924,-83,-924],[-402,-696,-416,-707,-413,-717,-395,-723],[-439,-731,-435,-726,-442,-718,-462,-714]]],["#ad6140",[[132,-808,112,-814,119,-840,173,-833],[0,-924,-71,-929,-35,-938,0,-943],[252,-362,273,-284,205,-291,206,-373],[-427,-330,-425,-369,-417,-370,-415,-324],[-56,-836,-119,-837,-78,-866,0,-863],[-263,-261,-267,-343,-205,-344,-205,-259],[155,-786,144,-791,143,-801,171,-791],[-343,-282,-358,-351,-313,-342,-320,-276],[129,-321,170,-379,188,-293,149,-292],[-104,-262,-113,-261,-117,-266,-99,-269],[-139,-269,-175,-252,-176,-344,-131,-281],[184,-839,190,-839,198,-828,179,-837],[173,-833,179,-837,183,-800,143,-803],[183,-800,143,-801,143,-803],[102,-869,120,-897,155,-857,119,-840],[173,-833,119,-840,155,-857],[143,-803,132,-808,173,-833],[92,-918,120,-897,78,-890,77,-924],[0,-924,77,-924,46,-904,10,-911],[46,-904,77,-924,78,-890],[10,-911,0,-911,0,-924],[12,-833,0,-833,0,-863,75,-853],[75,-853,119,-840,78,-823,12,-833],[102,-869,78,-890,120,-897],[112,-814,78,-823,119,-840],[-71,-929,0,-924,-83,-924],[312,-287,273,-284,252,-362],[-425,-369,-427,-330,-440,-345,-437,-362],[312,-287,252,-362,299,-351,327,-288],[387,-311,336,-353,388,-366,415,-332],[327,-288,299,-351,336,-353,360,-298],[360,-298,336,-353,387,-311],[415,-332,388,-366,416,-361],[-167,-831,-180,-834,-175,-871,-143,-835],[-175,-871,-155,-886,-127,-862,-143,-835],[-113,-876,-155,-886,-117,-910,-70,-897],[-70,-897,-117,-910,-83,-924,-23,-910],[-23,-910,-83,-924,0,-924,0,-911],[-113,-876,-127,-862,-155,-886],[-119,-837,-143,-835,-127,-862,-78,-866],[0,-863,0,-833,-56,-836],[-267,-343,-263,-261,-320,-276],[143,-801,183,-800,171,-791],[-320,-276,-313,-342,-267,-343],[-358,-351,-343,-282,-377,-298,-415,-324],[-417,-370,-358,-351,-415,-324],[206,-373,205,-291,188,-293,170,-379],[129,-321,149,-292,134,-304],[90,-313,129,-321,110,-295,93,-300],[100,-291,93,-300,110,-295],[129,-321,131,-371,156,-378,170,-379],[129,-321,98,-339,112,-358,131,-371],[98,-339,129,-321,90,-313],[-99,-287,-99,-269,-117,-266],[-99,-287,-117,-266,-131,-281,-107,-308],[-157,-255,-175,-252,-139,-269],[-176,-344,-175,-252,-205,-259,-205,-344],[-131,-281,-176,-344,-156,-342,-137,-335],[-131,-281,-137,-335,-121,-324,-107,-308],[194,-814,183,-800,179,-837,198,-828],[-180,-834,-195,-847,-193,-860,-175,-871],[0,-943,52,-933,77,-924,0,-924],[416,-361,424,-355,425,-340,415,-332]]],["#58ab41",[[237,-600,264,-557,237,-559,216,-595],[212,-549,200,-586,229,-557],[200,-586,192,-586,200,-591],[-275,-559,-294,-550,-317,-586,-293,-598],[-210,-540,-202,-531,-202,-523],[-225,-553,-200,-586,-210,-540],[155,-534,163,-556,202,-538,195,-517],[-174,-555,-166,-517,-202,-531,-200,-586],[-177,-501,-187,-498,-194,-500,-201,-511],[216,-595,237,-559,200,-586,200,-591],[264,-557,237,-600,275,-597,293,-591],[285,-546,293,-591,311,-579,335,-551],[296,-530,335,-551,342,-530,341,-519],[341,-519,319,-498,297,-515,296,-530],[293,-591,285,-546,264,-557],[335,-551,296,-530,285,-546],[229,-557,200,-586,237,-559],[200,-586,212,-549,202,-538],[-223,-597,-200,-586,-238,-558,-257,-562],[-239,-600,-223,-597,-257,-562,-275,-559],[-239,-600,-275,-559,-293,-598],[-353,-542,-343,-562,-306,-536,-351,-518],[-343,-562,-317,-586,-294,-550,-306,-536],[-353,-542,-351,-518,-358,-520],[-311,-507,-320,-498,-334,-500,-351,-518],[-306,-536,-311,-507,-351,-518],[-200,-586,-202,-531,-210,-540],[-225,-553,-238,-558,-200,-586],[192,-586,200,-586,202,-538,177,-573],[195,-517,189,-501,174,-497,158,-515],[182,-496,174,-497,189,-501],[158,-515,154,-517,155,-534,195,-517],[202,-538,163,-556,177,-573],[-161,-519,-166,-517,-174,-555],[-166,-517,-177,-501,-201,-511,-202,-523],[-202,-531,-166,-517,-202,-523],[-293,-598,-274,-601,-256,-601,-239,-600],[319,-498,307,-496,298,-506,297,-515]],1]]},o:{file:"92198p12.dat",eyes:{x:2.5,y:-5.41,w:2.87,h:1.46},inks:[["#1b2a34",[[0,-872,0,-878,26,-878,18,-872],[21,-900,0,-900,0,-920,34,-914],[47,-892,21,-900,34,-914,62,-902],[73,-880,47,-892,62,-902,90,-884],[91,-866,73,-880,90,-884,104,-874],[142,-830,147,-850,153,-842,150,-834],[142,-830,131,-830,135,-852,147,-850],[125,-838,123,-844,128,-850,131,-830],[18,-872,26,-878,56,-874,51,-870],[84,-862,51,-870,56,-874,91,-866],[91,-866,107,-854,84,-862],[107,-854,91,-866,104,-874,128,-850],[128,-850,123,-844,107,-854],[135,-852,131,-830,128,-850],[219,-572,234,-580,257,-580,279,-574],[219,-572,279,-574,299,-560,305,-542],[305,-542,305,-528,219,-572],[219,-572,305,-528,317,-518,340,-483],[348,-500,340,-483,317,-518,332,-518],[332,-518,345,-528,354,-520,348,-500],[345,-528,350,-540,355,-538,354,-520],[430,-522,391,-524,393,-534,409,-540],[405,-478,372,-486,385,-504,413,-490],[415,-450,416,-432,407,-440,411,-468],[411,-468,407,-440,391,-444,405,-478],[372,-486,405,-478,391,-444,349,-476],[385,-504,391,-524,430,-522,413,-490],[426,-486,413,-490,430,-522],[393,-534,392,-542,409,-540],[204,-488,206,-434,183,-440,197,-498],[197,-498,183,-440,152,-488,146,-502],[195,-510,197,-498,146,-502,140,-518],[195,-510,140,-518,164,-524,181,-522],[140,-518,138,-534,158,-530,164,-524],[145,-540,151,-540,158,-530,138,-534],[203,-518,195,-510,181,-522,189,-526],[203,-518,189,-526,196,-534],[196,-550,201,-560,203,-518,196,-534],[152,-488,183,-440,109,-499,129,-506],[109,-499,101,-522,114,-528,129,-506],[114,-528,101,-522,97,-546,106,-550],[97,-546,99,-562,108,-568,106,-550],[183,-440,151,-454,126,-474,109,-499],[349,-476,364,-442,336,-434,291,-426],[364,-442,349,-476,391,-444],[291,-426,326,-468,349,-476],[206,-434,204,-488,217,-484,251,-426],[234,-484,251,-426,217,-484],[251,-426,234,-484,244,-488,291,-426],[326,-468,291,-426,244,-488,250,-496],[340,-483,326,-468,250,-496,248,-508],[340,-483,248,-508,236,-518,219,-572],[201,-560,219,-572,236,-518,219,-520],[219,-520,203,-518,201,-560],[445,-476,426,-486,442,-508,447,-490],[442,-508,426,-486,430,-522],[97,-384,106,-404,123,-396,114,-372],[114,-372,123,-396,161,-386,161,-360],[161,-360,161,-386,206,-378,206,-352],[93,-394,97,-402,106,-404,97,-384],[264,-347,243,-373,321,-372,350,-352],[321,-372,365,-376,389,-368,350,-352],[417,-392,389,-368,365,-376],[206,-352,206,-378,243,-373,264,-347],[-26,-878,0,-878,0,-872,-18,-872],[0,-920,0,-900,-21,-900,-34,-914],[-34,-914,-21,-900,-47,-892,-62,-902],[-62,-902,-47,-892,-73,-880,-90,-884],[-90,-884,-73,-880,-91,-866,-104,-874],[-153,-842,-147,-850,-142,-830,-150,-834],[-135,-852,-131,-830,-142,-830,-147,-850],[-128,-850,-123,-844,-125,-838,-131,-830],[-56,-874,-26,-878,-18,-872,-51,-870],[-56,-874,-51,-870,-84,-862,-91,-866],[-107,-854,-91,-866,-84,-862],[-104,-874,-91,-866,-107,-854,-128,-850],[-123,-844,-128,-850,-107,-854],[-131,-830,-135,-852,-128,-850],[-257,-580,-234,-580,-219,-572,-279,-574],[-299,-560,-279,-574,-219,-572,-305,-542],[-305,-528,-305,-542,-219,-572],[-317,-518,-305,-528,-219,-572,-340,-483],[-317,-518,-340,-483,-348,-500,-332,-518],[-354,-520,-345,-528,-332,-518,-348,-500],[-355,-538,-350,-540,-345,-528,-354,-520],[-393,-534,-391,-524,-430,-522,-409,-540],[-385,-504,-372,-486,-405,-478,-413,-490],[-407,-440,-416,-432,-415,-450,-411,-468],[-391,-444,-407,-440,-411,-468,-405,-478],[-391,-444,-405,-478,-372,-486,-349,-476],[-430,-522,-391,-524,-385,-504,-413,-490],[-430,-522,-413,-490,-426,-486],[-409,-540,-392,-542,-393,-534],[-183,-440,-206,-434,-205,-454],[-205,-459,-183,-440,-205,-454],[-205,-459,-204,-488,-152,-488,-183,-440],[-204,-488,-204,-493,-146,-502,-152,-488],[-203,-499,-146,-502,-204,-493],[-203,-504,-203,-509,-164,-524,-140,-518],[-158,-530,-138,-534,-140,-518,-164,-524],[-158,-530,-151,-540,-145,-540,-138,-534],[-203,-509,-203,-511,-181,-522,-164,-524],[-203,-516,-181,-522,-203,-511],[-203,-516,-203,-521,-189,-526,-181,-522],[-203,-521,-202,-530,-196,-534,-189,-526],[-202,-544,-201,-560,-196,-550],[-202,-530,-202,-544,-196,-550,-196,-534],[-109,-499,-183,-440,-152,-488,-129,-506],[-114,-528,-101,-522,-109,-499,-129,-506],[-97,-546,-101,-522,-114,-528,-106,-550],[-108,-568,-99,-562,-97,-546,-106,-550],[-203,-499,-203,-504,-140,-518,-146,-502],[-126,-474,-151,-454,-183,-440,-109,-499],[-336,-434,-364,-442,-349,-476,-291,-426],[-391,-444,-349,-476,-364,-442],[-349,-476,-326,-468,-291,-426],[-271,-521,-219,-572,-201,-560,-254,-516],[-241,-508,-254,-516,-201,-560,-202,-544],[-260,-483,-205,-454,-206,-434,-251,-426],[-205,-459,-205,-454,-260,-483,-247,-488],[-204,-488,-205,-459,-247,-488],[-204,-493,-204,-488,-247,-488],[-203,-499,-204,-493,-247,-488,-237,-497],[-203,-509,-203,-504,-237,-497],[-203,-511,-203,-509,-237,-497],[-203,-516,-203,-511,-237,-497,-241,-508],[-203,-521,-203,-516,-241,-508],[-202,-530,-203,-521,-241,-508],[-241,-508,-202,-544,-202,-530],[-237,-497,-203,-504,-203,-499],[-275,-485,-260,-483,-251,-426,-291,-426],[-275,-485,-291,-426,-326,-468,-290,-492],[-290,-492,-326,-468,-340,-483,-297,-499],[-340,-483,-297,-508,-297,-499],[-340,-483,-288,-517,-297,-508],[-340,-483,-219,-572,-288,-517],[-288,-517,-219,-572,-271,-521],[-441,-508,-426,-486,-445,-476,-446,-490],[-426,-486,-441,-508,-430,-522],[-123,-396,-106,-404,-97,-384,-114,-372],[-161,-386,-123,-396,-114,-372,-161,-360],[-206,-378,-161,-386,-161,-360,-206,-352],[-106,-404,-97,-402,-93,-394,-97,-384],[-321,-372,-243,-373,-264,-347,-350,-352],[-389,-368,-365,-376,-321,-372,-350,-352],[-389,-368,-417,-392,-365,-376],[-243,-373,-206,-378,-206,-352,-264,-347]]],["#f4f4f4",[[0,-878,0,-900,21,-900,26,-878],[26,-878,21,-900,47,-892,56,-874],[56,-874,47,-892,73,-880,91,-866],[159,-585,120,-584,153,-602,179,-602],[179,-610,198,-612,179,-602,153,-602],[349,-476,340,-483,348,-500,372,-486],[348,-500,354,-520,385,-504,372,-486],[354,-520,355,-538,391,-524,385,-504],[392,-542,355,-538,356,-554,384,-562],[356,-554,350,-572,363,-578,384,-562],[363,-578,350,-572,338,-590],[393,-534,391,-524,355,-538,392,-542],[197,-498,195,-510,203,-518,204,-488],[146,-502,152,-488,129,-506],[129,-506,114,-528,140,-518,146,-502],[138,-534,140,-518,114,-528],[114,-528,106,-550,141,-544,138,-534],[106,-550,108,-568,148,-568,141,-544],[148,-568,108,-568,120,-584,159,-585],[349,-476,326,-468,340,-483],[236,-518,248,-508,234,-484,217,-484],[219,-520,236,-518,217,-484,204,-488],[204,-488,203,-518,219,-520],[234,-484,248,-508,250,-496,244,-488],[-21,-900,0,-900,0,-878,-26,-878],[-47,-892,-21,-900,-26,-878,-56,-874],[-73,-880,-47,-892,-56,-874,-91,-866],[-153,-602,-120,-584,-159,-585,-179,-602],[-179,-602,-198,-612,-179,-610,-153,-602],[-348,-500,-340,-483,-349,-476,-372,-486],[-385,-504,-354,-520,-348,-500,-372,-486],[-391,-524,-355,-538,-354,-520,-385,-504],[-356,-554,-355,-538,-392,-542,-384,-562],[-363,-578,-350,-572,-356,-554,-384,-562],[-350,-572,-363,-578,-338,-590],[-355,-538,-391,-524,-393,-534,-392,-542],[-152,-488,-146,-502,-129,-506],[-140,-518,-114,-528,-129,-506,-146,-502],[-140,-518,-138,-534,-114,-528],[-141,-544,-106,-550,-114,-528,-138,-534],[-148,-568,-108,-568,-106,-550,-141,-544],[-120,-584,-108,-568,-148,-568,-159,-585],[-326,-468,-349,-476,-340,-483],[-290,-492,-288,-517,-271,-521,-275,-485],[-275,-485,-271,-521,-254,-516,-260,-483],[-260,-483,-254,-516,-241,-508,-247,-488],[-241,-508,-237,-497,-247,-488],[-297,-508,-288,-517,-290,-492,-297,-499]]],["#d3359d",[[0,-924,0,-946,35,-940,63,-924],[0,-848,0,-872,18,-872,34,-848],[62,-902,34,-914,63,-924,82,-908],[90,-884,62,-902,82,-908,98,-892],[90,-884,98,-892,104,-874],[74,-846,84,-862,107,-854,109,-844],[74,-846,34,-848,51,-870,84,-862],[18,-872,51,-870,34,-848],[0,-920,0,-924,63,-924,34,-914],[109,-844,107,-854,123,-844],[104,-874,98,-892,128,-850],[-35,-940,0,-946,0,-924,-63,-924],[-18,-872,0,-872,0,-848,-34,-848],[-63,-924,-34,-914,-62,-902,-82,-908],[-82,-908,-62,-902,-90,-884,-98,-892],[-90,-884,-104,-874,-98,-892],[-107,-854,-84,-862,-74,-846,-109,-844],[-51,-870,-34,-848,-74,-846,-84,-862],[-18,-872,-34,-848,-51,-870],[-63,-924,0,-924,0,-920,-34,-914],[-109,-844,-123,-844,-107,-854],[-104,-874,-128,-850,-98,-892]]],["#77c9d8",[[200,-586,159,-585,179,-602,198,-612],[219,-572,200,-586,198,-612,235,-614],[234,-580,219,-572,235,-614],[257,-580,234,-580,235,-614,278,-610],[279,-574,257,-580,278,-610,314,-602],[299,-560,279,-574,314,-602,338,-590],[317,-518,350,-540,345,-528,332,-518],[299,-560,338,-590,350,-572,305,-542],[305,-542,350,-572,356,-554,305,-528],[350,-540,317,-518,305,-528,356,-554],[356,-554,355,-538,350,-540],[145,-540,138,-534,141,-544,148,-568],[148,-568,151,-540,145,-540],[148,-568,159,-585,200,-586,201,-560],[181,-522,196,-550,196,-534,189,-526],[164,-524,158,-530,151,-540,181,-522],[196,-550,181,-522,148,-568,201,-560],[148,-568,181,-522,151,-540],[219,-572,201,-560,200,-586],[-179,-602,-159,-585,-200,-586,-198,-612],[-198,-612,-200,-586,-219,-572,-235,-614],[-219,-572,-234,-580,-235,-614],[-235,-614,-234,-580,-257,-580,-278,-610],[-278,-610,-257,-580,-279,-574,-314,-602],[-314,-602,-279,-574,-299,-560,-338,-590],[-345,-528,-350,-540,-317,-518,-332,-518],[-350,-572,-338,-590,-299,-560,-305,-542],[-356,-554,-350,-572,-305,-542,-305,-528],[-305,-528,-317,-518,-350,-540,-356,-554],[-355,-538,-356,-554,-350,-540],[-141,-544,-138,-534,-145,-540,-148,-568],[-151,-540,-148,-568,-145,-540],[-200,-586,-159,-585,-148,-568,-201,-560],[-196,-534,-196,-550,-181,-522,-189,-526],[-151,-540,-158,-530,-164,-524,-181,-522],[-148,-568,-181,-522,-196,-550,-201,-560],[-181,-522,-148,-568,-151,-540],[-201,-560,-219,-572,-200,-586]],1]]},glasses:{file:"92198p32.dat",eyes:{x:2.64,y:-5.28,w:3.06,h:1.92},inks:[["#1b2a34",[[418,-409,406,-403,335,-389,419,-422],[206,-420,231,-388,206,-391],[419,-422,425,-412,418,-409],[-428,-508,-417,-482,-414,-468],[-308,-485,-300,-495,-272,-491,-284,-479],[-188,-393,-206,-391,-206,-420],[270,-545,293,-518,251,-549],[316,-432,419,-422,206,-420],[-426,-412,-419,-422,-418,-409],[168,-447,165,-455,206,-420],[-340,-467,-282,-465,-268,-454,-317,-432],[-206,-391,-231,-388,-206,-420],[103,-519,111,-519,116,-515,99,-511],[192,-494,194,-513,204,-479],[419,-422,335,-389,231,-388,206,-420],[419,-422,436,-421,425,-412],[-419,-422,-428,-508,-414,-468],[-423,-527,-413,-519,-417,-482,-428,-508],[-423,-527,-416,-528,-413,-519],[-405,-454,-391,-444,-419,-422],[-414,-468,-405,-454,-419,-422],[-206,-420,-202,-532,-195,-513,-193,-494],[-184,-485,-176,-486,-154,-478,-165,-454],[-193,-494,-184,-485,-165,-454,-206,-420],[-151,-504,-154,-478,-176,-486,-160,-503],[-206,-420,-238,-465,-240,-480,-202,-532],[-223,-543,-202,-532,-240,-480,-254,-491],[-293,-518,-251,-549,-254,-491],[-254,-491,-272,-491,-300,-495,-293,-518],[-246,-550,-223,-543,-254,-491,-251,-549],[-327,-493,-320,-487,-340,-467,-342,-481],[-320,-487,-308,-485,-284,-479,-340,-467],[-443,-426,-438,-486,-428,-508,-419,-422],[-419,-422,-437,-421,-443,-426],[206,-420,206,-391,188,-393],[127,-414,206,-420,188,-393,154,-398],[-101,-505,-131,-482,-116,-515],[-101,-505,-116,-515,-111,-519,-100,-511],[-111,-519,-103,-519,-100,-511],[-188,-393,-206,-420,-127,-414,-154,-398],[419,-422,428,-507,438,-486],[436,-421,419,-422,438,-486,443,-426],[270,-545,288,-533,293,-518],[326,-493,335,-502,346,-505,342,-481],[419,-422,390,-444,405,-454],[419,-422,405,-454,414,-468],[417,-482,412,-519,423,-527,428,-507],[428,-507,419,-422,414,-468],[417,-482,428,-507,414,-468],[412,-519,416,-528,423,-527],[204,-479,202,-532,216,-491],[222,-543,234,-491,216,-491,202,-532],[234,-491,293,-518,300,-495,247,-480],[308,-485,247,-465,247,-480,300,-495],[293,-518,234,-491,222,-543,251,-549],[339,-467,319,-487,326,-493,342,-481],[247,-465,308,-485,316,-432],[319,-487,339,-467,316,-432,308,-485],[216,-454,234,-454,206,-420],[247,-465,316,-432,206,-420,234,-454],[206,-420,205,-464,216,-454],[359,-435,390,-444,419,-422],[316,-432,359,-435,419,-422],[-426,-412,-437,-421,-419,-422],[206,-420,127,-414,168,-447],[168,-447,127,-414,112,-446,149,-458],[101,-505,130,-482,149,-458,112,-446],[-327,-493,-342,-481,-347,-505,-336,-502],[-251,-549,-293,-518,-288,-533,-270,-545],[-419,-422,-391,-444,-388,-443],[-419,-422,-388,-443,-359,-435],[-250,-454,-238,-465,-206,-420],[-206,-420,-419,-422,-317,-432],[-419,-422,-359,-435,-317,-432],[-340,-467,-284,-479,-282,-465],[-250,-454,-206,-420,-317,-432,-268,-454],[130,-482,101,-505,99,-511,116,-515],[184,-485,165,-455,154,-478,176,-486],[206,-420,165,-455,204,-465,205,-464],[176,-486,154,-478,151,-504,160,-503],[204,-465,165,-455,184,-485],[202,-532,204,-479,194,-513],[204,-465,184,-485,192,-494,204,-479],[-131,-482,-101,-505,-112,-446],[-133,-477,-112,-446,-125,-416,-149,-458],[-206,-420,-165,-454,-168,-447],[-206,-420,-168,-447,-127,-414],[-125,-416,-127,-414,-168,-447,-149,-458],[-133,-477,-131,-482,-112,-446],[-206,-420,-231,-388,-239,-387],[-419,-422,-206,-420,-239,-387,-335,-389],[-418,-409,-419,-422,-335,-389,-406,-403]]],["#069d9f",[[-280,-587,-270,-545,-288,-533,-308,-574],[-200,-580,-187,-574,-168,-554,-202,-532],[-168,-554,-156,-530,-202,-532],[-156,-530,-151,-504,-160,-503],[-176,-486,-184,-485,-193,-494],[-176,-486,-193,-494,-195,-513,-160,-503],[-160,-503,-195,-513,-202,-532,-156,-530],[251,-549,205,-583,214,-586],[214,-586,246,-591,251,-549],[246,-591,279,-587,270,-545,251,-549],[279,-587,307,-574,270,-545],[270,-545,307,-574,328,-555,288,-533],[340,-531,346,-505,335,-502],[326,-493,293,-518,340,-531,335,-502],[328,-555,340,-531,293,-518,288,-533],[202,-532,200,-581,222,-543],[251,-549,222,-543,200,-581,205,-583],[293,-518,326,-493,300,-495],[308,-485,300,-495,326,-493,319,-487],[-336,-502,-347,-505,-341,-531],[-329,-555,-308,-574,-288,-533],[-247,-591,-251,-549,-270,-545,-280,-587],[-247,-591,-214,-586,-205,-582,-251,-549],[-329,-555,-288,-533,-293,-518,-341,-531],[-327,-493,-336,-502,-341,-531,-293,-518],[-200,-580,-202,-532,-223,-543],[-246,-550,-251,-549,-205,-582],[-246,-550,-205,-582,-200,-580,-223,-543],[-327,-493,-293,-518,-300,-495],[-327,-493,-300,-495,-308,-485,-320,-487],[167,-554,187,-574,200,-581,202,-532],[160,-503,155,-530,202,-532,194,-513],[194,-513,192,-494,160,-503],[184,-485,176,-486,160,-503,192,-494],[160,-503,151,-504,155,-530],[155,-530,167,-554,202,-532]],1],["#f4f4f4",[[158,-803,80,-824,112,-842,140,-826],[-23,-899,0,-899,-38,-875,-38,-880],[-268,-454,-254,-491,-240,-480,-250,-454],[205,-464,204,-465,204,-479],[63,-862,0,-837,0,-899,20,-899],[73,-864,63,-862,20,-899,60,-887],[116,-855,73,-864,60,-887,105,-867],[156,-811,158,-803,140,-826],[80,-824,0,-837,63,-862,66,-859],[66,-859,112,-842,80,-824],[205,-464,204,-479,216,-491,216,-454],[216,-454,216,-491,234,-491,234,-454],[234,-491,247,-480,247,-465,234,-454],[0,-899,0,-837,-72,-839,-38,-875],[-72,-839,-148,-834,-142,-842],[-86,-868,-72,-839,-142,-842,-116,-859],[-86,-868,-38,-875,-72,-839],[-73,-889,-23,-899,-38,-880],[-81,-885,-73,-889,-38,-880,-76,-883],[-238,-465,-250,-454,-240,-480],[-268,-454,-282,-465,-284,-479,-272,-491],[-272,-491,-254,-491,-268,-454],[200,-586,205,-583,200,-581],[359,-435,339,-467,342,-481,390,-444],[175,-611,198,-619,200,-586],[130,-482,165,-455,149,-458],[-365,-612,-332,-623,-280,-587,-308,-574],[-200,-580,-205,-582,-200,-586],[-317,-432,-359,-435,-388,-443,-340,-467],[155,-530,151,-504,116,-515],[-176,-611,-153,-600,-134,-585,-200,-586],[-133,-477,-149,-458,-168,-447,-165,-454],[205,-583,200,-586,198,-619,214,-586],[246,-591,214,-586,198,-619,228,-624],[406,-568,328,-555,364,-612,389,-592],[328,-555,406,-568,416,-541,340,-531],[416,-528,412,-519,340,-531,416,-541],[340,-531,412,-519,417,-482,346,-505],[414,-468,342,-481,346,-505,417,-482],[331,-623,307,-574,279,-587],[331,-623,364,-612,328,-555,307,-574],[414,-468,405,-454,390,-444,342,-481],[331,-623,279,-587,246,-591,228,-624],[-131,-482,-165,-454,-154,-478],[-131,-482,-154,-478,-151,-504],[-156,-530,-112,-541,-111,-519,-116,-515],[-131,-482,-151,-504,-156,-530,-116,-515],[-168,-554,-120,-564,-112,-541,-156,-530],[-120,-564,-168,-554,-187,-574,-134,-585],[-134,-585,-187,-574,-200,-580,-200,-586],[359,-435,316,-432,339,-467],[133,-585,152,-600,175,-611,200,-586],[165,-455,168,-447,149,-458],[-342,-481,-391,-444,-405,-454],[-405,-454,-414,-468,-342,-481],[-347,-505,-342,-481,-414,-468,-417,-482],[-341,-531,-413,-519,-416,-528,-416,-541],[-341,-531,-347,-505,-417,-482,-413,-519],[-416,-541,-406,-568,-341,-531],[-341,-531,-406,-568,-390,-592,-329,-555],[-308,-574,-329,-555,-390,-592,-365,-612],[-247,-591,-280,-587,-332,-623,-229,-624],[-200,-586,-214,-586,-229,-624,-200,-619],[-247,-591,-229,-624,-214,-586],[-200,-619,-198,-619,-200,-586],[-200,-586,-205,-582,-214,-586],[-340,-467,-388,-443,-391,-444,-342,-481],[165,-455,130,-482,154,-478],[116,-515,151,-504,154,-478,130,-482],[155,-530,116,-515,111,-519,112,-541],[167,-554,155,-530,112,-541,120,-564],[133,-585,200,-586,200,-581,187,-574],[120,-564,133,-585,187,-574,167,-554],[-200,-586,-198,-619,-176,-611],[-165,-454,-131,-482,-133,-477]]],["#671f81",[[76,-377,109,-387,134,-373,95,-359],[0,-404,13,-388,0,-388],[-41,-520,-41,-437,-71,-457,-68,-499],[-71,-528,-82,-565,-61,-583,-47,-546],[0,-388,-13,-388,0,-404],[541,-421,486,-485,470,-532,516,-504],[318,-683,287,-659,216,-653,235,-680],[-439,-349,-477,-365,-462,-395,-439,-378],[76,-610,114,-643,137,-625,101,-597],[41,-520,68,-499,71,-457,41,-437],[417,-372,416,-342,380,-332,396,-362],[13,-388,0,-404,56,-400,35,-389],[56,-400,89,-406,109,-387,76,-377],[95,-359,134,-373,161,-362,176,-331],[176,-331,189,-355,206,-353,205,-326],[161,-362,189,-355,176,-331],[0,-404,86,-411,89,-406,56,-400],[0,-414,0,-404,-26,-421],[0,-404,-86,-411,-76,-430,-26,-421],[-26,-421,-76,-430,-71,-457,-41,-437],[-68,-499,-71,-528,-47,-546,-41,-520],[-82,-565,-94,-584,-61,-583],[471,-611,428,-600,414,-655,449,-637],[485,-573,445,-573,428,-600,471,-611],[516,-504,455,-556,445,-573,485,-573],[-56,-400,0,-404,-13,-388,-35,-389],[-86,-411,-56,-400,-77,-377,-89,-406],[-86,-411,0,-404,-56,-400],[-96,-359,-110,-387,-89,-406,-77,-377],[-135,-373,-176,-331,-162,-362],[-162,-362,-176,-331,-205,-326,-189,-355],[-205,-326,-206,-353,-189,-355],[-176,-331,-135,-373,-110,-387,-96,-359],[318,-683,344,-679,380,-671,353,-651],[353,-651,380,-671,414,-655,391,-636],[414,-655,428,-600,416,-617],[414,-655,416,-617,391,-636],[540,-414,486,-437,486,-485,541,-421],[470,-532,455,-556,516,-504],[416,-342,417,-372,438,-378,439,-349],[462,-395,476,-365,439,-349,438,-378],[537,-403,490,-367,479,-418],[479,-418,490,-367,476,-365,462,-395],[486,-437,540,-414,537,-403,479,-418],[-414,-656,-428,-601,-472,-611,-449,-637],[-486,-573,-472,-611,-428,-601,-446,-573],[-456,-555,-517,-503,-513,-523],[-446,-573,-456,-555,-513,-523,-486,-573],[318,-683,353,-651,324,-658],[324,-658,287,-659,318,-683],[195,-648,194,-672,235,-680,216,-653],[230,-322,205,-326,206,-353,233,-350],[233,-350,261,-350,283,-323,230,-322],[-318,-683,-353,-651,-345,-679],[-345,-679,-353,-651,-391,-636,-381,-671],[-416,-617,-414,-656,-381,-671,-391,-636],[-416,-617,-428,-601,-414,-656],[-517,-503,-456,-555,-471,-532],[-517,-503,-471,-532,-487,-485],[-487,-485,-487,-437,-540,-414,-517,-503],[-487,-437,-479,-418,-540,-414],[-416,-342,-439,-349,-439,-378,-417,-371],[-477,-365,-490,-367,-479,-418,-462,-395],[-490,-367,-538,-403,-540,-414,-479,-418],[161,-665,194,-672,195,-648,177,-643],[61,-583,76,-610,101,-597,93,-584],[114,-643,161,-665,177,-643,137,-625],[0,-414,25,-421,86,-411,0,-404],[47,-546,71,-528,68,-499,41,-520],[86,-411,25,-421,41,-437,76,-430],[71,-457,76,-430,41,-437],[261,-350,313,-351,330,-325,283,-323],[396,-362,380,-332,330,-325,313,-351],[-195,-648,-217,-653,-235,-680,-194,-672],[-217,-653,-287,-659,-235,-680],[-324,-658,-318,-683,-235,-680,-287,-659],[-353,-651,-318,-683,-324,-658],[-206,-353,-205,-326,-230,-322,-233,-350],[-233,-350,-230,-322,-283,-323,-261,-350],[71,-528,47,-546,71,-534],[52,-567,81,-565,71,-534,47,-546],[93,-584,81,-565,52,-567,61,-583],[-195,-648,-194,-672,-162,-665,-177,-643],[-177,-643,-162,-665,-115,-643,-138,-625],[-76,-610,-102,-597,-138,-625,-115,-643],[-102,-597,-76,-610,-61,-583,-94,-584],[-330,-325,-314,-351,-261,-350,-283,-323],[-417,-371,-397,-362,-380,-332,-416,-342],[-330,-325,-380,-332,-397,-362,-314,-351]]],["#5f3109",[[183,-800,188,-750,182,-762],[196,-794,200,-793,215,-784,211,-776],[107,-278,176,-331,179,-262,134,-269],[-167,-785,-168,-781,-183,-800,-176,-797],[-85,-291,-90,-283,-107,-278,-85,-303],[-107,-278,-176,-331,-86,-345,-85,-303],[182,-815,192,-799,183,-800],[-194,-792,-183,-800,-193,-792],[387,-289,380,-332,416,-342,414,-302],[-131,-887,-116,-859,-142,-842,-161,-863],[-185,-787,-193,-792,-183,-800],[134,-782,83,-796,183,-800],[183,-800,47,-803,158,-803],[158,-803,47,-803,80,-824],[80,-824,47,-803,0,-809,0,-837],[140,-826,164,-847,182,-815,156,-811],[156,-811,182,-815,183,-800,158,-803],[116,-855,105,-867,108,-897,139,-874],[139,-874,164,-847,116,-855],[0,-899,0,-924,21,-924,20,-899],[21,-924,69,-913,60,-887,20,-899],[69,-913,108,-897,105,-867,60,-887],[63,-862,73,-864,66,-859],[116,-855,112,-842,66,-859,73,-864],[112,-842,116,-855,164,-847,140,-826],[182,-762,159,-772,183,-800],[173,-744,170,-748,182,-762,188,-750],[183,-800,192,-799,196,-794],[211,-776,183,-800,196,-794],[202,-798,214,-796,215,-784,200,-793],[-178,-845,-183,-800,-196,-828],[-183,-800,-198,-798,-206,-807],[-183,-800,-206,-807,-214,-826,-196,-828],[-196,-828,-214,-826,-214,-841,-206,-843],[107,-278,85,-304,176,-331],[95,-359,176,-331,85,-304,86,-345],[86,-345,89,-354,95,-359],[176,-331,205,-326,205,-261,179,-262],[-183,-800,-162,-801,-176,-797],[-107,-278,-134,-269,-180,-262,-176,-331],[-205,-261,-205,-326,-176,-331,-180,-262],[-176,-331,-96,-359,-90,-354,-86,-345],[202,-798,206,-806,214,-809,214,-796],[414,-302,416,-342,442,-312],[470,-327,442,-312,416,-342,439,-349],[476,-365,490,-367,486,-343],[439,-349,476,-365,486,-343,470,-327],[188,-750,183,-800,211,-776,205,-762],[205,-762,194,-752,188,-750],[228,-261,205,-261,205,-326,230,-322],[283,-323,323,-272,282,-266],[283,-323,282,-266,228,-261,230,-322],[-194,-792,-198,-798,-183,-800],[-439,-349,-416,-342,-414,-302,-443,-312],[-443,-312,-470,-327,-439,-349],[-486,-343,-477,-365,-439,-349,-470,-327],[-486,-343,-490,-367,-477,-365],[323,-272,283,-323,330,-325],[323,-272,330,-325,380,-332,387,-289],[-183,-800,-178,-845,-148,-834,-162,-801],[-58,-921,-73,-889,-81,-885,-98,-908],[-33,-924,0,-924,0,-899,-23,-899],[-98,-908,-81,-885,-86,-868,-131,-887],[-161,-863,-142,-842,-148,-834,-178,-845],[-33,-924,-23,-899,-73,-889,-58,-921],[0,-837,0,-809,-20,-812],[0,-837,-20,-812,-72,-813,-72,-839],[-148,-834,-72,-839,-72,-813,-127,-811],[-131,-887,-86,-868,-116,-859],[-81,-885,-76,-883,-86,-868],[-148,-834,-127,-811,-162,-801],[-38,-880,-38,-875,-86,-868,-76,-883],[-205,-326,-205,-261,-228,-261,-230,-322],[-283,-323,-230,-322,-228,-261,-283,-266],[-283,-266,-323,-272,-283,-323],[183,-800,159,-772,134,-782],[83,-796,47,-803,183,-800],[107,-278,90,-283,85,-291,85,-304],[-168,-781,-174,-781,-185,-787,-183,-800],[-283,-323,-323,-272,-330,-325],[-416,-342,-380,-332,-388,-289,-414,-302],[-323,-272,-388,-289,-380,-332,-330,-325]]]]},shadow:{file:"92198p06.dat",eyes:{x:2.3,y:-5.44,w:2.7,h:1.4},inks:[["#1b2a34",[[28,-872,0,-876,0,-884,28,-880],[28,-872,28,-880,61,-872,60,-864],[84,-856,60,-864,61,-872,84,-864],[115,-840,84,-856,84,-864,125,-844],[123,-824,115,-840,125,-844,132,-824],[142,-828,132,-824,125,-844,147,-834],[143,-842,147,-834,125,-844,135,-846],[116,-825,112,-833,115,-840,123,-824],[187,-575,200,-586,202,-534,181,-558],[182,-545,181,-558,202,-534,191,-532],[176,-535,182,-545,191,-532,184,-522],[163,-535,176,-535,184,-522,144,-510],[144,-510,184,-522,186,-511,149,-474],[149,-474,186,-511,192,-502,181,-458],[181,-458,192,-502,203,-499,205,-450],[228,-449,205,-450,203,-499,220,-499],[265,-450,228,-449,220,-499,233,-509],[316,-457,265,-450,233,-509,232,-522],[366,-454,316,-457,232,-522,308,-491],[232,-522,215,-533,200,-586,310,-496],[215,-533,202,-534,200,-586],[329,-491,387,-447,366,-454,316,-489],[366,-454,308,-491,316,-489],[308,-491,232,-522,310,-496],[310,-496,200,-586,319,-499],[319,-499,200,-586,285,-534],[319,-499,285,-534,295,-531,328,-514],[328,-514,295,-531,310,-534,332,-534],[332,-534,310,-534,319,-548,332,-547],[332,-547,319,-548,326,-551],[281,-543,285,-534,200,-586,229,-589],[281,-562,281,-543,229,-589,252,-584],[281,-562,252,-584,270,-576],[377,-469,386,-459,387,-447,329,-491],[377,-469,329,-491,373,-476],[373,-476,329,-491,350,-502,380,-480],[391,-502,380,-480,350,-502,361,-519],[396,-507,391,-502,361,-519,365,-547],[396,-507,365,-547,371,-549,390,-542],[396,-507,390,-542,406,-527,408,-501],[408,-501,406,-527,417,-509,416,-491],[380,-480,391,-502,396,-497,396,-470],[396,-470,396,-497,405,-487,410,-471],[407,-458,396,-470,410,-471],[154,-539,163,-535,144,-510,137,-526],[154,-539,137,-526,135,-542,139,-553],[154,-539,139,-553,145,-554,152,-549],[149,-474,141,-506,144,-510],[141,-506,149,-474,119,-500,119,-530],[119,-530,119,-500,99,-532,109,-556],[109,-556,99,-532,93,-562,108,-574],[108,-574,93,-562,93,-575,101,-580],[82,-411,83,-424,88,-427,122,-414],[88,-397,82,-411,122,-414,100,-386],[144,-374,100,-386,122,-414,167,-402],[206,-365,144,-374,167,-402,206,-395],[206,-365,206,-395,229,-392,251,-363],[251,-363,229,-392,270,-389,308,-365],[308,-365,270,-389,312,-390,339,-369],[339,-369,312,-390,343,-395,372,-385],[372,-385,343,-395,383,-409,394,-401],[394,-401,383,-409,406,-418],[0,-884,0,-876,-28,-872,-28,-880],[-61,-872,-28,-880,-28,-872,-60,-864],[-61,-872,-60,-864,-84,-856,-84,-864],[-84,-864,-84,-856,-115,-840,-125,-844],[-125,-844,-115,-840,-123,-824,-132,-824],[-125,-844,-132,-824,-142,-828,-147,-834],[-125,-844,-147,-834,-143,-842,-135,-846],[-115,-840,-112,-833,-116,-825,-123,-824],[-261,-496,-205,-450,-228,-449,-265,-450],[-238,-525,-251,-529,-200,-586],[-387,-447,-329,-491,-366,-454],[-319,-499,-285,-534,-200,-586],[-295,-531,-285,-534,-319,-499,-328,-514],[-310,-534,-295,-531,-328,-514,-332,-534],[-319,-548,-310,-534,-332,-534,-332,-547],[-332,-547,-326,-551,-319,-548],[-200,-586,-285,-534,-281,-543,-229,-589],[-229,-589,-281,-543,-281,-562,-252,-584],[-281,-562,-270,-576,-252,-584],[-387,-447,-386,-459,-377,-469,-329,-491],[-329,-491,-377,-469,-373,-476,-350,-502],[-350,-502,-373,-476,-380,-480,-391,-502],[-350,-502,-391,-502,-361,-519],[-361,-519,-391,-502,-396,-507,-365,-547],[-371,-549,-365,-547,-396,-507,-390,-542],[-406,-527,-390,-542,-396,-507,-408,-501],[-417,-509,-406,-527,-408,-501,-416,-491],[-380,-480,-396,-497,-391,-502],[-396,-497,-380,-480,-396,-470,-405,-487],[-410,-471,-405,-487,-396,-470,-407,-458],[-144,-510,-163,-535,-154,-539,-137,-526],[-135,-542,-137,-526,-154,-539,-139,-553],[-145,-554,-139,-553,-154,-539,-152,-549],[-149,-474,-144,-510,-141,-506],[-119,-500,-149,-474,-141,-506,-119,-530],[-99,-532,-119,-500,-119,-530,-109,-556],[-93,-562,-99,-532,-109,-556,-108,-574],[-93,-575,-93,-562,-108,-574,-101,-580],[-88,-427,-83,-424,-82,-411,-122,-414],[-122,-414,-82,-411,-88,-397,-100,-386],[-122,-414,-100,-386,-144,-374,-167,-402],[-167,-402,-144,-374,-206,-365,-206,-395],[-229,-392,-206,-395,-206,-365,-251,-363],[-270,-389,-229,-392,-251,-363,-308,-365],[-312,-390,-270,-389,-308,-365,-339,-369],[-343,-395,-312,-390,-339,-369,-372,-385],[-383,-409,-343,-395,-372,-385,-394,-401],[-394,-401,-406,-418,-383,-409],[-276,-503,-261,-496,-265,-450,-308,-491],[-308,-491,-265,-450,-316,-457,-316,-489],[-329,-491,-316,-489,-316,-457,-366,-454],[-276,-503,-308,-491,-310,-496,-282,-516],[-282,-516,-310,-496,-319,-499,-272,-526],[-319,-499,-200,-586,-272,-526],[-272,-526,-200,-586,-251,-529],[-205,-450,-261,-496,-247,-493],[-205,-450,-247,-493,-235,-497],[-205,-450,-235,-497,-225,-506],[-200,-586,-205,-450,-225,-506,-228,-518],[-228,-518,-238,-525,-200,-586],[-176,-535,-181,-458,-205,-450,-182,-545],[-182,-545,-205,-450,-200,-586,-187,-575],[-182,-545,-187,-575,-181,-558],[-181,-458,-176,-535,-163,-535,-149,-474],[-149,-474,-163,-535,-144,-510]]],["#b40000",[[116,-825,97,-831,112,-833],[115,-840,112,-833,97,-831,84,-856],[84,-856,97,-831,64,-830,60,-864],[60,-864,64,-830,36,-829,16,-833],[28,-872,60,-864,16,-833,7,-842],[0,-876,28,-872,7,-842,0,-844],[28,-880,0,-884,0,-915,30,-914],[28,-880,30,-914,62,-903,61,-872],[61,-872,62,-903,90,-888,84,-864],[84,-864,90,-888,114,-869,125,-844],[125,-844,114,-869,135,-846],[-116,-825,-112,-833,-97,-831],[-97,-831,-112,-833,-115,-840,-84,-856],[-64,-830,-97,-831,-84,-856,-60,-864],[-36,-829,-64,-830,-60,-864,-16,-833],[-16,-833,-60,-864,-28,-872,-7,-842],[-7,-842,-28,-872,0,-876,0,-844],[0,-915,0,-884,-28,-880,-30,-914],[-62,-903,-30,-914,-28,-880,-61,-872],[-90,-888,-62,-903,-61,-872,-84,-864],[-114,-869,-90,-888,-84,-864,-125,-844],[-125,-844,-135,-846,-114,-869]]],["#97cbd9",[[292,-414,252,-412,206,-420,322,-421],[387,-447,322,-421,206,-420,366,-454],[316,-457,366,-454,206,-420,265,-450],[206,-420,228,-449,265,-450],[206,-420,205,-450,228,-449],[206,-420,181,-458,205,-450],[206,-420,95,-510,149,-474],[206,-420,149,-474,181,-458],[206,-420,162,-438,125,-464,102,-490],[206,-420,102,-490,95,-510],[-206,-420,-252,-412,-292,-414,-322,-421],[-206,-420,-322,-421,-387,-447,-366,-454],[-206,-420,-366,-454,-316,-457,-265,-450],[-206,-420,-265,-450,-228,-449],[-206,-420,-228,-449,-205,-450],[-206,-420,-205,-450,-181,-458],[-206,-420,-149,-474,-95,-510],[-206,-420,-181,-458,-149,-474],[-125,-464,-162,-438,-206,-420,-102,-490],[-206,-420,-95,-510,-102,-490]]],["#97cbd9",[[149,-474,95,-510,119,-500],[119,-500,95,-510,99,-532],[145,-554,139,-553,145,-570,157,-585],[152,-549,145,-554,157,-585,181,-558],[181,-558,157,-585,187,-575],[187,-575,157,-585,200,-586],[200,-586,157,-585,171,-600,198,-614],[200,-586,198,-614,229,-614,229,-589],[229,-589,229,-614,257,-607,252,-584],[252,-584,257,-607,289,-596,270,-576],[270,-576,289,-596,315,-582,281,-562],[281,-562,315,-582,330,-562,326,-551],[281,-562,326,-551,319,-548,281,-543],[281,-543,319,-548,310,-534,285,-534],[295,-531,285,-534,310,-534],[152,-549,181,-558,182,-545,154,-539],[163,-535,154,-539,182,-545,176,-535],[-149,-474,-119,-500,-95,-510],[-119,-500,-99,-532,-95,-510],[-145,-570,-139,-553,-145,-554,-157,-585],[-157,-585,-145,-554,-152,-549,-181,-558],[-181,-558,-187,-575,-157,-585],[-187,-575,-200,-586,-157,-585],[-171,-600,-157,-585,-200,-586,-198,-614],[-229,-614,-198,-614,-200,-586,-229,-589],[-257,-607,-229,-614,-229,-589,-252,-584],[-289,-596,-257,-607,-252,-584,-270,-576],[-315,-582,-289,-596,-270,-576,-281,-562],[-330,-562,-315,-582,-281,-562,-326,-551],[-319,-548,-326,-551,-281,-562,-281,-543],[-310,-534,-319,-548,-281,-543,-285,-534],[-295,-531,-310,-534,-285,-534],[-182,-545,-181,-558,-152,-549,-154,-539],[-182,-545,-154,-539,-163,-535,-176,-535]],1],["#f4f4f4",[[108,-574,101,-580,109,-584,145,-570],[145,-570,109,-584,157,-585],[157,-585,109,-584,135,-601,164,-612],[157,-585,164,-612,171,-600],[171,-600,164,-612,198,-614],[330,-562,315,-582,341,-569,365,-547],[330,-562,365,-547,332,-547,326,-551],[332,-534,332,-547,365,-547,361,-519],[328,-514,332,-534,361,-519,350,-502],[319,-499,328,-514,350,-502,329,-491],[310,-496,319,-499,329,-491,316,-489],[316,-489,308,-491,310,-496],[109,-556,108,-574,145,-570,139,-553],[109,-556,139,-553,135,-542,119,-530],[137,-526,119,-530,135,-542],[141,-506,119,-530,137,-526,144,-510],[232,-522,233,-509,220,-499,215,-533],[215,-533,220,-499,203,-499,202,-534],[191,-532,202,-534,203,-499,192,-502],[191,-532,192,-502,186,-511,184,-522],[-109,-584,-101,-580,-108,-574,-145,-570],[-145,-570,-157,-585,-109,-584],[-135,-601,-109,-584,-157,-585,-164,-612],[-157,-585,-171,-600,-164,-612],[-171,-600,-198,-614,-164,-612],[-341,-569,-315,-582,-330,-562,-365,-547],[-332,-547,-365,-547,-330,-562,-326,-551],[-365,-547,-332,-547,-332,-534,-361,-519],[-361,-519,-332,-534,-328,-514,-350,-502],[-350,-502,-328,-514,-319,-499,-329,-491],[-329,-491,-319,-499,-310,-496,-316,-489],[-316,-489,-310,-496,-308,-491],[-145,-570,-108,-574,-109,-556,-139,-553],[-135,-542,-139,-553,-109,-556,-119,-530],[-137,-526,-135,-542,-119,-530],[-137,-526,-119,-530,-141,-506,-144,-510],[-276,-503,-282,-516,-272,-526,-251,-529],[-261,-496,-276,-503,-251,-529,-238,-525],[-261,-496,-238,-525,-228,-518,-247,-493],[-235,-497,-247,-493,-228,-518,-225,-506]]]]},smirk:{file:"92198p25.dat",eyes:{x:2.41,y:-5.42,w:2.58,h:1.66},inks:[["#1b2a34",[[206,-420,284,-394,254,-395,222,-400],[206,-404,206,-420,222,-400],[-175,-492,-166,-491,-146,-470,-206,-420],[-309,-461,-261,-469,-249,-463,-341,-421],[-157,-417,-206,-420,-148,-465,-153,-418],[-94,-308,-72,-336,-66,-326,-87,-301],[-206,-420,-157,-417,-180,-405,-206,-398],[-372,-302,-379,-379,-308,-360,-346,-288],[-323,-411,-341,-421,-206,-420,-304,-403],[115,-475,109,-490,107,-501,125,-460],[140,-304,155,-356,178,-358,153,-288],[352,-359,367,-363,399,-293,378,-282],[450,-343,438,-324,417,-381,425,-383],[-31,-841,-21,-810,-49,-803,-57,-836],[-122,-772,-127,-753,-136,-753,-147,-756],[-358,-527,-359,-516,-393,-526,-374,-556],[-324,-510,-319,-517,-311,-505,-324,-502],[-103,-521,-92,-517,-90,-513,-114,-517],[-202,-544,-222,-482,-228,-492,-214,-549],[22,-849,49,-817,13,-815,0,-846],[-61,-299,-76,-289,-87,-301,-61,-312],[-217,-261,-234,-355,-206,-357,-205,-261],[-206,-398,-225,-396,-206,-420],[341,-497,337,-485,322,-496,342,-507],[391,-560,374,-539,364,-556,385,-568],[172,-495,182,-490,155,-476,149,-494],[251,-488,243,-499,292,-503,295,-496],[206,-420,209,-474,220,-466],[259,-354,255,-258,205,-262,206,-356],[206,-420,367,-422,344,-408,313,-397],[313,-397,344,-408,326,-401],[284,-394,206,-420,313,-397],[-185,-508,-206,-420,-202,-544,-187,-527],[-202,-544,-193,-537,-187,-527],[-137,-489,-146,-470,-162,-492,-152,-499],[-134,-510,-135,-499,-143,-512,-135,-517],[-135,-499,-137,-489,-152,-499,-143,-512],[-185,-508,-182,-499,-206,-420],[-182,-499,-175,-492,-206,-420],[-146,-470,-166,-491,-162,-492],[-206,-420,-341,-421,-249,-463,-235,-464],[-341,-421,-351,-427,-322,-468,-315,-463],[-390,-445,-362,-431,-382,-435,-387,-438],[-322,-468,-351,-427,-362,-431,-341,-482],[-222,-482,-206,-420,-225,-471],[-225,-471,-206,-420,-235,-464],[-309,-461,-341,-421,-315,-463],[-390,-445,-341,-482,-362,-431],[-267,-480,-261,-469,-309,-461,-290,-491],[-133,-480,-90,-513,-91,-497,-94,-483],[-91,-497,-90,-513,-89,-512],[-100,-470,-133,-480,-94,-483],[-133,-480,-100,-470,-107,-458,-140,-471],[-140,-471,-107,-458,-117,-447,-148,-465],[-148,-465,-117,-447,-128,-436,-153,-418],[-146,-470,-148,-465,-206,-420],[-122,-363,-94,-308,-106,-294,-137,-363],[-137,-363,-106,-294,-120,-282,-132,-276],[-137,-363,-132,-276,-147,-270,-206,-357],[-206,-357,-147,-270,-166,-265,-189,-262],[-205,-261,-206,-357,-189,-262],[-94,-308,-122,-363,-108,-360,-93,-354],[-94,-308,-93,-354,-81,-346,-72,-336],[-319,-277,-346,-288,-308,-360,-286,-356],[-258,-355,-319,-277,-286,-356],[-379,-379,-372,-302,-392,-320,-406,-341],[-379,-379,-406,-341,-410,-355,-391,-380],[-391,-380,-410,-355,-411,-365,-400,-379],[-400,-379,-411,-365,-407,-375],[-206,-420,-225,-396,-263,-395,-278,-397],[-206,-420,-278,-397,-304,-403],[206,-420,174,-418,149,-435,136,-447],[206,-420,136,-447,125,-460,107,-501],[206,-356,205,-262,181,-268,168,-275],[206,-356,168,-275,153,-288,178,-358],[106,-306,140,-304,127,-287,106,-298],[109,-284,127,-287,122,-282,115,-280],[109,-284,106,-298,127,-287],[140,-304,106,-306,114,-325,125,-339],[140,-304,125,-339,139,-350,155,-356],[206,-404,196,-407,206,-420],[174,-418,206,-420,196,-407],[328,-266,259,-354,323,-354,356,-273],[352,-359,378,-282,356,-273,323,-354],[367,-363,417,-381,414,-305,399,-293],[418,-307,414,-305,417,-381,438,-324],[454,-363,425,-383,441,-380,451,-372],[450,-343,425,-383,454,-363],[-49,-803,-132,-801,-127,-806,-106,-819],[-49,-803,-106,-819,-82,-829,-57,-836],[-21,-810,-31,-841,0,-846,0,-813],[-132,-801,-49,-803,-88,-790],[-122,-772,-146,-789,-132,-801,-88,-790],[-168,-782,-168,-787,-160,-793,-151,-789],[-147,-756,-151,-789,-146,-789,-122,-772],[-122,-772,-114,-763,-118,-756,-127,-753],[-168,-782,-151,-789,-147,-756],[-341,-482,-390,-445,-384,-462,-350,-494],[-409,-475,-384,-462,-402,-465,-406,-468],[-384,-462,-409,-475,-409,-486,-403,-505],[-357,-508,-403,-505,-393,-526,-359,-516],[-374,-556,-366,-566,-354,-537,-358,-527],[-366,-566,-359,-572,-341,-561,-354,-537],[-359,-572,-351,-573,-345,-569,-341,-561],[-345,-569,-343,-567,-341,-561],[-350,-494,-384,-462,-403,-505,-357,-508],[-323,-496,-324,-502,-311,-505],[-324,-510,-322,-519,-319,-517],[-90,-513,-133,-480,-129,-485],[-122,-496,-114,-517,-90,-513],[-122,-496,-90,-513,-129,-485],[-282,-492,-264,-490,-267,-480,-290,-491],[-295,-492,-309,-461,-321,-488,-304,-496],[-304,-496,-321,-488,-323,-496,-311,-505],[-275,-500,-254,-498,-264,-490,-282,-492],[-290,-491,-309,-461,-295,-492],[-254,-498,-275,-500,-269,-525,-240,-498],[-240,-498,-269,-525,-264,-535,-254,-543],[-240,-498,-254,-543,-242,-548,-228,-550],[-240,-498,-228,-550,-214,-549,-228,-492],[-222,-482,-202,-544,-206,-420],[13,-815,0,-813,0,-846],[49,-817,22,-849,49,-850,77,-849],[85,-816,77,-849,104,-846,121,-815],[121,-815,104,-846,130,-841,156,-833],[157,-816,156,-833,162,-830,164,-819],[162,-830,166,-825,164,-819],[156,-833,157,-816,121,-815],[85,-816,49,-817,77,-849],[-63,-320,-87,-301,-66,-326],[-87,-301,-63,-320,-61,-312],[-63,-294,-76,-289,-61,-299],[-76,-289,-63,-294,-68,-287,-71,-286],[-234,-355,-217,-261,-249,-263,-258,-355],[-249,-263,-283,-268,-258,-355],[-258,-355,-283,-268,-319,-277],[289,-521,250,-550,261,-548,273,-543],[273,-543,283,-536,289,-521],[322,-496,335,-514,342,-507],[335,-514,340,-518,342,-507],[401,-436,353,-473,356,-475,407,-457],[356,-475,369,-488,406,-461,407,-457],[411,-446,410,-441,408,-438,401,-436],[407,-457,411,-446,401,-436],[423,-470,419,-464,406,-461,424,-481],[406,-461,369,-488,377,-502,422,-494],[377,-502,380,-516,412,-524,422,-494],[422,-494,424,-481,406,-461],[412,-524,380,-516,379,-523],[374,-539,391,-560,412,-524,379,-523],[364,-556,368,-570,378,-572,385,-568],[363,-563,368,-570,364,-556],[155,-476,206,-420,107,-501,150,-481],[107,-501,105,-508,132,-516,141,-494],[105,-508,105,-514,107,-517,120,-522],[120,-522,127,-521,132,-516,105,-508],[202,-522,206,-420,200,-506],[200,-506,206,-420,195,-496],[150,-481,107,-501,141,-494],[149,-494,148,-512,161,-504,172,-495],[206,-420,189,-491,195,-496],[150,-524,161,-504,148,-512],[189,-491,206,-420,155,-476,182,-490],[214,-498,206,-486,202,-522],[228,-502,214,-498,202,-522,211,-536],[228,-502,211,-536,221,-544,234,-548],[243,-499,234,-548,250,-550,289,-521],[292,-503,243,-499,289,-521],[243,-499,228,-502,234,-548],[248,-475,251,-488,295,-496,301,-491],[325,-457,236,-467,248,-475,301,-491],[301,-491,308,-490,325,-457],[318,-493,322,-496,337,-485,325,-457],[318,-493,325,-457,308,-490],[376,-427,335,-461,353,-473,401,-436],[367,-422,325,-457,335,-461,376,-427],[325,-457,367,-422,206,-420,236,-467],[206,-420,220,-466,236,-467],[202,-522,206,-486,206,-420],[206,-486,209,-474,206,-420],[259,-354,328,-266,297,-261,255,-258],[-168,-782,-147,-756,-158,-763,-164,-770]]],["#f4f4f4",[[-328,-593,-297,-574,-308,-562,-341,-579],[-140,-539,-146,-553,-113,-557,-106,-540],[-249,-463,-254,-498,-240,-498,-235,-464],[-321,-488,-322,-468,-341,-482,-323,-496],[279,-594,259,-597,273,-625,294,-623],[132,-516,150,-524,148,-512,141,-494],[214,-498,220,-466,209,-474,206,-486],[337,-485,353,-473,335,-461,325,-457],[200,-586,152,-585,162,-594,176,-604],[176,-604,198,-615,200,-586],[-323,-496,-341,-482,-350,-494,-324,-502],[-324,-502,-350,-494,-357,-508,-324,-510],[-324,-510,-357,-508,-359,-516,-322,-519],[-322,-519,-359,-516,-358,-527,-354,-537],[-354,-537,-341,-561,-320,-534,-322,-519],[-343,-567,-345,-569,-341,-579,-308,-562],[-341,-561,-343,-567,-308,-562,-315,-548],[-320,-534,-341,-561,-315,-548],[-297,-574,-328,-593,-313,-606,-283,-584],[-283,-584,-313,-606,-294,-616,-267,-591],[-267,-591,-294,-616,-272,-622,-249,-596],[-249,-596,-272,-622,-249,-625,-230,-598],[-230,-598,-249,-625,-226,-626,-211,-596],[-211,-596,-226,-626,-204,-624,-197,-622],[-200,-594,-211,-596,-197,-622],[-133,-480,-146,-470,-137,-489,-129,-485],[-137,-489,-135,-499,-122,-496,-129,-485],[-106,-540,-103,-521,-114,-517,-136,-524],[-134,-510,-114,-517,-122,-496,-135,-499],[-140,-539,-106,-540,-136,-524],[-155,-566,-134,-585,-123,-573,-146,-553],[-146,-553,-123,-573,-113,-557],[-180,-586,-134,-585,-167,-576],[-167,-576,-134,-585,-155,-566],[-134,-510,-135,-517,-114,-517],[-135,-517,-136,-524,-114,-517],[-228,-492,-222,-482,-225,-471,-235,-464],[-235,-464,-240,-498,-228,-492],[-254,-498,-249,-463,-261,-469,-264,-490],[-261,-469,-267,-480,-264,-490],[-321,-488,-309,-461,-315,-463,-322,-468],[356,-475,353,-473,337,-485,341,-497],[380,-516,342,-507,340,-518,379,-523],[340,-518,338,-533,374,-539,379,-523],[341,-497,342,-507,369,-488,356,-475],[342,-507,380,-516,377,-502,369,-488],[364,-556,374,-539,338,-533,332,-549],[359,-584,368,-570,363,-563,323,-563],[363,-563,364,-556,332,-549,323,-563],[346,-597,359,-584,323,-563,311,-575],[296,-586,313,-617,331,-608,311,-575],[311,-575,331,-608,346,-597],[294,-623,313,-617,296,-586,279,-594],[230,-624,251,-625,238,-597,218,-593],[251,-625,273,-625,259,-597,238,-597],[218,-593,198,-615,210,-620,230,-624],[218,-593,200,-586,198,-615],[152,-585,200,-586,185,-578],[152,-585,185,-578,172,-567],[161,-555,137,-569,152,-585,172,-567],[153,-540,122,-538,128,-554,161,-555],[128,-554,137,-569,161,-555],[127,-521,120,-522,122,-538,150,-524],[149,-494,150,-481,141,-494,148,-512],[127,-521,150,-524,132,-516],[155,-476,150,-481,149,-494],[122,-538,153,-540,150,-524],[220,-466,214,-498,228,-502,236,-467],[236,-467,228,-502,243,-499,248,-475],[248,-475,243,-499,251,-488],[-200,-594,-197,-622,-184,-618,-167,-610],[-167,-610,-150,-599,-180,-586,-200,-594],[-180,-586,-150,-599,-134,-585]]],["#5f3109",[[332,-549,289,-521,283,-536,323,-563],[200,-586,221,-544,211,-536],[-211,-596,-200,-594,-200,-586,-230,-598],[-167,-576,-193,-537,-202,-544,-180,-586],[-264,-535,-311,-505,-254,-543],[318,-493,295,-496,292,-503,322,-496],[250,-550,200,-586,218,-593,238,-597],[250,-550,238,-597,259,-597,261,-548],[261,-548,259,-597,279,-594,296,-586],[273,-543,296,-586,311,-575,283,-536],[311,-575,323,-563,283,-536],[289,-521,332,-549,338,-533,335,-514],[338,-533,340,-518,335,-514],[335,-514,322,-496,289,-521],[261,-548,296,-586,273,-543],[250,-550,234,-548,200,-586],[202,-522,200,-586,211,-536],[234,-548,221,-544,200,-586],[-267,-591,-200,-586,-311,-505,-283,-584],[-311,-505,-319,-517,-320,-534,-315,-548],[-320,-534,-319,-517,-322,-519],[-311,-505,-315,-548,-308,-562,-297,-574],[-311,-505,-297,-574,-283,-584],[-200,-586,-267,-591,-249,-596,-230,-598],[-180,-586,-202,-544,-200,-586],[-193,-537,-167,-576,-155,-566,-146,-553],[-187,-527,-193,-537,-146,-553,-140,-539],[-140,-539,-136,-524,-143,-512,-187,-527],[-135,-517,-143,-512,-136,-524],[-185,-508,-143,-512,-152,-499,-162,-492],[-182,-499,-162,-492,-166,-491,-175,-492],[-182,-499,-185,-508,-162,-492],[-185,-508,-187,-527,-143,-512],[-214,-549,-200,-586,-202,-544],[-228,-550,-200,-586,-214,-549],[-275,-500,-295,-492,-304,-496,-311,-505],[-275,-500,-282,-492,-290,-491,-295,-492],[-275,-500,-311,-505,-269,-525],[-228,-550,-242,-548,-200,-586],[-242,-548,-254,-543,-200,-586],[-269,-525,-311,-505,-264,-535],[-200,-586,-254,-543,-311,-505],[185,-578,200,-586,202,-522,172,-567],[161,-504,202,-522,200,-506,172,-495],[172,-495,200,-506,195,-496,182,-490],[195,-496,189,-491,182,-490],[202,-522,161,-504,150,-524,153,-540],[202,-522,153,-540,161,-555,172,-567],[289,-521,322,-496,292,-503],[295,-496,318,-493,308,-490,301,-491],[-200,-594,-180,-586,-200,-586]],1]]}};var rs={head:{cx:0,cz:1.15,y0:-10.6,y1:1.6,r:5.25,W:2048,H:1024},torso:{cx:0,cz:-.8,y0:-8.2,y1:12.5,r:3.6,W:1024,H:1024,handX:7.2,handY:-3.72},hips:{cx:0,cz:-.8,y0:0,y1:27,r:4.2,W:1024,H:1024,legX:2.25,legZ:-2.2,legR:1.9},skirt:{cx:0,cz:0,y0:0,y1:32.4,r:9,W:2048,H:1024}},Xu=i=>new Ft(i);function Xs(i,t,e){return"#"+Xu(i).lerp(Xu(t),e).getHexString()}var Yt=(i,t)=>Xs(i,"#0b0716",t),ge=(i,t)=>Xs(i,"#ffffff",t);function Yu(i){let t=i>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}function Zu(i){let t=document.createElement("canvas");return t.width=i.W,t.height=i.H,t}var el=(i,t)=>t.width===i.W?i:{...i,W:t.width,H:t.height};function fn(i,t,e=t.r){let n=t.W/(2*Math.PI*e),s=t.H/(t.y1-t.y0);return i.setTransform(n,0,0,-s,t.W/2,t.y1*s),{sx:n,sy:s,px:r=>t.W/2+r*n,py:r=>(t.y1-r)*s}}var In=(i,t,e,n,s)=>{i.save(),i.setTransform(1,0,0,1,0,0),i.fillStyle=s;let r=t.H/(t.y1-t.y0);i.fillRect(0,(t.y1-n)*r,t.W,(n-e)*r),i.restore()},tl=(i,t,e)=>{let n=i.H/(i.y1-i.y0);return[0,Math.round((i.y1-e)*n),i.W,Math.round((e-t)*n)]};function $u(i,[t,e,n,s],r,a=3,o=7){let c=Yu(a);i.save(),i.setTransform(1,0,0,1,0,0),i.beginPath(),i.rect(t,e,n,s),i.clip(),i.fillStyle=Yt(r,.08),i.fillRect(t,e,n,s);let l=ge(r,.17),h=r,u=Yt(r,.22);for(let d=0,f=e;f<e+s;d++,f+=o)for(let _=0,S=t;S<t+n;_++,S+=o){let m=(_+d)%2===0,p=c();i.globalAlpha=.45+p*.3,i.fillStyle=p<.5?h:p<.88?l:u,m?i.fillRect(S+.5,f+o*.22,o-1,o*.56):i.fillRect(S+o*.22,f+.5,o*.56,o-1)}for(let d=0,f=n*s/900;d<f;d++)i.globalAlpha=.2+c()*.2,i.fillStyle=c()<.5?Xs(r,"#f4c6ea",.5):c()<.5?"#2a1838":Xs(r,"#b8d4ff",.4),i.fillRect(t+c()*n,e+c()*s,2.5,2.5);i.globalAlpha=1,i.restore()}function em(i,[t,e,n,s],r,a,o=120){i.save(),i.setTransform(1,0,0,1,0,0),i.beginPath(),i.rect(t,e,n,s),i.clip(),i.fillStyle=r,i.fillRect(t,e,n,s);for(let[c,l,h,u]of a){i.globalAlpha=u,i.fillStyle=h;for(let d=t+c;d<t+n+o;d+=o)i.fillRect(d,e,l,s);for(let d=e+c;d<e+s+o;d+=o)i.fillRect(t,d,n,l)}i.globalAlpha=.08,i.strokeStyle="#fff",i.lineWidth=1;for(let c=-s;c<n;c+=5)i.beginPath(),i.moveTo(t+c,e+s),i.lineTo(t+c+s,e),i.stroke();i.restore()}function nm(i,[t,e,n,s],r,a=26){i.save(),i.setTransform(1,0,0,1,0,0),i.fillStyle=r,i.fillRect(t,e,n,s);let o=n/a;for(let c=0;c<a;c++){let l=i.createLinearGradient(t+c*o,0,t+(c+1)*o,0);l.addColorStop(0,Yt(r,.28)),l.addColorStop(.5,ge(r,.1)),l.addColorStop(1,Yt(r,.28)),i.fillStyle=l,i.globalAlpha=.55,i.fillRect(t+c*o,e,o,s)}i.restore()}function Ni(i,t,[e,n,s,r],a,o,c){let l=Yu(c);for(let h=0;h<o;h++)a(e+l()*(n-e),s+l()*(r-s),l)}function Ln(i,t,e,n,s,r){i.save(),i.translate(t,e),i.strokeStyle=s,i.lineWidth=r,i.lineCap="round";for(let a=0;a<6;a++)i.rotate(Math.PI/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,n),i.moveTo(0,n*.55),i.lineTo(n*.28,n*.8),i.moveTo(0,n*.55),i.lineTo(-n*.28,n*.8),i.stroke();i.restore()}function Ju(i,t,e,n,s="#b22222"){i.save(),i.translate(t,e),i.fillStyle="#2f6b2a";for(let r of[-1,1])i.beginPath(),i.ellipse(r*n*.95,-n*.55,n*.62,n*.3,r*-.5,0,7),i.fill();i.fillStyle=Yt(s,.25),i.beginPath(),i.arc(0,0,n,0,7),i.fill(),i.fillStyle=s;for(let r=0;r<5;r++){let a=r*1.2566;i.beginPath(),i.arc(Math.cos(a)*n*.38,Math.sin(a)*n*.38,n*.55,0,7),i.fill()}i.strokeStyle=Yt(s,.45),i.lineWidth=n*.12,i.lineCap="round",i.beginPath(),i.arc(0,0,n*.52,.3,4.6),i.stroke(),i.beginPath(),i.arc(n*.06,n*.04,n*.25,2.2,7.2),i.stroke(),i.fillStyle=ge(s,.35),i.beginPath(),i.arc(-n*.3,n*.35,n*.14,0,7),i.fill(),i.restore()}function nl(i,t,e,n,s,r=0){i.save(),i.translate(t,e),i.rotate(r),i.fillStyle=s,i.beginPath();for(let a=0;a<10;a++){let o=a*Math.PI/5,c=a%2?n*.45:n;i.lineTo(Math.sin(o)*c,Math.cos(o)*c)}i.closePath(),i.fill(),i.restore()}var qu=i=>{let t=parseInt(i.slice(1),16);return .3*(t>>16)+.59*(t>>8&255)+.11*(t&255)},Ic=new Map,im=i=>(Ic.has(i)||Ic.set(i,[...(Zr[i]||Zr.happy).inks].sort((t,e)=>(e[2]===2)-(t[2]===2)||qu(e[0])-qu(t[0]))),Ic.get(i)),Ku=i=>{let t=(Zr[i]||Zr.happy).eyes,e=Math.max((t.w/2+.22)/1.5,(t.h/2+.16)/1.08);return{x:t.x,y:t.y-.1*e,s:e}};function ju(i,{skin:t,face:e="happy",eyes:n=null}){let s=el(rs.head,i),r=i.getContext("2d");r.setTransform(1,0,0,1,0,0),r.fillStyle=t,r.fillRect(0,0,s.W,s.H);let a=fn(r,s);r.lineJoin="round",r.lineWidth=1/a.sx;for(let[o,c,l]of im(e)){r.beginPath();for(let h of c){r.moveTo(h[0]/100,h[1]/100);for(let u=2;u<h.length;u+=2)r.lineTo(h[u]/100,h[u+1]/100);r.closePath()}r.fillStyle=r.strokeStyle=l===1&&n?n:o,r.fill(),r.stroke()}}var Qu=new Set(["icegown"]);function sm(i,t,e){In(i,t,7.15,t.y1,e)}function Lc(i,t){let e=el(rs.torso,i),n=i.getContext("2d"),s=fn(n,e),r=t.color,a=t.skin;n.setTransform(1,0,0,1,0,0);let o=[0,0,e.W,e.H],c=(l,h)=>{n.fillStyle=a,n.beginPath(),n.moveTo(-l,7.6),n.quadraticCurveTo(-l*.8,h,0,h),n.quadraticCurveTo(l*.8,h,l,7.6),n.closePath(),n.fill()};switch(t.kind){case"jacket":{$u(n,o,r,11),fn(n,e),n.fillStyle=t.inner||"#1b1b1b",n.beginPath(),n.moveTo(-2.15,7.4),n.lineTo(2.15,7.4),n.lineTo(0,.9),n.closePath(),n.fill(),c(1.55,6.15);for(let l of[-1,1])n.fillStyle="rgba(40,10,60,.16)",n.beginPath(),n.moveTo(2.15*l,7.4),n.lineTo(3.05*l,6.9),n.lineTo(1.95*l,4.3),n.lineTo(2.55*l,3.9),n.lineTo(.08*l,.85),n.closePath(),n.fill(),n.strokeStyle=Yt(r,.62),n.lineWidth=.16,n.stroke(),n.strokeStyle=Yt(r,.45),n.lineWidth=.14,n.beginPath(),n.moveTo(2.6*l,-.7),n.lineTo(4.1*l,-.55),n.stroke();for(let l of[.35,-1.55])n.fillStyle=Yt(r,.62),n.beginPath(),n.arc(.42,l,.3,0,7),n.fill(),n.fillStyle=ge(r,.2),n.beginPath(),n.arc(.37,l+.08,.1,0,7),n.fill();n.strokeStyle=Yt(r,.5),n.lineWidth=.12,n.beginPath(),n.moveTo(.06,.85),n.lineTo(.06,-3.05),n.stroke(),In(n,e,-3.75,-3.05,Yt(r,.25));break}case"blouse":{n.fillStyle=r,n.fillRect(...o),fn(n,e),n.strokeStyle="rgba(120,120,140,.28)",n.lineWidth=.1;for(let h of[-1,1])for(let u of[0,1,2])n.beginPath(),n.moveTo((2.6+u*.9)*h,4.6-u),n.quadraticCurveTo((3+u)*h,1.8,(2.4+u*.8)*h,-1.6),n.stroke();c(1.2,6.55);for(let h of[-1,1])n.fillStyle=ge(r,.2),n.beginPath(),n.moveTo(.15*h,6.55),n.lineTo(1.9*h,7.35),n.lineTo(1.35*h,4.85),n.closePath(),n.fill(),n.strokeStyle="rgba(90,90,110,.55)",n.lineWidth=.12,n.stroke();let l=t.accent||"#8e1f2f";for(let[h,u,d]of[[-.2,.2,3.6],[.22,-.16,3.1]]){n.save(),n.translate(h,5.55),n.rotate(u),n.fillStyle=l,n.beginPath(),n.moveTo(-.48,0),n.lineTo(.48,0),n.lineTo(.58,-d),n.lineTo(-.58,-d),n.closePath(),n.fill(),n.strokeStyle=Yt(l,.4),n.lineWidth=.08,n.stroke(),n.strokeStyle=l,n.lineWidth=.07;for(let f=-.44;f<=.45;f+=.14)n.beginPath(),n.moveTo(f,-d),n.lineTo(f*1.05,-d-.38),n.stroke();n.restore()}n.fillStyle=l,n.beginPath(),n.ellipse(0,5.95,.62,.52,0,0,7),n.fill(),n.strokeStyle=Yt(l,.45),n.lineWidth=.1,n.stroke(),n.strokeStyle=ge(l,.2),n.lineWidth=.07,n.beginPath(),n.moveTo(-.3,6.2),n.quadraticCurveTo(0,5.8,.3,6.15),n.stroke(),In(n,e,-3.75,-3.2,Yt(r,.08)),t.bracelet&&(n.fillStyle="#b9bec5",n.fillRect(-12,-3.05,11.2,.42),n.fillStyle="#eef1f4",n.fillRect(-12,-2.8,11.2,.1));break}case"snow":{let l=n.createLinearGradient(0,0,0,e.H);l.addColorStop(0,ge(r,.45)),l.addColorStop(.55,r),l.addColorStop(1,Yt(r,.18)),n.fillStyle=l,n.fillRect(...o),fn(n,e),n.fillStyle=a,n.beginPath(),n.moveTo(-3.4,7.6),n.lineTo(-3.1,5.2),n.quadraticCurveTo(-1.6,3.4,0,4.6),n.quadraticCurveTo(1.6,3.4,3.1,5.2),n.lineTo(3.4,7.6),n.closePath(),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=.22,n.beginPath(),n.moveTo(-3.1,5.2),n.quadraticCurveTo(-1.6,3.4,0,4.6),n.quadraticCurveTo(1.6,3.4,3.1,5.2),n.stroke(),Ln(n,0,2.1,.9,"#ffffff",.16),Ni(n,e,[-12,12,-8,3.5],(h,u,d)=>{Math.abs(h)<1.2&&u>1||Ln(n,h,u,.25+d()*.3,"rgba(255,255,255,.85)",.07)},46,5),Ni(n,e,[-12,12,-8,5],(h,u)=>{n.fillStyle="#fff",n.beginPath(),n.arc(h,u,.07,0,7),n.fill()},120,6);break}case"icegown":{let l=Xs(a,"#bfe0f4",.45),h=Xs(r,"#ffffff",.2),u=_=>Ni(n,e,[-12,12,-8,7],(S,m,p)=>{n.fillStyle=`rgba(255,255,255,${.45+p()*.5})`,n.beginPath(),n.arc(S,m,.05+p()*.07,0,7),n.fill()},_,31);if(t.arms){n.fillStyle=h,n.fillRect(...o),fn(n,e),u(240),In(n,e,-3.75,-3.3,ge(r,.5));break}n.fillStyle=Yt(r,.1),n.fillRect(...o),fn(n,e),u(120),n.fillStyle=r,n.fillRect(-3.6,-2.6,7.2,2.4),n.fillStyle=h,n.fillRect(-12,4.6,8.7,3.2),n.fillRect(3.3,4.6,8.7,3.2),n.fillStyle=l,n.fillRect(-3,4,6,3.7);let d=()=>{n.beginPath(),n.moveTo(-3.35,5.25),n.quadraticCurveTo(-1.7,5.75,-.05,4.4),n.quadraticCurveTo(1.7,5.75,3.35,5.25),n.lineTo(3.35,-.3),n.lineTo(0,-1.25),n.lineTo(-3.35,-.3),n.closePath()},f=n.createLinearGradient(0,5.5,0,-1.3);f.addColorStop(0,ge(r,.08)),f.addColorStop(1,Yt(r,.14)),n.fillStyle=f,d(),n.fill(),n.save(),d(),n.clip(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=.05;for(let _=-8;_<=8;_++)n.beginPath(),n.moveTo(_*.8-4,-1.5),n.lineTo(_*.8+4,6),n.stroke(),n.beginPath(),n.moveTo(_*.8+4,-1.5),n.lineTo(_*.8-4,6),n.stroke();for(let _=0;_<9;_++)for(let S=-6;S<=6;S++){let m=S*.8+_%2*.4,p=-1.2+_*.74;Math.hypot(m,p-2)<1.4||(n.fillStyle="rgba(255,255,255,.9)",n.beginPath(),n.moveTo(m,p-.2),n.lineTo(m+.13,p),n.lineTo(m,p+.2),n.lineTo(m-.13,p),n.closePath(),n.fill())}Ln(n,0,2,1.05,"#ffffff",.14),Ln(n,0,2,.45,"#ffffff",.08),n.restore(),n.strokeStyle=Yt(r,.35),n.lineWidth=.1,d(),n.stroke(),n.strokeStyle="#ffffff",n.lineWidth=.13,n.beginPath(),n.moveTo(-3.35,5.25),n.quadraticCurveTo(-1.7,5.75,-.05,4.4),n.quadraticCurveTo(1.7,5.75,3.35,5.25),n.stroke();break}case"golden":{let l=t.accent||"#f5d36c";n.fillStyle=l,n.fillRect(...o),fn(n,e),n.strokeStyle=Yt(l,.12),n.lineWidth=.08;for(let h of[-1,1])for(let u of[-1.2,-2.4])n.beginPath(),n.moveTo(h*4.4,u),n.quadraticCurveTo(h*5.65,u-.25,h*6.9,u),n.stroke();n.fillStyle=a,n.fillRect(-4.3,5,8.6,3),n.fillRect(-12,6.1,24,2);for(let h of[-1,1])n.fillStyle=ge(r,.12),n.beginPath(),n.moveTo(h*1.2,5.25),n.quadraticCurveTo(h*3.6,5.85,h*6.9,5.6),n.lineTo(h*7,4.2),n.quadraticCurveTo(h*3.8,4.4,h*1.1,4.1),n.closePath(),n.fill(),n.strokeStyle=Yt(r,.28),n.lineWidth=.09,n.stroke(),n.strokeStyle=Yt(r,.18),n.lineWidth=.07,n.beginPath(),n.moveTo(h*2.2,4.9),n.quadraticCurveTo(h*4.2,5.1,h*6.4,4.95),n.stroke();n.fillStyle=r,n.beginPath(),n.moveTo(-3.4,4.6),n.quadraticCurveTo(0,4,3.4,4.6),n.lineTo(3.4,-.2),n.lineTo(0,-1.2),n.lineTo(-3.4,-.2),n.closePath(),n.fill(),n.strokeStyle=Yt(r,.22),n.lineWidth=.08;for(let h of[-1.5,1.5])n.beginPath(),n.moveTo(h,4.3),n.quadraticCurveTo(h*.8,1.8,h*.5,-.7),n.stroke();n.strokeStyle=ge(r,.35),n.lineWidth=.1,n.globalAlpha=.7,n.beginPath(),n.moveTo(-2.4,3.6),n.quadraticCurveTo(-2.6,1.6,-2,.1),n.stroke(),n.globalAlpha=1,Ju(n,0,4.25,.62);break}case"stars":{let l=n.createLinearGradient(0,0,0,e.H);l.addColorStop(0,ge(r,.12)),l.addColorStop(1,Yt(r,.3)),n.fillStyle=l,n.fillRect(...o),fn(n,e),c(1.4,6),n.strokeStyle=t.accent||"#ffc93f",n.lineWidth=.2,n.beginPath(),n.moveTo(-1.4,7.6),n.quadraticCurveTo(-1.12,6,0,6),n.quadraticCurveTo(1.12,6,1.4,7.6),n.stroke(),n.fillStyle=t.accent||"#ffc93f",n.beginPath(),n.arc(-.2,2.6,1.15,0,7),n.fill(),n.fillStyle=l,n.beginPath(),n.arc(.25,2.85,.98,0,7),n.fill(),Ni(n,e,[-12,12,-8,5.2],(h,u,d)=>{Math.hypot(h,u-2.6)<1.6||nl(n,h,u,.18+d()*.25,d()<.7?t.accent||"#ffc93f":"#fff4c8",d()*3)},40,4),In(n,e,-3.75,-3.1,t.accent||"#ffc93f");break}case"stripes":{n.fillStyle=ge(r,.9),n.fillRect(...o);let[,l,,h]=tl(e,-8.2,7.2);for(let u=l;u<l+h;u+=34)n.fillStyle=r,n.fillRect(0,u,e.W,17);fn(n,e),c(1.3,6.3),n.strokeStyle=r,n.lineWidth=.3,n.beginPath(),n.moveTo(-1.3,7.6),n.quadraticCurveTo(-1.04,6.3,0,6.3),n.quadraticCurveTo(1.04,6.3,1.3,7.6),n.stroke(),n.fillStyle=t.accent||"#e8456b",n.beginPath(),n.moveTo(0,1.2),n.bezierCurveTo(-1.9,2.4,-1.1,4.1,0,3.2),n.bezierCurveTo(1.1,4.1,1.9,2.4,0,1.2),n.fill();break}case"hoodie":{n.fillStyle=r,n.fillRect(...o),fn(n,e),c(1.25,6.4),n.strokeStyle=Yt(r,.25),n.lineWidth=.35,n.beginPath(),n.moveTo(-1.25,7.6),n.quadraticCurveTo(-1,6.4,0,6.4),n.quadraticCurveTo(1,6.4,1.25,7.6),n.stroke(),Ln(n,0,2.3,1.5,t.accent||"#ffffff",.3),n.strokeStyle=Yt(r,.2),n.lineWidth=.14;for(let l of[-1.3,-1.7])n.beginPath(),n.moveTo(-12,l),n.lineTo(12,l),n.stroke();In(n,e,-3.75,-3,Yt(r,.2));break}}sm(n,e,a)}function td(i,t,e){let n=el(rs.hips,i),s=i.getContext("2d");s.setTransform(1,0,0,1,0,0);let r=t.color,a=tl(n,e-.05,n.y1),o=tl(n,0,e);switch(t.kind){case"tweed":$u(s,a,r,21);break;case"plaid":em(s,a,r,[[0,30,Yt(r,.45),.55],[44,8,"#e9c46a",.5],[80,4,"#111",.45]],110);break;case"snow":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,r),u.addColorStop(1,ge(r,.55)),s.fillStyle=u,s.fillRect(...a);break}case"stars":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,Yt(r,.25)),u.addColorStop(1,r),s.fillStyle=u,s.fillRect(...a);break}case"ice":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,Yt(r,.1)),u.addColorStop(.55,r),u.addColorStop(1,ge(r,.16)),s.fillStyle=u,s.fillRect(...a);break}default:s.fillStyle=r,s.fillRect(...a)}let c={...n,r:n.legR};t.legs==="ribbed"?nm(s,o,t.legsC,30):(s.fillStyle=t.legsC,s.fillRect(...o));let l=tl(n,0,t.shoeTop);s.fillStyle=t.shoes,s.fillRect(...l);let h=s.createLinearGradient(0,l[1],0,l[1]+l[3]);if(h.addColorStop(0,"rgba(255,255,255,.14)"),h.addColorStop(.3,"rgba(255,255,255,0)"),s.fillStyle=h,s.fillRect(...l),In(s,n,0,.55,Yt(t.shoes,.45)),fn(s,c),t.boots){In(s,n,t.shoeTop-.45,t.shoeTop,ge(t.shoes,.18)),s.strokeStyle=ge(t.shoes,.55),s.lineWidth=.13,s.lineCap="round";for(let u=t.shoeTop-.8;u>3.6;u-=.62)s.beginPath(),s.moveTo(-.55,u),s.lineTo(.55,u-.45),s.moveTo(.55,u),s.lineTo(-.55,u-.45),s.stroke();s.fillStyle=ge(t.shoes,.65);for(let u=t.shoeTop-.8;u>3.6;u-=.62)for(let d of[-1,1])s.beginPath(),s.arc(.62*d,u,.1,0,7),s.fill()}else if(t.bow){s.fillStyle=t.bow;for(let u of[-1,1])s.beginPath(),s.ellipse(.35*u,3.25,.4,.25,0,0,7),s.fill();s.beginPath(),s.arc(0,3.25,.18,0,7),s.fill()}if(fn(s,n),t.kind==="tweed"&&t.panel&&(s.strokeStyle=Yt(r,.45),s.lineWidth=.14,s.beginPath(),s.moveTo(-4.3,21.1),s.lineTo(4.3,21.1),s.moveTo(-1.05,21.1),s.lineTo(-1.05,e),s.moveTo(1.05,21.1),s.lineTo(1.05,e),s.stroke(),s.setLineDash([.2,.18]),s.strokeStyle=ge(r,.4),s.lineWidth=.07,s.beginPath(),s.moveTo(-4.3,21.35),s.lineTo(4.3,21.35),s.moveTo(-.8,21.1),s.lineTo(-.8,e+.1),s.moveTo(.8,21.1),s.lineTo(.8,e+.1),s.stroke(),s.setLineDash([])),t.kind==="snow"&&Ni(s,n,[-14,14,e,e+3.5],(u,d,f)=>Ln(s,u,d,.3+f()*.35,"#ffffff",.08),30,8),t.kind==="ice"){let u=()=>{s.beginPath(),s.moveTo(-1.1,23.4),s.quadraticCurveTo(-1.6,14,-2.8,e),s.lineTo(2.8,e),s.quadraticCurveTo(1.6,14,1.1,23.4),s.closePath()};s.fillStyle=ge(r,.22),u(),s.fill(),s.strokeStyle=Yt(r,.3),s.lineWidth=.1,u(),s.stroke(),Ni(s,n,[-14,14,e,20],(d,f,_)=>{_()>1.15-(20-f)/14||Ln(s,d,f,.3+_()*.6*(1-(f-e)/16),"#ffffff",.085)},80,9),Ni(s,n,[-14,14,e,24],(d,f,_)=>{s.fillStyle=`rgba(255,255,255,${.5+_()*.5})`,s.beginPath(),s.arc(d,f,.05+_()*.05,0,7),s.fill()},180,10),In(s,n,23.4,n.y1,Yt(r,.12))}t.kind==="stars"&&Ni(s,n,[-14,14,e,22],(u,d,f)=>nl(s,u,d,.2+f()*.25,f()<.75?"#ffc93f":"#fff4c8",f()*3),34,12),t.belt&&(In(s,n,22.2,n.y1,t.belt),t.buckle&&(fn(s,n),s.strokeStyle="#d9dde2",s.lineWidth=.2,s.strokeRect(-.62,22.35,1.24,.95),s.strokeStyle="#8b9096",s.lineWidth=.1,s.beginPath(),s.moveTo(-.1,22.8),s.lineTo(.5,22.8),s.stroke()))}function ed(i,t){let e=el(rs.skirt,i),n=i.getContext("2d"),s=t.color;n.setTransform(1,0,0,1,0,0);let r=n.createLinearGradient(0,0,0,e.H);r.addColorStop(0,ge(s,.08)),r.addColorStop(.75,s),r.addColorStop(1,Yt(s,.06)),n.fillStyle=r,n.fillRect(0,0,e.W,e.H),fn(n,e);let a=2*Math.PI*e.r,o=8,c=a/o,l=t.accent||ge(s,.25),h=Yt(s,.32);for(let u=0;u<o*2;u++){let d=-a/2+(u+.5)*c/2;n.fillStyle=u%2?"rgba(255,255,255,.08)":"rgba(120,70,0,.07)",n.beginPath(),n.moveTo(d-.15,28),n.lineTo(d+.15,28),n.lineTo(d+c*.22,0),n.lineTo(d-c*.22,0),n.closePath(),n.fill()}for(let u=0;u<=o;u++){let d=-a/2+u*c,f=d+c,_=19.2,S=13.2;n.fillStyle=l,n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo((d+f)/2,_-1,f,_),n.lineTo(f,_-1.2),n.quadraticCurveTo((d+f)/2,S-2.2,d,_-1.2),n.closePath(),n.fill(),n.strokeStyle=h,n.lineWidth=.14,n.beginPath(),n.moveTo(f,_-1.2),n.quadraticCurveTo((d+f)/2,S-2.2,d,_-1.2),n.stroke(),n.strokeStyle=Yt(s,.2),n.lineWidth=.08;for(let p of[.35,.65])n.beginPath(),n.moveTo(d+.4,_-.6-p),n.quadraticCurveTo((d+f)/2,S-1.4+p*2.2,f-.4,_-.6-p),n.stroke();n.strokeStyle=ge(s,.45),n.lineWidth=.1,n.globalAlpha=.7,n.beginPath(),n.moveTo(d+.7,_-.45),n.quadraticCurveTo((d+f)/2,_-1.3,f-.7,_-.45),n.stroke(),n.globalAlpha=1,Ju(n,d,_-.9,.62);let m=(d+f)/2;n.strokeStyle=Yt(s,.2),n.lineWidth=.16,n.lineCap="round";for(let p of[-1,1])n.beginPath(),n.moveTo(m,1.6),n.bezierCurveTo(m+p*.9,3.6,m+p*2.4,3.4,m+p*2.2,2.2),n.bezierCurveTo(m+p*2,1.3,m+p*1.2,1.6,m+p*1.4,2.3),n.stroke();n.beginPath(),n.moveTo(m,1.4),n.lineTo(m,4.4),n.stroke(),n.beginPath(),n.arc(m,4.75,.32,0,7),n.stroke()}In(n,e,0,.7,Yt(s,.15)),In(n,e,26.2,e.y1,s)}var jo=["#include <common>",`#include <common>
attribute float ao; varying float vAO;`,"#include <begin_vertex>",`#include <begin_vertex>
vAO = ao;`],Qo=["#include <common>",`#include <common>
varying float vAO;`,"#include <aomap_fragment>",`#include <aomap_fragment>
{ float o = mix(1., smoothstep(0., .95, vAO), .9);
  reflectedLight.indirectDiffuse *= o; reflectedLight.indirectSpecular *= o * o;
  reflectedLight.directDiffuse *= mix(.55, 1., o); reflectedLight.directSpecular *= o;
  #ifdef USE_CLEARCOAT
  clearcoatSpecularIndirect *= o * o; clearcoatSpecularDirect *= o;
  #endif
}`];function nd(i){i.vertexShader=i.vertexShader.replace(jo[0],jo[1]).replace(jo[2],jo[3]),i.fragmentShader=i.fragmentShader.replace(Qo[0],Qo[1]).replace(Qo[2],Qo[3])}function id(i){return $r(new un({color:i,roughness:.52,specularIntensity:.8,ior:1.53}))}function sd(i,t=.4){return new un({color:i,roughness:t,clearcoat:.85,clearcoatRoughness:.08,ior:1.53})}function $r(i){return i.onBeforeCompile=nd,i.customProgramCacheKey=()=>"ao",i}function rd(i,t,{hands:e=!1,legs:n=null,rough:s=.45,skin:r=!1}={}){let a=new un(r?{color:"#ffffff",roughness:.24,ior:1.53}:{color:"#ffffff",roughness:s,clearcoat:.42,clearcoatRoughness:.22,ior:1.53}),o={tPrint:{value:t},uWrap:{value:new pe(i.cx,i.cz,i.y0,i.y1)},uLegs:{value:new pe(n?n.hem:-99,i.legX||0,i.legZ||0,n?1:0)},uHand:{value:new pe(i.handX||99,i.handY||-99,e?1:0,0)},uSkin:{value:new Ft("#d6a284")},uBlink:{value:new pe(0,i.r||5,2.08,-6.25)},uEyeS:{value:1}};return a.userData.u=o,a.onBeforeCompile=c=>{Object.assign(c.uniforms,o),nd(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP = position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tPrint; uniform vec4 uWrap, uLegs, uHand, uBlink; uniform vec3 uSkin; uniform float uEyeS; varying vec3 vOP;`).replace("#include <map_fragment>",`{
  vec3 p = vOP; vec2 c = uWrap.xy;
  if (uLegs.w > .5 && p.y < uLegs.x) c = vec2(sign(p.x) * uLegs.y, uLegs.z);
  vec2 uv = vec2(atan(p.x - c.x, p.z - c.y) * .15915494 + .5, (p.y - uWrap.z) / (uWrap.w - uWrap.z));
  vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x + .5); dy.x -= floor(dy.x + .5);
  diffuseColor.rgb *= textureGrad(tPrint, uv, dx, dy).rgb;
  if (uHand.z > .5 && abs(p.x) > uHand.x && p.y < uHand.y) diffuseColor.rgb = uSkin;
  if (uBlink.x > .5) {   // eyes shut for a moment: skin over the eye, and a soft curved lid
    vec2 q = vec2(abs((uv.x - .5) * 6.2831853 * uBlink.y) - uBlink.z, p.y - uBlink.w) / uEyeS;
    vec2 e = (q - vec2(0., .1)) / vec2(1.5, 1.08);
    if (dot(e, e) < 1. && q.x > -1.45) {
      float xl = clamp(q.x / 1.22, -1., 1.), yl = -.02 - .26 * (1. - xl * xl), th = .15 * (1. - .55 * xl * xl);
      diffuseColor.rgb = mix(uSkin, vec3(.07, .04, .06), 1. - smoothstep(th * .6, th, abs(q.y - yl)));
    }
  }
}`)},a.customProgramCacheKey=()=>"print",a}function Dc(i){let t=new gi(i);return t.colorSpace=Ve,t.anisotropy=8,t.wrapS=Es,t.generateMipmaps=!0,t.minFilter=kn,t}var Nc=["#f3d2bd","#e8b996","#d6a284","#d19c7c","#a8724f","#7a4b31"],Uc=["#2c211d","#3d2314","#5e1a33","#f0e7c6","#e8d29b","#b5582c","#141018","#8f6a3f","#b7a6e8","#f2f4ff"],qs=["#784b8e","#c0262f","#3d5fd9","#12917f","#e97b27","#ffffff","#1b1b1b","#f29bb8","#6cbde6","#2c201a","#244c32","#ffc93f"],Ys={updo:{part:"hairTopBun",label:"\u05E4\u05E7\u05E2\u05EA \u05D5\u05E4\u05D5\u05E0\u05D9"},swept:{part:"hairBraidR",label:"\u05E6\u05DE\u05D4 \u05DE\u05D4\u05E6\u05D3"},icy:{part:"hairIceBraid",label:"\u05E6\u05DE\u05D4 \u05E2\u05DC \u05D4\u05DB\u05EA\u05E3"},rose:{part:"hairBelle",label:"\u05EA\u05DC\u05EA\u05DC\u05D9\u05DD \u05D5\u05E4\u05E7\u05E2\u05EA"},half:{part:"hairHalf",label:"\u05D2\u05DC\u05D9 \u05D7\u05E6\u05D9 \u05D0\u05E1\u05D5\u05E3"},braid:{part:"hairClip",label:"\u05D2\u05DC\u05D9 \u05E2\u05DD \u05E1\u05D9\u05DB\u05D4"},bun:{part:"hairBigBun",label:"\u05E4\u05E7\u05E2\u05EA \u05D2\u05D1\u05D5\u05D4\u05D4"},curls:{part:"hairCurls",label:"\u05D2\u05DC\u05D9 \u05E2\u05DD \u05E4\u05D5\u05E0\u05D9"},wavy:{part:"hairWavy",label:"\u05D2\u05DC\u05D9"},braids:{part:"hairBraid",label:"\u05E6\u05DE\u05D5\u05EA"},side:{part:"hairSide",label:"\u05E4\u05D5\u05E0\u05D9"},pony:{part:"hairPony",label:"\u05E7\u05D5\u05E7\u05D5"},straight:{part:"hairStraight",label:"\u05D7\u05DC\u05E7"},bob:{part:"hairBob",label:"\u05E7\u05E6\u05E8"},knot:{part:"hairKnot",label:"\u05E7\u05E9\u05E8"}},il={bright:{label:"\u05E2\u05D9\u05E0\u05D9 \u05EA\u05DB\u05DC\u05EA"},happy:{label:"\u05E6\u05D5\u05D7\u05E7\u05EA"},grin:{label:"\u05D7\u05D9\u05D5\u05DA \u05D2\u05D3\u05D5\u05DC"},sweet:{label:"\u05DE\u05D7\u05D9\u05D9\u05DB\u05EA"},wink:{label:"\u05E0\u05DE\u05E9\u05D9\u05DD \u05E7\u05D8\u05E0\u05D9\u05DD"},freckles:{label:"\u05E0\u05DE\u05E9\u05D9\u05DD"},o:{label:"\u05E9\u05E4\u05EA\u05D9\u05D9\u05DD \u05D5\u05E8\u05D5\u05D3\u05D5\u05EA"},glasses:{label:"\u05DE\u05E9\u05E7\u05E4\u05D9\u05D9\u05DD"},shadow:{label:"\u05E6\u05DC\u05DC\u05D9\u05EA"},smirk:{label:"\u05D2\u05D1\u05D5\u05EA \u05E2\u05D1\u05D5\u05EA"}},Fc=["#5f3109","#91501c","#543324","#58ab41","#68c3e2","#9dc3f7","#069d9f"],Ui={jacket:{body:"torsoWoman",label:"\u05D6\u05F3\u05E7\u05D8",color:"#7d4f96",inner:"#343641"},blouse:{body:"torsoGirl",label:"\u05D7\u05D5\u05DC\u05E6\u05D4 \u05D5\u05E6\u05E2\u05D9\u05E3",color:"#f7f5f0",accent:"#8e1f2f",bracelet:!0},icegown:{body:"torsoWoman",label:"\u05E9\u05DE\u05DC\u05EA \u05E7\u05E8\u05D7",color:"#5eb3e0"},golden:{body:"torsoWoman",label:"\u05E9\u05DE\u05DC\u05D4 \u05D6\u05D4\u05D5\u05D1\u05D4",color:"#f7c81e",accent:"#f5d36c"},snow:{body:"torsoGirl",label:"\u05E4\u05EA\u05D9\u05EA\u05D9 \u05E9\u05DC\u05D2",color:"#7cc4ef"},stars:{body:"torsoGirl",label:"\u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",color:"#3b2466",accent:"#ffc93f"},stripes:{body:"torsoGirl",label:"\u05E4\u05E1\u05D9\u05DD",color:"#3d5fd9",accent:"#e8456b"},hoodie:{body:"torsoGirl",label:"\u05E1\u05D5\u05D5\u05D3\u05E8",color:"#12917f",accent:"#ffffff"}},Fi={pencil:{part:"legsWrap",hem:11.25,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E6\u05E8\u05D4",kind:"tweed",panel:!0,color:"#7d4f96",legs:"plain",legsC:"#6e5550",shoes:"#0f0f0f",shoeTop:3.5},pleated:{part:"legsPleated",hem:14.25,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E7\u05E4\u05DC\u05D9\u05DD",kind:"plain",color:"#221a19",belt:"#16110f",buckle:!0,legs:"ribbed",legsC:"#1d4434",shoes:"#4d1a25",shoeTop:7.6,boots:!0},short:{part:"legsShort",hips:"hipsThin",hem:13.75,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E7\u05E6\u05E8\u05D4",kind:"plaid",color:"#c0262f",legs:"plain",legsC:"#f3d2bd",shoes:"#3d5fd9",shoeTop:3.6,bow:"#ffffff"},icegown:{part:"legsGown",hem:.9,label:"\u05E9\u05DE\u05DC\u05EA \u05E7\u05E8\u05D7 \u05D0\u05E8\u05D5\u05DB\u05D4",kind:"ice",color:"#5eb3e0",legs:"plain",legsC:"#a9d9f2",shoes:"#a9d9f2",shoeTop:.6},ballgown:{part:"legsAnkle",over:"skirtBall",hem:6.85,label:"\u05E9\u05DE\u05DC\u05EA \u05E0\u05E9\u05E3",kind:"plain",color:"#f7c81e",accent:"#f5d36c",legs:"plain",legsC:"#f3d2bd",shoes:"#f7c81e",shoeTop:4.2},long:{part:"legsAnkle",hem:6.85,label:"\u05E9\u05DE\u05DC\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4",kind:"snow",color:"#7cc4ef",legs:"plain",legsC:"#f3d2bd",shoes:"#dff3ff",shoeTop:4.2,bow:"#9fd8f5"},starry:{part:"legsAnkle",hem:6.85,label:"\u05E9\u05DE\u05DC\u05EA \u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",kind:"stars",color:"#3b2466",legs:"plain",legsC:"#1b1b1b",shoes:"#1b1b1b",shoeTop:4.2}},yi={none:{label:"\u05D1\u05DC\u05D9"},shawl:{label:"\u05E6\u05E2\u05D9\u05E3 \u05D0\u05D3\u05D5\u05DD",color:"#7c1828",kind:"wool",fringe:!0},cape:{label:"\u05D2\u05DC\u05D9\u05DE\u05D4",color:"#3b2466",kind:"stars"},snowcape:{label:"\u05D2\u05DC\u05D9\u05DE\u05EA \u05E9\u05DC\u05D2",color:"#bfe6ff",kind:"snow"},frost:{label:"\u05D2\u05DC\u05D9\u05DE\u05D4 \u05E9\u05E7\u05D5\u05E4\u05D4",color:"#7fc2ea",kind:"frost"}},as=[{id:"mom",label:"\u05D0\u05DE\u05D0 \u05D1\u05E1\u05D2\u05D5\u05DC",hair:"updo",hairC:"#2c211d",skin:"#d6a284",face:"grin",eyes:"#5f3109",top:"jacket",topC:"#7d4f96",bottom:"pencil",bottomC:"#7d4f96",cape:"none"},{id:"teen",label:"\u05E0\u05E2\u05E8\u05D4 \u05E2\u05DD \u05E6\u05DE\u05D4",hair:"swept",hairC:"#5e1a33",skin:"#d19c7c",face:"grin",eyes:"#5f3109",top:"blouse",topC:"#f7f5f0",bottom:"pleated",bottomC:"#221a19",cape:"shawl",capeC:"#7c1828"},{id:"ice",label:"\u05E0\u05E1\u05D9\u05DB\u05EA \u05D4\u05E7\u05E8\u05D7",hair:"icy",hairC:"#f0e7c6",skin:"#f2d3c0",face:"bright",eyes:"#68c3e2",top:"icegown",topC:"#5eb3e0",bottom:"icegown",bottomC:"#5eb3e0",cape:"frost",capeC:"#7fc2ea"},{id:"rose",label:"\u05E0\u05E1\u05D9\u05DB\u05D4 \u05D1\u05E9\u05DE\u05DC\u05D4 \u05D6\u05D4\u05D5\u05D1\u05D4",hair:"rose",hairC:"#3d2314",skin:"#d19c7c",face:"sweet",eyes:"#543324",top:"golden",topC:"#f7c81e",bottom:"ballgown",bottomC:"#f7c81e",cape:"none"},{id:"star",label:"\u05DE\u05DB\u05E9\u05E4\u05EA \u05D4\u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",hair:"side",hairC:"#b7a6e8",skin:"#e8b996",face:"wink",eyes:"#9dc3f7",top:"stars",topC:"#3b2466",bottom:"starry",bottomC:"#3b2466",cape:"cape",capeC:"#3b2466"}];var bn={torso:25.3,head:25.3+18.36},rm={15:"#f4f2ec",0:"#1b1b1b",80:"#c9ccd1",9:"#a9d9f0",14:"#f2c318"},am={};var od={legs:"bottom",skirt:"bottom",hips:"bottom",torso:"top",armR:"top",armL:"top",cape:"cape",head:"head",hair:"hair"},Zs={x:4.4,y:4.72,z:-1.48};function om(i,t){let a=new Float32Array(4032),o=new z;for(let{geo:l,mat:h,skip:u}of i){let d=l.attributes.position;for(let f=0;f<d.count;f++){if(o.fromBufferAttribute(d,f).applyMatrix4(h),u&&u(o))continue;let _=Math.floor((o.y- -20)/28*56);if(_<0||_>=56)continue;let S=Math.atan2(o.x,-(o.z-t)),m=Math.hypot(o.x,o.z-t),p=(Math.round(S/(2*Math.PI)*72)%72+72)%72;m>a[_*72+p]&&(a[_*72+p]=m)}}let c=new Float32Array(4032);for(let l=0;l<56;l++)for(let h=0;h<72;h++){let u=0;for(let d=-1;d<=2;d++)for(let f=-4;f<=4;f++){let _=l+d;_<0||_>=56||(u=Math.max(u,a[_*72+(h+f+72)%72]))}c[l*72+h]=u}return{at(l,h){let u=se.clamp((h- -20)/28*56,0,54.999),d=(l/(2*Math.PI)*72%72+72)%72,f=Math.floor(u),_=Math.floor(d),S=u-f,m=d-_,p=(_+1)%72,T=Math.min(f+1,55);return se.lerp(se.lerp(c[f*72+_],c[f*72+p],m),se.lerp(c[T*72+_],c[T*72+p],m),S)}}}function ad(i,t){let e=document.createElement("canvas");e.width=1024,e.height=1024;let n=e.getContext("2d");if(n.fillStyle=t,n.fillRect(0,0,1024,940),i==="wool"){for(let[r,a,o,c]of[[0,3,ge(t,.18),.3],[12,3,Yt(t,.45),.45],[86,2,ge(t,.15),.22],[96,3,Yt(t,.45),.4]]){n.globalAlpha=c,n.fillStyle=o;for(let l=r;l<1194;l+=170)n.fillRect(l,0,a,940),n.fillRect(0,l,1024,a)}n.globalAlpha=.06,n.strokeStyle="#fff";for(let r=-1024;r<1024;r+=5)n.beginPath(),n.moveTo(r,940),n.lineTo(r+940,0),n.stroke();n.globalAlpha=1}else if(i==="plaid"){for(let[r,a,o,c]of[[0,46,Yt(t,.5),.6],[70,12,"#e9c46a",.55],[100,6,"#141018",.5],[128,20,ge(t,.25),.35]]){n.globalAlpha=c,n.fillStyle=o;for(let l=r;l<1194;l+=170)n.fillRect(l,0,a,940),n.fillRect(0,l,1024,a)}n.globalAlpha=.1,n.strokeStyle="#fff";for(let r=-1024;r<1024;r+=6)n.beginPath(),n.moveTo(r,940),n.lineTo(r+940,0),n.stroke();n.globalAlpha=1}else if(i==="stars"){let r=n.createLinearGradient(0,0,0,940);r.addColorStop(0,t),r.addColorStop(1,Yt(t,.35)),n.fillStyle=r,n.fillRect(0,0,1024,940);let a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<60;c++)nl(n,o()*1024,60+o()*860,8+o()*14,o()<.7?"#ffc93f":"#fff4c8",o()*3)}else if(i==="frost"){n.fillStyle=t,n.fillRect(0,0,1024,940);let r=23,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<110;o++){let c=940*Math.sqrt(a());Ln(n,a()*1024,30+c*.95,6+22*(c/940)**1.5*a()+4,`rgba(255,255,255,${.55+.45*c/940})`,2+2.5*c/940)}for(let[o,c,l]of[[.5,.5,88],[.36,.66,56],[.64,.64,60],[.44,.86,48],[.57,.87,52],[.5,.26,46],[.29,.88,40],[.71,.88,42],[.38,.36,32],[.62,.37,34]])Ln(n,o*1024,c*940,l,"rgba(255,255,255,.95)",l*.09),Ln(n,o*1024,c*940,l*.42,"rgba(255,255,255,.95)",l*.06);for(let o=0;o<900;o++)n.fillStyle=`rgba(255,255,255,${.4+a()*.6})`,n.beginPath(),n.arc(a()*1024,a()*940,1+a()*2,0,7),n.fill()}else{let r=n.createLinearGradient(0,0,0,940);r.addColorStop(0,ge(t,.5)),r.addColorStop(1,t),n.fillStyle=r,n.fillRect(0,0,1024,940);let a=11,o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<50;c++)Ln(n,o()*1024,60+o()*860,10+o()*16,"rgba(255,255,255,.9)",3)}if(n.clearRect(0,940,1024,84),i==="plaid"||i==="wool"){n.strokeStyle=Yt(t,.15),n.lineWidth=5,n.lineCap="round";for(let r=4;r<1024;r+=11)n.beginPath(),n.moveTo(r,936),n.quadraticCurveTo(r+3,975,r-1,1020),n.stroke()}else i==="stars"?(n.fillStyle="#ffc93f",n.fillRect(0,940,1024,84),n.fillStyle="#c4830c",n.fillRect(0,1004,1024,20)):i==="frost"?(n.fillStyle="#ffffff",n.fillRect(0,940,1024,30)):(n.fillStyle="#ffffff",n.fillRect(0,940,1024,84));let s=Dc(e);return s.wrapS=An,s}function lm(i,t){let e=yi[i.cape];if(!e||!e.kind)return null;let n=-1.4,s=om(t,n),r=e.kind==="wool",a=e.kind==="plaid"||r?2.55:e.kind==="frost"?2.3:2.75,o=e.kind==="frost",c=e.kind==="plaid"?-16.8:r?-17.6:o?-24.6:-20.5,l=O=>{let k=Math.abs(O)/a;if(o){let X=se.smoothstep(k,.68,.97);return se.lerp(c,6.4,X)}if(r){let X=se.smoothstep(k,.5,.8);return k>.82?se.lerp(3.2,1.7,(k-.82)/.18):se.lerp(c,3.2,X)}let P=se.smoothstep(k,0,.62),H=se.lerp(c,3.2,Math.pow(P,.9));return k>.62?se.lerp(3.2,e.kind==="plaid"?1.4:2.6,(k-.62)/.38):H},h=90,u=46,d=3,f=7.45,_=.32,S=e.fringe?1.3:o?.35:.7,m=[],p=[],T=[],R=[],w=(O,k)=>{let P=0;for(let H=f;H>=k-.01;H-=.5)P=Math.max(P,s.at(O,H));return Math.max(P,s.at(O,k))+_+(f-k)*(o?.07:.03)},C=f-c,M=a*2*5.4/C,g=(O,k)=>{let P=m.length/3;for(let H=0;H<=O;H++)for(let X=0;X<=h;X++){let Y=X/h*2-1,j=Y*a,[q,et]=k(H/O,j),ot=w(j,q);m.push(Math.sin(j)*ot,q,n-Math.cos(j)*ot),p.push(.5+Y*.5*Math.min(1,M),et)}for(let H=0;H<O;H++)for(let X=0;X<h;X++){let Y=P+H*(h+1)+X,j=Y+1,q=Y+h+1,et=q+1;T.push(Y,q,j,j,q,et)}},b=940/1024;g(u,(O,k)=>{let P=se.lerp(f,l(k),O);return[P,1-(f-P)/C*b]}),g(d,(O,k)=>[l(k)-O*S+.001,(1-b)*(1-O)*.98]);let U=new Ye;U.setAttribute("position",new be(m,3)),U.setAttribute("uv",new be(p,2)),U.setIndex(T),U.computeVertexNormals();let L=new un(o?{map:ad(e.kind,i.capeC||e.color),roughness:.3,transparent:!0,opacity:.6,depthWrite:!1,side:dn,sheen:.25,sheenColor:new Ft("#d8f0ff"),sheenRoughness:.3,clearcoat:.4}:{map:ad(e.kind,i.capeC||e.color),roughness:e.kind==="plaid"||r?.85:.55,sheen:r?.35:1,sheenRoughness:.6,sheenColor:new Ft(ge(i.capeC||e.color,r?.15:.4)),side:dn,alphaTest:.5}),F=new me(U,L);return F.castShadow=!0,F.receiveShadow=!0,F.userData.own=[U,L,L.map],F}var sl=new Map,$s=class{constructor(t,{res:e=1}={}){this.parts=t,this.res=e,this.root=new ve,this.slot={},this.spec={}}print(t,e,n,s){let r=s&&`${t}|${this.res}|${s}`,a=r&&sl.get(r);if(a)return a.n++,a.m;let o=rs[t],c=Zu({W:o.W*this.res,H:o.H*this.res});e(c);let l=Dc(c),h=rd(rs[t],l,n);return h.userData.own=[l,h],r&&(h.userData.key=r,sl.set(r,{m:h,n:1})),h}piece(t,e){return e.userData.piece=t,e.userData.home={p:e.position.clone(),q:e.quaternion.clone()},e.traverse(n=>{n.isMesh&&(n.userData.piece=t)}),e}slotOf(t,e,n){let s=new ve;return s.userData.cat=e.userData.cat,s.position.y=n,s.add(this.piece(t,e)),s}mesh(t,e,n){let s=new ve;for(let r of this.parts[t]){let a=rm[r.code],o=new me(r.geo,a?am[r.code]||=$r(sd(a,.3)):e);o.castShadow=!0,o.receiveShadow=!0,o.userData.cat=n,s.add(o)}return s.userData.cat=n,s}diff(t){let e=this.spec,n=new Set;return(e.bottom!==t.bottom||e.bottomC!==t.bottomC)&&n.add("bottom"),(e.top!==t.top||e.topC!==t.topC||e.skin!==t.skin)&&n.add("top"),(e.face!==t.face||e.skin!==t.skin||e.eyes!==t.eyes)&&n.add("head"),(e.hair!==t.hair||e.hairC!==t.hairC)&&n.add("hair"),(e.cape!==t.cape||e.capeC!==t.capeC||n.has("top")||n.has("bottom"))&&n.add("cape"),n}build(t,e){let n={},s=t.skin;if(e.has("bottom")){let r=Fi[t.bottom],a=t.bottomC||r.color,o=this.print("hips",l=>td(l,{...r,color:a},r.hem),{legs:{hem:r.hem}},`${t.bottom}|${a}`),c=n.bottom=new ve;if(c.userData.cat="bottom",c.userData.own=o.userData.own,c.add(this.piece("legs",this.mesh(r.part,o,"bottom")),this.piece("hips",this.mesh(r.hips||"hips",o,"bottom"))),r.over){let l=this.print("skirt",u=>ed(u,{...r,color:a}),{},`${t.bottom}|${a}`),h=this.mesh(r.over,l,"bottom");for(let u of h.children)u.scale.set(.93,.86,.93);c.add(this.piece("skirt",h)),c.userData.own=[...o.userData.own,...l.userData.own]}}if(e.has("top")){let r=Ui[t.top],a={...r,kind:t.top,color:t.topC||r.color,skin:s},o=`${t.top}|${a.color}|${s}`,c=this.print("torso",u=>Lc(u,a),{hands:!0},o),l=Qu.has(t.top)?this.print("torso",u=>Lc(u,{...a,arms:!0}),{hands:!0},o+"|arms"):c;for(let u of new Set([c,l]))u.userData.u.uSkin.value.set(s);let h=n.top=new ve;h.userData.cat="top",h.position.y=bn.torso,h.userData.own=l===c?c.userData.own:[...c.userData.own,...l.userData.own],h.add(this.piece("torso",this.mesh(r.body,c,"top")));for(let[u,d]of[["armR",-1],["armL",1]]){let f=new ve,_=this.mesh(u,l,"top");f.position.set(d*Zs.x,Zs.y,Zs.z),_.position.set(-d*Zs.x,-Zs.y,-Zs.z),f.add(_),h.add(this.piece(u,f))}}if(e.has("head")){let r=this.print("head",o=>ju(o,{skin:s,face:t.face,eyes:t.eyes}),{skin:!0},`${s}|${t.face}|${t.eyes}`);r.userData.u.uSkin.value.set(s);let a=Ku(t.face);r.userData.u.uBlink.value.z=a.x,r.userData.u.uBlink.value.w=a.y,r.userData.u.uEyeS.value=a.s,n.head=this.slotOf("head",this.mesh("head",r,"head"),bn.head),n.head.userData.own=r.userData.own}if(e.has("hair")){let r=id(t.hairC),a=this.mesh(Ys[t.hair].part,r,"hair");a.userData.own=[r],n.hair=this.slotOf("hair",a,bn.head),n.hair.userData.own=[r]}if(e.has("cape")){let r=n.top||this.slot.top,a=n.bottom||this.slot.bottom,o=[];for(let[h,u]of[[r,bn.torso],[a,0]])h&&h.traverse(d=>{d.isMesh&&o.push({geo:d.geometry,mat:new ie().makeTranslation(0,u-bn.torso,0),skip:h===r?f=>Math.abs(f.x)>6.3&&f.y<3.4||f.y>7.6:null})});let c=lm(t,o),l=new ve;l.userData.cat="cape",c&&(c.userData.cat="cape",l.add(c)),n.cape=this.slotOf("cape",l,bn.torso)}return n}place(t,e=!1){let n=[];for(let s in t)this.slot[s]&&(n.push(this.slot[s]),e||this.drop(this.slot[s])),this.slot[s]=t[s],this.root.add(t[s]);return n}drop(t){t.removeFromParent();let e=new Set,n=new Set;t.traverse(s=>{if(s.isMesh){s.geometry.userData.shared||e.add(s.geometry);for(let r of[].concat(s.material))n.add(r)}});for(let s of n){let r=s.userData.key&&sl.get(s.userData.key);r&&--r.n>0||(r&&sl.delete(s.userData.key),e.add(s),s.map&&e.add(s.map),s.userData.u&&e.add(s.userData.u.tPrint.value))}for(let s of e)s.dispose()}set(t){let e=this.diff(t),n=this.build(t,e);return this.place(n),this.spec={...t},e}};var Wn=8,Jr=3.2,re=16,rl=60,cm=400,ld=6,Bc=["brick2x4","brick2x2","brick1x4","brick1x2","brick1x1","plate2x4","plate2x2","plate1x2","tile2x2","slope2x2","slope1x2","arch1x4","round2x2","round1x1","cone1x1","flower1x1","tree"],Oi="#aee9ef",ol=["#c91a09","#fe8a18","#f2cd37","#bbe90b","#237841","#36aebf","#0055bf","#8346c2","#e4adc8","#f4f4f4","#a0a5a9","#1b2a34","#582a12","#e4cd9e",Oi],Kr=["#7cc4ef","#4f9e45","#e9f1ff","#e4cd9e","#4f86d6","#a0a5a9"],Oc={fx:2,fz:2,occ:14},al=class{constructor(t,e){this.fx=e,this.group=new ve,this.bricks=[],this.undoes=[],this.mats=new Map,this.top=new Int16Array(re*re),this.info={};for(let a of Bc){let o=t[a];if(!o)continue;let c=new qe;o.forEach(f=>c.union(f.geo.boundingBox));let l=(c.min.x+c.max.x)/2,h=(c.min.z+c.max.z)/2,u=o.map(f=>{let _=f.geo.clone();return _.translate(-l,0,-h),_.computeBoundingBox(),_.computeBoundingSphere(),_.userData.shared=!0,_}),d=Math.round(-c.min.y/Jr);this.info[a]={geos:u,fx:Math.max(1,Math.round((c.max.x-c.min.x)/Wn)),fz:Math.max(1,Math.round((c.max.z-c.min.z)/Wn)),below:d,occ:d+Math.floor(c.max.y/Jr+.1)}}this.plateMat=new un({color:Kr[0],roughness:.4,clearcoat:.55,clearcoatRoughness:.12,ior:1.53});let n=new me(new jn(re*Wn,Jr,re*Wn),this.plateMat);n.position.y=-Jr/2;let s=new Sr(new Ji(2.4,2.4,1.7,22),this.plateMat,re*re),r=new ie;for(let a=0;a<re;a++)for(let o=0;o<re;o++)s.setMatrixAt(a*re+o,r.makeTranslation((a+.5-re/2)*Wn,.85,(o+.5-re/2)*Wn));for(let a of[n,s])a.receiveShadow=!0,a.castShadow=!0,a.userData.plate=!0,this.group.add(a);this.plate=[n,s]}mat(t){return this.mats.has(t)||this.mats.set(t,$r(t===Oi?new un({color:t,roughness:.06,transparent:!0,opacity:.55,clearcoat:1}):new un({color:t,roughness:.38,clearcoat:.6,clearcoatRoughness:.1,ior:1.53}))),this.mats.get(t)}setPlate(t){this.plateColor=t,this.plateMat.color.set(t)}size(t,e){if(t==="doll")return[Oc.fx,Oc.fz];let n=this.info[t];return e&1?[n.fz,n.fx]:[n.fx,n.fz]}occ(t){return t==="doll"?Oc.occ:this.info[t].occ}get dolls(){return this.bricks.filter(t=>t.kind==="doll")}fit(t,e,n,s,r){let[a,o]=this.size(t,e),c=se.clamp(n-(a-1>>1),0,re-a),l=se.clamp(s-(o-1>>1),0,re-o),h=r?this.heights(r):this.top,u=0;for(let d=c;d<c+a;d++)for(let f=l;f<l+o;f++)u=Math.max(u,h[d*re+f]);return{i0:c,j0:l,lvl:u}}heights(t){let e=new Int16Array(re*re),n=(s,r,a,o,c)=>{for(let l=s;l<s+a;l++)for(let h=r;h<r+o;h++)e[l*re+h]=Math.max(e[l*re+h],c)};for(let s of this.bricks)if(s!==t&&!s.carry){let[r,a]=this.size(s.kind,s.r);n(s.i0,s.j0,r,a,s.lvl+this.occ(s.kind))}return e}refresh(){this.top=this.heights(null)}settle(t=!0){let e=new Int16Array(re*re),n=[];for(let s of[...this.bricks].filter(r=>!r.carry).sort((r,a)=>r.lvl-a.lvl)){let[r,a]=this.size(s.kind,s.r),o=0;for(let c=s.i0;c<s.i0+r;c++)for(let l=s.j0;l<s.j0+a;l++)o=Math.max(o,e[c*re+l]);o<s.lvl&&(n.push([s,s.lvl]),s.lvl=o);for(let c=s.i0;c<s.i0+r;c++)for(let l=s.j0;l<s.j0+a;l++)e[c*re+l]=Math.max(e[c*re+l],s.lvl+this.occ(s.kind))}this.refresh();for(let[s]of n)s.obj&&this.move(s,t,!0);return t&&n.length&&this.undoes.length&&(this.undoes[this.undoes.length-1].fell=n),n}pos(t,e,n,s,r){let[a,o]=this.size(t,e);return new z((n+a/2-re/2)*Wn,(r+(t==="doll"?0:this.info[t].below))*Jr,(s+o/2-re/2)*Wn)}cellOf(t){let e=this.group.worldToLocal(t.point.clone()),n=t.face?t.face.normal.clone().transformDirection(t.object.matrixWorld):new z(0,1,0),s=new en;this.group.getWorldQuaternion(s),n.applyQuaternion(s.invert()),n.y<.5&&!t.object.userData.plate&&e.addScaledVector(n.setY(0).normalize(),Wn*.55);let r=Math.floor(e.x/Wn+re/2),a=Math.floor(e.z/Wn+re/2);return r>=0&&a>=0&&r<re&&a<re?[r,a]:null}mesh(t){let e;if(t.kind==="doll")e=this.fx.doll(t),e.traverse(n=>{n.isMesh&&(n.userData.brick=t)});else{e=new ve;for(let n of this.info[t.kind].geos){let s=new me(n,this.mat(t.color));s.castShadow=t.color!==Oi,s.receiveShadow=!0,s.userData.brick=t,e.add(s)}}return e.rotation.y=t.r*Math.PI/2,e.position.copy(this.pos(t.kind,t.r,t.i0,t.j0,t.lvl)),e}remake(t){if(!t.obj)return;let e=t.obj;t.obj=this.mesh(t),t.obj.position.copy(e.position),t.obj.rotation.y=e.rotation.y,this.group.add(t.obj),e.removeFromParent(),this.fx.free(e)}ghostOf(t){let e=new ve;if(e.userData.kind=t,t==="doll"){let n=new me(new Ji(7.4,7.4,1.2,40),this.ghMat);n.position.y=.6,e.add(n);let s=new me(new Ji(3.4,4.6,40,24,1,!0),this.ghMat);s.position.y=20,e.add(s)}else for(let n of this.info[t].geos)e.add(new me(n,this.ghMat));return e}preview(t,e,n,s){if(!s||!(this.info[t]||t==="doll"))return this.gh&&(this.gh.visible=!1),!1;let r=this.fit(t,n,s[0],s[1]),a=this.room(t)&&r.lvl+this.occ(t)<=rl;(!this.gh||this.gh.userData.kind!==t)&&(this.gh&&this.gh.removeFromParent(),this.ghMat=this.ghMat||new Ns({transparent:!0,opacity:.5,depthWrite:!1,roughness:.5}),this.gh=this.ghostOf(t),this.group.add(this.gh));let o=new Ft(a?t==="doll"?"#d9c2ff":e:"#ff3355");return this.ghMat.color.copy(o),this.ghMat.emissive.copy(o).multiplyScalar(.35),this.gh.rotation.y=n*Math.PI/2,this.gh.position.copy(this.pos(t,n,r.i0,r.j0,r.lvl)),this.gh.visible=!0,a}nope(){let t=this.gh;if(!t||!t.visible)return;let e=t.position.x;this.fx.tween(300,n=>{t.position.x=e+Math.sin(n*Math.PI*6)*(1-n)*1.6},()=>{t.position.x=e})}room(t){return t==="doll"?this.dolls.length<ld:this.bricks.length-this.dolls.length<cm}place(t,e,n,s,r=!0){if(!this.room(t))return null;let a=this.fit(t,n,s[0],s[1]);if(a.lvl+this.occ(t)>rl)return null;let o={kind:t,color:e,r:n,...a};return this.put(o,r),this.undoes.push({op:"add",rec:o}),o}put(t,e){t.obj=this.mesh(t),this.group.add(t.obj),this.bricks.push(t),this.refresh(),e&&this.drop(t.obj)}take(t,e){this.bricks.splice(this.bricks.indexOf(t),1),this.refresh();let n=t.obj;t.obj=null;let s=()=>{n.removeFromParent(),t.kind==="doll"&&this.fx.free(n)};if(!e){s();return}let r=n.position.y;this.fx.tween(240,a=>{let o=a*a;n.scale.setScalar(1-o*.9),n.position.y=r+o*6,n.rotation.y+=.08},s)}remove(t){this.take(t,!0),this.undoes.push({op:"del",rec:t}),this.settle()}riders(t){let e=[],n=[t],s=(r,a)=>{let[o,c]=this.size(r.kind,r.r),[l,h]=this.size(a.kind,a.r);return r.i0<a.i0+l&&a.i0<r.i0+o&&r.j0<a.j0+h&&a.j0<r.j0+c};for(;n.length;){let r=n.pop(),a=r.lvl+this.occ(r.kind);for(let o of this.bricks)o!==t&&!e.includes(o)&&o.lvl===a&&s(r,o)&&(e.push(o),n.push(o))}return e}lift(t){t.group=[t,...this.riders(t)];for(let n of t.group)n.carry={i0:n.i0,j0:n.j0,lvl:n.lvl,r:n.r};t.to=null,this.refresh();let e=t.group.map(n=>n.obj);this.fx.tween(140,n=>{for(let s of e)s.scale.setScalar(1+.06*this.fx.ease(n))})}fitGroup(t,e){let n=t.carry,[s,r]=this.size(t.kind,t.r),a=e[0]-(s-1>>1)-n.i0,o=e[1]-(r-1>>1)-n.j0;for(let h of t.group){let[u,d]=this.size(h.kind,h.r);a=se.clamp(a,-h.carry.i0,re-u-h.carry.i0),o=se.clamp(o,-h.carry.j0,re-d-h.carry.j0)}let c=0,l=0;for(let h of t.group){let[u,d]=this.size(h.kind,h.r),f=h.carry.i0+a,_=h.carry.j0+o,S=h.carry.lvl-n.lvl;for(let m=f;m<f+u;m++)for(let p=_;p<_+d;p++)c=Math.max(c,this.top[m*re+p]-S);l=Math.max(l,S+this.occ(h.kind))}return{di:a,dj:o,lvl:c,ok:c+l<=rl}}placeGroup(t,e,n){for(let s of t.group){let r=this.pos(s.kind,s.r,s.carry.i0+e.di,s.carry.j0+e.dj,e.lvl+s.carry.lvl-t.carry.lvl);s.obj.position.copy(r),s.obj.position.y+=n}}hover(t,e,n){if(e){let s=this.fitGroup(t,e);if(t.to=s.ok?s:null,this.placeGroup(t,s,5),!s.ok){this.preview(t.kind,t.color,t.r,e);return}}else if(t.to="away",n){let s=t.obj.position.clone();t.obj.position.set(n.x,Math.max(n.y,0)+5,n.z);let r=t.obj.position.clone().sub(s);for(let a of t.group)a!==t&&a.obj.position.add(r)}this.preview(null)}land(t){let e=t.group,n=t.to,s=e.map(r=>r.carry);delete t.to,delete t.group,this.preview(null);for(let r of e)r.obj.scale.setScalar(1);if(n==="away"){for(let r of e)delete r.carry;this.refresh();for(let r of e)this.take(r,!0);return this.undoes.push({op:"clear",recs:e}),this.settle(),"away"}e.forEach((r,a)=>{let o=s[a];Object.assign(r,n?{i0:o.i0+n.di,j0:o.j0+n.dj,lvl:n.lvl+o.lvl-s[0].lvl}:o),delete r.carry}),this.refresh();for(let r of e)this.move(r,!0,r===t);return n&&(n.di||n.dj||n.lvl!==s[0].lvl)?(this.undoes.push({op:"move",recs:e,prev:s}),this.settle(),"moved"):"back"}paint(t,e){return t.kind==="doll"||t.color===e?!1:(this.undoes.push({op:"paint",rec:t,prev:t.color}),this.recolor(t,e),!0)}recolor(t,e){t.color=e;let n=this.mat(e);t.obj.traverse(r=>{r.isMesh&&(r.material=n,r.castShadow=e!==Oi)});let s=t.obj;this.fx.tween(220,r=>{let a=Math.sin(r*Math.PI);s.scale.set(1+a*.06,1+a*.1,1+a*.06)},()=>s.scale.setScalar(1))}turn(t){let e={r:t.r,i0:t.i0,j0:t.j0,lvl:t.lvl},[n,s]=this.size(t.kind,t.r),r=t.i0+(n-1>>1),a=t.j0+(s-1>>1),o=(t.r+1)%4,c=this.fit(t.kind,o,r,a,t);Object.assign(t,{r:o,...c}),this.refresh(),this.move(t,!0),this.undoes.push({op:"turn",rec:t,prev:e}),this.settle()}move(t,e,n=!1){let s=t.obj,r=s.position.clone(),a=s.rotation.y,o=this.pos(t.kind,t.r,t.i0,t.j0,t.lvl),c=t.r*Math.PI/2;for(;c<a-.01;)c+=Math.PI*2;if(!e){s.position.copy(o),s.rotation.y=c;return}this.fx.tween(n?200:300,l=>{let h=this.fx.ease(l);s.position.lerpVectors(r,o,h),n||(s.position.y+=Math.sin(l*Math.PI)*4),s.rotation.y=a+(c-a)*h},n?()=>{this.fx.land&&this.fx.land(s),this.fx.tween(170,l=>{let h=Math.sin(l*Math.PI);s.scale.set(1+h*.035,1-h*.07,1+h*.035)},()=>s.scale.setScalar(1))}:null)}clear(){if(!this.bricks.length)return!1;let t=[...this.bricks];return t.forEach((e,n)=>setTimeout(()=>e.obj&&this.take(e,!0),Math.min(600,n*12))),this.undoes.push({op:"clear",recs:t}),!0}undo(){let t=this.undoes.pop();if(!t)return!1;if(t.fell)for(let[e,n]of t.fell)e.lvl=n;if(t.op==="add")this.take(t.rec,!0);else if(t.op==="del")this.put(t.rec,!0);else if(t.op==="turn")Object.assign(t.rec,t.prev),this.refresh(),this.move(t.rec,!0);else if(t.op==="move"){t.recs.forEach((e,n)=>Object.assign(e,t.prev[n])),this.refresh();for(let e of t.recs)e.obj&&this.move(e,!0)}else t.op==="paint"?this.recolor(t.rec,t.prev):t.op==="clear"&&t.recs.forEach(e=>this.put(e,!0));if(t.fell){this.refresh();for(let[e]of t.fell)e.obj&&this.bricks.includes(e)&&this.move(e,!0)}return!0}drop(t){let e=t.position.y;t.position.y=e+14,t.scale.setScalar(.6),this.fx.tween(260,n=>{let s=n*n;t.position.y=e+14*(1-s),t.scale.setScalar(.6+.4*Math.min(1,n*1.4))},()=>{t.position.y=e,this.fx.land&&this.fx.land(t),this.fx.tween(170,n=>{let s=Math.sin(n*Math.PI);t.scale.set(1+s*.035,1-s*.07,1+s*.035)},()=>t.scale.setScalar(1))})}save(){return{v:2,plate:this.plateColor,b:this.bricks.map(t=>{let e=t.carry||t;return[t.kind,t.color,e.i0,e.j0,e.lvl,e.r]})}}load(t){for(let n of[...this.bricks])this.take(n,!1);this.undoes=[],this.setPlate(t&&Kr.includes(t.plate)?t.plate:Kr[0]);let e=(n,s)=>se.clamp(n|0,0,re-s);for(let n of t&&Array.isArray(t.b)&&t.b||[]){let[s,r,a,o,c,l]=n;if(s==="doll"?!this.fx.dollOK(r)||this.dolls.length>=ld:!this.info[s]||!ol.includes(r))continue;let[h,u]=this.size(s,l&3);this.put({kind:s,color:r,i0:e(a,h),j0:e(o,u),lvl:se.clamp(c|0,0,rl),r:l&3},!1)}if(this.settle(!1),t&&t.v!==2&&Array.isArray(t.d)&&!this.dolls.length){let n=this.fit("doll",0,se.clamp(t.d[0]|0,0,re-1),se.clamp(t.d[1]|0,0,re-1));this.put({kind:"doll",color:"me",r:0,...n},!1)}return!!t}};var cd="kesem-dolls-v1",hd="kesem-build-v1",Js=matchMedia("(prefers-reduced-motion: reduce)").matches,jr=i=>1-Math.pow(1-i,4),hm=i=>i*i*i,um={doll:'<circle cx="12" cy="5.6" r="3.1"/><path d="M7.2 21l1.9-8.6h5.8l1.9 8.6z"/><path d="M9.1 12.4L6 15.6M14.9 12.4l3.1 3.2"/>',hair:'<path d="M5.5 19.5V12a6.5 6.5 0 0 1 13 0v7.5"/><path d="M8.6 9.6c2.4 1.9 4.6 1.9 7 0M5.5 19.5c1.4-.4 2.2-1.5 2.4-3M18.5 19.5c-1.4-.4-2.2-1.5-2.4-3"/>',face:'<circle cx="12" cy="12" r="8.6"/><path d="M8.4 14.2c1.9 2.4 5.3 2.4 7.2 0"/><path d="M9.2 9.4v1.2M14.8 9.4v1.2"/>',top:'<path d="M8.3 4.2L3.4 7.8l2.4 3.4 2.3-1.4V20h7.8V9.8l2.3 1.4 2.4-3.4-4.9-3.6c-.6 1.5-2 2.4-3.7 2.4s-3.1-.9-3.7-2.4z"/>',bottom:'<path d="M8.2 4.5h7.6L20 19.5H4z"/><path d="M8.2 7.6h7.6M10 7.6L8.8 19.5M14 7.6l1.2 11.9"/>',cape:'<path d="M9 4h6l5.2 15.6c-2.8 1.3-5.2-.6-8.2-.6s-5.4 1.9-8.2.6z"/><path d="M9.6 4.2c.6 2.2 4.2 2.2 4.8 0"/>',mix:'<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="8.5" cy="8.5" r="1.4" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',apart:'<path d="M12 2.8v6.4M9 5.8l3-3 3 3M12 21.2v-6.4M9 18.2l3 3 3-3M4.5 12h15"/>',spin:'<path d="M19.6 12.6A7.7 7.7 0 1 1 17 6.2"/><path d="M19.6 3.6v4.3h-4.3"/>',home:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',skin:'<path d="M7 20v-8.5a1.6 1.6 0 0 1 3.2 0V10a1.6 1.6 0 0 1 3.2 0v1a1.6 1.6 0 0 1 3.2 0v1.2a1.6 1.6 0 0 1 3.2 0V16a6 6 0 0 1-6 6h-1.6A5.2 5.2 0 0 1 7 20z"/>',eye:'<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',none:'<circle cx="12" cy="12" r="8"/><path d="M6.4 17.6L17.6 6.4"/>',brick:'<path d="M3 10.5h18v9H3z"/><path d="M5.5 10.5V8.2h4v2.3M14.5 10.5V8.2h4v2.3"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',turn:'<path d="M4.4 11.4A7.7 7.7 0 0 1 17.8 6.6"/><path d="M18.2 2.6v4.3h-4.3"/><path d="M8 13h8v7H8z"/>',erase:'<path d="M20 20H9.5L4.2 14.7a1.6 1.6 0 0 1 0-2.3l8.2-8.2a1.6 1.6 0 0 1 2.3 0l5.1 5.1a1.6 1.6 0 0 1 0 2.3L12 19.5"/><path d="M8.4 8.6l7 7"/>',trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',paint:'<path d="M20.4 3.6l-8.3 8.3"/><path d="M12.1 11.9c-1.7-1.6-4.6-1-5.5 1.3-.7 1.7-.3 3.5-2.6 5.2 3.4 1 7.4.2 8.8-2.3.8-1.4.7-3-.7-4.2z"/>',plate:'<path d="M2.5 15l9.5 4.5 9.5-4.5L12 10.5z"/><path d="M8 13.5v-1.3M12 11.8v-1.3M16 13.5v-1.3M12 15.6v-1.3"/>'},sn=i=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${um[i]}</svg>`,ud=[{id:"doll",label:"\u05D1\u05D5\u05D1\u05D5\u05EA",tint:"#8346c2",edge:"#552a8a"},{id:"hair",label:"\u05E9\u05D9\u05E2\u05E8",tint:"#d94b76",edge:"#962d4f"},{id:"face",label:"\u05E4\u05E0\u05D9\u05DD",tint:"#e97b27",edge:"#a4500d"},{id:"top",label:"\u05D7\u05D5\u05DC\u05E6\u05D4",tint:"#3d5fd9",edge:"#26399a"},{id:"bottom",label:"\u05D7\u05E6\u05D0\u05D9\u05EA",tint:"#12917f",edge:"#0a5d52"},{id:"cape",label:"\u05D2\u05DC\u05D9\u05DE\u05D4",tint:"#b8455d",edge:"#7d2639"}],dm={hair:Ys,face:il,top:Ui,bottom:Fi,cape:yi},fm={hair:["hair"],face:["head"],top:["top","cape"],bottom:["bottom","cape"],cape:["cape"]},pm=`
.dz{position:absolute;inset:0;display:grid;grid-template-columns:minmax(360px,41%) 1fr;grid-template-areas:"panel stage";direction:rtl}
@media (orientation:portrait){.dz{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto;grid-template-areas:"stage" "panel"}}
.dz-stage{grid-area:stage;position:relative;min-height:0;overflow:hidden}
.dz-stage::before{content:"";position:absolute;left:50%;top:52%;width:min(92%,640px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;
  background:radial-gradient(closest-side,rgba(191,230,255,.34),rgba(120,150,255,.12) 55%,transparent);pointer-events:none}
.dz-stage canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
.dz-stage canvas:active{cursor:grabbing}
.dz-home{position:absolute;top:calc(14px + env(safe-area-inset-top));left:calc(14px + env(safe-area-inset-left));z-index:3}
.dz-tools{position:absolute;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:16px;z-index:2}
.dz-t{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:rgba(4,7,34,.55);color:#eef2ff;box-shadow:inset 0 0 0 2px rgba(191,230,255,.35);transition:transform .1s ease-out,background .2s}
.dz-t .ic{width:32px;height:32px}
.dz-t:active{transform:scale(.92)}
.dz-t[aria-pressed="true"]{background:#bfe6ff;color:var(--ink);box-shadow:none}
.dz-panel{grid-area:panel;min-height:0;display:flex;flex-direction:column;gap:12px;margin:14px;margin-inline-end:0;padding:14px;border-radius:30px;background:var(--paper);color:var(--ink);box-shadow:0 8px 0 var(--edge),0 22px 40px rgba(3,6,32,.5)}
@media (orientation:portrait){.dz-panel{margin:0 12px calc(12px + env(safe-area-inset-bottom));max-height:46vh}}
.dz-tabs{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
.dz-tab{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px 6px;border-radius:18px;color:var(--ink2);font-size:15px;font-weight:600;transition:background .2s,color .2s,transform .1s}
.dz-tab .ic{width:34px;height:34px}
.dz-tab:active{transform:scale(.94)}
.dz-tab[aria-selected="true"]{background:var(--t);color:#fff;box-shadow:0 4px 0 var(--e)}
.dz-opts{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px;align-content:start;padding:6px 4px 10px}
@media (orientation:portrait){.dz-opts{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:112px;overflow-x:auto;overflow-y:hidden;padding-bottom:12px}}
.dz-o{position:relative;height:0;padding-top:100%;border-radius:22px;background:#fff;box-shadow:0 5px 0 var(--edge);overflow:hidden;transition:transform .1s ease-out,box-shadow .1s}
.dz-o img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .25s}
.dz-o img.in{opacity:1}
.dz-o .ic{position:absolute;inset:0;margin:auto;width:46%;height:46%;color:var(--edge)}
.dz-o:active{transform:translateY(4px);box-shadow:0 1px 0 var(--edge)}
.dz-o[aria-pressed="true"]{box-shadow:0 0 0 5px var(--t),0 5px 0 5px var(--e)}
.dz-sw{display:flex;flex-direction:column;gap:8px}
.dz-row{display:flex;align-items:center;gap:10px;padding:9px 8px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-mask-image:linear-gradient(to left,transparent,#000 18px,#000 calc(100% - 26px),transparent);mask-image:linear-gradient(to left,transparent,#000 18px,#000 calc(100% - 26px),transparent)}
.dz-row::-webkit-scrollbar{display:none}
.dz-mode{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:5px;border-radius:22px;background:var(--paper2)}
.dz-m{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;border-radius:17px;font-size:21px;font-weight:700;color:var(--ink2);transition:background .2s,color .2s}
.dz-m .ic{width:30px;height:30px}
.dz-m[aria-pressed="true"]{background:#fff;color:var(--ink);box-shadow:0 3px 0 var(--edge)}
.dz[data-m=build] .dz-tabs,.dz[data-m=dress] [data-for=build],.dz[data-m=build] [data-for=dress]{display:none}
.dz[data-m=build] .dz-opts{grid-template-columns:repeat(auto-fill,minmax(84px,1fr))}
.dz-t[data-act=erase][aria-pressed="true"]{background:#ffb3c1;color:#5a0b1f}
.dz-t[data-act=paint][aria-pressed="true"]{background:var(--pc,#ffd36b);color:var(--pf,#1b1030)}
.dz[data-m=build] .dz-opts{touch-action:pan-y}
.dz-chip{position:fixed;left:0;top:0;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:24px;background:#fff;box-shadow:0 16px 30px rgba(3,6,32,.45),0 0 0 4px var(--t,#8346c2);pointer-events:none;z-index:20;transition:opacity .12s}
.dz-chip img{width:100%;height:100%;object-fit:contain}
.dz-o.dl{background:linear-gradient(180deg,#efe6ff,#fff)}
@media (orientation:portrait){.dz[data-m=build] .dz-opts{grid-auto-columns:92px;touch-action:pan-x}}
.dz-row>.ic{flex:none;width:30px;height:30px;color:var(--ink2)}
.dz-c{flex:none;width:58px;height:58px;border-radius:50%;background:var(--c);box-shadow:inset 0 -4px 0 rgba(0,0,0,.18),0 0 0 3px #fff,0 0 0 4px var(--edge);transition:transform .12s}
.dz-c:active{transform:scale(.9)}
.dz-c[aria-pressed="true"]{transform:scale(1.12);box-shadow:inset 0 -4px 0 rgba(0,0,0,.18),0 0 0 3px #fff,0 0 0 6px var(--t)}
.dz-load{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;transition:opacity .4s}
.dz-load svg{width:84px;height:84px;animation:dzspin 2.4s linear infinite;color:#bfe6ff}
.dz.ready .dz-load{opacity:0}
@keyframes dzspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.dz-load svg{animation:none}}
`;function dd(){let i=new $i;i.add(new me(new jn(10,10,10),new mi({color:"#2b2433",side:$e})));let t=(e,n,s,r,a)=>{let o=new me(new Ri(e,n),new mi({color:new Ft(s).multiplyScalar(r),side:dn}));o.position.set(...a),o.lookAt(0,0,0),i.add(o)};return t(6,6,"#ffeedd",8,[1.4,4.4,2]),t(8,3,"#ffd9b8",2.2,[0,-3.6,3.2]),t(1.6,6,"#e2ecff",3.5,[-4.6,.6,2.2]),t(6,.7,"#fff6ee",5,[0,1.6,-4.6]),i}async function rg(i,t){if(!document.getElementById("dz-css")){let v=document.createElement("style");v.id="dz-css",v.textContent=pm,document.head.appendChild(v)}i.innerHTML=`<div class="dz" data-m="dress">
    <div class="dz-panel"><div class="dz-mode"><button class="dz-m" data-mode="dress" aria-pressed="true">${sn("doll")}\u05D1\u05D5\u05D1\u05D4</button><button class="dz-m" data-mode="build" aria-pressed="false">${sn("brick")}\u05D1\u05E0\u05D9\u05D9\u05D4</button></div><div class="dz-tabs" role="tablist"></div><div class="dz-opts"></div><div class="dz-sw"></div></div>
    <div class="dz-stage"><canvas aria-label="\u05D4\u05D1\u05D5\u05D1\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E1\u05D5\u05D1\u05D1 \u05D0\u05D5\u05EA\u05D4 \u05E2\u05DD \u05D4\u05D0\u05E6\u05D1\u05E2"></canvas>
      <div class="dz-tools">
        <button class="dz-t" data-for="dress" data-act="mix" aria-label="\u05E2\u05E8\u05D1\u05D5\u05D1">${sn("mix")}</button>
        <button class="dz-t" data-for="dress" data-act="apart" aria-label="\u05DC\u05E4\u05E8\u05E7 \u05D5\u05DC\u05D7\u05D1\u05E8" aria-pressed="false">${sn("apart")}</button>
        <button class="dz-t" data-for="dress" data-act="spin" aria-label="\u05E1\u05D9\u05D1\u05D5\u05D1" aria-pressed="false">${sn("spin")}</button>
        <button class="dz-t" data-for="build" data-act="undo" aria-label="\u05D1\u05D9\u05D8\u05D5\u05DC">${sn("undo")}</button>
        <button class="dz-t" data-for="build" data-act="turn" aria-label="\u05DC\u05E1\u05D5\u05D1\u05D1 \u05D0\u05EA \u05D4\u05DC\u05D1\u05E0\u05D4">${sn("turn")}</button>
        <button class="dz-t" data-for="build" data-act="paint" aria-label="\u05DC\u05E6\u05D1\u05D5\u05E2 \u05DC\u05D1\u05E0\u05D4" aria-pressed="false">${sn("paint")}</button>
        <button class="dz-t" data-for="build" data-act="erase" aria-label="\u05DE\u05D7\u05E7" aria-pressed="false">${sn("erase")}</button>
        <button class="dz-t" data-for="build" data-act="trash" aria-label="\u05DC\u05E4\u05E0\u05D5\u05EA \u05D4\u05DB\u05D5\u05DC">${sn("trash")}</button>
      </div>
      <div class="dz-load"><svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M0-10V10M-8.7-5L8.7 5M-8.7 5L8.7-5M0-6l-2.4-2.4M0-6l2.4-2.4M0 6l-2.4 2.4M0 6l2.4 2.4"/></svg></div>
    </div>
    <button class="ib dz-home" aria-label="\u05DC\u05DE\u05E1\u05DA \u05D4\u05E4\u05EA\u05D9\u05D7\u05D4">${sn("home")}</button>
  </div>`;let e=v=>i.querySelector(v),n=e(".dz"),s=e(".dz-stage"),r=e("canvas");e(".dz-home").addEventListener("click",()=>{t.sfx.tap(),t.home()});let a=new Xr({canvas:r,antialias:!0,alpha:!0});a.setPixelRatio(Math.min(devicePixelRatio||1,2)),a.toneMapping=zs,a.toneMappingExposure=1,a.shadowMap.enabled=!0,a.shadowMap.type=ji;let o=new $i,l=new ss(a).fromScene(dd(),.02).texture;o.environment=l,o.environmentIntensity=1;let h=new tn(26,1,5,1e3);o.add(new Us("#fff1e4","#6b4a3c",.4));let u=new Ki("#fff0dc",2.15);u.position.set(40,90,70),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-30,right:30,top:60,bottom:-10,near:20,far:200}),u.shadow.bias=-6e-4,u.shadow.normalBias=.09,u.shadow.radius=5,o.add(u);let d=new Ki("#d4e2ff",1.05);d.position.set(-50,45,-95),o.add(d);let f=new ve;o.add(f);let _=[[0,-5],[15.2,-5],[16.6,-4.2],[17,-2.6],[16.6,-1],[15.6,-.1],[14,.15],[0,.2]].map(([v,E])=>new qt(v,E)),S=new me(new Rr(_,96),new un({color:"#f4f8ff",roughness:.55,sheen:1,sheenColor:new Ft("#bfe6ff"),sheenRoughness:.4}));S.receiveShadow=!0,f.add(S);let m=(()=>{let v=document.createElement("canvas");v.width=v.height=512;let E=v.getContext("2d");for(let rt=0;rt<260;rt++){let Tt=Math.random()*6.283,$t=Math.sqrt(Math.random())*250;E.fillStyle=`rgba(255,255,255,${.5+Math.random()*.5})`,E.beginPath(),E.arc(256+Math.cos(Tt)*$t,256+Math.sin(Tt)*$t,Math.random()*1.8+.4,0,7),E.fill()}let N=new gi(v);N.colorSpace=Ve;let $=new me(new Ar(14,64),new mi({map:N,transparent:!0,depthWrite:!1,opacity:.7}));return $.rotation.x=-Math.PI/2,$.position.y=.22,$})();f.add(m);let p=(()=>{let v=document.createElement("canvas");v.width=v.height=128;let E=v.getContext("2d"),N=E.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(10,14,50,.42)"),N.addColorStop(1,"rgba(10,14,50,0)"),E.fillStyle=N,E.fillRect(0,0,128,128);let $=new me(new Ri(22,18),new mi({map:new gi(v),transparent:!0,depthWrite:!1}));return $.rotation.x=-Math.PI/2,$.position.y=.25,$})();f.add(p);let T=await Wu(t.parts),R=new $s(T);f.add(R.root);let w=v=>v==="me"?R.spec:as.find(E=>E.id===v),C=.5,M=new al(T,{tween:(...v)=>ht(...v),ease:jr,sfx:t.sfx,dollOK:v=>v==="me"||as.some(E=>E.id===v),doll:v=>{let E=new ve;if(g!=="build")return E.userData.pending=!0,E;let N=new $s(T,{res:C});return N.set({...w(v.color)}),v.look=JSON.stringify(N.spec),N.root.userData.doll=N,N.root},free:v=>{let E=v.userData.doll;if(E)for(let N in E.slot)E.drop(E.slot[N])},land:v=>{let E=new qe().setFromObject(v),N=E.getCenter(new z);N.y=E.max.y;let $=f.worldToLocal(N.clone()),rt=Math.max(E.max.x-E.min.x,E.max.z-E.min.z)*.5;It($,{n:16,ring:rt,speed:10,life:380,size:2.6,fall:4,col:"#ffffff"}),t.sfx.click(Math.min(1.6,1+Math.max(0,$.y)/120))}});M.group.visible=!1,f.add(M.group);let g="dress",b="brick2x4",U="me",L=ol[0],F=0,O=!1,k=!1,P=null,H=null,X=null,Y={dress:{yaw:-.35,pitch:.12,zoom:1,vy:0,lo:-.12,hi:.55,zmax:2.8},build:{yaw:-.55,pitch:.62,zoom:1,vy:0,lo:.12,hi:1.25,zmax:2.6}},j=Y.dress,q=1,et=1;function ot(){let v=j.zoom,E=g==="build",N=new z(0,E?4+(v-1)*6:se.lerp(se.lerp(24,37,se.clamp((v-1)/1.6,0,1)),33,Xn),0),$=(E?132:66+6*Xn)/v,rt=(E?196:52+24*Xn)/v,Tt=Math.tan(se.degToRad(h.fov/2)),$t=Math.max($/2/Tt,rt/2/Tt/h.aspect)+14;h.position.set(0,N.y+Math.sin(j.pitch)*$t,Math.cos(j.pitch)*$t),h.lookAt(N)}function Ct(){let v=s.getBoundingClientRect();q=Math.max(1,v.width),et=Math.max(1,v.height),a.setSize(q,et,!1),h.aspect=q/et,h.updateProjectionMatrix(),ot(),Q()}new ResizeObserver(Ct).observe(s);let Bt=new Set,tt=0,dt=!1,st=!0;function ht(v,E,N){let $={t0:performance.now(),ms:Js?1:v,step:E,done:N};return Bt.add($),Q(),$}function Q(){!tt&&st&&(tt=requestAnimationFrame(Et))}function Et(v){tt=0;for(let $ of[...Bt]){let rt=Math.min(1,(v-$.t0)/$.ms);$.step(rt),rt>=1&&(Bt.delete($),$.done&&$.done())}!Te&&Math.abs(j.vy)>4e-4&&(j.yaw+=j.vy,j.vy*=.93),dt&&(j.yaw+=.012),f.rotation.y=j.yaw,ot(),M.gh&&M.gh.visible&&(g!=="build"||O||k)&&M.preview(null);let E=ue(),N=Qt();if(E){let $=v/1e3;R.root.rotation.z=Math.sin($*1.1)*.012;for(let rt of["head","hair"])R.slot[rt]&&(R.slot[rt].rotation.y=Math.sin($*.5)*.13+Math.sin($*1.27)*.035);for(let[rt,Tt]of[["armL",0],["armR",2.4]]){let $t=Bi(rt);$t&&!$t.userData.busy&&$t.quaternion.setFromAxisAngle(Le,Math.sin($*.8+Tt)*.06)}}if(N){let $=v/1e3;for(let rt of Nn())if(rt.userData.off&&!rt.userData.busy&&rt.userData.at){let Tt=(Ks[rt.userData.piece]||1)*4.1;rt.position.copy(rt.userData.at),rt.position.y+=Math.sin($*1.5+Tt)*.45,rt.quaternion.copy(rt.userData.atQ).multiply(Je.setFromAxisAngle(we,Math.sin($*.9+Tt)*.12))}}Qs.uniforms.uA.value=Xn,a.render(o,h),Bt.size||dt||!Te&&Math.abs(j.vy)>4e-4?Q():(E||N)&&(clearTimeout(Mt),Mt=setTimeout(Q,33))}let Ut=performance.now(),Mt=0,Jt=!1,ue=()=>st&&g==="dress"&&!Js&&!I&&!Jt&&performance.now()-Ut<2e4,Qt=()=>st&&g==="dress"&&!Js&&I&&!Jt&&performance.now()-Ut<2e4,Le=new z(1,0,0),we=new z(0,1,0),Je=new en,xe=()=>{Ut=performance.now(),Q()};(function v(){setTimeout(()=>{let E=Bi("head")?.children[0]?.material,N=E&&E.userData.u;N&&st&&g==="dress"&&!Js&&!Jt&&(N.uBlink.value.x=1,Q(),setTimeout(()=>{N.uBlink.value.x=0,Q(),Math.random()<.2&&setTimeout(()=>{N.uBlink.value.x=1,Q(),setTimeout(()=>{N.uBlink.value.x=0,Q()},110)},160)},120)),v()},2400+Math.random()*3600)})();let Ae=new Map,Te=!1,ye=null,rn=0,an=1;r.addEventListener("pointerdown",v=>{xe();try{r.setPointerCapture(v.pointerId)}catch{}if(Ae.set(v.pointerId,{x:v.clientX,y:v.clientY}),Ae.size===1&&(Te=!0,ye={x:v.clientX,y:v.clientY,t:performance.now(),moved:0},j.vy=0,Re(v),I&&g==="dress"&&na(v),g==="build"&&!O&&!k)){oe(v);let E=_t();H=E&&E.object.userData.brick||null}if(Ae.size===2){let[E,N]=[...Ae.values()];rn=Math.hypot(E.x-N.x,E.y-N.y),an=j.zoom,ye=null,Pe&&vt(!1),X&&lt(),H=null}}),r.addEventListener("pointerleave",v=>{v.pointerType!=="touch"&&!Ae.size&&(M.preview(null),Q())}),r.addEventListener("pointermove",v=>{let E=Ae.get(v.pointerId);if(!E){v.pointerType!=="touch"&&!Ae.size&&Re(v);return}let N=v.clientX-E.x,$=v.clientY-E.y;if(E.x=v.clientX,E.y=v.clientY,Ae.size===2){let[rt,Tt]=[...Ae.values()];j.zoom=se.clamp(an*Math.hypot(rt.x-Tt.x,rt.y-Tt.y)/(rn||1),.85,j.zmax),Q();return}if(ye&&(ye.moved+=Math.abs(N)+Math.abs($),ye.moved>=10&&!X&&M.preview(null)),Pe){(!ye||ye.moved>=6)&&W(v);return}if(H&&!X&&ye&&ye.moved>=8&&H.obj&&(X=H,M.lift(X),t.sfx.tap()),X){V(v);return}H||(j.yaw+=N*.011,j.vy=N*.011*.6,j.pitch=se.clamp(j.pitch+$*.004,j.lo,j.hi),dt&&ft(!1),Q())});let B=v=>{if(Ae.delete(v.pointerId)&&Ae.size===0){Te=!1;let E=ye&&ye.moved<10&&performance.now()-ye.t<700;X?lt():Pe?vt(E):E?Me(v):M.preview(null),ye=null,H=null,Q()}};r.addEventListener("pointerup",B),r.addEventListener("pointercancel",B),r.addEventListener("wheel",v=>{v.preventDefault(),j.zoom=se.clamp(j.zoom*Math.exp(-v.deltaY*.0015),.85,j.zmax),Q()},{passive:!1});let Fe=new Dr;function oe(v){let E=r.getBoundingClientRect();Fe.setFromCamera(new qt((v.clientX-E.left)/E.width*2-1,-(v.clientY-E.top)/E.height*2+1),h)}function Me(v){if(oe(v),g==="build")return Ht();let E=Fe.intersectObject(R.root,!0)[0];if(!E)return;let N={head:"face",hair:"hair",top:"top",bottom:"bottom",cape:"cape"}[E.object.userData.cat],$=/^arm/.test(E.object.userData.piece)&&zi(E.object);N&&(t.sfx.tap(),Ke(N),$?Rt($):Xt([{head:"head"}[E.object.userData.cat]||E.object.userData.cat]))}function _t(v){let E=[...M.plate,...M.bricks.map(N=>N.obj).filter(N=>N&&N!==v)];return Fe.intersectObjects(E,!0)[0]}function Re(v){if(g!=="build"||O||k||X){X||M.preview(null);return}oe(v);let E=_t();M.preview(b,L,F,E?M.cellOf(E):null),Q()}function Ot(v){let E=M.place(b,b==="doll"?U:L,F,v);if(!E)return M.preview(b,L,F,v),M.nope(),t.sfx.tap(),null;M.preview(null),P=E,J(),b==="doll"&&setTimeout(()=>t.sfx.chime(),280);let N=M.bricks.length;return[10,25,50,100,200].includes(N)&&setTimeout(()=>{ct(),t.sfx.chime()},300),E}function Ht(){let v=_t();if(!v)return;let E=v.object.userData.brick;if(O){E&&(M.remove(E),t.sfx.tap(),J());return}if(k){E&&M.paint(E,L)?(t.sfx.click(1.2),J()):t.sfx.tap();return}let N=M.cellOf(v);N&&Ot(N)}let A=new _n,x=new z;function V(v){oe(v);let E=_t(X.obj),N=E?M.cellOf(E):null,$=null;N||(A.setFromNormalAndCoplanarPoint(we,M.group.getWorldPosition(x)),Fe.ray.intersectPlane(A,x)&&($=M.group.worldToLocal(x.clone()),$.clampLength(0,110))),M.hover(X,N,$),Q()}function lt(){let v=M.land(X),E=X;X=null,H=null,v==="away"?(t.sfx.tap(),P=null):P=E,J(),Q()}function at(v){let E=u.shadow.camera;Object.assign(E,v?{left:-95,right:95,top:110,bottom:-75}:{left:-30,right:30,top:60,bottom:-10}),E.updateProjectionMatrix(),u.shadow.mapSize.set(v?2048:1024,v?2048:1024),u.shadow.map&&(u.shadow.map.dispose(),u.shadow.map=null)}function pt(v){if(v===g)return;g=v,n.dataset.m=v,i.querySelectorAll(".dz-m").forEach(N=>N.setAttribute("aria-pressed",N.dataset.mode===v));let E=v==="build";E&&(I&&ll(),ft(!1));for(let N of[S,m,p,R.root])N.visible=!E;M.group.visible=E,E?mt():X&&lt(),at(E),j=Y[v],j.vy=0,ln(),ra(),Q()}i.querySelector(".dz-mode").addEventListener("click",v=>{let E=v.target.closest(".dz-m");E&&(t.sfx.tap(),pt(E.dataset.mode))});let yt=()=>{try{return JSON.parse(localStorage.getItem(hd)||"{}")}catch{return{}}};function J(){try{let v=yt();v[St]=M.save(),localStorage.setItem(hd,JSON.stringify(v))}catch{}}function nt(){M.load(yt()[St])||M.put({kind:"doll",color:"me",r:0,...M.fit("doll",0,4,11)},!1)}function mt(){let v=JSON.stringify(R.spec);for(let E of M.dolls)E.obj&&(E.obj.userData.pending||E.color==="me"&&E.look!==v)&&M.remake(E)}let I=!1,it=v=>v==="top"||v==="cape"?bn.torso:v==="head"||v==="hair"?bn.head:0;function K(v,E){E.position.y=it(v),E.position.z=0}let xt=(()=>{let v=document.createElement("canvas");v.width=v.height=64;let E=v.getContext("2d"),N=E.createRadialGradient(32,32,0,32,32,30);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.25,"rgba(255,255,255,.55)"),N.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=N,E.fillRect(0,0,64,64),E.fillStyle="#fff",E.beginPath();for(let rt=0;rt<8;rt++){let Tt=rt*Math.PI/4,$t=rt%2?5:30;E.lineTo(32+Math.sin(Tt)*$t,32+Math.cos(Tt)*$t)}E.closePath(),E.fill();let $=new gi(v);return $.colorSpace=Ve,$})(),ut={bottom:8,top:31,cape:31,head:47,hair:50};function gt(v,E){return{bottom:E.bottomC,top:E.topC,cape:E.capeC||"#bfe6ff",head:E.skin,hair:E.hairC}[v]||"#ffffff"}function It(v,{n:E=26,col:N="#ffffff",speed:$=15,up:rt=.9,life:Tt=560,size:$t=2.4,ring:Vt=0,fall:ke=12,spread:He=0}={}){if(Js)return;let Tn=new Float32Array(E*3),Yn=[],Zn=[],Un=new Ft(N).lerp(new Ft("#ffffff"),.35);for(let gn=0;gn<E;gn++){let En=Vt?gn/E*Math.PI*2:Math.random()*Math.PI*2,sr=$*(Vt?1:.5+Math.random()),cl=Vt?.25:Math.random()*rt+.2;Yn.push([Math.cos(En)*sr,cl*sr,Math.sin(En)*sr]),Zn.push(Vt?[Math.cos(En)*Vt,0,Math.sin(En)*Vt]:[(Math.random()-.5)*He,Math.random()*He*.3,(Math.random()-.5)*He])}let $n=new Ye;$n.setAttribute("position",new We(Tn,3));let Gi=new Ds({map:xt,color:Un,size:$t,transparent:!0,depthWrite:!1,blending:Nr}),Vi=new br($n,Gi);Vi.position.copy(v),f.add(Vi),ht(Tt,gn=>{for(let En=0;En<E;En++){let[sr,cl,pd]=Yn[En],[md,gd,_d]=Zn[En];Tn[En*3]=md+sr*gn*.5,Tn[En*3+1]=gd+cl*gn*.5-ke*gn*gn,Tn[En*3+2]=_d+pd*gn*.5}$n.attributes.position.needsUpdate=!0,Gi.opacity=1-gn*gn,Gi.size=$t*(1-gn*.5)},()=>{f.remove(Vi),$n.dispose(),Gi.dispose()})}function Kt(v,E){g==="dress"&&It(new z(0,ut[v]||30,0),{col:E})}function ct(){It(new z(0,70,0),{n:90,col:"#dff4ff",speed:6,up:.2,life:1800,size:3.2,fall:75,spread:120})}function Dt(v,{quiet:E=!1,stagger:N=0}={}){let $=R.diff(v);if(!$.size)return;let rt=R.build(v,$),Tt=["bottom","top","cape","head","hair"].filter(Vt=>rt[Vt]),$t=R.place(rt,!0);R.spec={...v},I&&(Nn().some(Vt=>Vt.userData.off)?tr():ta()),Gt(),xe(),Js||ht(170,Vt=>{let ke=Math.sin(Vt*Math.PI);R.root.scale.set(1+ke*.02,1-ke*.045,1+ke*.02)},()=>R.root.scale.setScalar(1)),$t.forEach((Vt,ke)=>{let He=Vt.position.x,Tn=Vt.position.y,Yn=Vt.scale.x,Zn=ke%2?1:-1;ht(300,Un=>{let $n=hm(Un);Vt.position.x=He+Zn*$n*18,Vt.position.y=Tn+Math.sin(Un*Math.PI*.8)*9,Vt.rotation.z=-Zn*$n*2.2,Vt.scale.setScalar(Yn*(1-$n*.7))},()=>R.drop(Vt))}),Tt.forEach((Vt,ke)=>{let He=rt[Vt];K(Vt,He);let Tn=He.position.y,Yn=140+ke*(N||70);He.position.y=Tn+22,He.scale.setScalar(.001);let Zn=performance.now();ht(Yn+420,()=>{let Un=(performance.now()-Zn-Yn)/420;if(Un<0)return;let $n=jr(Math.min(1,Un));He.position.y=Tn+22*(1-$n);let Gi=Math.min(1,Un*1.7),Vi=Gi<1?Gi*1.08:1.08-.08*Math.min(1,(Un-1/1.7)/.3),gn=Un>.72?1-Math.sin((Un-.72)/.28*Math.PI)*.07:1;He.scale.set(Vi,Vi*gn,Vi)},()=>{He.position.y=Tn,He.scale.setScalar(1),E||Kt(Vt,gt(Vt,v))})}),E||setTimeout(()=>t.sfx.click(),140+(Tt.length-1)*(N||70)+300)}function Xt(v){for(let E of v){let N=R.slot[E];if(!N)continue;let $=it(E);ht(320,rt=>{N.position.y=$+Math.sin(rt*Math.PI)*2.2},()=>{N.position.y=$})}}let bt={hair:[-21,51,0,0,.7,0],head:[21,50,2,0,-.45,0],armR:[-26,33,2,0,0,-.45],armL:[26,33,2,0,0,.45],torso:[-21,13,6,0,.45,0],skirt:[0,15,-24,0,0,0],hips:[20,7,8,0,-.5,0],cape:[0,21,-19,0,0,0]},le=Object.keys(bt),Ee=7.5;function Dn(v){if(v.userData.mid)return v.userData.mid;let E=new qe,N=new qe,$=new ie;v.updateMatrixWorld(!0);let rt=v.matrixWorld.clone().invert();return v.traverse(Tt=>{Tt.isMesh&&(Tt.geometry.boundingBox||Tt.geometry.computeBoundingBox(),E.union(N.copy(Tt.geometry.boundingBox).applyMatrix4($.multiplyMatrices(rt,Tt.matrixWorld))))}),v.userData.mid=E.getCenter(new z)}let Ks={hips:.82,skirt:.86,torso:.95,cape:1,armR:1.1,armL:1.16,head:1.26,hair:1.4};function Nn(){let v=[];for(let E in R.slot)for(let N of R.slot[E].children)N.userData.home&&N.userData.piece!=="legs"&&v.push(N);return v.sort((E,N)=>le.indexOf(E.userData.piece)-le.indexOf(N.userData.piece))}function Bi(v){for(let E in R.slot)for(let N of R.slot[E].children)if(N.userData.piece===v)return N;return null}let zi=v=>{for(;v&&!v.userData.home;)v=v.parent;return v},Xn=0,Pe=null,js=0,Qs=new Cn({transparent:!0,depthWrite:!1,uniforms:{uC:{value:new Ft("#cdeeff")},uA:{value:0}},vertexShader:"varying vec3 vN, vV; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec3 vN, vV; void main() { float r = 1. - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uC, uA * (.06 + .62 * r * r * r)); }"}),ni=null;function ki(v){let E=v.isMesh?new me(v.geometry,Qs):new ve;E.position.copy(v.position),E.quaternion.copy(v.quaternion),E.scale.copy(v.scale),v.isMesh&&(E.raycast=()=>{},E.renderOrder=2);for(let N of v.children)(N.isMesh||N.isGroup)&&E.add(ki(N));return E}function tr(){Hi(),ni=new ve,R.root.add(ni);for(let v in R.slot){let E=new ve;E.position.y=it(v),ni.add(E);for(let N of R.slot[v].children)if(N.userData.home&&N.userData.piece!=="legs"){let $=ki(N);$.position.copy(N.userData.home.p),$.quaternion.copy(N.userData.home.q),$.visible=!!N.userData.off,N.userData.ghost=$,E.add($)}}}function Hi(){ni&&(ni.removeFromParent(),ni=null)}let ii=(v,E)=>{let N=Xn;ht(650,$=>{Xn=N+(v-N)*jr($)},E)};function Qr(v,E,N,$,rt,Tt){let $t=v.position.clone(),Vt=v.quaternion.clone(),ke=performance.now(),He=++js,Tn=Math.min(6,$t.distanceTo(E)*.35);v.userData.flight=He,v.userData.busy=!0,ht($+rt,()=>{if(v.userData.flight!==He)return;let Yn=Math.min(1,Math.max(0,(performance.now()-ke-rt)/$)),Zn=jr(Yn);v.position.lerpVectors($t,E,Zn),v.position.y+=Math.sin(Yn*Math.PI)*Tn,v.quaternion.slerpQuaternions(Vt,N,Zn)},()=>{v.userData.flight===He&&(v.position.copy(E),v.quaternion.copy(N),v.userData.busy=!1,Tt&&Tt())})}function er(v,E=0){let N=bt[v.userData.piece]||[0,60,0],$=new en().setFromEuler(new zn(N[3]||0,N[4]||0,N[5]||0)),rt=new z(N[0],N[1]-it(od[v.userData.piece]),N[2]).sub(Dn(v).clone().applyQuaternion($));v.userData.off=!0,v.userData.at=rt,v.userData.atQ=$,v.userData.ghost&&(v.userData.ghost.visible=!0),Qr(v,rt,$,460,E),setTimeout(()=>t.sfx.tap(),E+40)}function os(v,E=0,N=!1){let $=v.userData.home;v.userData.off=!1,Qr(v,$.p,$.q,N?380:260,E,()=>{if(v.userData.ghost&&(v.userData.ghost.visible=!1),N)return;t.sfx.click(Ks[v.userData.piece]||1);let rt=new qe().setFromObject(v),Tt=f.worldToLocal(rt.getCenter(new z));It(Tt,{n:14,ring:Math.min(5,(rt.max.x-rt.min.x)*.4),speed:8,life:380,size:2.2,fall:3,col:"#ffffff"});let $t=v.scale.clone();ht(170,Vt=>{let ke=Math.sin(Vt*Math.PI);v.scale.set($t.x*(1+ke*.05),$t.y*(1-ke*.08),$t.z*(1+ke*.05))},()=>v.scale.copy($t)),I&&Nn().every(Vt=>!Vt.userData.off)&&ta()})}function ta(){I=!1,e("[data-act=apart]").setAttribute("aria-pressed",!1),ii(0,()=>{I||Hi()}),setTimeout(()=>{t.sfx.chime(),It(new z(0,30,0),{n:44,col:"#dff4ff",speed:17,life:950,spread:8}),Xt(["bottom","top","cape","head","hair"])},260)}function ea(v){if(Pe&&vt(!1),I=v,e("[data-act=apart]").setAttribute("aria-pressed",v),v){ft(!1),R.root.rotation.z=0;for(let E of["head","hair"])R.slot[E]&&(R.slot[E].rotation.y=0);tr(),Nn().forEach((E,N)=>er(E,60+N*70)),ii(1)}else Nn().filter(E=>E.userData.off||E.userData.busy).forEach((E,N)=>os(E,N*50,!0)),setTimeout(()=>t.sfx.click(),330),ii(0,()=>{I||Hi()})}function ll(){Pe=null,I=!1,Xn=0,e("[data-act=apart]").setAttribute("aria-pressed",!1);for(let v of Nn())v.userData.flight=0,v.userData.busy=!1,v.userData.off=!1,v.position.copy(v.userData.home.p),v.quaternion.copy(v.userData.home.q);Hi()}function na(v){oe(v);let E=Fe.intersectObject(R.root,!0).filter(rt=>{let Tt=zi(rt.object);return Tt&&Tt.userData.piece!=="legs"}),N=E.find(rt=>zi(rt.object).userData.off)||E[0],$=N&&zi(N.object);$&&($.userData.flight=0,$.userData.busy=!0,Pe={g:$,plane:new _n().setFromNormalAndCoplanarPoint(h.getWorldDirection(new z),N.point),grab:$.parent.worldToLocal(N.point.clone()).sub($.position)})}let y=new z,D=new z,Z=new z;function G(v,E){return v.parent.localToWorld(y.copy(E)),v.parent.localToWorld(D.copy(v.userData.home.p)),h.getWorldDirection(Z),y.sub(D),y.addScaledVector(Z,-y.dot(Z)).length()}function W(v){oe(v);let E=new z;if(!Fe.ray.intersectPlane(Pe.plane,E))return;let N=Pe.g,$=N.userData.home,rt=N.parent.worldToLocal(E).sub(Pe.grab),Tt=G(N,rt);Pe.lifted||(Pe.lifted=!0,t.sfx.tap(),N.userData.off||(N.userData.off=!0,N.userData.ghost&&(N.userData.ghost.visible=!0))),Tt<Ee&&rt.lerp($.p,.6*(1-Tt/Ee)),N.position.copy(rt),Tt<Ee*2&&N.quaternion.slerp($.q,.25),xe()}function vt(v){let E=Pe.g;if(Pe=null,E.userData.busy=!1,v){E.userData.off?os(E):er(E);return}G(E,E.position)<Ee?os(E):(E.userData.off=!0,E.userData.at=E.position.clone(),E.userData.atQ=E.quaternion.clone(),E.userData.ghost&&(E.userData.ghost.visible=!0))}function Rt(v){if(v.userData.busy)return;v.userData.busy=!0;let E=v.userData.home.q.clone(),N=new en;ht(1150,$=>{let rt=se.smoothstep($,0,.22)*(1-se.smoothstep($,.8,1));v.quaternion.copy(E).multiply(N.setFromAxisAngle(Le,-2.25*rt+Math.sin($*Math.PI*8)*.2*rt))},()=>{v.quaternion.copy(E),v.userData.busy=!1})}function ft(v){dt=v,e("[data-act=spin]").setAttribute("aria-pressed",v),Q()}let St=t.player,Lt=()=>{try{return JSON.parse(localStorage.getItem(cd)||"{}")}catch{return{}}};function Gt(){try{let v=Lt();v[St]=R.spec,localStorage.setItem(cd,JSON.stringify(v))}catch{}}let te=v=>v&&Ys[v.hair]&&il[v.face]&&Ui[v.top]&&Fi[v.bottom]&&yi[v.cape],Pt=()=>{let v=Lt()[St];return te(v)?v:{...as[1]}},Zt=new Xr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Zt.setSize(240,240,!1),Zt.toneMapping=zs,Zt.toneMappingExposure=.95;let _e=new $i;{let v=new ss(Zt);_e.environment=v.fromScene(dd(),.02).texture,v.dispose(),_e.environmentIntensity=1}_e.add(new Us("#fff1e4","#6b4a3c",.75));let de=new Ki("#fff3e2",2);de.position.set(40,80,90),_e.add(de);let ce=new tn(24,1,1,1e3),De=new $s(T),At=new Map;function ze(v,{focus:E,lift:N=.12,pad:$=1.04}={}){_e.add(v),v.updateMatrixWorld(!0);let rt=new qe().setFromObject(v);E==="face"&&(rt.min.y=bn.head-11,rt.max.y=bn.head+2,rt.min.x=-6,rt.max.x=6),E==="hair"&&rt.set(new z(-9,bn.head-15,-8),new z(9,bn.head+10,8));let Tt=rt.getCenter(new z),$t=rt.getSize(new z),Vt=Math.max($t.y,$t.x,$t.z*.8)/2*$,ke=Vt/Math.tan(se.degToRad(12));return ce.position.set(Tt.x,Tt.y+ke*N,Tt.z+ke),ce.lookAt(Tt),Zt.render(_e,ce),_e.remove(v),Zt.domElement.toDataURL("image/png")}function ae(v,E,N){let $=E.join(",")+"|"+JSON.stringify(v);if(At.has($))return At.get($);De.spec={};let rt=De.build(v,new Set(E)),Tt=new ve;for(let Vt of E)rt[Vt]&&Tt.add(rt[Vt]);Tt.rotation.y=-.42;let $t=ze(Tt,{focus:N});for(let Vt of E)rt[Vt]&&De.drop(rt[Vt]);return At.set($,$t),$t}function si(v,E){let N="b|"+v+"|"+E;if(At.has(N))return At.get(N);let $=new ve;for(let Tt of M.info[v].geos)$.add(new me(Tt,M.mat(E)));$.rotation.set(0,-.62,0);let rt=ze($,{lift:.7,pad:v==="tree"?1:1.25});return At.set(N,rt),rt}let Ne=e(".dz-tabs"),on=e(".dz-opts"),pn=e(".dz-sw"),qn=e(".dz-panel");Ne.innerHTML=ud.map(v=>`<button class="dz-tab" role="tab" data-cat="${v.id}" style="--t:${v.tint};--e:${v.edge}" aria-selected="false">${sn(v.id)}<span>${v.label}</span></button>`).join(""),Ne.addEventListener("click",v=>{let E=v.target.closest(".dz-tab");E&&(t.sfx.tap(),Ke(E.dataset.cat))});let Nt="doll",Ce=0;function Ke(v){Nt=v;let E=ud.find(N=>N.id===v);qn.style.setProperty("--t",E.tint),qn.style.setProperty("--e",E.edge),Ne.querySelectorAll(".dz-tab").forEach(N=>N.setAttribute("aria-selected",N.dataset.cat===v)),ln(),ra()}let fe=()=>R.spec;function Ie(){if(Nt==="doll")return as.map(E=>({id:E.id,label:E.label,on:!1,spec:E,slots:["bottom","top","cape","head","hair"]}));let v=fe();return Object.entries(dm[Nt]).map(([E,N])=>{let $,rt;return Nt==="hair"?($={...v,hair:E},rt=["head","hair"]):Nt==="face"?($={...v,face:E},rt=["head"]):Nt==="top"?($={...v,top:E,topC:N.color},rt=["top"]):Nt==="bottom"?($={...v,bottom:E,bottomC:N.color},rt=["bottom"]):($={...v,cape:E,capeC:N.color||v.capeC},rt=E==="none"?[]:["top","bottom","cape"]),{id:E,label:N.label,on:v[Nt]===E,spec:$,slots:rt,focus:Nt==="face"||Nt==="hair"?Nt:null}})}function ln(){if(g==="build")return fd();let v=Ie(),E=++Ce;on.innerHTML=v.map(rt=>`<button class="dz-o" data-id="${rt.id}" aria-label="${rt.label}" aria-pressed="${rt.on}">${rt.slots.length?'<img alt="">':sn("none")}</button>`).join(""),on.scrollTop=0,on.scrollLeft=0;let N=0,$=()=>{if(E!==Ce||N>=v.length)return;let rt=v[N],Tt=on.children[N]?.querySelector("img");N++,Tt&&(Tt.src=ae(rt.spec,rt.slots,rt.focus),Tt.onload=()=>Tt.classList.add("in")),setTimeout($,0)};requestAnimationFrame($)}let ia=["me",...as.map(v=>v.id)],zc=v=>v.startsWith("doll:")?b==="doll"&&U===v.slice(5):v===b;function fd(){let v=++Ce,E=[...ia.map(Tt=>"doll:"+Tt),...Bc.filter(Tt=>M.info[Tt])],N=Tt=>Tt==="doll:me"?"\u05D4\u05D1\u05D5\u05D1\u05D4 \u05E9\u05DC\u05D9":Tt.startsWith("doll:")?as.find($t=>$t.id===Tt.slice(5)).label:"\u05DC\u05D1\u05E0\u05D4";on.innerHTML=E.map(Tt=>`<button class="dz-o${Tt.startsWith("doll:")?" dl":""}" data-id="${Tt}" aria-label="${N(Tt)}" aria-pressed="${zc(Tt)}"><img alt="" draggable="false"></button>`).join("");let $=0,rt=()=>{if(v!==Ce||$>=E.length)return;let Tt=E[$],$t=on.children[$]?.querySelector("img");$++,$t&&($t.src=Tt.startsWith("doll:")?ae(w(Tt.slice(5)),["bottom","top","cape","head","hair"]):si(Tt,L),$t.onload=()=>$t.classList.add("in")),setTimeout(rt,0)};requestAnimationFrame(rt)}function kc(v){v.startsWith("doll:")?(b="doll",U=v.slice(5)):b=v,sa(null),on.querySelectorAll(".dz-o").forEach(E=>E.setAttribute("aria-pressed",zc(E.dataset.id)))}function Hc(){let v=new Ft(L===Oi?"#bfeff5":L),E=.2126*v.r+.7152*v.g+.0722*v.b,N=e("[data-act=paint]");N.style.setProperty("--pc",L===Oi?"#bfeff5":L),N.style.setProperty("--pf",E>.35?"#1b1030":"#ffffff")}function sa(v){O=v==="erase",k=v==="paint",e("[data-act=erase]").setAttribute("aria-pressed",O),e("[data-act=paint]").setAttribute("aria-pressed",k),v&&M.preview(null)}let mn=null,ri=null,Gc=0;on.addEventListener("pointerdown",v=>{let E=g==="build"&&v.isPrimary&&v.target.closest(".dz-o");mn=E?{id:E.dataset.id,el:E,pid:v.pointerId,x:v.clientX,y:v.clientY,on:!1}:null});let Vc=v=>{let E=r.getBoundingClientRect();return v.clientX>=E.left&&v.clientX<=E.right&&v.clientY>=E.top&&v.clientY<=E.bottom};addEventListener("pointermove",v=>{if(!mn||v.pointerId!==mn.pid)return;let E=v.clientX-mn.x,N=v.clientY-mn.y;if(!mn.on){if(!(innerHeight>innerWidth?N<-14&&-N>Math.abs(E)*1.2:Math.abs(E)>14&&Math.abs(E)>Math.abs(N)*1.2)){Math.hypot(E,N)>14&&(mn=null);return}mn.on=!0,kc(mn.id),t.sfx.tap(),ri=document.createElement("div"),ri.className="dz-chip",ri.style.setProperty("--t",b==="doll"?"#8346c2":L),ri.innerHTML=`<img alt="" src="${mn.el.querySelector("img")?.src||""}">`,document.body.appendChild(ri)}ri.style.transform=`translate(${v.clientX}px,${v.clientY}px)`;let $=Vc(v);if(ri.style.opacity=$?0:1,$){oe(v);let rt=_t();M.preview(b,L,F,rt?M.cellOf(rt):null)}else M.preview(null);Q()});let Wc=v=>{if(!mn||v.pointerId!==mn.pid)return;let E=mn;if(mn=null,!!E.on){if(ri?.remove(),ri=null,Gc=performance.now(),v.type==="pointerup"&&Vc(v)){oe(v);let N=_t(),$=N&&M.cellOf(N);if($){Ot($),Q();return}}M.preview(null),Q()}};addEventListener("pointerup",Wc),addEventListener("pointercancel",Wc),on.addEventListener("click",v=>{let E=v.target.closest(".dz-o");if(!E)return;if(g==="build"){performance.now()-Gc>400&&(kc(E.dataset.id),t.sfx.tap());return}let N=Ie().find($=>$.id===E.dataset.id);if(N){if(Nt==="doll")Dt({...N.spec},{stagger:90});else{let $=fe(),rt={...$,[Nt]:N.id};if(Nt==="top"&&$.top!==N.id&&(rt.topC=Ui[N.id].color),Nt==="bottom"&&$.bottom!==N.id&&(rt.bottomC=Fi[N.id].color),Nt==="cape"&&yi[N.id].color&&$.cape!==N.id&&(rt.capeC=yi[N.id].color),$[Nt]===N.id){Xt(fm[Nt]),t.sfx.tap();return}Dt(rt)}on.querySelectorAll(".dz-o").forEach($=>$.setAttribute("aria-pressed",Nt!=="doll"&&$===E)),Nt!=="face"&&Nt!=="doll"&&ra()}});function ls(v,E,N){let $=fe()[N];return`<div class="dz-row" data-key="${N}">${sn(v)}${E.map(rt=>`<button class="dz-c" style="--c:${rt}" data-c="${rt}" aria-label="\u05E6\u05D1\u05E2" aria-pressed="${$===rt}"></button>`).join("")}</div>`}function ra(){if(g==="build"){pn.innerHTML=`<div class="dz-row" data-key="brick">${sn("brick")}${ol.map(E=>`<button class="dz-c" style="--c:${E===Oi?"linear-gradient(135deg,#e8fbff,#9fdbe6)":E}" data-c="${E}" aria-label="\u05E6\u05D1\u05E2" aria-pressed="${E===L}"></button>`).join("")}</div><div class="dz-row" data-key="plate">${sn("plate")}${Kr.map(E=>`<button class="dz-c" style="--c:${E}" data-c="${E}" aria-label="\u05E6\u05D1\u05E2 \u05D4\u05DC\u05D5\u05D7" aria-pressed="${E===M.plateColor}"></button>`).join("")}</div>`;return}let v=fe();pn.innerHTML=Nt==="hair"?ls("hair",Uc,"hairC"):Nt==="face"?ls("skin",Nc,"skin")+ls("eye",Fc,"eyes"):Nt==="top"?ls("top",qs,"topC"):Nt==="bottom"?ls("bottom",qs,"bottomC"):Nt==="cape"&&v.cape!=="none"?ls("cape",qs,"capeC"):""}pn.addEventListener("click",v=>{let E=v.target.closest(".dz-c");if(!E)return;let N=E.closest(".dz-row").dataset.key,$=fe();if(N==="brick"||N==="plate"){t.sfx.tap(),N==="brick"?(L=E.dataset.c,Hc(),O&&sa(null),ln()):(M.setPlate(E.dataset.c),J(),Q()),E.closest(".dz-row").querySelectorAll(".dz-c").forEach(rt=>rt.setAttribute("aria-pressed",rt===E));return}$[N]!==E.dataset.c&&(Dt({...$,[N]:E.dataset.c},{stagger:40}),E.closest(".dz-row").querySelectorAll(".dz-c").forEach(rt=>rt.setAttribute("aria-pressed",rt===E)),clearTimeout(pn.t),pn.t=setTimeout(ln,500))});let nr=v=>{let E=Object.keys(v);return E[Math.random()*E.length|0]},ir=v=>v[Math.random()*v.length|0];e(".dz-tools").addEventListener("click",v=>{let E=v.target.closest(".dz-t");if(!E)return;let N=E.dataset.act;if(N==="mix"){let $=nr(Ui),rt=nr(Fi),Tt=Math.random()<.45?nr(yi):"none";if(Dt({hair:nr(Ys),hairC:ir(Uc),skin:ir(Nc),face:nr(il),eyes:ir(Fc),top:$,topC:Math.random()<.5?Ui[$].color:ir(qs),bottom:rt,bottomC:Math.random()<.5?Fi[rt].color:ir(qs),cape:Tt,capeC:yi[Tt].color||"#8b2635"},{stagger:110}),setTimeout(()=>t.sfx.chime(),900),!dt){let $t=j.yaw;ht(1400,Vt=>{j.yaw=$t+jr(Vt)*Math.PI*2})}setTimeout(()=>{ln(),ra()},700)}else N==="apart"?ea(!I):N==="spin"?(t.sfx.tap(),ft(!dt)):N==="undo"?M.undo()&&(t.sfx.tap(),J()):N==="turn"?(F=(F+1)%4,t.sfx.tap(),P&&P.obj&&M.bricks.includes(P)&&(M.turn(P),J())):N==="erase"?(sa(O?null:"erase"),t.sfx.tap()):N==="paint"?(sa(k?null:"paint"),t.sfx.tap()):N==="trash"&&M.clear()&&(t.sfx.chime(),J())}),R.set(Pt());for(let v in R.slot)K(v,R.slot[v]);return nt(),Hc(),Ct(),Ke("doll"),n.classList.add("ready"),{show(v){st=!0,v!==void 0&&v!==St&&(St=v,Dt(Pt(),{quiet:!0}),nt(),g==="build"&&mt()),Ct(),Ke(Nt),Q()},hide(){st=!1,dt=!1,e("[data-act=spin]").setAttribute("aria-pressed",!1)},dev:{doll:R,kick:()=>Q(),set:v=>Dt({...R.spec,...v},{quiet:!0}),view:v=>{Object.assign(j,v),ot(),Q()},still:(v=!0)=>{if(Jt=v,v){R.root.rotation.z=0;for(let E of["head","hair"])R.slot[E]&&(R.slot[E].rotation.y=0);for(let E of["armL","armR"])Bi(E)?.quaternion.identity()}Q()},apart:v=>ea(v),pieces:()=>Nn(),wave:v=>Rt(Bi(v)),frame:()=>Et(performance.now()),onScreen:v=>{let E=Bi(v),N=r.getBoundingClientRect(),$=Vt=>(Vt.project(h),[N.left+(Vt.x+1)/2*N.width,N.top+(1-Vt.y)/2*N.height]),rt=Dn(E),Tt=E.localToWorld(rt.clone()),$t=E.parent.localToWorld(rt.clone().applyQuaternion(E.userData.home.q).add(E.userData.home.p));return{now:$(Tt),home:$($t),off:!!E.userData.off}},cam:()=>h,scene:()=>o,renderer:()=>a,builder:()=>M,hires:v=>{C=v?1:.5},lights:v=>{for(let[E,N]of[[u,"key"],[d,"rim"]])N in v&&(E.visible=v[N]);o.traverse(E=>{E.isHemisphereLight&&"hemi"in v&&(E.visible=v.hemi)}),"env"in v&&(o.environmentIntensity=v.env)}}}}export{rg as mount};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
