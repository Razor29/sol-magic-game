var Eh=0,kl=1,wh=2;var ts=1,Ah=2,Bs=3,Li=0,Je=1,fn=2,es=0,zs=1,Ur=2,Hl=3,Gl=4,Rh=5;var ns=100,Ch=101,Ph=102,Ih=103,Lh=104,Dh=200,Nh=201,Uh=202,Fh=203,Vl=204,Wl=205,Oh=206,Bh=207,zh=208,kh=209,Hh=210,Gh=211,Vh=212,Wh=213,Xh=214,Ia=0,La=1,Da=2,Es=3,Na=4,Ua=5,Fa=6,Oa=7,Xl=0,qh=1,Yh=2,ti=0,ql=1,Yl=2,Zl=3,$l=4,Jl=5,Kl=6,ks=7;var jl=300,is=301,Hs=302,ao=303,oo=304,ws=1e3,Rn=1001,Ba=1002,qe=1003,Zh=1004;var Fr=1005;var hn=1006,lo=1007;var Hn=1008;var yn=1009,Ql=1010,tc=1011,Gs=1012,co=1013,Gn=1014,In=1015,Vn=1016,ho=1017,uo=1018,ss=1020,ec=35902,nc=35899,ic=1021,sc=1022,Wn=1023,fi=1026,xi=1027,fo=1028,po=1029,Di=1030,mo=1031;var go=1033,Or=33776,Br=33777,zr=33778,kr=33779,_o=35840,xo=35841,vo=35842,yo=35843,Mo=36196,So=37492,bo=37496,To=37488,Eo=37489,Hr=37490,wo=37491,Ao=37808,Ro=37809,Co=37810,Po=37811,Io=37812,Lo=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Ho=36492,Go=36494,Vo=36495,Wo=36283,Xo=36284,Gr=36285,qo=36286;var mr=2300,za=2301,Ca=2302,Il=2303,Ll=2400,Dl=2401,Nl=2402;var $h=3200;var Yo=0,Jh=1,vi="",We="srgb",gr="srgb-linear",_r="linear",fe="srgb";var Pa=7680;var Kh=519,jh=512,Qh=513,tu=514,rc=515,eu=516,nu=517,ac=518,oc=519,iu=35044;var lc="300 es",Cn=2e3,As=2001;function Ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){let i=xr("canvas");return i.style.display="block",i}var $c={},Rs=null;function cc(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function ru(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=ru(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=ru(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $i(...i){let t=i.join(" ");t in $c||($c[t]=!0,zt(...i))}function au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ou={[Ia]:Ia,[Da]:Fa,[Na]:Na,[Es]:Ua,[La]:La,[Fa]:Da,[Oa]:Oa,[Ua]:Es},Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jc=1234567,fr=Math.PI/180,Cs=180/Math.PI;function Vs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function hc(i,t){return(i%t+t)%t}function Cd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pd(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function Id(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function Ld(i,t=1){return t-Math.abs(hc(i,t*2)-t)}function Dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Nd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ud(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fd(i,t){return i+Math.random()*(t-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(Jc=i);let t=Jc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(i){return i*fr}function kd(i){return i*Cs}function Hd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*h,o*l);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(i,t){if(t.constructor===Float32Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cu(i,t){if(t.constructor===Float32Array)return i;let e=dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var re={DEG2RAD:fr,RAD2DEG:Cs,generateUUID:Vs,clamp:ee,euclideanModulo:hc,mapLinear:Cd,inverseLerp:Pd,lerp:pr,damp:Id,pingpong:Ld,smoothstep:Dd,smootherstep:Nd,randInt:Ud,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Hd,ceilPowerOfTwo:Gd,floorPowerOfTwo:uc,setQuaternionFromProperEuler:Vd,normalize:cu,denormalize:lu},_c=class _c{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_c.prototype.isVector2=!0;var Zt=_c,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(u!==S||c!==d||l!==f||h!==_){let m=c*d+l*f+h*_+u*S;m<0&&(d=-d,f=-f,_=-_,S=-S,m=-m);let p=1-o;if(m<.9995){let T=Math.acos(m),R=Math.sin(T);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R,c=c*p+d*o,l=l*p+f*o,h=h*p+_*o,u=u*p+S*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+_*o,u=u*p+S*o;let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+h*u+c*f-l*d,t[e+1]=c*_+h*d+l*u-o*f,t[e+2]=l*_+h*f+o*d-c*u,t[e+3]=h*_-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"YZX":this._x=d*h*u+l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u-d*f*_;break;case"XZY":this._x=d*h*u-l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u+d*f*_;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xc=class xc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xc.prototype.isVector3=!0;var k=xc,ul=new k,Kc=new nn,vc=class vc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],S=s[0],m=s[3],p=s[6],T=s[1],R=s[4],E=s[7],C=s[2],M=s[5],g=s[8];return r[0]=a*S+o*T+c*C,r[3]=a*m+o*R+c*M,r[6]=a*p+o*E+c*g,r[1]=l*S+h*T+u*C,r[4]=l*m+h*R+u*M,r[7]=l*p+h*E+u*g,r[2]=d*S+f*T+_*C,r[5]=d*m+f*R+_*M,r[8]=d*p+f*E+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,_=e*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=u*S,t[1]=(s*l-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(h*e-s*c)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(n*c-l*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var Xt=vc,dl=new Xt,jc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?_r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var ie=Wd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=xr("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var qd=0,pl=new k,un=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=hn,a=Hn,o=Wn,c=yn,l=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Vs(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=jl;un.DEFAULT_ANISOTROPY=1;var yc=class yc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],_=c[9],S=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,E=(f+1)/2,C=(p+1)/2,M=(h+d)/4,g=(u+S)/4,b=(_+m)/4;return R>E&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=M/n,r=g/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=b/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-_)*(m-_)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-_)/T,this.y=(u-S)/T,this.z=(d-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;var ue=yc,Ha=class extends Kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ga=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ro=class ro{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,_,S,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,_,S,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,_=o*h,S=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+_*l,e[5]=d-S*l,e[9]=-o*c,e[2]=S-d*l,e[6]=_+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,_=l*h,S=l*u;e[0]=d+S*o,e[4]=_*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-_,e[6]=S+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,_=l*h,S=l*u;e[0]=d-S*o,e[4]=-a*u,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*h,e[9]=S-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,_=o*h,S=o*u;e[0]=c*h,e[4]=_*l-f,e[8]=d*l+S,e[1]=c*u,e[5]=S*l+d,e[9]=f*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,_=o*c,S=o*l;e[0]=c*h,e[4]=S-d*u,e[8]=_*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+_,e[10]=d-S*u}else if(t.order==="XZY"){let d=a*c,f=a*l,_=o*c,S=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+S,e[5]=a*h,e[9]=f*u-_,e[2]=_*u-f,e[6]=o*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Zd)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Mi.crossVectors(n,Mn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Mi.crossVectors(n,Mn)),Mi.normalize(),aa.crossVectors(Mn,Mi),s[0]=Mi.x,s[4]=aa.x,s[8]=Mn.x,s[1]=Mi.y,s[5]=aa.y,s[9]=Mn.y,s[2]=Mi.z,s[6]=aa.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],S=n[6],m=n[10],p=n[14],T=n[3],R=n[7],E=n[11],C=n[15],M=s[0],g=s[4],b=s[8],N=s[12],L=s[1],U=s[5],O=s[9],z=s[13],P=s[2],H=s[6],V=s[10],Y=s[14],J=s[3],q=s[7],et=s[11],ot=s[15];return r[0]=a*M+o*L+c*P+l*J,r[4]=a*g+o*U+c*H+l*q,r[8]=a*b+o*O+c*V+l*et,r[12]=a*N+o*z+c*Y+l*ot,r[1]=h*M+u*L+d*P+f*J,r[5]=h*g+u*U+d*H+f*q,r[9]=h*b+u*O+d*V+f*et,r[13]=h*N+u*z+d*Y+f*ot,r[2]=_*M+S*L+m*P+p*J,r[6]=_*g+S*U+m*H+p*q,r[10]=_*b+S*O+m*V+p*et,r[14]=_*N+S*z+m*Y+p*ot,r[3]=T*M+R*L+E*P+C*J,r[7]=T*g+R*U+E*H+C*q,r[11]=T*b+R*O+E*V+C*et,r[15]=T*N+R*z+E*Y+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],_=t[3],S=t[7],m=t[11],p=t[15],T=c*f-l*d,R=o*f-l*u,E=o*d-c*u,C=a*f-l*h,M=a*d-c*h,g=a*u-o*h;return e*(S*T-m*R+p*E)-n*(_*T-m*C+p*M)+s*(_*R-S*C+p*g)-r*(_*E-S*M+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],_=t[12],S=t[13],m=t[14],p=t[15],T=e*o-n*a,R=e*c-s*a,E=e*l-r*a,C=n*c-s*o,M=n*l-r*o,g=s*l-r*c,b=h*S-u*_,N=h*m-d*_,L=h*p-f*_,U=u*m-d*S,O=u*p-f*S,z=d*p-f*m,P=T*z-R*O+E*U+C*L-M*N+g*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(o*z-c*O+l*U)*H,t[1]=(s*O-n*z-r*U)*H,t[2]=(S*g-m*M+p*C)*H,t[3]=(d*M-u*g-f*C)*H,t[4]=(c*L-a*z-l*N)*H,t[5]=(e*z-s*L+r*N)*H,t[6]=(m*E-_*g-p*R)*H,t[7]=(h*g-d*E+f*R)*H,t[8]=(a*O-o*L+l*b)*H,t[9]=(n*L-e*O-r*b)*H,t[10]=(_*M-S*E+p*T)*H,t[11]=(u*E-h*M-f*T)*H,t[12]=(o*N-a*U-c*b)*H,t[13]=(e*U-n*N+s*b)*H,t[14]=(S*R-_*C-m*T)*H,t[15]=(h*C-u*R+d*T)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,_=r*u,S=a*h,m=a*u,p=o*u,T=c*l,R=c*h,E=c*u,C=n.x,M=n.y,g=n.z;return s[0]=(1-(S+p))*C,s[1]=(f+E)*C,s[2]=(_-R)*C,s[3]=0,s[4]=(f-E)*M,s[5]=(1-(d+p))*M,s[6]=(m+T)*M,s[7]=0,s[8]=(_+R)*g,s[9]=(m-T)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),c=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let l=1/a,h=1/o,u=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Cn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),_,S;if(c)_=r/(a-r),S=a*r/(a-r);else if(o===Cn)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===As)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),_,S;if(c)_=1/(a-r),S=a/(a-r);else if(o===Cn)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===As)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ro.prototype.isMatrix4=!0;var se=ro,us=new k,On=new se,Yd=new k(0,0,0),Zd=new k(1,1,1),Mi=new k,aa=new k,Mn=new k,th=new se,eh=new nn,kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$d=0,nh=new k,ds=new nn,oi=new se,oa=new k,or=new k,Jd=new k,Kd=new nn,ih=new k(1,0,0),sh=new k(0,1,0),rh=new k(0,0,1),ah={type:"added"},jd={type:"removed"},fs={type:"childadded",child:null},ml={type:"childremoved",child:null},$e=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new kn,n=new nn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Xt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oa.copy(t):oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(or,oa,this.up):oi.lookAt(oa,or,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(oi),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),fs.child=t,this.dispatchEvent(fs),fs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$e.DEFAULT_UP=new k(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ye=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qd={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),p=this._getHandJoint(l,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;l.inputState.pinching&&d>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},la={h:0,s:0,l:0};function gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=hc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gl(a,r,t+1/3),this.g=gl(a,r,t),this.b=gl(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ie.workingToColorSpace(tn.copy(this),t),Math.round(ee(tn.r*255,0,255))*65536+Math.round(ee(tn.g*255,0,255))*256+Math.round(ee(tn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=We){ie.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(la);let n=pr(Si.h,la.h,e),s=pr(Si.s,la.s,e),r=pr(Si.l,la.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ot;Ot.NAMES=hu;var Ji=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new k,li=new k,_l=new k,ci=new k,ps=new k,ms=new k,oh=new k,xl=new k,vl=new k,yl=new k,Ml=new ue,Sl=new ue,bl=new ue,wi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),li.subVectors(n,e),_l.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(li),c=Bn.dot(_l),l=li.dot(li),h=li.dot(_l),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,n),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),li.subVectors(t,e),Bn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Bn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),xl.subVectors(t,n);let c=ps.dot(xl),l=ms.dot(xl);if(c<=0&&l<=0)return e.copy(n);vl.subVectors(t,s);let h=ps.dot(vl),u=ms.dot(vl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ps,a);yl.subVectors(t,r);let f=ps.dot(yl),_=ms.dot(yl);if(_>=0&&f<=_)return e.copy(r);let S=f*l-c*_;if(S<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(ms,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return oh.subVectors(r,s),o=(u-h)/(u-h+(f-_)),e.copy(s).addScaledVector(oh,o);let p=1/(m+S+d);return a=S*p,o=d*p,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ye=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),ha.subVectors(this.max,lr),gs.subVectors(t.a,lr),_s.subVectors(t.b,lr),xs.subVectors(t.c,lr),bi.subVectors(_s,gs),Ti.subVectors(xs,_s),Xi.subVectors(gs,xs);let e=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!Tl(e,gs,_s,xs,ha)||(e=[1,0,0,0,1,0,0,0,1],!Tl(e,gs,_s,xs,ha))?!1:(ua.crossVectors(bi,Ti),e=[ua.x,ua.y,ua.z],Tl(e,gs,_s,xs,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new k,new k,new k,new k,new k,new k,new k,new k],zn=new k,ca=new Ye,gs=new k,_s=new k,xs=new k,bi=new k,Ti=new k,Xi=new k,lr=new k,ha=new k,ua=new k,qi=new k;function Tl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Fe=new k,da=new Zt,tf=0,Xe=class extends Kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cu(t,this.array)}};var yr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ef=new Ye,cr=new k,El=new k,pi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ef.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(El)),this.expandByPoint(cr.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nf=0,An=new se,wl=new $e,vs=new k,Sn=new Ye,hr=new Ye,Ve=new k,Ze=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return wl.lookAt(t),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ye);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(Sn.min,hr.min),Sn.expandByPoint(Ve),Ve.addVectors(Sn.max,hr.max),Sn.expandByPoint(Ve)):(Sn.expandByPoint(hr.min),Sn.expandByPoint(hr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ve.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(t,l),Ve.add(vs)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new k,c[N]=new k;let h=new k,u=new k,d=new k,f=new Zt,_=new Zt,S=new Zt,m=new k,p=new k;function T(N,L,U){l[N]=l[L]=l[U]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,N),_.fromBufferAttribute(r,L),S.fromBufferAttribute(r,U),u.sub(h),d.sub(h),_.sub(f),S.sub(f);let O=1/(_.x*S.y-S.x*_.y);isFinite(O)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(d,-_.y).multiplyScalar(O),p.copy(d).multiplyScalar(_.x).addScaledVector(u,-S.x).multiplyScalar(O),o[N].add(m),o[L].add(m),o[U].add(m),c[N].add(p),c[L].add(p),c[U].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let N=0,L=R.length;N<L;++N){let U=R[N],O=U.start,z=U.count;for(let P=O,H=O+z;P<H;P+=3)T(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let E=new k,C=new k,M=new k,g=new k;function b(N){M.fromBufferAttribute(s,N),g.copy(M);let L=o[N];E.copy(L),E.sub(M.multiplyScalar(M.dot(L))).normalize(),C.crossVectors(g,L);let O=C.dot(c[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,O)}for(let N=0,L=n.count;N<L;++N)l[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let _=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,_=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let p=0;p<h;p++)d[_++]=l[f++]}return new Xe(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Al=new k,sf=new k,rf=new Xt,vn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Al.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rf.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},af=0,mi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=zs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Wl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new k,Rl=new k,fa=new k,pa=new k,Ds=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rl.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=pa.dot(this.direction),c=-pa.dot(fa),l=pa.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*c-o,d=a*o-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let S=1/h;u*=S,d*=S,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(fa,d),f}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,_=e.x-a.x,S=e.y-a.y,m=e.z-a.z,p=n.x-a.x,T=n.y-a.y,R=n.z-a.z,E=Math.abs(c),C=Math.abs(l),M=Math.abs(h),g,b,N,L,U,O,z,P,H,V,Y,J;if(E>=C&&E>=M?(N=c,O=u,H=_,J=p,c>=0?(g=l,b=h,L=d,U=f,z=S,P=m,V=T,Y=R):(g=h,b=l,L=f,U=d,z=m,P=S,V=R,Y=T)):C>=M?(N=l,O=d,H=S,J=T,l>=0?(g=h,b=c,L=f,U=u,z=m,P=_,V=R,Y=p):(g=c,b=h,L=u,U=f,z=_,P=m,V=p,Y=R)):(N=h,O=f,H=m,J=R,h>=0?(g=c,b=l,L=u,U=d,z=_,P=S,V=p,Y=T):(g=l,b=c,L=d,U=u,z=S,P=_,V=T,Y=p)),N===0)return null;let q=g/N,et=b/N,ot=1/N,Ct=L-q*O,Tt=U-et*O,$=z-q*H,lt=P-et*H,nt=V-q*J,ht=Y-et*J,tt=nt*lt-ht*$,St=Ct*ht-Tt*nt,It=$*Tt-lt*Ct;if(s){if(tt<0||St<0||It<0)return null}else if((tt<0||St<0||It<0)&&(tt>0||St>0||It>0))return null;let _t=tt+St+It;if(_t===0)return null;let qt=ot*(tt*O+St*H+It*J);return(_t>0?qt<0:qt>0)?null:this.at(qt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lh=new se,Yi=new Ds,ma=new pi,ch=new k,ga=new k,_a=new k,xa=new k,Cl=new k,va=new k,hh=new k,ya=new k,ge=class extends $e{constructor(t=new Ze,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Cl.fromBufferAttribute(u,t),a?va.addScaledVector(Cl,h):va.addScaledVector(Cl.sub(e),h))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(ma.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ma,ch)===null||Yi.origin.distanceToSquared(ch)>(t.far-t.near)**2))&&(lh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(lh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let m=d[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),R=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=T,C=R;E<C;E+=3){let M=o.getX(E),g=o.getX(E+1),b=o.getX(E+2);s=Ma(this,p,t,n,l,h,u,M,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=_,p=S;m<p;m+=3){let T=o.getX(m),R=o.getX(m+1),E=o.getX(m+2);s=Ma(this,a,t,n,l,h,u,T,R,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,S=d.length;_<S;_++){let m=d[_],p=a[m.materialIndex],T=Math.max(m.start,f.start),R=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=T,C=R;E<C;E+=3){let M=E,g=E+1,b=E+2;s=Ma(this,p,t,n,l,h,u,M,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let m=_,p=S;m<p;m+=3){let T=m,R=m+1,E=m+2;s=Ma(this,a,t,n,l,h,u,T,R,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function of(i,t,e,n,s,r,a,o){let c;if(t.side===Je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Li,o),c===null)return null;ya.copy(o),ya.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ya);return l<e.near||l>e.far?null:{distance:l,point:ya.clone(),object:i}}function Ma(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ga),i.getVertexPosition(c,_a),i.getVertexPosition(l,xa);let h=of(i,t,e,n,ga,_a,xa,hh);if(h){let u=new k;wi.getBarycoord(hh,ga,_a,xa,u),s&&(h.uv=wi.getInterpolatedAttribute(s,o,c,l,u,new Zt)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,c,l,u,new Zt)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};wi.getNormal(ga,_a,xa,d.normal),h.face=d,h.barycoord=u}return h}var Ki=class extends un{constructor(t=null,e=1,n=1,s,r,a,o,c,l=qe,h=qe,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new se,uh=new se,Sa=[],dh=new Ye,lf=new se,ur=new ge,dr=new pi,br=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ye),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),dh.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),dr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),uh.multiplyMatrices(n,ys),ur.matrixWorld=uh,ur.raycast(t,Sa);for(let a=0,o=Sa.length;a<o;a++){let c=Sa[a];c.instanceId=r,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,fo,In));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zi=new pi,cf=new Zt(.5,.5),ba=new k,Ai=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],S=r[9],m=r[10],p=r[11],T=r[12],R=r[13],E=r[14],C=r[15];if(s[0].setComponents(l-a,f-h,p-_,C-T).normalize(),s[1].setComponents(l+a,f+h,p+_,C+T).normalize(),s[2].setComponents(l+o,f+u,p+S,C+R).normalize(),s[3].setComponents(l-o,f-u,p-S,C-R).normalize(),n)s[4].setComponents(c,d,m,E).normalize(),s[5].setComponents(l-c,f-d,p-m,C-E).normalize();else if(s[4].setComponents(l-c,f-d,p-m,C-E).normalize(),e===Cn)s[5].setComponents(l+c,f+d,p+m,C+E).normalize();else if(e===As)s[5].setComponents(c,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=cf.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fh=new se,Va=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ai),n[s].setFromProjectionMatrix(fh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ai),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ph=new se,Ul=new Ds,Ta=new pi,Ea=new k,Tr=class extends $e{constructor(t=new Ze,e=new Ns){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;ph.copy(s).invert(),Ul.copy(t.ray).applyMatrix4(ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let _=d,S=f;_<S;_++){let m=l.getX(_);Ea.fromBufferAttribute(u,m),mh(Ea,m,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,S=f;_<S;_++)Ea.fromBufferAttribute(u,_),mh(Ea,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mh(i,t,e,n,s,r,a){let o=Ul.distanceSqToPoint(i);if(o<e){let c=new k;Ul.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Er=class extends un{constructor(t=[],e=is,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends un{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends un{constructor(t,e,n=Gn,s,r,a,o=qe,c=qe,l,h=fi,u=1){if(h!==fi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends _i{constructor(t,e=Gn,n=is,s,r,a=qe,o=qe,c,l=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qn=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2));function _(S,m,p,T,R,E,C,M,g,b,N){let L=E/g,U=C/b,O=E/2,z=C/2,P=M/2,H=g+1,V=b+1,Y=0,J=0,q=new k;for(let et=0;et<V;et++){let ot=et*U-z;for(let Ct=0;Ct<H;Ct++){let Tt=Ct*L-O;q[S]=Tt*T,q[m]=ot*R,q[p]=P,l.push(q.x,q.y,q.z),q[S]=0,q[m]=0,q[p]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ct/g),u.push(1-et/b),Y+=1}}for(let et=0;et<b;et++)for(let ot=0;ot<g;ot++){let Ct=d+ot+H*et,Tt=d+ot+H*(et+1),$=d+(ot+1)+H*(et+1),lt=d+(ot+1)+H*et;c.push(Ct,Tt,lt),c.push(Tt,$,lt),J+=6}o.addGroup(f,J,N),f+=J,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rr=class i extends Ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new k,h=new Zt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ji=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,S=[],m=n/2,p=0;T(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(f,2));function T(){let E=new k,C=new k,M=0,g=(e-t)/n;for(let b=0;b<=r;b++){let N=[],L=b/r,U=L*(e-t)+t;for(let O=0;O<=s;O++){let z=O/s,P=z*c+o,H=Math.sin(P),V=Math.cos(P);C.x=U*H,C.y=-L*n+m,C.z=U*V,u.push(C.x,C.y,C.z),E.set(H,g,V).normalize(),d.push(E.x,E.y,E.z),f.push(z,1-L),N.push(_++)}S.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let L=S[N][b],U=S[N+1][b],O=S[N+1][b+1],z=S[N][b+1];(t>0||N!==0)&&(h.push(L,U,z),M+=3),(e>0||N!==r-1)&&(h.push(U,O,z),M+=3)}l.addGroup(p,M,0),p+=M}function R(E){let C=_,M=new Zt,g=new k,b=0,N=E===!0?t:e,L=E===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*L,0),d.push(0,L,0),f.push(.5,.5),_++;let U=_;for(let O=0;O<=s;O++){let P=O/s*c+o,H=Math.cos(P),V=Math.sin(P);g.x=N*V,g.y=m*L,g.z=N*H,u.push(g.x,g.y,g.z),d.push(0,L,0),M.x=H*.5+.5,M.y=V*.5*L+.5,f.push(M.x,M.y),_++}for(let O=0;O<s;O++){let z=C+O,P=U+O;E===!0?h.push(P,P+1,z):h.push(P+1,P,z),b+=3}l.addGroup(p,b,E===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cr=class i extends Ze{constructor(t=[new Zt(0,-.5),new Zt(.5,0),new Zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new k,d=new Zt,f=new k,_=new k,S=new k,m=0,p=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,S.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),c.push(S.x,S.y,S.z);break;default:m=t[T+1].x-t[T].x,p=t[T+1].y-t[T].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),c.push(f.x,f.y,f.z),S.copy(_)}for(let T=0;T<=e;T++){let R=n+T*h*s,E=Math.sin(R),C=Math.cos(R);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*E,u.y=t[M].y,u.z=t[M].x*C,a.push(u.x,u.y,u.z),d.x=T/e,d.y=M/(t.length-1),o.push(d.x,d.y);let g=c[3*M+0]*E,b=c[3*M+1],N=c[3*M+0]*C;l.push(g,b,N)}}for(let T=0;T<e;T++)for(let R=0;R<t.length-1;R++){let E=R+T*t.length,C=E,M=E+t.length,g=E+t.length+1,b=E+1;r.push(C,M,b),r.push(g,b,M)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ri=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],_=[],S=[],m=[];for(let p=0;p<h;p++){let T=p*d-a;for(let R=0;R<l;R++){let E=R*u-r;_.push(E,-T,0),S.push(0,0,1),m.push(R/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<o;T++){let R=T+l*p,E=T+l*(p+1),C=T+1+l*(p+1),M=T+1+l*p;f.push(R,E,M),f.push(E,C,M)}this.setIndex(f),this.setAttribute("position",new Ae(_,3)),this.setAttribute("normal",new Ae(S,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gh(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var uu={clone:rs,merge:sn},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Us=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dn=class extends Us{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xa=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:r=t,o=2*e-n;break;case Nl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dl:a=t,c=2*n-e;break;case Nl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),S=_*_,m=S*_,p=-d*m+2*d*S-d*_,T=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*_+1,R=(-1-f)*m+(1.5+f)*S+.5*_,E=f*m-f*S;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+T*a[l+C]+R*a[c+C]+E*a[u+C];return r}},Za=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},$a=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-e)/(s-e),S=1-_;for(let m=0;m!==o;++m)r[m]=a[l+m]*S+a[c+m]*_;return r}let d=o*2,f=t-1;for(let _=0;_!==o;++_){let S=a[l+_],m=a[c+_],p=f*d+_*2,T=u[p],R=u[p+1],E=t*d+_*2,C=h[E],M=h[E+1],g=pf(n,e,T,C,s);r[_]=du(g,S,R,M,m)}return r}};function du(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ff(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=du(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=ff(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wa(t.settings)&&(n.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case Il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wa(this.settings)&&(_h(this.settings.inTangents,t),_h(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wa(this.settings)&&(xh(this.settings.inTangents,t),xh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){kt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){kt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Rd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let S=e[u+_];if(S!==e[d+_]||S!==e[f+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _h(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=za;var Pi=class extends Tn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=mr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="color";var ja=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Pr=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=mr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Tn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="vector";var eo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],_=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fu=new eo,no=class{constructor(t){this.manager=t!==void 0?t:fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fs=class extends Ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pl=new se,vh=new k,yh=new k,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new k,Ra=new nn,Jn=new k,Lr=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ra,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Aa,Ra,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ra,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ei=new k,Mh=new Zt,Sh=new Zt,en=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,Sh),e.subVectors(Sh,Mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dr=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fl=class extends io{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Fl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ss=-90,bs=1,Os=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new en(Ss,bs,t,e);r.layers=this.layers,this.add(r);let a=new en(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new en(Ss,bs,t,e);o.layers=this.layers,this.add(o);let c=new en(Ss,bs,t,e);c.layers=this.layers,this.add(c);let l=new en(Ss,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},so=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pc="\\[\\]\\.:\\/",mf=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",gf="[^"+pc.replace("\\.","")+"]",_f=/((?:WC+[\/:])*)/.source.replace("WC",mc),xf=/(WCOD+)?/.source.replace("WCOD",gf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),Mf=new RegExp("^"+_f+xf+vf+yf+"$"),Sf=["material","materials","bones","map"],Ol=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(t){let e=Mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Ol;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w3=new Float32Array(1);var bh=new se,Nr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(t,e=!0,n=[]){return Bl(t,this,n,e),n.sort(Th),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bl(t[s],this,n,e);return n.sort(Th),n}};function Th(i,t){return i.distance-t.distance}function Bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Bl(r[a],t,e,!0)}}var Mc=class Mc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mc.prototype.isMatrix2=!0;var zl=Mc;function gc(i,t,e,n){let s=bf(n);switch(e){case ic:return i*t;case fo:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case Di:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case sc:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case _o:case vo:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case So:case To:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Hr:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bf(i){switch(i){case yn:case Ql:return{byteLength:1,components:1};case Gs:case tc:case Vn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Gn:case co:case In:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Uu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ef(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<u.length;f++){let _=u[d],S=u[f];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++d,u[d]=S)}u.length=d+1;for(let f=0,_=u.length;f<_;f++){let S=u[f];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,bp=`uniform sampler2D dfgLUT;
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
}`,Tp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform float backgroundBlurriness;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,$0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,j0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:wf,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:If,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Nf,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:Of,bsdfs:Bf,iridescence_fragment:zf,bumpmap_pars_fragment:kf,clipping_planes_fragment:Hf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:Yf,color_vertex:Zf,common:$f,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Kf,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_pars_fragment:fp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:xp,lights_toon_pars_fragment:vp,lights_phong_fragment:yp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:bp,lights_fragment_begin:Tp,lights_fragment_maps:Ep,lights_fragment_end:wp,lightprobes_pars_fragment:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Ip,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:Bp,morphcolor_vertex:zp,morphnormal_vertex:kp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Gp,normal_fragment_begin:Vp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:d0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:y0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:T0,background_vert:E0,background_frag:w0,backgroundCube_vert:A0,backgroundCube_frag:R0,cube_vert:C0,cube_frag:P0,depth_vert:I0,depth_frag:L0,distance_vert:D0,distance_frag:N0,equirect_vert:U0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:B0,meshbasic_vert:z0,meshbasic_frag:k0,meshlambert_vert:H0,meshlambert_frag:G0,meshmatcap_vert:V0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:Z0,meshphysical_vert:$0,meshphysical_frag:J0,meshtoon_vert:K0,meshtoon_frag:j0,points_vert:Q0,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},At={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},ni={basic:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:sn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:sn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:sn([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:sn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:sn([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:sn([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:sn([At.common,At.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:sn([At.lights,At.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ni.physical={uniforms:sn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Zo={r:0,b:0,g:0},r1=new se,Fu=new Xt;Fu.set(-1,0,0,0,1,0,0,0,1);function a1(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(T){let R=T.isScene===!0?T.background:null;if(R&&R.isTexture){let E=T.backgroundBlurriness>0;R=t.get(R,E)}return R}function _(T){let R=!1,E=f(T);E===null?m(a,o):E&&E.isColor&&(m(E,1),R=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,R){let E=f(R);E&&E.isCubeTexture?(l===void 0&&(l=new ge(new Qn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:rs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,M,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(R.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fu),l.material.toneMapped=ie.getTransfer(E.colorSpace)!==fe,(h!==E||u!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ge(new Ri(2,2),new Pn({name:"BackgroundMaterial",uniforms:rs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=ie.getTransfer(E.colorSpace)!==fe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,R){T.getRGB(Zo,fc(i)),e.buffers.color.setClear(Zo.r,Zo.g,Zo.b,R,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,R=1){a.set(T),o=R,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,m(a,o)},render:_,addToRenderList:S,dispose:p}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,O,z,P,H){let V=!1,Y=u(U,P,z,O);r!==Y&&(r=Y,l(r.object)),V=f(U,P,z,H),V&&_(U,P,z,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,E(U,O,z,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,O,z,P){let H=P.wireframe===!0,V=n[O.id];V===void 0&&(V={},n[O.id]=V);let Y=U.isInstancedMesh===!0?U.id:0,J=V[Y];J===void 0&&(J={},V[Y]=J);let q=J[z.id];q===void 0&&(q={},J[z.id]=q);let et=q[H];return et===void 0&&(et=d(c()),q[H]=et),et}function d(U){let O=[],z=[],P=[];for(let H=0;H<e;H++)O[H]=0,z[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,O,z,P){let H=r.attributes,V=O.attributes,Y=0,J=z.getAttributes();for(let q in J)if(J[q].location>=0){let ot=H[q],Ct=V[q];if(Ct===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Ct=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Ct=U.instanceColor)),ot===void 0||ot.attribute!==Ct||Ct&&ot.data!==Ct.data)return!0;Y++}return r.attributesNum!==Y||r.index!==P}function _(U,O,z,P){let H={},V=O.attributes,Y=0,J=z.getAttributes();for(let q in J)if(J[q].location>=0){let ot=V[q];ot===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let Ct={};Ct.attribute=ot,ot&&ot.data&&(Ct.data=ot.data),H[q]=Ct,Y++}r.attributes=H,r.attributesNum=Y,r.index=P}function S(){let U=r.newAttributes;for(let O=0,z=U.length;O<z;O++)U[O]=0}function m(U){p(U,0)}function p(U,O){let z=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;z[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),H[U]!==O&&(i.vertexAttribDivisor(U,O),H[U]=O)}function T(){let U=r.newAttributes,O=r.enabledAttributes;for(let z=0,P=O.length;z<P;z++)O[z]!==U[z]&&(i.disableVertexAttribArray(z),O[z]=0)}function R(U,O,z,P,H,V,Y){Y===!0?i.vertexAttribIPointer(U,O,z,H,V):i.vertexAttribPointer(U,O,z,P,H,V)}function E(U,O,z,P){S();let H=P.attributes,V=z.getAttributes(),Y=O.defaultAttributeValues;for(let J in V){let q=V[J];if(q.location>=0){let et=H[J];if(et===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),et!==void 0){let ot=et.normalized,Ct=et.itemSize,Tt=t.get(et);if(Tt===void 0)continue;let $=Tt.buffer,lt=Tt.type,nt=Tt.bytesPerElement,ht=lt===i.INT||lt===i.UNSIGNED_INT||et.gpuType===co;if(et.isInterleavedBufferAttribute){let tt=et.data,St=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,It=et.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)p(q.location+_t,tt.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,$);for(let _t=0;_t<q.locationSize;_t++)R(q.location+_t,Ct/q.locationSize,lt,ot,St*nt,(It+Ct/q.locationSize*_t)*nt,ht)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<q.locationSize;tt++)p(q.location+tt,et.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<q.locationSize;tt++)m(q.location+tt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let tt=0;tt<q.locationSize;tt++)R(q.location+tt,Ct/q.locationSize,lt,ot,Ct*nt,Ct/q.locationSize*tt*nt,ht)}}else if(Y!==void 0){let ot=Y[J];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(q.location,ot);break;case 3:i.vertexAttrib3fv(q.location,ot);break;case 4:i.vertexAttrib4fv(q.location,ot);break;default:i.vertexAttrib1fv(q.location,ot)}}}}T()}function C(){N();for(let U in n){let O=n[U];for(let z in O){let P=O[z];for(let H in P){let V=P[H];for(let Y in V)h(V[Y].object),delete V[Y];delete P[H]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let z in O){let P=O[z];for(let H in P){let V=P[H];for(let Y in V)h(V[Y].object),delete V[Y];delete P[H]}}delete n[U.id]}function g(U){for(let O in n){let z=n[O];for(let P in z){let H=z[P];if(H[U.id]===void 0)continue;let V=H[U.id];for(let Y in V)h(V[Y].object),delete V[Y];delete H[U.id]}}}function b(U){for(let O in n){let z=n[O],P=U.isInstancedMesh===!0?U.id:0,H=z[P];if(H!==void 0){for(let V in H){let Y=H[V];for(let J in Y)h(Y[J].object),delete Y[J];delete H[V]}delete z[P],Object.keys(z).length===0&&delete n[O]}}}function N(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:T}}function l1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Wn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==yn&&g!==In&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:E,maxSamples:C,samples:M}}function h1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let T=r?0:n,R=T*4,E=p.clippingState||null;c.value=E,E=h(_,d,R,f);for(let C=0;C!==R;++C)E[C]=e[C];p.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,_){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=c.value,_!==!0||m===null){let p=f+S*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let R=0,E=f;R!==S;++R,E+=4)a.copy(u[R]).applyMatrix4(T,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var Xr=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:es});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=hn),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},pu=256,u1=3,d1=20,Ou=256,Bu=16,f1=3,p1=new k,m1=new Ot,as=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new ge(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=p1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,_=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(m1));let m=new Os(n,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pu,uc(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Hs?this._setSize(t.image.length===0?pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mu(t,!1,!1),n=Math.log2(t)-u1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g1(),this._integrationMaterial=_1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=x1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function mu(i,t,e){return new Xr(i,{minFilter:Hn,generateMipmaps:t,type:Vn,colorSpace:gr,depthBuffer:e})}function Yr(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Je,blending:es,depthTest:!1,depthWrite:!1})}function g1(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function _1(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function x1(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`)}function gu(){return Yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _u(){return Yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function v1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ao||f===oo)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let S=new Xr(_.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",l),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===ao||f===oo,S=f===is||f===Hs;if(_||S){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new as(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let T=d.image;return _&&T&&T.height>0||S&&T&&c(T)?(n===null&&(n=new as(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ao?d.mapping=is:f===oo&&(d.mapping=Hs),d}function c(d){let f=0,_=6;for(let S=0;S<_;S++)d[S]!==void 0&&f++;return f===_}function l(d){let f=d.target;f.removeEventListener("dispose",l);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("WebGLRenderer: "+n+" extension not supported."),s}}}function M1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function u(_){let S=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let T=S!==null?S.array.length:m.array.length/3-1,R=m.count>=65535?Mr:yr,E=new R(Math.ceil(T/3)*6,1),C=E.array;if(S!==null){let g=S.array;p=S.version;for(let b=0,N=0;b<T;b+=3){let L=g[b+0],U=g[b+1],O=g[b+2];C[N++]=L,C[N++]=U,C[N++]=U,C[N++]=O,C[N++]=O,C[N++]=L}}else{p=m.version;for(let g=0,b=0;g<T;g+=3){let N=g+0,L=g+1,U=g+2;C[b++]=N,C[b++]=L,C[b++]=L,C[b++]=U,C[b++]=U,C[b++]=N}}E.version=p;let M=r.get(_);M&&t.remove(M),r.set(_,E)}function d(_){let S=r.get(_);if(S){let m=_.index;m!==null&&S.version<m.version&&u(_)}else u(_);return r.get(_)}function f(){for(let _ in s){let S=s[_].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function S1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let S=0;for(let m=0;m<f;m++)S+=d[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function b1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function T1(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;f===!0&&(R=1),_===!0&&(R=2),S===!0&&(R=3);let E=o.attributes.position.count*R,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let M=new Float32Array(E*C*4*u),g=new vr(M,E,C,u);g.type=In,g.needsUpdate=!0;let b=R*4;for(let L=0;L<u;L++){let U=m[L],O=p[L],z=T[L],P=E*C*4*L;for(let H=0;H<U.count;H++){let V=H*b;f===!0&&(s.fromBufferAttribute(U,H),M[P+V+0]=s.x,M[P+V+1]=s.y,M[P+V+2]=s.z,M[P+V+3]=0),_===!0&&(s.fromBufferAttribute(O,H),M[P+V+4]=s.x,M[P+V+5]=s.y,M[P+V+6]=s.z,M[P+V+7]=0),S===!0&&(s.fromBufferAttribute(z,H),M[P+V+8]=s.x,M[P+V+9]=s.y,M[P+V+10]=s.z,M[P+V+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Zt(E,C)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];let _=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function E1(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var w1={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[ks]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function A1(i,t,e,n,s,r){let a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ze;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let u=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ge(h,u),f=new Dr(-1,1,1,-1,0,1),_=null,S=null,m=!1,p,T=null,R=[],E=!1;this.setSize=function(C,M){a.setSize(C,M),o!==null&&o.setSize(C,M),c!==null&&c.setSize(C,M);for(let g=0;g<R.length;g++){let b=R[g];b.setSize&&b.setSize(C,M)}},this.setEffects=function(C){R=C,E=R.length>0&&R[0].isRenderPass===!0;let M=a.width,g=a.height;R.length>0&&o===null&&(o=new bn(M,g,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new bn(M,g,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&R.some(N=>N.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new _i(M,g),r===!0&&(l.format=xi,l.type=ss)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let N=0;N<R.length;N++){let L=R[N];L.setSize&&L.setSize(M,g),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(C,M){if(m||C.toneMapping===ti&&R.length===0)return!1;if(T=M,M!==null){let g=M.width,b=M.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return E===!1&&C.setRenderTarget(a),p=C.toneMapping,C.toneMapping=ti,!0},this.hasRenderPass=function(){return E},this.end=function(C,M){C.toneMapping=p,m=!0;let g=a,b=o;for(let N=0;N<R.length;N++){let L=R[N];L.enabled!==!1&&(L.render(C,b,g,M),L.needsSwap!==!1&&(g=b,b=b===o?c:o))}if(_!==C.outputColorSpace||S!==C.toneMapping){_=C.outputColorSpace,S=C.toneMapping,u.defines={},ie.getTransfer(_)===fe&&(u.defines.SRGB_TRANSFER="");let N=w1[S];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,C.setRenderTarget(T),C.render(d,f),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zu=new un,ku=new _i(1,1),Hu=new wr(1),Gu=new vr,Vu=new Ga,Wu=new Er,xu=[],vu=[],yu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Su.set(n),i.uniformMatrix2fv(this.addr,!1,Su),ze(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),ze(e,n)}}function N1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),ze(e,n)}}function U1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Ko(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(ku):r=zu,e.setTexture2D(t||r,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(Hu):r=Wu,e.setTextureCube(t||r,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function Y1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return N1;case 5124:case 35670:return U1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return z1;case 36294:return k1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function Z1(i,t){i.uniform1fv(this.addr,t)}function $1(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function J1(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function K1(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function j1(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q1(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t2(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e2(i,t){i.uniform1iv(this.addr,t)}function n2(i,t){i.uniform2iv(this.addr,t)}function i2(i,t){i.uniform3iv(this.addr,t)}function s2(i,t){i.uniform4iv(this.addr,t)}function r2(i,t){i.uniform1uiv(this.addr,t)}function a2(i,t){i.uniform2uiv(this.addr,t)}function o2(i,t){i.uniform3uiv(this.addr,t)}function l2(i,t){i.uniform4uiv(this.addr,t)}function c2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(ku):a=zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function h2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vu,r[a])}function u2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(Hu):a=Wu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function d2(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gu,r[a])}function f2(i){switch(i){case 5126:return Z1;case 35664:return $1;case 35665:return J1;case 35666:return K1;case 35674:return j1;case 35675:return Q1;case 35676:return t2;case 5124:case 35670:return e2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return a2;case 36295:return o2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return d2}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f2(e.type)}},wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function bu(i,t){i.seq.push(t),i.map[t.id]=t}function p2(i,t,e){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),a=Sc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bu(e,l===void 0?new Tc(o,i,t):new Ec(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new wc(o),bu(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);p2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var m2=37297,g2=0;function _2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Eu=new Xt;function x2(i){ie._getMatrix(Eu,ie.workingColorSpace,i);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_2(i.getShaderSource(t),o)}else return r}function v2(i,t){let e=x2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y2={[ql]:"Linear",[Yl]:"Reinhard",[Zl]:"Cineon",[$l]:"ACESFilmic",[Kl]:"AgX",[ks]:"Neutral",[Jl]:"Custom"};function M2(i,t){let e=y2[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new k;function S2(){ie.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function T2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wr(i){return i!==""}function Au(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(i){return i.replace(w2,A2)}function A2(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ac(e)}var R2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(R2,C2)}function C2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var P2={[ts]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function I2(i){return P2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L2={[Hs]:"ENVMAP_MODE_REFRACTION"};function D2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N2={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function U2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":N2[i.combine]||"ENVMAP_BLENDING_NONE"}function F2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=I2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=D2(e),u=U2(e),d=b2(e),f=T2(r),_=s.createProgram(),S,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(S=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ti?M2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,v2("linearToOutputTexel",e.outputColorSpace),S2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Ac(a),a=Au(a,e),a=Ru(a,e),o=Ac(o),o=Au(o,e),o=Ru(o,e),a=Cu(a),o=Cu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=p+S+a,R=p+m+o,E=Tu(s,s.VERTEX_SHADER,T),C=Tu(s,s.FRAGMENT_SHADER,R);s.attachShader(_,E),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(L){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(C)||"",P=U.trim(),H=O.trim(),V=z.trim(),Y=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,C);else{let q=wu(s,E,"vertex"),et=wu(s,C,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+q+`
`+et)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(H===""||V==="")&&(J=!1);J&&(L.diagnostics={runnable:Y,programLog:P,vertexShader:{log:H,prefix:S},fragmentShader:{log:V,prefix:m}})}s.deleteShader(E),s.deleteShader(C),g=new Ws(s,_),b=E2(s,_)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,m2)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=C,this}var O2=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=O2++,this.code=t,this.usedTimes=0}};function B2(i){return i===Di||i===Hr||i===Gr}function z2(i,t,e,n,s,r){let a=new Is,o=new Rc,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,b,N,L,U,O){let z=L.fog,P=U.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=t.get(g.envMap||H,V),J=d[g.type],q=n.precision;g.precision!==null&&(q=n.getMaxPrecision(g.precision),q!==g.precision&&zt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ot=et!==void 0?et.length:0,Ct=0;P.morphAttributes.position!==void 0&&(Ct=1),P.morphAttributes.normal!==void 0&&(Ct=2),P.morphAttributes.color!==void 0&&(Ct=3);let Tt,$,lt,nt;if(J){let Et=ni[J];Tt=Et.vertexShader,$=Et.fragmentShader}else{Tt=g.vertexShader,$=g.fragmentShader;let Et=o.getVertexShaderStage(g),ce=o.getFragmentShaderStage(g);o.update(g,Et,ce),lt=Et.id,nt=ce.id}let ht=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),St=U.isInstancedMesh===!0,It=U.isBatchedMesh===!0,_t=!!g.map,qt=!!g.matcap,ne=!!Y,Ht=ne&&Y.isPMREMTexture===!0,Me=!!g.aoMap,we=!!g.lightMap,ke=!!g.bumpMap&&g.wireframe===!1,de=!!g.normalMap,Te=!!g.displacementMap,xe=!!g.emissiveMap,Se=!!g.metalnessMap,an=!!g.roughnessMap,on=g.anisotropy>0,B=g.clearcoat>0,Oe=g.diffuseRoughness>0,le=g.dispersion>0,be=g.retroreflectivity>0,xt=g.iridescence>0,Ce=g.sheen>0,Bt=g.transmission>0,Gt=on&&!!g.anisotropyMap,A=B&&!!g.clearcoatMap,x=B&&!!g.clearcoatNormalMap,W=B&&!!g.clearcoatRoughnessMap,ct=Oe&&!!g.diffuseRoughnessMap,at=xt&&!!g.iridescenceMap,pt=xt&&!!g.iridescenceThicknessMap,Mt=Ce&&!!g.sheenColorMap,j=Ce&&!!g.sheenRoughnessMap,it=!!g.specularMap,mt=!!g.specularColorMap,I=!!g.specularIntensityMap,st=Bt&&!!g.transmissionMap,Q=Bt&&!!g.thicknessMap,vt=!!g.gradientMap,dt=!!g.alphaMap,gt=g.alphaTest>0,Dt=!!g.alphaHash,jt=!!g.extensions,ut=ti;g.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Ut=Ht?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Yt={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:Tt,fragmentShader:$,defines:g.defines,customVertexShaderID:lt,customFragmentShaderID:nt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:It,batchingColor:It&&U._colorsTexture!==null,instancing:St,instancingColor:St&&U.instanceColor!==null,instancingMorph:St&&U.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:_t,matcap:qt,envMap:ne,envMapMode:ne&&Y.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Ut.length-1:null,envMapSize:Ht?Ut[0].width:null,aoMap:Me,lightMap:we,bumpMap:ke,normalMap:de,displacementMap:Te,emissiveMap:xe,normalMapObjectSpace:de&&g.normalMapType===Jh,normalMapTangentSpace:de&&g.normalMapType===Yo,packedNormalMap:de&&g.normalMapType===Yo&&B2(g.normalMap.format),metalnessMap:Se,roughnessMap:an,anisotropy:on,anisotropyMap:Gt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:W,diffuseRoughness:Oe,diffuseRoughnessMap:ct,dispersion:le,retroreflection:be,iridescence:xt,iridescenceMap:at,iridescenceThicknessMap:pt,sheen:Ce,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:it,specularColorMap:mt,specularIntensityMap:I,transmission:Bt,transmissionMap:st,thicknessMap:Q,gradientMap:vt,opaque:g.transparent===!1&&g.blending===zs&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:Dt,combine:g.combine,mapUv:_t&&f(g.map.channel),aoMapUv:Me&&f(g.aoMap.channel),lightMapUv:we&&f(g.lightMap.channel),bumpMapUv:ke&&f(g.bumpMap.channel),normalMapUv:de&&f(g.normalMap.channel),displacementMapUv:Te&&f(g.displacementMap.channel),emissiveMapUv:xe&&f(g.emissiveMap.channel),metalnessMapUv:Se&&f(g.metalnessMap.channel),roughnessMapUv:an&&f(g.roughnessMap.channel),anisotropyMapUv:Gt&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(g.sheenRoughnessMap.channel),specularMapUv:it&&f(g.specularMap.channel),specularColorMapUv:mt&&f(g.specularColorMap.channel),specularIntensityMapUv:I&&f(g.specularIntensityMap.channel),transmissionMapUv:st&&f(g.transmissionMap.channel),thicknessMapUv:Q&&f(g.thicknessMap.channel),alphaMapUv:dt&&f(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(de||on),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(_t||dt),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&de===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:_t&&g.map.isVideoTexture===!0&&ie.getTransfer(g.map.colorSpace)===fe,decodeVideoTextureEmissive:xe&&g.emissiveMap.isVideoTexture===!0&&ie.getTransfer(g.emissiveMap.colorSpace)===fe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===fn,flipSided:g.side===Je,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:jt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&g.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function S(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)b.push(N),b.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g),b.push(i.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function T(g){let b=d[g.type],N;if(b){let L=ni[b];N=uu.clone(L.uniforms)}else N=g.uniforms;return N}function R(g,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new F2(i,b,g,s),l.push(N),h.set(b,N)),N}function E(g){if(--g.usedTimes===0){let b=l.indexOf(g);l[b]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:T,acquireProgram:R,releaseProgram:E,releaseShaderCache:C,programs:l,dispose:M}}function k2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,S,m,p){let T=i[t];return T===void 0?(T={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:p},i[t]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=_,T.materialVariant=a(d),T.groupOrder=S,T.renderOrder=d.renderOrder,T.z=m,T.group=p),t++,T}function c(d,f,_,S,m,p,T){T.reversedDepth===!0&&(m=-m);let R=o(d,f,_,S,m,p);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):e.push(R)}function l(d,f,_,S,m,p){let T=o(d,f,_,S,m,p);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function h(d,f){e.length>1&&e.sort(d||H2),n.length>1&&n.sort(f||Iu),s.length>1&&s.sort(f||Iu)}function u(){for(let d=t,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function G2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lu,i.set(n,[a])):s>=r.length?(a=new Lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function V2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ot};break;case"SpotLight":e={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function W2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var X2=0;function q2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Y2(i){let t=new V2,e=W2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new se,a=new se;function o(l){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,_=0,S=0,m=0,p=0,T=0,R=0,E=0,C=0,M=0,g=0,b=0,N=0,L=0;l.sort(q2);for(let O=0,z=l.length;O<z;O++){let P=l[O],H=P.color,V=P.intensity,Y=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Di?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*V,u+=H.g*V,d+=H.b*V;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],V);L++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[_]=ot,n.sunShadowMap[_]=J;let Ct=et.getViewportCount();for(let Tt=0;Tt<Ct;Tt++)n.sunShadowMatrix[S+Tt]=et.getMatrix(Tt),n.sunShadowCascade[S+Tt]=et._cascadeData[Tt];S+=Ct,_++}n.sun[f]=q,f++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(H).multiplyScalar(V),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[T]=q;let et=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,et.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[T]=et.matrix,P.castShadow){let ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.spotShadow[T]=ot,n.spotShadowMap[T]=J,g++}T++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(H).multiplyScalar(V),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=q,R++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,ot.shadowCameraNear=et.camera.near,ot.shadowCameraFar=et.camera.far,n.pointShadow[p]=ot,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=q,p++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(V),q.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[E]=q,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==f||U.directionalLength!==m||U.pointLength!==p||U.spotLength!==T||U.rectAreaLength!==R||U.hemiLength!==E||U.numSunShadows!==_||U.numDirectionalShadows!==C||U.numPointShadows!==M||U.numSpotShadows!==g||U.numSpotMaps!==b||U.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=T,n.rectArea.length=R,n.point.length=p,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,U.sunLength=f,U.directionalLength=m,U.pointLength=p,U.spotLength=T,U.rectAreaLength=R,U.hemiLength=E,U.numSunShadows=_,U.numDirectionalShadows=C,U.numPointShadows=M,U.numSpotShadows=g,U.numSpotMaps=b,U.numLightProbes=L,n.version=X2++)}function c(l,h){let u=0,d=0,f=0,_=0,S=0,m=0,p=h.matrixWorldInverse;for(let T=0,R=l.length;T<R;T++){let E=l[T];if(E.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),u++}else if(E.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),d++}else if(E.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),_++}else if(E.isRectAreaLight){let C=n.rectArea[S];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Du(i){let t=new Y2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Z2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Du(i),t.set(s,[o])):r>=a.length?(o=new Du(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`,K2=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],j2=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Nu=new se,Vr=new k,bc=new k;function Q2(i,t,e){let n=new Ai,s=new Zt,r=new Zt,a=new ue,o=new Xa,c=new qa,l={},h=e.maxTextureSize,u={[Li]:Je,[Je]:Li,[fn]:fn},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:$2,fragmentShader:J2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Ze;_.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ge(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let p=this.type;this.render=function(M,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Ah&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=p!==this.type;z&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=M.length;P<H;P++){let V=M[P],Y=V.shadow;if(Y===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let J=Y.getFrameExtents();s.multiply(J),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,Y.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=q,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Bs){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new bn(s.x,s.y,{format:Di,type:Vn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),Y.map.texture.name=V.name+".shadowMap",Y.map.depthTexture=new _i(s.x,s.y,In),Y.map.depthTexture.name=V.name+".shadowMapDepth",Y.map.depthTexture.format=fi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=qe,Y.map.depthTexture.magFilter=qe}else V.isPointLight?(Y.map=new Xr(s.x),Y.map.depthTexture=new wr(s.x,Gn)):(Y.map=new bn(s.x,s.y),Y.map.depthTexture=new _i(s.x,s.y,Gn)),Y.map.depthTexture.name=V.name+".shadowMap",Y.map.depthTexture.format=fi,this.type===ts?(Y.map.depthTexture.compareFunction=q?ac:rc,Y.map.depthTexture.minFilter=hn,Y.map.depthTexture.magFilter=hn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=qe,Y.map.depthTexture.magFilter=qe);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let et=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();V.isPointLight!==!0&&Y.updateMatrices(V,b);let ot=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let Ct=0;Ct<et;Ct++){let Tt=Y.getCamera(Ct);if(V.isPointLight){let $=Y.camera,lt=Y.matrix,nt=V.distance||$.far;nt!==$.far&&($.far=nt,$.updateProjectionMatrix()),Vr.setFromMatrixPosition(V.matrixWorld),$.position.copy(Vr),bc.copy($.position),bc.add(K2[Ct]),$.up.copy(j2[Ct]),$.lookAt(bc),$.updateMatrixWorld(),lt.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Nu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Nu,$.coordinateSystem,$.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(Y.map),i.clear());let $=Y.getViewport(Ct);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}n=Y.getFrustum(Ct),E(g,b,Tt,V,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===Bs&&T(Y,b),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,L,U)};function T(M,g){let b=t.update(S);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new bn(s.x,s.y,{format:Di,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,b,f,S,null)}function R(M,g,b,N){let L=null,U=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)L=U;else if(L=b.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=L.uuid,z=g.uuid,P=l[O];P===void 0&&(P={},l[O]=P);let H=P[z];H===void 0&&(H=L.clone(),P[z]=H,g.addEventListener("dispose",C)),L=H}if(L.visible=g.visible,L.wireframe=g.wireframe,N===Bs?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:u[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=i.properties.get(L);O.light=b}return L}function E(M,g,b,N,L,U){if(M.visible===!1)return;if(M.layers.test(L)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Bs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let P=t.update(M),H=M.material;if(Array.isArray(H)){let V=P.groups;for(let Y=0,J=V.length;Y<J;Y++){let q=V[Y],et=H[q.materialIndex];if(et&&et.visible){let ot=R(M,et,N,U);M.onBeforeShadow(i,M,g,b,P,ot,q),i.renderBufferDirect(b,null,P,ot,M,q),M.onAfterShadow(i,M,g,b,P,ot,q)}}}else if(H.visible){let V=R(M,H,N,U);M.onBeforeShadow(i,M,g,b,P,V,null),i.renderBufferDirect(b,null,P,V,M,null),M.onAfterShadow(i,M,g,b,P,V,null)}}let z=M.children;for(let P=0,H=z.length;P<H;P++)E(z[P],g,b,N,L,U)}function C(M){M.target.removeEventListener("dispose",C);for(let b in l){let N=l[b],L=M.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function t3(i,t){function e(){let I=!1,st=new ue,Q=null,vt=new ue(0,0,0,0);return{setMask:function(dt){Q!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),Q=dt)},setLocked:function(dt){I=dt},setClear:function(dt,gt,Dt,jt,ut){ut===!0&&(dt*=jt,gt*=jt,Dt*=jt),st.set(dt,gt,Dt,jt),vt.equals(st)===!1&&(i.clearColor(dt,gt,Dt,jt),vt.copy(st))},reset:function(){I=!1,Q=null,vt.set(-1,0,0,0)}}}function n(){let I=!1,st=!1,Q=null,vt=null,dt=null;return{setReversed:function(gt){if(st!==gt){let Dt=t.get("EXT_clip_control");gt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),st=gt;let jt=dt;dt=null,this.setClear(jt)}},getReversed:function(){return st},setTest:function(gt){gt?tt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(gt){Q!==gt&&!I&&(i.depthMask(gt),Q=gt)},setFunc:function(gt){if(st&&(gt=ou[gt]),vt!==gt){switch(gt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Ua:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){dt!==gt&&(dt=gt,st&&(gt=1-gt),i.clearDepth(gt))},reset:function(){I=!1,Q=null,vt=null,dt=null,st=!1}}}function s(){let I=!1,st=null,Q=null,vt=null,dt=null,gt=null,Dt=null,jt=null,ut=null;return{setTest:function(Ut){I||(Ut?tt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Ut){st!==Ut&&!I&&(i.stencilMask(Ut),st=Ut)},setFunc:function(Ut,Yt,Et){(Q!==Ut||vt!==Yt||dt!==Et)&&(i.stencilFunc(Ut,Yt,Et),Q=Ut,vt=Yt,dt=Et)},setOp:function(Ut,Yt,Et){(gt!==Ut||Dt!==Yt||jt!==Et)&&(i.stencilOp(Ut,Yt,Et),gt=Ut,Dt=Yt,jt=Et)},setLocked:function(Ut){I=Ut},setClear:function(Ut){ut!==Ut&&(i.clearStencil(Ut),ut=Ut)},reset:function(){I=!1,st=null,Q=null,vt=null,dt=null,gt=null,Dt=null,jt=null,ut=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],S=null,m=!1,p=null,T=null,R=null,E=null,C=null,M=null,g=null,b=new Ot(0,0,0),N=0,L=!1,U=null,O=null,z=null,P=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=J>=2);let et=null,ot={},Ct=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),$=new ue().fromArray(Ct),lt=new ue().fromArray(Tt);function nt(I,st,Q,vt){let dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(I,gt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<Q;Dt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(st+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}let ht={};ht[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(Es),ke(!1),de(kl),tt(i.CULL_FACE),Me(es);function tt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function St(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function It(I,st){return d[I]!==st?(i.bindFramebuffer(I,st),d[I]=st,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=st),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=st),!0):!1}function _t(I,st){let Q=_,vt=!1;if(I){Q=f.get(st),Q===void 0&&(Q=[],f.set(st,Q));let dt=I.textures;if(Q.length!==dt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Dt=dt.length;gt<Dt;gt++)Q[gt]=i.COLOR_ATTACHMENT0+gt;Q.length=dt.length,vt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,vt=!0);vt&&i.drawBuffers(Q)}function qt(I){return S!==I?(i.useProgram(I),S=I,!0):!1}let ne={[ns]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ph]:i.FUNC_REVERSE_SUBTRACT};ne[Ih]=i.MIN,ne[Lh]=i.MAX;let Ht={[Dh]:i.ZERO,[Nh]:i.ONE,[Uh]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[kh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(I,st,Q,vt,dt,gt,Dt,jt,ut,Ut){if(I===es){m===!0&&(St(i.BLEND),m=!1);return}if(m===!1&&(tt(i.BLEND),m=!0),I!==Rh){if(I!==p||Ut!==L){if((T!==ns||C!==ns)&&(i.blendEquation(i.FUNC_ADD),T=ns,C=ns),Ut)switch(I){case zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFunc(i.ONE,i.ONE);break;case Hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",I);break}else switch(I){case zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hl:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",I);break}R=null,E=null,M=null,g=null,b.set(0,0,0),N=0,p=I,L=Ut}return}dt=dt||st,gt=gt||Q,Dt=Dt||vt,(st!==T||dt!==C)&&(i.blendEquationSeparate(ne[st],ne[dt]),T=st,C=dt),(Q!==R||vt!==E||gt!==M||Dt!==g)&&(i.blendFuncSeparate(Ht[Q],Ht[vt],Ht[gt],Ht[Dt]),R=Q,E=vt,M=gt,g=Dt),(jt.equals(b)===!1||ut!==N)&&(i.blendColor(jt.r,jt.g,jt.b,ut),b.copy(jt),N=ut),p=I,L=!1}function we(I,st){I.side===fn?St(i.CULL_FACE):tt(i.CULL_FACE);let Q=I.side===Je;st&&(Q=!Q),ke(Q),I.blending===zs&&I.transparent===!1?Me(es):Me(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let vt=I.stencilWrite;o.setTest(vt),vt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function de(I){I!==Eh?(tt(i.CULL_FACE),I!==O&&(I===kl?i.cullFace(i.BACK):I===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),O=I}function Te(I){I!==z&&(Y&&i.lineWidth(I),z=I)}function xe(I,st,Q){I?(tt(i.POLYGON_OFFSET_FILL),(P!==st||H!==Q)&&(P=st,H=Q,a.getReversed()&&(st=-st,Q=-Q),i.polygonOffset(st,Q))):St(i.POLYGON_OFFSET_FILL)}function Se(I){I?tt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function an(I){I===void 0&&(I=i.TEXTURE0+V-1),et!==I&&(i.activeTexture(I),et=I)}function on(I,st,Q){Q===void 0&&(et===null?Q=i.TEXTURE0+V-1:Q=et);let vt=ot[Q];vt===void 0&&(vt={type:void 0,texture:void 0},ot[Q]=vt),(vt.type!==I||vt.texture!==st)&&(et!==Q&&(i.activeTexture(Q),et=Q),i.bindTexture(I,st||ht[I]),vt.type=I,vt.texture=st)}function B(){let I=ot[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function be(){try{i.texSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function xt(){try{i.texSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Gt(){try{i.texStorage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function A(){try{i.texStorage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function x(){try{i.texImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function ct(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function at(I,st){u[I]!==st&&(i.pixelStorei(I,st),u[I]=st)}function pt(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Mt(I){lt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function j(I,st){let Q=l.get(st);Q===void 0&&(Q=new WeakMap,l.set(st,Q));let vt=Q.get(I);vt===void 0&&(vt=i.getUniformBlockIndex(st,I.name),i.uniformBlockBinding(st,vt,vt),Q.set(I,vt))}function it(I,st,Q){let dt=l.get(st).get(I);c[dt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,Q),c[dt]=Q)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,ot={},d={},c={},f=new WeakMap,_=[],S=null,m=!1,p=null,T=null,R=null,E=null,C=null,M=null,g=null,b=new Ot(0,0,0),N=0,L=!1,U=null,O=null,z=null,P=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:St,bindFramebuffer:It,drawBuffers:_t,useProgram:qt,setBlending:Me,setMaterial:we,setFlipSided:ke,setCullFace:de,setLineWidth:Te,setPolygonOffset:xe,setScissorTest:Se,activeTexture:an,bindTexture:on,unbindTexture:B,compressedTexImage2D:Oe,compressedTexImage3D:le,texImage2D:x,texImage3D:W,pixelStorei:at,getParameter:ct,updateUBOMapping:j,uniformBlockBinding:it,texStorage2D:Gt,texStorage3D:A,texSubImage2D:be,texSubImage3D:xt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Bt,scissor:pt,viewport:Mt,reset:mt}}function e3(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Zt,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,S=new FinalizationRegistry(A=>_.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,x){return m?new OffscreenCanvas(A,x):xr("canvas")}function T(A,x,W){let ct=1,at=Gt(A);if((at.width>W||at.height>W)&&(ct=W/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pt=Math.floor(ct*at.width),Mt=Math.floor(ct*at.height);d===void 0&&(d=p(pt,Mt));let j=x?p(pt,Mt):d;return j.width=pt,j.height=Mt,j.getContext("2d").drawImage(A,0,0,pt,Mt),zt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+pt+"x"+Mt+")."),j}else return"data"in A&&zt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),A;return A}function R(A){return A.generateMipmaps}function E(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,x,W,ct,at,pt=!1){if(A!==null){if(i[A]!==void 0)return i[A];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=x;if(x===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.R16_EXT),W===i.SHORT&&Mt&&(j=Mt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),x===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RG16_EXT),W===i.SHORT&&Mt&&(j=Mt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),x===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),x===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),x===i.RGB&&(W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGB16_EXT),W===i.SHORT&&Mt&&(j=Mt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),x===i.RGBA){let it=pt?_r:ie.getTransfer(at);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=it===fe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGBA16_EXT),W===i.SHORT&&Mt&&(j=Mt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(A,x){let W;return A?x===null||x===Gn||x===ss?W=i.DEPTH24_STENCIL8:x===In?W=i.DEPTH32F_STENCIL8:x===Gs&&(W=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Gn||x===ss?W=i.DEPTH_COMPONENT24:x===In?W=i.DEPTH_COMPONENT32F:x===Gs&&(W=i.DEPTH_COMPONENT16),W}function b(A,x){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==hn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function N(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),S.register(A,x,x)}function L(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),S.unregister(x))}function U(A){z(A.target)}function O(A){P(A.target)}function z(A){A.removeEventListener("dispose",U),L(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",O),L(A),J(A)}function H(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?P(x):z(x))}_.clear(),u.clear()}function V(A){let x=n.get(A);if(x.__webglInit===void 0)return;let W=A.source,ct=f.get(W);if(ct){let at=ct[x.__cacheKey];at.usedTimes--,at.usedTimes===0&&Y(A),Object.keys(ct).length===0&&f.delete(W)}n.remove(A)}function Y(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let W=A.source,ct=f.get(W);delete ct[x.__cacheKey],a.memory.textures--}function J(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&z(W),A.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(x.__webglFramebuffer[at]))for(let pt=0;pt<x.__webglFramebuffer[at].length;pt++)i.deleteFramebuffer(x.__webglFramebuffer[at][pt]);else i.deleteFramebuffer(x.__webglFramebuffer[at]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[at])}else{if(Array.isArray(x.__webglFramebuffer))for(let at=0;at<x.__webglFramebuffer.length;at++)i.deleteFramebuffer(x.__webglFramebuffer[at]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let at=0;at<x.__webglColorRenderbuffer.length;at++)x.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[at]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ct=A.textures;for(let at=0,pt=ct.length;at<pt;at++){let Mt=n.get(ct[at]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ct[at])}n.remove(A)}let q=0;function et(){q=0}function ot(){return q}function Ct(A){q=A}function Tt(){let A=q;return A>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function $(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function lt(A,x){let W=n.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let ct=A.image;if(ct===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(W,A,x);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+x)}function nt(A,x){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){we(W,A,x);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+x)}function ht(A,x){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){we(W,A,x);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+x)}function tt(A,x){let W=n.get(A);if(A.version>0&&W.__version!==A.version){ke(W,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+x)}let St={[ws]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},It={[qe]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},_t={[jh]:i.NEVER,[oc]:i.ALWAYS,[Qh]:i.LESS,[rc]:i.LEQUAL,[tu]:i.EQUAL,[ac]:i.GEQUAL,[eu]:i.GREATER,[nu]:i.NOTEQUAL};function qt(A,x){if(x.type===In&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===hn||x.magFilter===lo||x.magFilter===Fr||x.magFilter===Hn||x.minFilter===hn||x.minFilter===lo||x.minFilter===Fr||x.minFilter===Hn)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,St[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,St[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,St[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,It[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,It[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,_t[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===qe||x.minFilter!==Fr&&x.minFilter!==Hn||x.type===In&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ne(A,x){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",U),N(x));let ct=x.source,at=f.get(ct);at===void 0&&(at={},f.set(ct,at));let pt=$(x);if(pt!==A.__cacheKey){at[pt]===void 0&&(at[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[pt].usedTimes++;let Mt=at[A.__cacheKey];Mt!==void 0&&(at[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&Y(x)),A.__cacheKey=pt,A.__webglTexture=at[pt].texture}return W}function Ht(A,x,W){return Math.floor(Math.floor(A/W)/x)}function Me(A,x,W,ct){let pt=A.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,W,ct,x.data);else{pt.sort((I,st)=>I.start-st.start);let Mt=0;for(let I=1;I<pt.length;I++){let st=pt[Mt],Q=pt[I],vt=st.start+st.count,dt=Ht(Q.start,x.width,4),gt=Ht(st.start,x.width,4);Q.start<=vt+1&&dt===gt&&Ht(Q.start+Q.count-1,x.width,4)===dt?st.count=Math.max(st.count,Q.start+Q.count-st.start):(++Mt,pt[Mt]=Q)}pt.length=Mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let I=0,st=pt.length;I<st;I++){let Q=pt[I],vt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),gt=vt%x.width,Dt=Math.floor(vt/x.width),jt=dt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Dt,jt,ut,W,ct,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function we(A,x,W){let ct=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ct=i.TEXTURE_3D);let at=ne(A,x),pt=x.source;e.bindTexture(ct,A.__webglTexture,i.TEXTURE0+W);let Mt=n.get(pt);if(pt.version!==Mt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ut=ie.getPrimaries(ie.workingColorSpace),Ut=x.colorSpace===vi?null:ie.getPrimaries(x.colorSpace),Yt=x.colorSpace===vi||ut===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let it=T(x.image,!1,s.maxTextureSize);it=Bt(x,it);let mt=r.convert(x.format,x.colorSpace),I=r.convert(x.type),st=M(x.internalFormat,mt,I,x.normalized,x.colorSpace,x.isVideoTexture);qt(ct,x);let Q,vt=x.mipmaps,dt=x.isVideoTexture!==!0,gt=Mt.__version===void 0||at===!0,Dt=pt.dataReady,jt=b(x,it);if(x.isDepthTexture)st=g(x.format===xi,x.type),gt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,mt,I,null));else if(x.isDataTexture)if(vt.length>0){dt&&gt&&e.texStorage2D(i.TEXTURE_2D,jt,st,vt[0].width,vt[0].height);for(let ut=0,Ut=vt.length;ut<Ut;ut++)Q=vt[ut],dt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,mt,I,Q.data):e.texImage2D(i.TEXTURE_2D,ut,st,Q.width,Q.height,0,mt,I,Q.data);x.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(i.TEXTURE_2D,jt,st,it.width,it.height),Dt&&Me(x,it,mt,I)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,mt,I,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,st,vt[0].width,vt[0].height,it.depth);for(let ut=0,Ut=vt.length;ut<Ut;ut++)if(Q=vt[ut],x.format!==Wn)if(mt!==null)if(dt){if(Dt)if(x.layerUpdates.size>0){let Yt=gc(Q.width,Q.height,x.format,x.type);for(let Et of x.layerUpdates){let ce=Q.data.subarray(Et*Yt/Q.data.BYTES_PER_ELEMENT,(Et+1)*Yt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Et,Q.width,Q.height,1,mt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,mt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,st,Q.width,Q.height,it.depth,0,Q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,mt,I,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,st,Q.width,Q.height,it.depth,0,mt,I,Q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(i.TEXTURE_2D,jt,st,vt[0].width,vt[0].height);for(let ut=0,Ut=vt.length;ut<Ut;ut++)Q=vt[ut],x.format!==Wn?mt!==null?dt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,mt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,st,Q.width,Q.height,0,Q.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,mt,I,Q.data):e.texImage2D(i.TEXTURE_2D,ut,st,Q.width,Q.height,0,mt,I,Q.data)}else if(x.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,st,it.width,it.height,it.depth),Dt)if(x.layerUpdates.size>0){let ut=gc(it.width,it.height,x.format,x.type);for(let Ut of x.layerUpdates){let Yt=it.data.subarray(Ut*ut/it.data.BYTES_PER_ELEMENT,(Ut+1)*ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,it.width,it.height,1,mt,I,Yt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,I,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,mt,I,it.data);else if(x.isData3DTexture)dt?(gt&&e.texStorage3D(i.TEXTURE_3D,jt,st,it.width,it.height,it.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,I,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,mt,I,it.data);else if(x.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(i.TEXTURE_2D,jt,st,it.width,it.height);else{let ut=it.width,Ut=it.height;for(let Yt=0;Yt<jt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,st,ut,Ut,0,mt,I,null),ut>>=1,Ut>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),it.parentNode!==ut){ut.appendChild(it),u.add(x),ut.onpaint=Ut=>{let Yt=Ut.changedElements;for(let Et of u)Yt.includes(Et.image)&&(Et.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let Yt=i.RGBA,Et=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Yt,Et,ce,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(dt&&gt){let ut=Gt(vt[0]);e.texStorage2D(i.TEXTURE_2D,jt,st,ut.width,ut.height)}for(let ut=0,Ut=vt.length;ut<Ut;ut++)Q=vt[ut],dt?Dt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,mt,I,Q):e.texImage2D(i.TEXTURE_2D,ut,st,mt,I,Q);x.generateMipmaps=!1}else if(dt){if(gt){let ut=Gt(it);e.texStorage2D(i.TEXTURE_2D,jt,st,ut.width,ut.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,I,it)}else e.texImage2D(i.TEXTURE_2D,0,st,mt,I,it);R(x)&&x.mipmapsAutoUpdate===!0&&E(ct),Mt.__version=pt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ke(A,x,W){if(x.image.length!==6)return;let ct=ne(A,x),at=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let pt=n.get(at);if(at.version!==pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);let Mt=ie.getPrimaries(ie.workingColorSpace),j=x.colorSpace===vi?null:ie.getPrimaries(x.colorSpace),it=x.colorSpace===vi||Mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let mt=x.isCompressedTexture||x.image[0].isCompressedTexture,I=x.image[0]&&x.image[0].isDataTexture,st=[];for(let Et=0;Et<6;Et++)!mt&&!I?st[Et]=T(x.image[Et],!0,s.maxCubemapSize):st[Et]=I?x.image[Et].image:x.image[Et],st[Et]=Bt(x,st[Et]);let Q=st[0],vt=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),gt=M(x.internalFormat,vt,dt,x.normalized,x.colorSpace),Dt=x.isVideoTexture!==!0,jt=pt.__version===void 0||ct===!0,ut=at.dataReady,Ut=b(x,Q);qt(i.TEXTURE_CUBE_MAP,x);let Yt;if(x.isDepthTexture){if(gt=g(x.format===xi,x.type),jt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,Q.width,Q.height,0,vt,dt,null)}else if(mt){Dt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,gt,Q.width,Q.height);for(let Et=0;Et<6;Et++){Yt=st[Et].mipmaps;for(let ce=0;ce<Yt.length;ce++){let Re=Yt[ce];x.format!==Wn?vt!==null?Dt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,Re.width,Re.height,vt,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,gt,Re.width,Re.height,0,Re.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,Re.width,Re.height,vt,dt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,gt,Re.width,Re.height,0,vt,dt,Re.data)}}}else{if(Yt=x.mipmaps,Dt&&jt){Yt.length>0&&Ut++;let Et=Gt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,gt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(I){Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,st[Et].width,st[Et].height,vt,dt,st[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,st[Et].width,st[Et].height,0,vt,dt,st[Et].data);for(let ce=0;ce<Yt.length;ce++){let Nn=Yt[ce].image[Et].image;Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,Nn.width,Nn.height,vt,dt,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,gt,Nn.width,Nn.height,0,vt,dt,Nn.data)}}else{Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,vt,dt,st[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,vt,dt,st[Et]);for(let ce=0;ce<Yt.length;ce++){let Re=Yt[ce];Dt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,vt,dt,Re.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,gt,vt,dt,Re.image[Et])}}}R(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),pt.__version=at.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function de(A,x,W,ct,at,pt){let Mt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),it=M(W.internalFormat,Mt,j,W.normalized,W.colorSpace),mt=n.get(x),I=n.get(W);if(I.__renderTarget=x,!mt.__hasExternalTextures){let st=Math.max(1,x.width>>pt),Q=Math.max(1,x.height>>pt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,pt,it,st,Q,x.depth,0,Mt,j,null):e.texImage2D(at,pt,it,st,Q,0,Mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),xt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,I.__webglTexture,0,be(x)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,I.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(A,x,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let ct=x.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,pt=g(x.stencilBuffer,at),Mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),pt,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{let ct=x.textures;for(let at=0;at<ct.length;at++){let pt=ct[at],Mt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),it=M(pt.internalFormat,Mt,j,pt.normalized,pt.colorSpace);xt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),it,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(A,x,W){let ct=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(x.depthTexture);at.__renderTarget=x;let pt=ct?x.depthTexture.image[0]:x.depthTexture.image;(!at.__webglTexture||pt.width!==x.width||pt.height!==x.height)&&(pt.width=x.width,pt.height=x.height,x.depthTexture.needsUpdate=!0),ct?tt(x.depthTexture,0):lt(x.depthTexture,0);let Mt=at.__webglTexture,j=be(x),it=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=x.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===fi)xt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,it,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,it,Mt,0);else if(x.depthTexture.format===xi)xt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,it,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,it,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(A){let x=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ct){let at=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),x.__depthDisposeCallback=at}x.__boundDepthTexture=ct}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)xe(x.__webglFramebuffer[ct],A,ct);else A.texture.mipmaps.length>0?xe(x.__webglFramebuffer[0],A,0):xe(x.__webglFramebuffer,A,0);else if(W){x.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ct]),x.__webglDepthbuffer[ct]===void 0)x.__webglDepthbuffer[ct]=i.createRenderbuffer(),Te(x.__webglDepthbuffer[ct],A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Te(x.__webglDepthbuffer,A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(A,x,W){let ct=n.get(A);x!==void 0&&de(ct.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Se(A)}function on(A){let x=A.texture,W=n.get(A),ct=n.get(x);A.addEventListener("dispose",O),N(A);let at=A.textures,pt=A.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=x.version,a.memory.textures++),pt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(x.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let it=0;it<x.mipmaps.length;it++)W.__webglFramebuffer[j][it]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(x.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<x.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let j=0,it=at.length;j<it;j++){let mt=n.get(at[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<at.length;j++){let it=at[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let mt=r.convert(it.format,it.colorSpace),I=r.convert(it.type),st=M(it.internalFormat,mt,I,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),Q=be(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,st,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),qt(i.TEXTURE_CUBE_MAP,x);for(let j=0;j<6;j++)if(x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)de(W.__webglFramebuffer[j][it],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else de(W.__webglFramebuffer[j],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);R(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let j=0,it=at.length;j<it;j++){let mt=at[j],I=n.get(mt),st=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,I.__webglTexture),qt(st,mt),de(W.__webglFramebuffer,A,mt,i.COLOR_ATTACHMENT0+j,st,0),R(mt)&&E(st)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ct.__webglTexture),qt(j,x),x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)de(W.__webglFramebuffer[it],A,x,i.COLOR_ATTACHMENT0,j,it);else de(W.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,j,0);R(x)?E(j):x.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Se(A)}function B(A){let x=A.textures;for(let W=0,ct=x.length;W<ct;W++){let at=x[W];if(R(at)&&at.mipmapsAutoUpdate===!0){let pt=C(A),Mt=n.get(at).__webglTexture;e.bindTexture(pt,Mt),E(pt),e.unbindTexture()}}}let Oe=[];function le(A){if(A.samples>0){if(xt(A)===!1){let x=A.textures,W=A.width,ct=A.height,at=i.COLOR_BUFFER_BIT,pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),j=x.length>1;if(j)for(let mt=0;mt<x.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);let I=n.get(x[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,ct,0,0,W,ct,at,i.NEAREST),c===!0&&(Oe.length=0,Oe.push(i.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Oe.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<x.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);let I=n.get(x[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function be(A){return Math.min(s.maxSamples,A.samples)}function xt(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ce(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Bt(A,x){let W=A.colorSpace,ct=A.format,at=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==gr&&W!==vi&&(ie.getTransfer(W)===fe?(ct!==Wn||at!==yn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",W)),x}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Tt,this.resetTextureUnits=et,this.getTextureUnits=ot,this.setTextureUnits=Ct,this.setTexture2D=lt,this.setTexture2DArray=nt,this.setTexture3D=ht,this.setTextureCube=tt,this.rebindTextures=an,this.setupRenderTarget=on,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=de,this.useMultisampledRTT=xt,this.dispose=H}function n3(i,t){function e(n,s=vi){let r,a=ie.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===tc)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===Wn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Di)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Or||n===Br||n===zr||n===kr)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===xo||n===vo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===So||n===bo||n===To||n===Eo||n===Hr||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===So)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Hr)return r.COMPRESSED_RG11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Go||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===Gr||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var i3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s3=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:i3,fragmentShader:s3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,_=null,S=typeof XRWebGLBinding<"u",m=new Pc,p={},T=e.getContextAttributes(),R=null,E=null,C=[],M=[],g=new Zt,b=null,N=null,L=new en;L.viewport=new ue;let U=new en;U.viewport=new ue;let O=[L,U],z=new so,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=C[$];return lt===void 0&&(lt=new Ls,C[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=C[$];return lt===void 0&&(lt=new Ls,C[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=C[$];return lt===void 0&&(lt=new Ls,C[$]=lt),lt.getHandSpace()};function V($){let lt=M.indexOf($.inputSource);if(lt===-1)return;let nt=C[lt];nt!==void 0&&(nt.update($.inputSource,$.frame,l||a),nt.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",J);for(let $=0;$<C.length;$++){let lt=M[$];lt!==null&&(M[$]=null,C[$].disconnect(lt))}P=null,H=null,m.reset();for(let $ in p)delete p[$];if(t.setRenderTarget(R),f=null,d=null,u=null,s=null,E=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ht=null,tt=null;T.depth&&(tt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=T.stencil?xi:fi,ht=T.stencil?ss:Gn);let St={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new bn(d.textureWidth,d.textureHeight,{format:Wn,type:yn,depthTexture:new _i(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new bn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J($){for(let lt=0;lt<$.removed.length;lt++){let nt=$.removed[lt],ht=M.indexOf(nt);ht>=0&&(M[ht]=null,C[ht].disconnect(nt))}for(let lt=0;lt<$.added.length;lt++){let nt=$.added[lt],ht=M.indexOf(nt);if(ht===-1){for(let St=0;St<C.length;St++)if(St>=M.length){M.push(nt),ht=St;break}else if(M[St]===null){M[St]=nt,ht=St;break}if(ht===-1)break}let tt=C[ht];tt&&tt.connect(nt)}}function q($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,nt=$.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(nt=m.depthFar)),z.near=U.near=L.near=lt,z.far=U.far=L.far=nt,(P!==z.near||H!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,H=z.far),z.layers.mask=$.layers.mask|6,L.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let ht=$.parent,tt=z.cameras;q(z,ht);for(let St=0;St<tt.length;St++)q(tt[St],ht);z.projectionMatrix.copy(L.projectionMatrix),z.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),et($,z,ht)};function et($,lt,nt){nt===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(nt.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Cs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function($){return p[$]};let ot=null;function Ct($,lt){if(h=lt.getViewerPose(l||a),_=lt,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let ht=!1;nt.length!==z.cameras.length&&(z.cameras.length=0,ht=!0);for(let _t=0;_t<nt.length;_t++){let qt=nt[_t],ne=null;if(f!==null)ne=f.getViewport(qt);else{let Me=u.getViewSubImage(d,qt);ne=Me.viewport,_t===0&&(t.setRenderTargetTextures(E,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(E))}let Ht=O[_t];Ht===void 0&&(Ht=new en,Ht.layers.enable(_t),Ht.viewport=new ue,O[_t]=Ht),Ht.matrix.fromArray(qt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(qt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ne.x,ne.y,ne.width,ne.height),_t===0&&(z.matrix.copy(Ht.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ht===!0&&z.cameras.push(Ht)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let _t=u.getDepthInformation(nt[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,s.renderState)}if(tt&&tt.includes("camera-access")&&S){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<nt.length;_t++){let qt=nt[_t].camera;if(qt){let ne=p[qt];ne||(ne=new Ar,p[qt]=ne);let Ht=u.getCameraImage(qt);ne.sourceTexture=Ht}}}}for(let nt=0;nt<C.length;nt++){let ht=M[nt],tt=C[nt];ht!==null&&tt!==void 0&&tt.update(ht,lt,l||a)}ot&&ot($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),_=null}let Tt=new Uu;Tt.setAnimationLoop(Ct),this.setAnimationLoop=function($){ot=$},this.dispose=function(){}}},r3=new se,Xu=new Xt;Xu.set(-1,0,0,0,1,0,0,0,1);function a3(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,R,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,T,R):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=t.get(p),R=T.envMap,E=T.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(r3.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,R){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=R*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o3(i,t,e,n){let s={},r={};function a(T,R){let E=R.program;n.uniformBlockBinding(T,E,s[T.id])}function o(T,R){let E=s[T.id];E===void 0&&(_(T),E=c(T),s[T.id]=E,T.addEventListener("dispose",m));let C=R.program;n.updateUBOMapping(T,C);let M=t.render.frame;r[T.id]!==M&&(l(T),r[T.id]=M)}function c(T){let R=i.createBuffer(),E=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(T){let R=s[T.id],E=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let M=0,g=E.length;M<g;M++){let b=E[M];if(Array.isArray(b))for(let N=0,L=b.length;N<L;N++)h(b[N],M,N,C);else h(b,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,R,E,C){if(d(T,R,E,C)===!0){let M=T.__offset,g=T.value;if(Array.isArray(g)){let b=0;for(let N=0;N<g.length;N++){let L=g[N],U=S(L,!0);u(L,T.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,T.__data)}}function u(T,R,E){typeof T=="number"||typeof T=="boolean"?R[E]=T:T.isMatrix3?(R[E]=T.elements[0],R[E+1]=T.elements[1],R[E+2]=T.elements[2],R[E+3]=0,R[E+4]=T.elements[3],R[E+5]=T.elements[4],R[E+6]=T.elements[5],R[E+7]=0,R[E+8]=T.elements[6],R[E+9]=T.elements[7],R[E+10]=T.elements[8],R[E+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-E),E):T.toArray(R,E)}function d(T,R,E,C){let M=T.value,g=R+"_"+E;if(Array.isArray(M)){C[g]===void 0&&(C[g]=[]);let b=C[g],N=!1;for(let L=0;L<M.length;L++)f(M[L],b,L)===!0&&(N=!0);return N}return f(M,C,g)}function f(T,R,E){if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:ArrayBuffer.isView(T)?R[E]=T.slice():R[E]=T.clone(),!0;{let C=R[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(C.equals(T)===!1)return C.copy(T),!0}}return!1}function _(T){let R=T.uniforms,E=0,C=16;for(let g=0,b=R.length;g<b;g++){let N=Array.isArray(R[g])?R[g]:[R[g]];for(let L=0,U=N.length;L<U;L++){let O=N[L],z=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(R[g])||Array.isArray(O.value),H=E;for(let Y=0,J=z.length;Y<J;Y++){let q=z[Y],et=S(q,P),ot=E%C,Ct=ot%et.boundary,Tt=ot+Ct;E+=Ct,Tt!==0&&C-Tt<et.storage&&(E+=C-Tt),Y===0&&(H=E),E+=et.storage}let V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((E-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let M=E%C;return M>0&&(E+=C-M),T.__size=E,T.__cache={},this}function S(T,R){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(T){let R=T.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:p}}var l3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function c3(){return ei===null&&(ei=new Ki(l3,16,16,Di,Vn),ei.name="DFG_LUT",ei.minFilter=hn,ei.magFilter=hn,ei.wrapS=Rn,ei.wrapT=Rn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var qr=class{constructor(t={}){let{canvas:e=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=f,m=new Set([go,mo,po]),p=new Set([yn,Gn,Gs,ss,ho,uo]),T=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},C=null,M=null,g=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,U=!1,O=null,z=null,P=null,H=null;this._outputColorSpace=We;let V=0,Y=0,J=null,q=-1,et=null,ot=new ue,Ct=new ue,Tt=null,$=new Ot(0),lt=0,nt=e.width,ht=e.height,tt=1,St=null,It=null,_t=new ue(0,0,nt,ht),qt=new ue(0,0,nt,ht),ne=!1,Ht=new Ai,Me=new Va,we=!1,ke=!1,de=new se,Te=new k,xe=new ue,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function on(){return J===null?tt:1}let B=n;function Oe(y,D){return e.getContext(y,D)}let le,be,xt,Ce,Bt,Gt,A,x,W,ct,at,pt,Mt,j,it,mt,I,st,Q,vt,dt,gt,Dt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),B===null){let D="webgl2";if(B=Oe(D,y),B===null)throw Oe(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(y){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),kt("WebGLRenderer: "+y.message),y}function jt(){le=new y1(B),le.init(),dt=new n3(B,le),be=new c1(B,le,t,dt),xt=new t3(B,le),be.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),z=B.createFramebuffer(),P=B.createFramebuffer(),H=B.createFramebuffer(),Ce=new b1(B),Bt=new k2,Gt=new e3(B,le,xt,Bt,be,dt,Ce),A=new v1(L),x=new Ef(B),gt=new o1(B,x),W=new M1(B,x,Ce,gt),ct=new E1(B,W,x,gt,Ce),st=new T1(B,be,Gt),it=new h1(Bt),at=new z2(L,A,le,be,gt,it),pt=new a3(L,Bt),Mt=new G2,j=new Z2(le),I=new a1(L,A,xt,ct,_,c),mt=new Q2(L,ct,be),Dt=new o3(B,Ce,be,xt),Q=new l1(B,le,Ce),vt=new S1(B,le,Ce),Ce.programs=at.programs,L.capabilities=be,L.extensions=le,L.properties=Bt,L.renderLists=Mt,L.shadowMap=mt,L.state=xt,L.info=Ce}S!==yn&&(N=new A1(S,e.width,e.height,o,s,r));let ut=new Ic(L,B);this.xr=ut,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=le.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=le.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(y){y!==void 0&&(tt=y,this.setSize(nt,ht,!1))},this.getSize=function(y){return y.set(nt,ht)},this.setSize=function(y,D,Z=!0){if(ut.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=y,ht=D,e.width=Math.floor(y*tt),e.height=Math.floor(D*tt),Z===!0&&(e.style.width=y+"px",e.style.height=D+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(nt*tt,ht*tt).floor()},this.setDrawingBufferSize=function(y,D,Z){nt=y,ht=D,tt=Z,e.width=Math.floor(y*Z),e.height=Math.floor(D*Z),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(S===yn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ot)},this.getViewport=function(y){return y.copy(_t)},this.setViewport=function(y,D,Z,G){y.isVector4?_t.set(y.x,y.y,y.z,y.w):_t.set(y,D,Z,G),xt.viewport(ot.copy(_t).multiplyScalar(on()).round())},this.getScissor=function(y){return y.copy(qt)},this.setScissor=function(y,D,Z,G){y.isVector4?qt.set(y.x,y.y,y.z,y.w):qt.set(y,D,Z,G),xt.scissor(Ct.copy(qt).multiplyScalar(on()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(y){xt.setScissorTest(ne=y)},this.setOpaqueSort=function(y){St=y},this.setTransparentSort=function(y){It=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,Z=!0){let G=0;if(y){let X=!1;if(J!==null){let yt=J.texture.format;X=m.has(yt)}if(X){let yt=J.texture.type,Pt=p.has(yt),ft=I.getClearColor(),bt=I.getClearAlpha(),Nt=ft.r,Vt=ft.g,te=ft.b;Pt?(T[0]=Nt,T[1]=Vt,T[2]=te,T[3]=bt,B.clearBufferuiv(B.COLOR,0,T)):(R[0]=Nt,R[1]=Vt,R[2]=te,R[3]=bt,B.clearBufferiv(B.COLOR,0,R))}else G|=B.COLOR_BUFFER_BIT}D&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),I.dispose(),Mt.dispose(),j.dispose(),Gt.dispose(),Bt.dispose(),A.dispose(),ct.dispose(),W.dispose(),gt.dispose(),Dt.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",ki),ut.removeEventListener("sessionend",qn),Ie.stop()};function Ut(y){y.preventDefault(),cc("WebGLRenderer: Context Lost."),U=!0}function Yt(){cc("WebGLRenderer: Context Restored."),U=!1;let y=Ce.autoReset,D=mt.enabled,Z=mt.autoUpdate,G=mt.needsUpdate,X=mt.type;jt(),Ce.autoReset=y,mt.enabled=D,mt.autoUpdate=Z,mt.needsUpdate=G,mt.type=X}function Et(y){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ce(y){let D=y.target;D.removeEventListener("dispose",ce),Re(D)}function Re(y){Nn(y),Bt.remove(y)}function Nn(y){let D=Bt.get(y).programs;D!==void 0&&(D.forEach(function(Z){at.releaseProgram(Z)}),y.isShaderMaterial&&at.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,Z,G,X,yt){D===null&&(D=Se);let Pt=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=ta(y,D,Z,G,X);xt.setMaterial(G,Pt);let bt=Z.index,Nt=1;if(G.wireframe===!0){if(bt=W.getWireframeAttribute(Z),bt===void 0)return;Nt=2}let Vt=Z.drawRange,te=Z.attributes.position,Lt=Vt.start*Nt,Jt=(Vt.start+Vt.count)*Nt;yt!==null&&(Lt=Math.max(Lt,yt.start*Nt),Jt=Math.min(Jt,(yt.start+yt.count)*Nt)),bt!==null?(Lt=Math.max(Lt,0),Jt=Math.min(Jt,bt.count)):te!=null&&(Lt=Math.max(Lt,0),Jt=Math.min(Jt,te.count));let ve=Jt-Lt;if(ve<0||ve===1/0)return;gt.setup(X,G,ft,Z,bt);let pe,he=Q;if(bt!==null&&(pe=x.get(bt),he=vt,he.setIndex(pe)),X.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*on()),he.setMode(B.LINES)):he.setMode(B.TRIANGLES);else if(X.isLine){let Ne=G.linewidth;Ne===void 0&&(Ne=1),xt.setLineWidth(Ne*on()),X.isLineSegments?he.setMode(B.LINES):X.isLineLoop?he.setMode(B.LINE_LOOP):he.setMode(B.LINE_STRIP)}else X.isPoints?he.setMode(B.POINTS):X.isSprite&&he.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(le.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ne=X._multiDrawStarts,Rt=X._multiDrawCounts,He=X._multiDrawCount,oe=bt?x.get(bt).bytesPerElement:1,ri=Bt.get(G).currentProgram.getUniforms();for(let Ue=0;Ue<He;Ue++)ri.setValue(B,"_gl_DrawID",Ue),he.render(Ne[Ue]/oe,Rt[Ue])}else if(X.isInstancedMesh)he.renderInstances(Lt,ve,X.count);else if(Z.isInstancedBufferGeometry){let Ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Rt=Math.min(Z.instanceCount,Ne);he.renderInstances(Lt,ve,Rt)}else he.render(Lt,ve)};function Qs(y,D,Z,G){O!==null&&y.isNodeMaterial&&O.setObject(G,y),we===!0&&it.setState(y,Z,!1),y.transparent===!0&&y.side===fn&&y.forceSinglePass===!1?(y.side=Je,y.needsUpdate=!0,si(y,D,G),y.side=Li,y.needsUpdate=!0,si(y,D,G),y.side=fn):si(y,D,G)}this.compile=function(y,D,Z=null){Z===null&&(Z=y),O!==null&&O.renderStart(y,D,Z),M=j.get(Z),M.init(D),b.push(M),Z.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),y!==Z&&y.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),ke=this.localClippingEnabled,we=it.init(this.clippingPlanes,ke),we===!0&&it.setGlobalState(this.clippingPlanes,D),O!==null&&mt.render(M.state.shadowsArray,Z,D);let G=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let yt=X.material;if(yt)if(Array.isArray(yt))for(let Pt=0;Pt<yt.length;Pt++){let ft=yt[Pt];Qs(ft,Z,D,X),G.add(ft)}else Qs(yt,Z,D,X),G.add(yt)}),M=b.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(y,D,Z=null){let G=this.compile(y,D,Z);return new Promise(X=>{function yt(){if(G.forEach(function(Pt){let bt=Bt.get(Pt).currentProgram;(bt===void 0||bt.isReady())&&G.delete(Pt)}),G.size===0){X(y);return}setTimeout(yt,10)}le.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Un=null;function zi(y){Un&&Un(y)}function ki(){Ie.stop()}function qn(){Ie.start()}let Ie=new Uu;Ie.setAnimationLoop(zi),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(y){Un=y,ut.setAnimationLoop(y),y===null?Ie.stop():Ie.start()},ut.addEventListener("sessionstart",ki),ut.addEventListener("sessionend",qn),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(y,D);let Z=ut.enabled===!0&&ut.isPresenting===!0,G=N!==null&&(J===null||Z)&&N.begin(L,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(D),D=ut.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,D,J),M=j.get(y,b.length),M.init(D),M.state.textureUnits=Gt.getTextureUnits(),b.push(M),de.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Me.setFromArrayCamera(D):Ht.setFromProjectionMatrix(de,Cn,D.reversedDepth),ke=this.localClippingEnabled,we=it.init(this.clippingPlanes,ke),C=Mt.get(y,g.length),C.init(),g.push(C),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Pt=L.xr.getDepthSensingMesh();Pt!==null&&tr(Pt,D,-1/0,L.sortObjects)}tr(y,D,0,L.sortObjects),C.finish(),O!==null&&O.updateLights(M.state.lightsArray),L.sortObjects===!0&&C.sort(St,It),an=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,an&&I.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),we===!0&&it.beginShadows();let X=M.state.shadowsArray;if(mt.render(X,y,D),we===!0&&it.endShadows(),(G&&N.hasRenderPass())===!1){let Pt=C.opaque,ft=C.transmissive;if(M.setupLights(),D.isArrayCamera){let bt=D.cameras;if(ft.length>0)for(let Nt=0,Vt=bt.length;Nt<Vt;Nt++){let te=bt[Nt];ii(Pt,ft,y,te)}an&&I.render(y);for(let Nt=0,Vt=bt.length;Nt<Vt;Nt++){let te=bt[Nt];er(C,y,te,te.viewport)}}else ft.length>0&&ii(Pt,ft,y,D),an&&I.render(y),er(C,y,D)}J!==null&&Y===0&&(Gt.updateMultisampleRenderTarget(J),Gt.updateRenderTargetMipmap(J)),G&&N.end(L),y.isScene===!0&&y.onAfterRender(L,y,D),gt.resetDefaultState(),q=-1,et=null,b.pop(),b.length>0?(M=b[b.length-1],Gt.setTextureUnits(M.state.textureUnits),we===!0&&it.setGlobalState(L.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,O!==null&&O.renderEnd()};function tr(y,D,Z,G){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)Z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let Pt=D.isArrayCamera?Me:Ht;if(!y.frustumCulled||y.intersectsFrustum(Pt)){G&&xe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(de);let ft=ct.update(y),bt=y.material;bt.visible&&C.push(y,ft,bt,Z,xe.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Pt=D.isArrayCamera?Me:Ht;if(!y.frustumCulled||y.intersectsFrustum(Pt)){let ft=ct.update(y),bt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),xe.copy(y.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),xe.copy(ft.boundingSphere.center)),xe.applyMatrix4(y.matrixWorld).applyMatrix4(de)),Array.isArray(bt)){let Nt=ft.groups;for(let Vt=0,te=Nt.length;Vt<te;Vt++){let Lt=Nt[Vt],Jt=bt[Lt.materialIndex];Jt&&Jt.visible&&C.push(y,ft,Jt,Z,xe.z,Lt,D)}}else bt.visible&&C.push(y,ft,bt,Z,xe.z,null,D)}}}let yt=y.children;for(let Pt=0,ft=yt.length;Pt<ft;Pt++)tr(yt[Pt],D,Z,G)}function er(y,D,Z,G){let{opaque:X,transmissive:yt,transparent:Pt}=y;M.setupLightsView(Z),we===!0&&it.setGlobalState(L.clippingPlanes,Z),G&&xt.viewport(ot.copy(G)),X.length>0&&Hi(X,D,Z),yt.length>0&&Hi(yt,D,Z),Pt.length>0&&Hi(Pt,D,Z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ii(y,D,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Lt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new bn(1,1,{generateMipmaps:!0,type:Lt?Vn:yn,minFilter:Hn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let yt=M.state.transmissionRenderTarget[G.id],Pt=G.viewport||ot;yt.setSize(Pt.z*L.transmissionResolutionScale,Pt.w*L.transmissionResolutionScale);let ft=L.getRenderTarget(),bt=L.getActiveCubeFace(),Nt=L.getActiveMipmapLevel();L.setRenderTarget(yt),L.getClearColor($),lt=L.getClearAlpha(),lt<1&&L.setClearColor(16777215,.5),L.clear(),an&&I.render(Z);let Vt=L.toneMapping;L.toneMapping=ti;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),we===!0&&it.setGlobalState(L.clippingPlanes,G),Hi(y,Z,G),Gt.updateMultisampleRenderTarget(yt),Gt.updateRenderTargetMipmap(yt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Jt=0,ve=D.length;Jt<ve;Jt++){let pe=D[Jt],{object:he,geometry:Ne,material:Rt,group:He}=pe;if(Rt.side===fn&&he.layers.test(G.layers)){let oe=Rt.side;Rt.side=Je,Rt.needsUpdate=!0,nr(he,Z,G,Ne,Rt,He),Rt.side=oe,Rt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Gt.updateMultisampleRenderTarget(yt),Gt.updateRenderTargetMipmap(yt))}L.setRenderTarget(ft,bt,Nt),L.setClearColor($,lt),te!==void 0&&(G.viewport=te),L.toneMapping=Vt}function Hi(y,D,Z){let G=D.isScene===!0?D.overrideMaterial:null;for(let X=0,yt=y.length;X<yt;X++){let Pt=y[X],{object:ft,geometry:bt,group:Nt}=Pt,Vt=Pt.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),ft.layers.test(Z.layers)&&nr(ft,D,Z,bt,Vt,Nt)}}function nr(y,D,Z,G,X,yt){O!==null&&X.isNodeMaterial&&O.setObject(y,X),y.onBeforeRender(L,D,Z,G,X,yt),y.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(L,D,Z,G,y,yt),X.transparent===!0&&X.side===fn&&X.forceSinglePass===!1?(X.side=Je,X.needsUpdate=!0,L.renderBufferDirect(Z,D,G,X,y,yt),X.side=Li,X.needsUpdate=!0,L.renderBufferDirect(Z,D,G,X,y,yt),X.side=fn):L.renderBufferDirect(Z,D,G,X,y,yt),y.onAfterRender(L,D,Z,G,X,yt)}function Gi(y){let D=0;for(let Z of y)Z.texture!==null&&D++;return D}function si(y,D,Z){D.isScene!==!0&&(D=Se);let G=Bt.get(y),X=M.state.lights,yt=M.state.shadowsArray,Pt=X.state.version,ft=at.getParameters(y,X.state,yt,D,Z,M.state.lightProbeGridArray),bt=at.getProgramCacheKey(ft),Nt=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Vt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=A.get(y.envMap||G.environment,Vt),G.envMapRotation=G.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Nt===void 0&&(y.addEventListener("dispose",ce),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let te=Nt.get(bt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===Pt)return ls(y,ft),te}else ft.uniforms=at.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,Z,ft),y.onBeforeCompile(ft,L),te=at.acquireProgram(ft,bt),Nt.set(bt,te),G.uniforms=ft.uniforms;let Lt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Lt.clippingPlanes=it.uniform),ls(y,ft),G.needsLights=cl(y),G.lightsStateVersion=Pt,G.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.lightProbe.value=X.state.probe,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=Gi(M.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function Qr(y,D,Z,G,X){let yt=Bt.get(y),Pt=yt.currentProgram.id+","+G+","+X,ft=yt.programVariants.get(Pt);return ft===void 0?(ft=si(y,D,Z),yt.programVariants.set(Pt,ft)):(yt.currentProgram=ft,yt.uniformsList=null,yt.outputColorSpace=G,yt.toneMapping=X),ft}function ir(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Ws.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function ls(y,D){let Z=Bt.get(y);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function ta(y,D,Z,G,X){D.isScene!==!0&&(D=Se),Gt.resetTextureUnits();let yt=D.fog,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,ft=J===null?L.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ie.workingColorSpace,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=A.get(G.envMap||Pt,bt),Vt=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Lt=!!Z.morphAttributes.position,Jt=!!Z.morphAttributes.normal,ve=!!Z.morphAttributes.color,pe=ti;G.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(pe=L.toneMapping);let he=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ne=he!==void 0?he.length:0,Rt=Bt.get(G),He=M.state.lights;if(we===!0&&(ke===!0||y!==et)){let me=y===et&&G.id===q;it.setState(G,y,me)}let oe=!1,ri=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==He.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Nt||G.fog===!0&&Rt.fog!==yt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==Vt||Rt.vertexTangents!==te||Rt.morphTargets!==Lt||Rt.morphNormals!==Jt||Rt.morphColors!==ve||Rt.morphTargetsCount!==Ne||Rt.numLightProbeGrids!==Gi(M.state.lightProbeGridArray)?oe=!0:(Rt.outputColorSpace!==ft||Rt.toneMapping!==pe)&&(ri=!0):(oe=!0,Rt.__version=G.version);let Ue=Rt.currentProgram;(oe===!0||ri===!0)&&(Ue=ri===!0?Qr(G,D,X,ft,pe):si(G,D,X),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Ue,Rt));let ln=!1,mn=!1,Yn=!1,Ft=Ue.getUniforms(),Pe=Rt.uniforms;if(xt.useProgram(Ue.program)&&(ln=!0,mn=!0,Yn=!0),G.id!==q&&(q=G.id,mn=!0),ln||et!==y){xt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ft.setValue(B,"projectionMatrix",y.projectionMatrix),Ft.setValue(B,"viewMatrix",y.matrixWorldInverse);let Le=Ft.map.cameraPosition;Le!==void 0&&Le.setValue(B,Te.setFromMatrixPosition(y.matrixWorld)),be.logarithmicDepthBuffer&&Ft.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ft.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),et!==y&&(et=y,mn=!0,Yn=!0)}if(Rt.needsLights&&(He.state.sunShadowMap.length>0&&Ft.setValue(B,"sunShadowMap",He.state.sunShadowMap,Gt),He.state.directionalShadowMap.length>0&&Ft.setValue(B,"directionalShadowMap",He.state.directionalShadowMap,Gt),He.state.spotShadowMap.length>0&&Ft.setValue(B,"spotShadowMap",He.state.spotShadowMap,Gt),He.state.pointShadowMap.length>0&&Ft.setValue(B,"pointShadowMap",He.state.pointShadowMap,Gt)),X.isSkinnedMesh){Ft.setOptional(B,X,"bindMatrix"),Ft.setOptional(B,X,"bindMatrixInverse");let me=X.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Ft.setValue(B,"boneTexture",me.boneTexture,Gt))}X.isBatchedMesh&&(Ft.setOptional(B,X,"batchingTexture"),Ft.setValue(B,"batchingTexture",X._matricesTexture,Gt),Ft.setOptional(B,X,"batchingIdTexture"),Ft.setValue(B,"batchingIdTexture",X._indirectTexture,Gt),Ft.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Ft.setValue(B,"batchingColorTexture",X._colorsTexture,Gt));let Ke=Z.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&st.update(X,Z,Ue),(mn||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,Ft.setValue(B,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(Pe.envMapIntensity.value=D.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=c3()),mn){if(Ft.setValue(B,"toneMappingExposure",L.toneMappingExposure),Rt.needsLights&&ea(Pe,Yn),yt&&G.fog===!0&&pt.refreshFogUniforms(Pe,yt),pt.refreshMaterialUniforms(Pe,G,tt,ht,M.state.transmissionRenderTarget[y.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let me=E,Le=0;for(let cn of M.state.lightProbeGridArray)cn.texture!==null&&(me.textures[Le]=cn.texture,me.min[Le]=cn.boundingBox.min,me.max[Le]=cn.boundingBox.max,me.resolution[Le]=cn.resolution,Le++);for(let cn in me)me[cn].length=Le;Pe.probesSH.value=me.textures,Pe.probesMin.value=me.min,Pe.probesMax.value=me.max,Pe.probesResolution.value=me.resolution}Ws.upload(B,ir(Rt),Pe,Gt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ws.upload(B,ir(Rt),Pe,Gt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ft.setValue(B,"center",X.center),Ft.setValue(B,"modelViewMatrix",X.modelViewMatrix),Ft.setValue(B,"normalMatrix",X.normalMatrix),Ft.setValue(B,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let me=G.uniformsGroups;for(let Le=0,cn=me.length;Le<cn;Le++){let ia=me[Le];Dt.update(ia,Ue),Dt.bind(ia,Ue)}}return Ue}function ea(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function cl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,D,Z){let G=Bt.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Bt.get(y.texture).__webglTexture=D,Bt.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let Z=Bt.get(y);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,Z=0){J=y,V=D,Y=Z;let G=null,X=!1,yt=!1;if(y){let ft=Bt.get(y);if(ft.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(B.FRAMEBUFFER,ft.__webglFramebuffer),ot.copy(y.viewport),Ct.copy(y.scissor),Tt=y.scissorTest,xt.viewport(ot),xt.scissor(Ct),xt.setScissorTest(Tt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Gt.setupRenderTarget(y);else if(ft.__hasExternalTextures)Gt.rebindTextures(y,Bt.get(y.texture).__webglTexture,Bt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Vt=y.depthTexture;if(ft.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(y.width!==Vt.image.width||y.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(y)}}let bt=y.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(yt=!0);let Nt=Bt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Nt[D])?G=Nt[D][Z]:G=Nt[D],X=!0):y.samples>0&&Gt.useMultisampledRTT(y)===!1?G=Bt.get(y).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[Z]:G=Nt,ot.copy(y.viewport),Ct.copy(y.scissor),Tt=y.scissorTest}else ot.copy(_t).multiplyScalar(tt).floor(),Ct.copy(qt).multiplyScalar(tt).floor(),Tt=ne;if(Z!==0&&(G=z),xt.bindFramebuffer(B.FRAMEBUFFER,G)&&xt.drawBuffers(y,G),xt.viewport(ot),xt.scissor(Ct),xt.setScissorTest(Tt),X){let ft=Bt.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,Z)}else if(yt){let ft=D;for(let bt=0;bt<y.textures.length;bt++){let Nt=Bt.get(y.textures[bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+bt,Nt.__webglTexture,Z,ft)}}else if(y!==null&&Z!==0){let ft=Bt.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,Z)}q=-1};function na(y){let D=Bt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=be.textureFormatReadable(y.format),D.__typeReadable=be.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,Z,G,X,yt,Pt,ft=0){if(!(y&&y.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pt!==void 0&&(bt=bt[Pt],Array.isArray(bt)&&(bt=bt[0])),bt){xt.bindFramebuffer(B.FRAMEBUFFER,bt);try{let Nt=y.textures[ft],Vt=Nt.format,te=Nt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Lt=na(Nt);if(Lt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-G&&Z>=0&&Z<=y.height-X&&B.readPixels(D,Z,G,X,dt.convert(Vt),dt.convert(te),yt)}finally{let Nt=J!==null?Bt.get(J).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(y,D,Z,G,X,yt,Pt,ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Bt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pt!==void 0&&(bt=bt[Pt],Array.isArray(bt)&&(bt=bt[0])),bt)if(D>=0&&D<=y.width-G&&Z>=0&&Z<=y.height-X){xt.bindFramebuffer(B.FRAMEBUFFER,bt);let Nt=y.textures[ft],Vt=Nt.format,te=Nt.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Lt=na(Nt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.bufferData(B.PIXEL_PACK_BUFFER,yt.byteLength,B.STREAM_READ),B.readPixels(D,Z,G,X,dt.convert(Vt),dt.convert(te),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ve=J!==null?Bt.get(J).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,ve);let pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await au(B,pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,yt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Jt),B.deleteSync(pe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,Z=0){let G=Math.pow(2,-Z),X=Math.floor(y.image.width*G),yt=Math.floor(y.image.height*G),Pt=D!==null?D.x:0,ft=D!==null?D.y:0;Gt.setTexture2D(y,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Pt,ft,X,yt),xt.unbindTexture()},this.copyTextureToTexture=function(y,D,Z=null,G=null,X=0,yt=0){let Pt,ft,bt,Nt,Vt,te,Lt,Jt,ve,pe=y.isCompressedTexture?y.mipmaps[yt]:y.image;if(Z!==null)Pt=Z.max.x-Z.min.x,ft=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,Vt=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let Ft=Math.pow(2,-X);Pt=Math.floor(pe.width*Ft),ft=Math.floor(pe.height*Ft),y.isDataArrayTexture?bt=pe.depth:y.isData3DTexture?bt=Math.floor(pe.depth*Ft):bt=1,Nt=0,Vt=0,te=0}G!==null?(Lt=G.x,Jt=G.y,ve=G.z):(Lt=0,Jt=0,ve=0);let he=dt.convert(D.format),Ne=dt.convert(D.type),Rt;D.isData3DTexture?(Gt.setTexture3D(D,0),Rt=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Gt.setTexture2DArray(D,0),Rt=B.TEXTURE_2D_ARRAY):(Gt.setTexture2D(D,0),Rt=B.TEXTURE_2D),xt.activeTexture(B.TEXTURE0),xt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),xt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),xt.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let He=xt.getParameter(B.UNPACK_ROW_LENGTH),oe=xt.getParameter(B.UNPACK_IMAGE_HEIGHT),ri=xt.getParameter(B.UNPACK_SKIP_PIXELS),Ue=xt.getParameter(B.UNPACK_SKIP_ROWS),ln=xt.getParameter(B.UNPACK_SKIP_IMAGES);xt.pixelStorei(B.UNPACK_ROW_LENGTH,pe.width),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe.height),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,Nt),xt.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,te);let mn=y.isDataArrayTexture||y.isData3DTexture,Yn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Ft=Bt.get(y),Pe=Bt.get(D),Ke=Bt.get(Ft.__renderTarget),me=Bt.get(Pe.__renderTarget);xt.bindFramebuffer(B.READ_FRAMEBUFFER,Ke.__webglFramebuffer),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Le=0;Le<bt;Le++)mn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(y).__webglTexture,X,te+Le),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(D).__webglTexture,yt,ve+Le)),B.blitFramebuffer(Nt,Vt,Nt+Pt,Vt+ft,Lt,Jt,Lt+Pt,Jt+ft,B.DEPTH_BUFFER_BIT,B.NEAREST);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||Bt.has(y)){let Ft=Bt.get(y),Pe=Bt.get(D);xt.bindFramebuffer(B.READ_FRAMEBUFFER,P),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Ke=0;Ke<bt;Ke++)mn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.__webglTexture,X,te+Ke):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ft.__webglTexture,X),Yn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.__webglTexture,yt,ve+Ke):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pe.__webglTexture,yt),X!==0?B.blitFramebuffer(Nt,Vt,Nt+Pt,Vt+ft,Lt,Jt,Lt+Pt,Jt+ft,B.COLOR_BUFFER_BIT,B.NEAREST):Yn?B.copyTexSubImage3D(Rt,yt,Lt,Jt,ve+Ke,Nt,Vt,Pt,ft):B.copyTexSubImage2D(Rt,yt,Lt,Jt,Nt,Vt,Pt,ft);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Yn?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(Rt,yt,Lt,Jt,ve,Pt,ft,bt,he,Ne,pe.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,yt,Lt,Jt,ve,Pt,ft,bt,he,pe.data):B.texSubImage3D(Rt,yt,Lt,Jt,ve,Pt,ft,bt,he,Ne,pe):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,yt,Lt,Jt,Pt,ft,he,Ne,pe.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,yt,Lt,Jt,pe.width,pe.height,he,pe.data):B.texSubImage2D(B.TEXTURE_2D,yt,Lt,Jt,Pt,ft,he,Ne,pe);xt.pixelStorei(B.UNPACK_ROW_LENGTH,He),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,ri),xt.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,ln),yt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),xt.unbindTexture()},this.initRenderTarget=function(y){Bt.get(y).__webglFramebuffer===void 0&&Gt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Gt.setTextureCube(y,0):y.isData3DTexture?Gt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Gt.setTexture2DArray(y,0):Gt.setTexture2D(y,0),xt.unbindTexture()},this.resetState=function(){V=0,Y=0,J=null,xt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function qu(i,t,e,n,s){let r=i.length/3,a=new Int32Array(r),o=new Map,c=0;for(let M=0;M<r;M++){let g=i[M*3]+","+i[M*3+1]+","+i[M*3+2],b=o.get(g);b===void 0&&(b=c++,o.set(g,b)),a[M]=b}let l=new Float64Array(c*3),h=new Map,u=(M,g)=>M<g?M*1048576+g:g*1048576+M;for(let M=0;M<n.length;M+=3){let g=n[M]*3,b=n[M+1]*3,N=n[M+2]*3,L=i[b]-i[g],U=i[b+1]-i[g+1],O=i[b+2]-i[g+2],z=i[N]-i[g],P=i[N+1]-i[g+1],H=i[N+2]-i[g+2],V=U*H-O*P,Y=O*z-L*H,J=L*P-U*z;for(let q=0;q<3;q++){let et=a[n[M+q]]*3;l[et]+=V,l[et+1]+=Y,l[et+2]+=J}for(let q=0;q<3;q++){let et=u(a[n[M+q]],a[n[M+(q+1)%3]]);h.set(et,(h.get(et)||0)+1)}}for(let M=0;M<c;M++){let g=Math.hypot(l[M*3],l[M*3+1],l[M*3+2])||1;l[M*3]/=g,l[M*3+1]/=g,l[M*3+2]/=g}let d=new Map,f=[],_=[],S=[],m=[],p=(M,g,b,N,L,U,O)=>{let z=Math.hypot(N,L,U)||1;N/=z,L/=z,U/=z;let P=Math.round(M*2e3)+","+Math.round(g*2e3)+","+Math.round(b*2e3)+","+Math.round(N*300)+","+Math.round(L*300)+","+Math.round(U*300),H=d.get(P);return H===void 0&&(H=S.length,d.set(P,H),f.push(M,g,b),_.push(N,L,U),S.push(O)),H},T=[0,0,0],R=[0,0,0],E=[0,0,0],C=[];for(let M=0;M<n.length;M+=3){let g=[n[M],n[M+1],n[M+2]],b=g.map(nt=>a[nt]),N=g.map(nt=>[i[nt*3],i[nt*3+1],i[nt*3+2]]),L=b.map(nt=>[l[nt*3],l[nt*3+1],l[nt*3+2]]),U=g.map(nt=>[t[nt*3],t[nt*3+1],t[nt*3+2]]),O=g.map(nt=>e[nt]),z=(nt,ht)=>{let tt=h.get(u(b[nt],b[ht]))===2,St=N[nt],It=N[ht],_t=L[nt],qt=tt?(It[0]-St[0])*_t[0]+(It[1]-St[1])*_t[1]+(It[2]-St[2])*_t[2]:0;return[(2*St[0]+It[0]-qt*_t[0])/3,(2*St[1]+It[1]-qt*_t[1])/3,(2*St[2]+It[2]-qt*_t[2])/3]},P=z(0,1),H=z(1,0),V=z(1,2),Y=z(2,1),J=z(2,0),q=z(0,2),et=[0,1,2].map(nt=>{let ht=(P[nt]+H[nt]+V[nt]+Y[nt]+J[nt]+q[nt])/6,tt=(N[0][nt]+N[1][nt]+N[2][nt])/3;return ht+(ht-tt)/2}),ot=(nt,ht)=>{let tt=U[nt],St=U[ht],It=[N[ht][0]-N[nt][0],N[ht][1]-N[nt][1],N[ht][2]-N[nt][2]],_t=It[0]*It[0]+It[1]*It[1]+It[2]*It[2]||1,qt=2*(It[0]*(tt[0]+St[0])+It[1]*(tt[1]+St[1])+It[2]*(tt[2]+St[2]))/_t;return[tt[0]+St[0]-qt*It[0],tt[1]+St[1]-qt*It[1],tt[2]+St[2]-qt*It[2]]},Ct=ot(0,1),Tt=ot(1,2),$=ot(2,0);C.length=0;for(let nt=0;nt<=s;nt++)for(let ht=0;ht<=s-nt;ht++){let tt=nt/s,St=ht/s,It=1-tt-St;for(let _t=0;_t<3;_t++)T[_t]=N[0][_t]*It*It*It+N[1][_t]*tt*tt*tt+N[2][_t]*St*St*St+3*(P[_t]*It*It*tt+H[_t]*It*tt*tt+q[_t]*It*It*St+V[_t]*tt*tt*St+J[_t]*It*St*St+Y[_t]*tt*St*St)+6*et[_t]*It*tt*St,E[_t]=U[0][_t]*It*It+U[1][_t]*tt*tt+U[2][_t]*St*St+Ct[_t]*It*tt+Tt[_t]*tt*St+$[_t]*It*St;C.push(p(T[0],T[1],T[2],E[0],E[1],E[2],O[0]*It+O[1]*tt+O[2]*St))}let lt=(nt,ht)=>C[nt*(s+1)-nt*(nt-1)/2+ht];for(let nt=0;nt<s;nt++)for(let ht=0;ht<s-nt;ht++)m.push(lt(nt,ht),lt(nt+1,ht),lt(nt,ht+1)),ht<s-nt-1&&m.push(lt(nt+1,ht),lt(nt+1,ht+1),lt(nt,ht+1))}return{pos:new Float32Array(f),nor:new Float32Array(_),ao:new Float32Array(S),index:S.length>65535?new Uint32Array(m):new Uint16Array(m)}}var Yu={head:3,hairWavy:2,hairSide:2,hairBob:2,hairStraight:2,hairPony:2,hairBraid:2,hairCurls:2,hairBigBun:2,hairKnot:2,hairTopBun:2,hairBraidR:2,hairIceBraid:2,hairBelle:2,hairHalf:2,hairClip:2};async function Zu(i){let t=await fetch(i),e=/\.txt([?#]|$)/.test(i)?Uint8Array.from(atob((await t.text()).trim()),o=>o.charCodeAt(0)).buffer:await t.arrayBuffer(),n=new Uint32Array(e,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n+(4-(4+n)%4)%4,a={};for(let[o,c]of Object.entries(s)){let l=()=>c.map(u=>{let d=new Int16Array(e,r+u.p,u.n*3),f=new Int8Array(e,r+u.nm,u.n*3),_=u.big?new Uint32Array(e,r+u.ix,u.i):new Uint16Array(e,r+u.ix,u.i),S=new Float32Array(u.n*3),m=new Float32Array(u.n*3),p=new Float32Array(u.n),T=_.slice();for(let E=0;E<S.length;E++)S[E]=d[E]/100;for(let E=0;E<m.length;E+=3){let C=f[E],M=f[E+1],g=f[E+2],b=Math.hypot(C,M,g)||1;m[E]=C/b,m[E+1]=M/b,m[E+2]=g/b}if(u.ao!==void 0){let E=new Uint8Array(e,r+u.ao,u.n);for(let C=0;C<u.n;C++)p[C]=E[C]/255}else p.fill(1);Yu[o]&&({pos:S,nor:m,ao:p,index:T}=qu(S,m,p,T,Yu[o]));let R=new Ze;return R.setAttribute("position",new Xe(S,3)),R.setAttribute("normal",new Xe(m,3)),R.setIndex(new Xe(T,1)),R.setAttribute("ao",new Xe(p,1)),R.computeBoundingBox(),R.computeBoundingSphere(),R.userData.shared=!0,{code:u.code,geo:R}}),h=null;Object.defineProperty(a,o,{enumerable:!0,get:()=>h||(h=l())})}return a}var qs={bright:{file:"traced from a photo of the real print",eyes:{x:2.89,y:-5.65,w:3.17,h:2.15},inks:[["#2a2729",[[275,-422,268,-424,252,-426,234,-431,214,-439,201,-443,193,-447,183,-455,174,-460,170,-462,148,-484,141,-494,134,-501,131,-511,124,-523,121,-534,120,-546,115,-560,114,-576,112,-587,113,-623,115,-632,117,-641,118,-645,120,-647,122,-647,124,-646,125,-644,126,-623,128,-614,129,-602,131,-595,132,-583,140,-558,143,-554,152,-551,157,-547,162,-540,175,-532,180,-531,184,-532,189,-534,193,-538,196,-544,203,-566,209,-576,213,-581,233,-595,238,-597,243,-598,254,-598,262,-599,275,-598,292,-593,298,-589,309,-579,317,-567,319,-561,320,-552,322,-546,323,-540,325,-536,328,-534,336,-533,343,-534,350,-538,359,-546,364,-550,368,-551,372,-549,373,-547,376,-539,376,-535,373,-529,371,-517,367,-510,362,-498,357,-492,351,-486,345,-481,338,-474,333,-470,325,-463,324,-461,325,-459,345,-457,371,-461,376,-463,386,-467,398,-470,401,-471,412,-476,423,-483,429,-486,431,-488,436,-497,437,-510,437,-515,435,-521,436,-530,434,-540,434,-558,432,-566,432,-578,431,-585,432,-588,434,-589,439,-587,442,-584,444,-582,445,-576,450,-567,452,-558,454,-554,456,-547,459,-540,461,-530,465,-521,467,-518,473,-513,480,-510,511,-505,518,-503,526,-498,535,-491,538,-488,538,-487,536,-485,524,-479,522,-477,522,-476,522,-475,524,-472,535,-462,548,-449,549,-446,549,-440,548,-434,547,-431,542,-429,538,-429,491,-441,452,-446,431,-446,421,-445,410,-438,400,-435,392,-431,383,-428,372,-425,361,-423,350,-421,335,-420,322,-419,301,-420,291,-422,280,-421],[-301,-424,-307,-425,-326,-424,-338,-425,-349,-425,-374,-429,-381,-431,-406,-442,-421,-450,-430,-451,-484,-450,-490,-449,-502,-445,-522,-441,-537,-437,-544,-437,-545,-438,-547,-440,-548,-451,-547,-454,-546,-457,-538,-465,-519,-479,-515,-483,-515,-484,-515,-484,-527,-487,-531,-488,-535,-492,-535,-493,-535,-494,-528,-500,-518,-505,-498,-510,-475,-513,-470,-515,-464,-519,-459,-526,-458,-529,-457,-540,-453,-547,-452,-553,-448,-560,-446,-566,-443,-572,-441,-576,-439,-579,-436,-580,-434,-579,-433,-577,-435,-572,-435,-567,-435,-532,-436,-528,-439,-518,-440,-507,-438,-501,-432,-492,-430,-490,-417,-482,-403,-476,-391,-469,-377,-465,-370,-463,-359,-461,-346,-459,-336,-459,-329,-460,-328,-461,-327,-463,-326,-466,-328,-468,-338,-476,-345,-483,-351,-488,-356,-493,-359,-502,-365,-509,-367,-516,-370,-522,-371,-528,-374,-534,-374,-541,-374,-546,-372,-549,-368,-551,-364,-550,-358,-542,-350,-537,-343,-534,-338,-532,-333,-533,-328,-536,-325,-539,-323,-543,-318,-564,-315,-569,-313,-577,-311,-581,-302,-589,-294,-593,-289,-595,-278,-597,-269,-600,-266,-600,-248,-599,-242,-597,-236,-594,-220,-585,-217,-582,-214,-577,-208,-568,-205,-555,-200,-543,-197,-538,-193,-534,-189,-532,-181,-532,-177,-533,-171,-536,-167,-539,-161,-548,-158,-551,-155,-552,-151,-552,-149,-553,-145,-559,-142,-564,-141,-573,-136,-587,-135,-600,-132,-610,-131,-635,-129,-638,-127,-638,-126,-638,-121,-629,-120,-625,-120,-616,-119,-608,-119,-604,-120,-596,-119,-589,-119,-580,-121,-569,-122,-557,-127,-548,-129,-539,-133,-528,-134,-518,-136,-513,-140,-505,-149,-495,-156,-483,-166,-475,-171,-468,-180,-460,-217,-441,-228,-438,-235,-435,-246,-433,-254,-431,-265,-429,-273,-426,-294,-424],[223,-497,227,-496,230,-495,243,-497,247,-499,253,-504,258,-508,258,-513,257,-519,256,-521,248,-529,242,-532,233,-535,227,-535,216,-531,212,-529,211,-526,208,-520,207,-517,209,-509,212,-505,215,-501],[-292,-498,-282,-497,-271,-499,-265,-504,-261,-508,-260,-511,-259,-516,-259,-520,-260,-524,-261,-527,-265,-531,-269,-534,-273,-536,-277,-537,-286,-538,-290,-538,-295,-536,-302,-531,-305,-527,-308,-523,-308,-519,-308,-511,-307,-506,-305,-503,-301,-501]]],["#e4dde4",[[-345,-459,-370,-463,-391,-469,-403,-476,-418,-482,-430,-490,-432,-492,-438,-499,-439,-503,-440,-517,-439,-520,-436,-528,-435,-532,-435,-569,-434,-571,-430,-576,-428,-579,-426,-588,-427,-597,-429,-601,-435,-604,-438,-606,-437,-610,-435,-613,-424,-619,-416,-625,-408,-629,-406,-632,-401,-640,-398,-642,-392,-645,-384,-650,-369,-653,-357,-658,-347,-661,-339,-663,-326,-666,-312,-666,-245,-672,-231,-671,-223,-672,-206,-672,-191,-670,-183,-668,-149,-668,-144,-668,-140,-667,-135,-663,-133,-659,-132,-629,-132,-610,-135,-599,-136,-585,-140,-574,-143,-563,-147,-555,-149,-553,-151,-554,-153,-557,-155,-565,-161,-583,-167,-591,-173,-601,-181,-611,-189,-620,-197,-625,-205,-629,-220,-632,-246,-641,-267,-643,-289,-641,-303,-643,-330,-640,-334,-638,-353,-627,-362,-617,-369,-612,-371,-609,-377,-591,-378,-582,-380,-574,-380,-571,-379,-565,-373,-553,-373,-551,-375,-544,-374,-537,-365,-509,-359,-502,-356,-495,-354,-490,-343,-482,-338,-476,-329,-469,-326,-466,-327,-462,-329,-460,-336,-459],[324,-460,324,-462,326,-464,332,-469,338,-474,344,-480,360,-495,370,-516,373,-529,376,-535,375,-541,372,-549,371,-553,372,-574,371,-579,369,-585,366,-598,358,-612,344,-625,325,-636,319,-639,299,-644,254,-648,242,-644,216,-640,205,-635,196,-633,189,-630,183,-625,178,-618,172,-613,152,-590,150,-580,145,-569,142,-560,142,-559,141,-559,138,-564,136,-571,132,-580,131,-595,129,-603,129,-609,132,-621,133,-651,135,-655,140,-660,146,-664,155,-667,169,-667,179,-669,190,-670,197,-671,206,-672,214,-673,225,-673,236,-674,274,-671,287,-669,298,-669,310,-668,323,-664,339,-662,352,-658,371,-655,379,-653,400,-647,405,-645,410,-641,415,-638,421,-634,433,-632,438,-630,445,-627,449,-623,451,-621,454,-610,452,-603,449,-599,446,-598,439,-599,431,-603,427,-604,421,-604,415,-605,413,-605,412,-604,414,-601,423,-598,425,-596,428,-586,432,-578,432,-566,434,-555,434,-536,436,-530,435,-521,437,-515,437,-510,436,-497,431,-488,429,-486,423,-483,412,-476,401,-471,398,-470,386,-467,376,-463,371,-461,345,-457,327,-459],[225,-496,218,-499,211,-506,209,-509,208,-513,207,-517,208,-520,211,-527,213,-530,218,-532,226,-535,231,-535,234,-535,238,-533,246,-530,254,-523,256,-520,258,-516,259,-513,258,-510,255,-505,244,-498,232,-495],[-290,-497,-294,-498,-299,-500,-305,-503,-307,-506,-308,-511,-308,-519,-308,-523,-305,-527,-302,-531,-297,-535,-292,-537,-288,-538,-280,-537,-272,-535,-266,-532,-262,-529,-261,-526,-259,-522,-259,-516,-259,-512,-262,-507,-266,-503,-270,-500,-277,-498],[-76,-880,-79,-881,-82,-883,-84,-885,-84,-886,-80,-890,-72,-897,-68,-900,-63,-902,-45,-907,-33,-911,-21,-913,-12,-915,4,-915,18,-913,33,-910,45,-906,52,-903,60,-899,68,-893,79,-888,82,-885,83,-883,82,-881,80,-880,77,-879,62,-879,52,-881,45,-881,36,-882,18,-884,6,-886,-6,-884,-58,-882,-70,-880]]],["#62a7c7",[[-190,-533,-195,-536,-200,-542,-205,-555,-208,-568,-217,-583,-234,-593,-242,-597,-248,-599,-266,-600,-269,-600,-278,-597,-291,-595,-297,-592,-303,-588,-312,-579,-315,-575,-318,-559,-321,-550,-323,-543,-325,-538,-329,-535,-335,-532,-338,-532,-344,-533,-349,-536,-357,-541,-360,-544,-365,-551,-373,-556,-375,-558,-379,-565,-380,-570,-380,-575,-378,-582,-377,-591,-374,-599,-370,-611,-362,-617,-355,-626,-351,-629,-341,-633,-333,-638,-328,-640,-305,-643,-287,-641,-262,-642,-244,-641,-220,-632,-205,-629,-197,-625,-193,-622,-179,-610,-172,-600,-167,-591,-162,-585,-155,-565,-155,-558,-156,-554,-169,-538,-174,-535,-178,-533,-184,-532],[177,-532,172,-534,163,-539,156,-548,152,-551,145,-554,143,-555,143,-557,145,-571,150,-580,152,-589,153,-591,164,-604,182,-623,191,-630,196,-633,205,-635,213,-639,227,-642,242,-644,254,-648,291,-645,300,-644,321,-638,330,-634,336,-630,349,-620,357,-613,361,-607,365,-599,371,-577,371,-562,370,-557,367,-553,358,-546,351,-539,343,-534,338,-533,331,-534,326,-535,324,-537,323,-540,322,-546,320,-552,319,-561,318,-566,312,-575,301,-586,295,-590,280,-597,275,-598,266,-599,255,-598,243,-598,238,-597,231,-594,216,-584,211,-579,206,-573,202,-563,196,-544,193,-538,190,-535,186,-533,181,-531]],1],["#b49cbf",[[-296,-382,-304,-383,-317,-382,-329,-383,-348,-383,-351,-384,-359,-390,-369,-393,-378,-398,-390,-402,-397,-408,-405,-412,-409,-415,-411,-417,-414,-424,-417,-428,-420,-429,-433,-433,-439,-437,-442,-442,-442,-444,-441,-447,-439,-450,-432,-451,-423,-450,-406,-442,-381,-431,-374,-429,-365,-428,-349,-425,-338,-425,-326,-424,-307,-425,-294,-424,-273,-426,-265,-429,-254,-431,-246,-433,-235,-435,-228,-438,-219,-440,-205,-447,-178,-461,-172,-467,-166,-475,-160,-479,-156,-483,-149,-495,-139,-507,-135,-515,-133,-529,-129,-539,-127,-548,-125,-551,-123,-552,-118,-551,-116,-548,-115,-544,-115,-524,-118,-516,-121,-500,-126,-489,-134,-465,-136,-461,-141,-453,-147,-443,-164,-420,-172,-416,-181,-410,-187,-407,-194,-403,-199,-401,-206,-397,-219,-392,-230,-390,-243,-386,-289,-382],[249,-385,220,-394,209,-398,202,-403,195,-406,186,-412,172,-424,165,-433,153,-446,147,-460,142,-467,141,-478,139,-487,139,-491,140,-492,143,-492,150,-483,171,-461,183,-455,190,-449,198,-445,219,-437,230,-432,241,-430,248,-427,268,-424,279,-421,290,-422,301,-420,306,-420,328,-419,336,-420,346,-420,355,-422,368,-424,390,-430,400,-435,410,-438,421,-445,430,-446,450,-446,454,-446,457,-444,459,-441,459,-438,457,-419,455,-415,450,-411,428,-402,416,-398,404,-392,391,-390,378,-384,370,-383,360,-380,355,-380,328,-382,323,-381,317,-378,312,-378,255,-384]]],["#bc864f",[[-292,-243,-299,-244,-309,-244,-318,-245,-325,-245,-340,-248,-356,-252,-365,-254,-373,-258,-385,-262,-399,-268,-410,-278,-426,-287,-433,-294,-443,-300,-452,-307,-463,-313,-472,-322,-473,-324,-472,-326,-469,-330,-463,-334,-456,-334,-447,-332,-435,-326,-415,-318,-393,-302,-378,-296,-366,-292,-355,-286,-342,-284,-332,-281,-315,-280,-296,-281,-283,-283,-272,-287,-267,-289,-256,-292,-239,-298,-224,-303,-211,-311,-206,-314,-197,-316,-171,-329,-166,-330,-157,-331,-152,-330,-140,-327,-135,-323,-117,-307,-113,-302,-111,-298,-110,-292,-111,-286,-113,-284,-116,-281,-129,-273,-134,-272,-148,-270,-156,-267,-172,-264,-186,-258,-195,-257,-202,-254,-215,-252,-228,-248,-285,-243],[337,-258,332,-260,317,-262,310,-265,302,-267,289,-272,279,-277,271,-280,260,-285,248,-288,238,-293,226,-298,212,-301,201,-306,185,-308,174,-311,154,-312,140,-316,130,-316,121,-315,111,-317,105,-315,101,-316,99,-319,102,-331,115,-345,128,-355,146,-362,160,-366,182,-365,190,-362,199,-361,222,-354,230,-351,241,-347,253,-342,295,-320,307,-312,316,-309,323,-305,348,-296,364,-291,379,-290,395,-292,424,-302,438,-306,452,-316,456,-317,463,-318,471,-318,475,-316,479,-314,482,-310,482,-307,476,-294,473,-290,465,-286,458,-283,452,-277,438,-274,431,-272,413,-266,404,-261,388,-256,375,-256,365,-254,344,-256]]],["#9c186f",[[-59,-838,-84,-844,-96,-845,-104,-846,-147,-846,-152,-848,-157,-853,-157,-856,-154,-864,-151,-868,-144,-876,-140,-884,-129,-895,-126,-902,-125,-904,-113,-914,-105,-925,-96,-931,-72,-945,-54,-949,-37,-953,0,-954,29,-953,49,-950,64,-946,77,-940,96,-929,103,-923,110,-914,118,-907,126,-895,132,-886,143,-874,152,-862,156,-855,157,-851,156,-847,154,-845,150,-843,146,-842,131,-845,108,-845,99,-844,84,-844,69,-839,54,-839,43,-837,38,-837,20,-839,15,-841,6,-846,1,-847,-4,-848,-9,-847,-18,-842,-30,-838,-52,-837],[-78,-881,-72,-880,-58,-882,-6,-884,8,-886,17,-884,34,-883,45,-881,52,-881,62,-879,77,-879,80,-880,82,-881,83,-883,83,-884,81,-887,79,-888,71,-891,57,-901,46,-906,39,-908,33,-910,17,-914,3,-916,-10,-915,-21,-913,-33,-911,-45,-907,-63,-902,-68,-900,-74,-896,-83,-887,-84,-885,-83,-884,-81,-882]]]]},happy:{file:"92198p22.dat",eyes:{x:2.44,y:-5.53,w:2.7,h:1.45},inks:[["#1b2a34",[[183,-800,178,-800,183,-802],[174,-779,164,-777,183,-800,185,-784],[194,-791,183,-800,203,-798],[437,-421,418,-405,419,-422,445,-435],[-273,-509,-270,-499,-312,-486,-321,-497],[-201,-569,-227,-516,-239,-523,-216,-575],[66,-850,74,-823,0,-833,0,-856],[-238,-379,-206,-382,-205,-340,-275,-333],[235,-575,284,-545,287,-527,219,-572],[331,-529,327,-511,327,-532,330,-543],[390,-545,413,-515,378,-524,373,-558],[183,-800,194,-791,187,-786,185,-784],[175,-519,182,-525,193,-507,148,-490],[223,-450,219,-491,230,-497,255,-444],[230,-390,265,-346,206,-351,206,-393],[161,-792,141,-801,178,-800],[-83,-419,-77,-416,-77,-410,-96,-417],[-424,-473,-446,-476,-439,-491,-428,-504],[-499,-446,-439,-421,-473,-419,-497,-438],[-158,-355,-206,-382,-161,-392,-129,-368],[-317,-379,-238,-379,-275,-333,-321,-337],[-441,-397,-439,-421,-418,-412,-417,-386],[203,-810,205,-800,203,-798,183,-802],[77,-417,77,-430,94,-427,85,-411],[424,-467,426,-484,427,-482,428,-466],[437,-421,445,-435,443,-426],[172,-360,164,-403,206,-393,206,-351],[295,-388,338,-392,334,-353,313,-347],[-59,-833,-87,-852,-39,-857,0,-833],[-393,-483,-416,-479,-428,-504,-420,-520],[-216,-575,-293,-519,-287,-526,-233,-576],[-168,-520,-155,-526,-135,-523,-151,-478],[-229,-496,-224,-505,-205,-451,-226,-447],[-226,-447,-264,-445,-242,-491,-229,-496],[-311,-481,-264,-445,-314,-451,-334,-488],[-314,-451,-362,-466,-334,-488],[-264,-445,-311,-481,-258,-491,-242,-491],[-311,-481,-312,-486,-270,-499,-258,-491],[-321,-497,-268,-518,-273,-509],[-268,-518,-321,-497,-216,-575,-256,-524],[-201,-569,-205,-451,-224,-505,-227,-516],[-256,-524,-216,-575,-239,-523],[74,-823,66,-850,100,-841,126,-806],[126,-806,100,-841,143,-825,141,-801],[143,-825,178,-800,141,-801],[293,-518,219,-572,287,-527],[284,-545,235,-575,257,-572,275,-561],[320,-498,293,-518,301,-517,327,-511],[301,-517,327,-532,327,-511],[366,-464,335,-487,345,-491],[366,-464,345,-491,362,-502,389,-481],[366,-464,389,-481,393,-453],[389,-481,362,-502,374,-514,413,-515],[426,-484,424,-467,389,-481,413,-515],[374,-514,378,-524,413,-515],[204,-493,205,-455,194,-459,170,-473],[170,-473,148,-490,193,-507,197,-497],[163,-525,148,-490,129,-510,145,-530],[136,-531,129,-510,114,-533,116,-557],[116,-557,114,-533,110,-551,111,-555],[136,-531,140,-529,129,-510],[204,-493,170,-473,197,-497],[140,-529,145,-530,129,-510],[151,-538,145,-530,149,-545],[163,-525,169,-520,148,-490],[196,-559,201,-563,203,-521,188,-543],[203,-521,197,-517,182,-525,188,-543],[163,-525,145,-530,151,-538],[193,-507,182,-525,197,-517],[169,-520,175,-519,148,-490],[201,-563,206,-523,203,-521],[201,-563,213,-571,219,-572,219,-523],[206,-523,201,-563,219,-523],[219,-572,320,-498,230,-517,219,-523],[320,-498,313,-485,234,-508,230,-517],[289,-444,313,-485,316,-481,322,-451],[322,-451,322,-482,335,-487,358,-464],[358,-464,335,-487,366,-464],[322,-451,316,-481,322,-482],[230,-497,234,-508,313,-485,255,-444],[255,-444,313,-485,289,-444],[219,-491,223,-450,205,-455,206,-492],[206,-492,205,-455,204,-493],[178,-800,183,-800,164,-777,161,-792],[161,-792,164,-777,155,-775,141,-778],[141,-778,137,-783,161,-792],[-96,-417,-77,-410,-108,-413],[-424,-473,-446,-465,-446,-476],[-108,-413,-77,-410,-81,-403,-104,-384],[-108,-413,-104,-384,-129,-368,-161,-392],[-205,-340,-206,-382,-158,-355],[-317,-379,-321,-337,-348,-343,-356,-385],[-356,-385,-348,-343,-400,-373,-395,-399],[-395,-399,-400,-373,-417,-386,-418,-412],[-473,-419,-439,-421,-441,-397],[183,-802,203,-798,183,-800],[203,-810,208,-807,205,-800],[131,-415,85,-411,94,-427],[77,-430,77,-417,74,-425],[164,-403,172,-360,145,-372,131,-415],[131,-415,145,-372,100,-399,85,-411],[230,-390,249,-388,265,-346],[265,-346,249,-388,295,-388,289,-344],[313,-347,289,-344,295,-388],[360,-398,388,-383,334,-353,338,-392],[419,-422,418,-405,388,-383,360,-398],[0,-856,0,-833,-39,-857],[-87,-852,-59,-833,-115,-825,-120,-845],[-144,-834,-115,-825,-142,-823,-149,-826],[-120,-845,-115,-825,-144,-834],[-344,-491,-334,-488,-362,-466,-366,-468],[-400,-465,-372,-467,-390,-456,-400,-454],[-366,-468,-372,-467,-393,-483,-377,-513],[-377,-513,-344,-491,-366,-468],[-400,-465,-393,-483,-372,-467],[-388,-555,-381,-557,-378,-555,-381,-523],[-420,-520,-381,-523,-377,-513,-393,-483],[-381,-523,-420,-520,-388,-555],[-428,-504,-416,-479,-424,-473],[-306,-519,-321,-497,-332,-517,-322,-533],[-333,-538,-322,-533,-332,-517],[-216,-575,-321,-497,-293,-519],[-249,-574,-233,-576,-287,-526,-277,-555],[-262,-569,-249,-574,-277,-555],[-321,-497,-306,-519,-299,-518],[-321,-497,-299,-518,-293,-519],[-175,-525,-205,-451,-201,-569,-185,-553],[-178,-462,-205,-451,-172,-521,-151,-478],[-115,-510,-151,-478,-135,-523,-125,-530],[-109,-549,-97,-552,-101,-533,-125,-530],[-125,-530,-101,-533,-115,-510],[-105,-555,-99,-555,-97,-552,-109,-549],[-172,-521,-205,-451,-175,-525],[-168,-520,-151,-478,-172,-521],[-139,-542,-135,-523,-155,-526]]],["#f4f4f4",[[-242,-491,-256,-524,-239,-523,-229,-496],[-334,-488,-321,-497,-312,-486,-311,-481],[306,-589,288,-602,316,-612,342,-601],[193,-507,197,-517,203,-521,204,-493],[149,-545,136,-531,116,-557,152,-561],[219,-523,219,-491,204,-493,203,-521],[322,-482,313,-485,320,-498,335,-487],[-185,-624,-177,-601,-198,-610,-197,-625],[171,-615,199,-607,176,-594,148,-604],[-337,-604,-312,-584,-325,-568,-361,-587],[-104,-563,-109,-549,-141,-556,-114,-584],[-227,-516,-224,-505,-229,-496,-239,-523],[-256,-524,-242,-491,-258,-491,-270,-499],[-270,-499,-273,-509,-268,-518,-256,-524],[335,-487,320,-498,327,-511,345,-491],[327,-511,331,-529,362,-502,345,-491],[331,-529,378,-524,374,-514,362,-502],[329,-554,361,-582,373,-558,330,-543],[330,-543,373,-558,378,-524,331,-529],[342,-601,361,-582,319,-572,306,-589],[266,-611,257,-625,287,-620,288,-602],[287,-620,316,-612,288,-602],[197,-623,226,-626,216,-612,199,-607],[226,-626,257,-625,241,-614,216,-612],[257,-625,266,-611,241,-614],[329,-554,319,-572,361,-582],[193,-507,204,-493,197,-497],[162,-579,126,-585,168,-585],[136,-531,149,-545,145,-530,140,-529],[126,-585,162,-579,152,-561,115,-566],[115,-566,152,-561,116,-557],[219,-523,203,-521,206,-523],[230,-497,219,-523,230,-517,234,-508],[230,-497,219,-491,219,-523],[219,-491,206,-492,204,-493],[313,-485,322,-482,316,-481],[-177,-601,-185,-624,-159,-617,-159,-587],[-159,-587,-159,-617,-135,-604,-158,-585],[-158,-585,-135,-604,-115,-586,-114,-584],[168,-585,126,-585,128,-587,148,-604],[199,-607,171,-615,196,-623,197,-623],[148,-604,176,-594,168,-585],[-321,-497,-334,-488,-344,-491,-332,-517],[-332,-517,-344,-491,-377,-513,-333,-538],[-333,-538,-377,-513,-381,-523,-378,-555],[-378,-555,-376,-566,-332,-549,-333,-538],[-332,-549,-376,-566,-361,-587,-325,-568],[-312,-584,-337,-604,-310,-615,-296,-597],[-296,-597,-310,-615,-279,-622,-276,-607],[-249,-614,-279,-622,-247,-625,-222,-614],[-222,-614,-247,-625,-215,-626,-198,-610],[-197,-625,-198,-610,-215,-626],[-276,-607,-279,-622,-249,-614],[-114,-584,-147,-570,-158,-585],[-147,-570,-114,-584,-141,-556],[-104,-563,-105,-555,-109,-549],[-139,-542,-109,-549,-125,-530,-135,-523],[-141,-556,-109,-549,-139,-542]]],["#ff6d77",[[33,-803,90,-802,67,-799,46,-800],[123,-859,143,-825,100,-841,104,-879],[33,-803,0,-808,0,-833,74,-823],[-39,-806,-59,-833,0,-833,0,-808],[-71,-891,-43,-904,-39,-857,-87,-852],[0,-856,0,-912,19,-912,50,-905],[50,-905,79,-895,66,-850,0,-856],[66,-850,79,-895,104,-879,100,-841],[74,-823,126,-806,90,-802,33,-803],[-59,-833,-39,-806,-77,-812,-115,-825],[0,-912,0,-856,-39,-857,-43,-904],[-87,-852,-120,-845,-95,-875],[-95,-875,-71,-891,-87,-852]]],["#5f3109",[[288,-602,275,-561,257,-572,266,-611],[213,-571,201,-563,200,-586],[-216,-575,-200,-586,-201,-569],[188,-543,151,-538,149,-545,152,-561],[-159,-587,-158,-585,-200,-586,-177,-601],[-249,-574,-262,-569,-276,-607,-249,-614],[216,-612,219,-572,200,-586,199,-607],[216,-612,241,-614,235,-575,219,-572],[241,-614,266,-611,257,-572,235,-575],[275,-561,288,-602,306,-589,319,-572],[284,-545,319,-572,329,-554,330,-543],[284,-545,330,-543,327,-532,287,-527],[287,-527,327,-532,301,-517,293,-518],[284,-545,275,-561,319,-572],[219,-572,213,-571,200,-586],[200,-586,201,-563,196,-559,168,-585],[163,-525,188,-543,182,-525,169,-520],[169,-520,182,-525,175,-519],[196,-559,188,-543,152,-561,162,-579],[168,-585,196,-559,162,-579],[163,-525,151,-538,188,-543],[-198,-610,-177,-601,-200,-586],[200,-586,168,-585,176,-594,199,-607],[-222,-614,-200,-586,-216,-575,-233,-576],[-198,-610,-200,-586,-222,-614],[-249,-614,-222,-614,-233,-576,-249,-574],[-277,-555,-312,-584,-296,-597,-262,-569],[-296,-597,-276,-607,-262,-569],[-332,-549,-325,-568,-322,-533,-333,-538],[-325,-568,-312,-584,-277,-555,-322,-533],[-287,-526,-299,-518,-306,-519,-322,-533],[-287,-526,-293,-519,-299,-518],[-277,-555,-287,-526,-322,-533],[-201,-569,-200,-586,-158,-585,-185,-553],[-185,-553,-158,-585,-147,-570,-141,-556],[-141,-556,-139,-542,-155,-526,-185,-553],[-155,-526,-168,-520,-175,-525,-185,-553],[-168,-520,-172,-521,-175,-525]],1]]},grin:{file:"92198p28.dat",eyes:{x:2.31,y:-5.34,w:2.72,h:1.66},inks:[["#1b2a34",[[190,-434,156,-447,144,-457,122,-482],[289,-417,258,-421,388,-422,339,-415],[415,-341,416,-345,420,-345],[-270,-553,-258,-561,-283,-525,-279,-542],[-101,-505,-192,-432,-150,-481,-136,-492],[-293,-453,-311,-474,-269,-481,-263,-476],[-274,-494,-296,-505,-292,-506,-272,-501],[288,-543,257,-562,270,-559,281,-552],[155,-493,152,-508,175,-505,161,-480],[388,-422,258,-421,304,-451,352,-453],[259,-331,277,-331,263,-285,230,-285],[116,-493,190,-434,122,-482],[167,-341,171,-295,145,-306,121,-320],[125,-350,167,-341,121,-320,98,-337],[83,-361,125,-350,98,-337,79,-356],[83,-361,79,-356,76,-361],[205,-335,205,-288,171,-295,167,-341],[309,-330,330,-294,309,-290,277,-331],[359,-335,388,-320,361,-304,330,-294],[406,-344,416,-345,415,-341,413,-337],[406,-344,413,-337,388,-320,359,-335],[339,-415,388,-422,362,-416],[-187,-279,-205,-326,-167,-328,-160,-286],[-123,-333,-89,-329,-111,-311,-134,-297],[-80,-341,-81,-338,-89,-329,-123,-333],[-167,-328,-123,-333,-134,-297,-160,-286],[-382,-483,-362,-479,-361,-467,-383,-450],[-361,-505,-362,-479,-382,-483,-369,-521],[-356,-535,-362,-533,-356,-537],[-355,-534,-361,-505,-369,-521,-362,-533],[-324,-505,-316,-521,-306,-508,-322,-497],[-316,-521,-324,-505,-326,-527],[-244,-565,-230,-564,-283,-525,-258,-561],[-177,-503,-150,-481,-192,-432,-206,-428],[-187,-531,-182,-510,-201,-555,-192,-543],[-91,-560,-89,-564,-86,-560,-87,-553],[-111,-523,-91,-560,-87,-553,-94,-521],[-111,-523,-94,-521,-101,-505,-123,-505],[-144,-498,-150,-481,-168,-504,-160,-509],[-154,-515,-143,-519,-144,-498,-160,-509],[-101,-505,-136,-492,-123,-505],[-229,-495,-201,-555,-206,-428,-229,-488],[-370,-422,-383,-425,-383,-450,-357,-456],[-383,-450,-361,-467,-360,-462],[-311,-452,-255,-421,-370,-422,-357,-456],[-360,-462,-357,-456,-383,-450],[-206,-428,-233,-482,-229,-488],[-206,-428,-211,-427,-238,-477,-233,-482],[-274,-494,-273,-487,-311,-474,-319,-487],[-211,-427,-255,-421,-246,-474,-238,-477],[-254,-474,-255,-421,-293,-453,-263,-476],[-230,-564,-213,-561,-244,-511,-252,-512],[-236,-507,-213,-561,-201,-555,-231,-502],[-231,-502,-201,-555,-229,-495],[-283,-525,-261,-511,-268,-507,-286,-514],[-283,-525,-230,-564,-252,-512,-261,-511],[-286,-514,-268,-507,-272,-501,-292,-506],[-306,-508,-296,-505,-319,-487,-322,-497],[293,-532,234,-561,243,-563,257,-562],[335,-506,330,-490,311,-504,327,-517],[335,-506,327,-517,336,-522],[391,-489,394,-464,370,-460,372,-494],[381,-518,391,-489,372,-494,365,-532],[365,-532,368,-534,373,-533,381,-518],[128,-511,116,-493,108,-508,99,-538],[101,-562,98,-556,98,-560],[98,-556,101,-562,107,-549,99,-538],[161,-480,190,-434,116,-493,150,-487],[190,-434,161,-480,204,-482,206,-429],[161,-480,203,-483,204,-482],[202,-491,182,-503,189,-505,203,-498],[203,-498,193,-512,200,-537,202,-541],[203,-483,161,-480,182,-503,202,-491],[209,-505,203,-498,202,-541],[227,-510,217,-509,202,-541,206,-547],[202,-541,217,-509,209,-505],[216,-555,229,-560,227,-510,206,-547],[234,-561,236,-508,227,-510,229,-560],[297,-515,243,-503,236,-508,234,-561],[298,-508,247,-488,247,-496,297,-515],[243,-503,297,-515,247,-496],[305,-504,311,-504,320,-471,305,-454],[298,-508,305,-504,305,-454,247,-488],[243,-481,305,-454,304,-451,258,-421],[226,-473,258,-421,206,-429,217,-474],[208,-477,206,-429,204,-482],[217,-474,206,-429,208,-477],[395,-440,394,-426,388,-422,369,-455],[369,-455,388,-422,352,-453],[369,-455,370,-460,395,-440],[277,-331,309,-290,297,-288,263,-285],[205,-335,259,-331,230,-285,205,-288],[-248,-278,-278,-330,-205,-326,-205,-277],[-281,-283,-309,-290,-278,-330,-248,-278],[-163,-441,-101,-505,-104,-496,-115,-477],[-135,-455,-146,-447,-163,-441,-115,-477],[-309,-290,-343,-302,-312,-334,-278,-330],[-343,-302,-370,-318,-362,-346,-312,-334],[-394,-337,-408,-362,-362,-346,-370,-318],[-409,-353,-413,-362,-408,-362,-394,-337],[-370,-422,-255,-421,-301,-416,-330,-416],[-330,-416,-361,-419,-370,-422],[-356,-537,-355,-534,-356,-535],[368,-534,367,-535,370,-535,373,-533],[-269,-481,-311,-474,-273,-487],[-296,-505,-274,-494,-319,-487],[154,-523,175,-505,152,-508],[309,-330,359,-335,330,-294],[-205,-277,-205,-326,-187,-279],[-201,-555,-182,-510,-206,-428],[-206,-428,-182,-510,-177,-503],[-168,-504,-150,-481,-177,-503],[-311,-452,-293,-453,-255,-421],[-255,-421,-254,-474,-246,-474],[-244,-511,-213,-561,-236,-507],[293,-532,297,-515,234,-561],[257,-562,288,-543,293,-532],[370,-460,394,-464,395,-440],[368,-534,365,-532,366,-535,367,-535],[150,-487,116,-493,128,-511],[98,-556,101,-562,101,-562],[107,-549,128,-511,99,-538],[203,-498,189,-505,193,-512],[161,-480,175,-505,182,-503],[311,-504,330,-490,320,-471],[305,-454,243,-481,247,-488],[243,-481,258,-421,235,-475],[258,-421,226,-473,235,-475],[-163,-441,-192,-432,-101,-505],[-355,-534,-362,-533,-356,-535]]],["#f4f4f4",[[0,-836,-73,-832,-38,-874,0,-881],[-254,-474,-263,-476,-269,-481,-273,-487],[0,-836,0,-881,36,-881,56,-835],[204,-482,202,-491,203,-498],[-73,-832,-137,-832,-107,-849,-74,-863],[-268,-507,-273,-487,-274,-494,-272,-501],[-261,-511,-254,-474,-273,-487,-268,-507],[-254,-474,-252,-512,-244,-511,-246,-474],[-238,-477,-246,-474,-244,-511,-236,-507],[-236,-507,-229,-488,-233,-482,-238,-477],[-236,-507,-231,-502,-229,-495,-229,-488],[56,-835,36,-881,73,-874,108,-861],[140,-846,162,-826,56,-835,108,-861],[170,-830,172,-826,162,-826,140,-846],[202,-491,204,-482,203,-483],[217,-474,208,-477,204,-482,203,-498],[217,-474,209,-505,217,-509,226,-473],[227,-510,235,-475,226,-473,217,-509],[243,-481,235,-475,236,-508,247,-488],[243,-503,247,-496,247,-488,236,-508],[-361,-467,-319,-487,-311,-474,-357,-456],[155,-493,161,-480,150,-487],[152,-508,155,-493,150,-487,128,-511],[107,-549,163,-552,157,-537,128,-511],[128,-511,154,-523,152,-508],[128,-511,157,-537,154,-523],[-179,-586,-105,-585,-105,-584,-170,-578],[-361,-505,-324,-505,-322,-497,-362,-479],[-361,-505,-355,-534,-326,-527,-324,-505],[-278,-595,-295,-586,-300,-598,-272,-610],[-361,-467,-362,-479,-322,-497],[-159,-565,-170,-578,-105,-584],[-111,-523,-143,-519,-145,-535,-91,-560],[-136,-492,-150,-481,-144,-498,-123,-505],[-123,-505,-144,-498,-143,-519,-111,-523],[-361,-467,-322,-497,-319,-487],[-311,-452,-357,-456,-311,-474,-293,-453],[365,-532,372,-494,335,-506,336,-522],[372,-494,370,-460,330,-490,335,-506],[332,-539,366,-535,365,-532,336,-522],[191,-586,175,-571,118,-584],[370,-460,369,-455,352,-453,330,-490],[330,-490,352,-453,320,-471],[352,-453,304,-451,305,-454,320,-471],[285,-610,285,-595,260,-600,254,-616],[191,-615,200,-591,192,-587,165,-611],[-73,-832,-74,-863,-38,-874],[-149,-822,-137,-832,-73,-832],[-252,-512,-254,-474,-261,-511],[203,-498,209,-505,217,-474],[235,-475,227,-510,236,-508],[-180,-616,-183,-589,-199,-597,-198,-617],[-183,-589,-180,-616,-153,-611,-179,-586],[-179,-586,-153,-611,-127,-601,-105,-585],[-356,-537,-320,-543,-326,-527,-355,-534],[-320,-543,-356,-537,-342,-559,-314,-559],[-314,-559,-342,-559,-324,-580,-307,-573],[-307,-573,-324,-580,-300,-598,-295,-586],[-272,-610,-241,-616,-259,-601,-278,-595],[-218,-601,-241,-616,-209,-617,-199,-597],[-198,-617,-199,-597,-209,-617],[-218,-601,-238,-602,-241,-616],[-241,-616,-238,-602,-259,-601],[-91,-560,-145,-535,-151,-551,-105,-584],[-105,-584,-89,-564,-91,-560],[-159,-565,-105,-584,-151,-551],[118,-584,175,-571,163,-552,107,-549],[107,-549,101,-562,118,-584],[210,-596,200,-591,198,-616,222,-617],[232,-601,222,-617,254,-616,260,-600],[285,-595,285,-610,313,-598,302,-586],[313,-598,336,-580,316,-573,302,-586],[326,-556,336,-580,354,-559,332,-539],[367,-535,366,-535,354,-559],[366,-535,332,-539,354,-559],[222,-617,232,-601,210,-596],[336,-580,326,-556,316,-573],[191,-586,118,-584,140,-601,165,-611],[200,-591,191,-615,198,-616],[165,-611,192,-587,191,-586]]],["#5f3109",[[216,-555,206,-547,200,-586],[-230,-564,-200,-586,-213,-561],[-179,-586,-200,-586,-183,-589],[200,-586,191,-586,192,-587],[200,-586,200,-591,210,-596,234,-561],[243,-563,232,-601,260,-600,257,-562],[285,-595,302,-586,270,-559,257,-562],[281,-552,302,-586,316,-573,288,-543],[327,-517,311,-504,297,-515,293,-532],[326,-556,332,-539,293,-532,288,-543],[332,-539,336,-522,327,-517,293,-532],[200,-586,234,-561,229,-560],[200,-586,229,-560,216,-555],[206,-547,202,-541,200,-586],[-283,-525,-306,-508,-316,-521,-320,-543],[-320,-543,-316,-521,-326,-527],[-320,-543,-314,-559,-279,-542,-283,-525],[-270,-553,-279,-542,-307,-573,-295,-586],[-244,-565,-258,-561,-259,-601,-238,-602],[-218,-601,-199,-597,-200,-586,-230,-564],[-238,-602,-218,-601,-230,-564,-244,-565],[-258,-561,-295,-586,-278,-595,-259,-601],[-179,-586,-170,-578,-201,-555,-200,-586],[-170,-578,-159,-565,-192,-543,-201,-555],[-151,-551,-187,-531,-192,-543,-159,-565],[-154,-515,-187,-531,-145,-535,-143,-519],[-187,-531,-154,-515,-160,-509,-182,-510],[-182,-510,-160,-509,-168,-504,-177,-503],[-201,-555,-213,-561,-200,-586],[-306,-508,-283,-525,-286,-514,-296,-505],[175,-571,191,-586,200,-586,202,-541],[163,-552,202,-541,200,-537,157,-537],[157,-537,193,-512,175,-505,154,-523],[193,-512,189,-505,182,-503,175,-505],[297,-515,311,-504,305,-504,298,-508],[-183,-589,-200,-586,-199,-597],[200,-591,200,-586,192,-587],[234,-561,210,-596,232,-601,243,-563],[257,-562,260,-600,285,-595],[270,-559,302,-586,281,-552],[326,-556,288,-543,316,-573],[-314,-559,-307,-573,-279,-542],[-270,-553,-295,-586,-258,-561],[-187,-531,-151,-551,-145,-535],[-292,-506,-296,-505,-286,-514],[163,-552,175,-571,202,-541],[157,-537,200,-537,193,-512]],1],["#bb805a",[[133,-879,177,-857,140,-846,108,-861],[183,-800,184,-797,181,-797],[183,-800,242,-792,231,-790,188,-796],[-137,-832,-163,-852,-126,-872,-107,-849],[-183,-800,-170,-791,-165,-778],[-206,-781,-183,-800,-185,-777],[160,-801,183,-800,181,-797],[184,-797,183,-800,188,-796],[242,-814,249,-808,250,-802,242,-792],[172,-826,183,-800,160,-801,162,-826],[144,-803,162,-826,160,-801],[172,-826,177,-857,183,-800],[91,-894,108,-861,73,-874,47,-903],[36,-881,0,-881,0,-906,47,-903],[34,-810,0,-808,0,-836,56,-835],[162,-826,144,-803,75,-809,56,-835],[75,-809,34,-810,56,-835],[170,-830,177,-857,172,-826],[-249,-791,-239,-803,-232,-805,-183,-800],[-198,-830,-179,-842,-183,-800,-232,-805],[-268,-803,-239,-803,-249,-791,-267,-796],[-268,-803,-267,-796,-273,-799],[-268,-803,-273,-799,-275,-801],[-149,-822,-183,-800,-179,-842,-163,-852],[-85,-887,-74,-863,-107,-849,-126,-872],[-42,-899,0,-906,0,-881,-38,-874],[-104,-802,-183,-800,-149,-822,-73,-832],[-73,-832,0,-836,-60,-806,-104,-802],[-85,-887,-42,-899,-38,-874,-74,-863],[-150,-780,-165,-778,-148,-785,-144,-782],[-104,-802,-170,-791,-183,-800],[-185,-777,-183,-800,-165,-778],[-183,-800,-206,-781,-226,-784,-249,-791],[183,-800,177,-857,208,-840,242,-814],[242,-792,183,-800,242,-814],[140,-846,177,-857,170,-830],[133,-879,108,-861,91,-894],[73,-874,36,-881,47,-903],[-60,-806,0,-836,0,-808],[-163,-852,-137,-832,-149,-822],[-165,-778,-170,-791,-148,-785]]]]},sweet:{file:"92198p03.dat",eyes:{x:2.5,y:-5.41,w:2.87,h:1.46},inks:[["#1b2a34",[[0,-872,0,-878,26,-878,18,-872],[21,-900,0,-900,0,-920,34,-914],[47,-892,21,-900,34,-914,62,-902],[73,-880,47,-892,62,-902,90,-884],[91,-866,73,-880,90,-884,104,-874],[142,-830,147,-850,153,-842,150,-834],[142,-830,131,-830,135,-852,147,-850],[125,-838,123,-844,128,-850,131,-830],[18,-872,26,-878,56,-874,51,-870],[84,-862,51,-870,56,-874,91,-866],[91,-866,107,-854,84,-862],[107,-854,91,-866,104,-874,128,-850],[128,-850,123,-844,107,-854],[135,-852,131,-830,128,-850],[219,-572,234,-580,257,-580,279,-574],[219,-572,279,-574,299,-560,305,-542],[305,-542,305,-528,219,-572],[219,-572,305,-528,317,-518,340,-483],[348,-500,340,-483,317,-518,332,-518],[332,-518,345,-528,354,-520,348,-500],[345,-528,350,-540,355,-538,354,-520],[430,-522,391,-524,393,-534,409,-540],[405,-478,372,-486,385,-504,413,-490],[415,-450,416,-432,407,-440,411,-468],[411,-468,407,-440,391,-444,405,-478],[372,-486,405,-478,391,-444,349,-476],[385,-504,391,-524,430,-522,413,-490],[426,-486,413,-490,430,-522],[393,-534,392,-542,409,-540],[204,-488,206,-434,183,-440,197,-498],[197,-498,183,-440,152,-488,146,-502],[195,-510,197,-498,146,-502,140,-518],[195,-510,140,-518,164,-524,181,-522],[140,-518,138,-534,158,-530,164,-524],[145,-540,151,-540,158,-530,138,-534],[203,-518,195,-510,181,-522,189,-526],[203,-518,189,-526,196,-534],[196,-550,201,-560,203,-518,196,-534],[152,-488,183,-440,109,-499,129,-506],[109,-499,101,-522,114,-528,129,-506],[114,-528,101,-522,97,-546,106,-550],[97,-546,99,-562,108,-568,106,-550],[183,-440,151,-454,126,-474,109,-499],[349,-476,364,-442,336,-434,291,-426],[364,-442,349,-476,391,-444],[291,-426,326,-468,349,-476],[206,-434,204,-488,217,-484,251,-426],[234,-484,251,-426,217,-484],[251,-426,234,-484,244,-488,291,-426],[326,-468,291,-426,244,-488,250,-496],[340,-483,326,-468,250,-496,248,-508],[340,-483,248,-508,236,-518,219,-572],[201,-560,219,-572,236,-518,219,-520],[219,-520,203,-518,201,-560],[445,-476,426,-486,442,-508,447,-490],[442,-508,426,-486,430,-522],[97,-384,106,-404,123,-396,114,-372],[114,-372,123,-396,161,-386,161,-360],[161,-360,161,-386,206,-378,206,-352],[93,-394,97,-402,106,-404,97,-384],[264,-347,243,-373,321,-372,350,-352],[321,-372,365,-376,389,-368,350,-352],[417,-392,389,-368,365,-376],[206,-352,206,-378,243,-373,264,-347],[-26,-878,0,-878,0,-872,-18,-872],[0,-920,0,-900,-21,-900,-34,-914],[-34,-914,-21,-900,-47,-892,-62,-902],[-62,-902,-47,-892,-73,-880,-90,-884],[-90,-884,-73,-880,-91,-866,-104,-874],[-153,-842,-147,-850,-142,-830,-150,-834],[-135,-852,-131,-830,-142,-830,-147,-850],[-128,-850,-123,-844,-125,-838,-131,-830],[-56,-874,-26,-878,-18,-872,-51,-870],[-56,-874,-51,-870,-84,-862,-91,-866],[-107,-854,-91,-866,-84,-862],[-104,-874,-91,-866,-107,-854,-128,-850],[-123,-844,-128,-850,-107,-854],[-131,-830,-135,-852,-128,-850],[-257,-580,-234,-580,-219,-572,-279,-574],[-299,-560,-279,-574,-219,-572,-305,-542],[-305,-528,-305,-542,-219,-572],[-317,-518,-305,-528,-219,-572,-340,-483],[-317,-518,-340,-483,-348,-500,-332,-518],[-354,-520,-345,-528,-332,-518,-348,-500],[-355,-538,-350,-540,-345,-528,-354,-520],[-393,-534,-391,-524,-430,-522,-409,-540],[-385,-504,-372,-486,-405,-478,-413,-490],[-407,-440,-416,-432,-415,-450,-411,-468],[-391,-444,-407,-440,-411,-468,-405,-478],[-391,-444,-405,-478,-372,-486,-349,-476],[-430,-522,-391,-524,-385,-504,-413,-490],[-430,-522,-413,-490,-426,-486],[-409,-540,-392,-542,-393,-534],[-183,-440,-206,-434,-205,-454],[-205,-459,-183,-440,-205,-454],[-205,-459,-204,-488,-152,-488,-183,-440],[-204,-488,-204,-493,-146,-502,-152,-488],[-203,-499,-146,-502,-204,-493],[-203,-504,-203,-509,-164,-524,-140,-518],[-158,-530,-138,-534,-140,-518,-164,-524],[-158,-530,-151,-540,-145,-540,-138,-534],[-203,-509,-203,-511,-181,-522,-164,-524],[-203,-516,-181,-522,-203,-511],[-203,-516,-203,-521,-189,-526,-181,-522],[-203,-521,-202,-530,-196,-534,-189,-526],[-202,-544,-201,-560,-196,-550],[-202,-530,-202,-544,-196,-550,-196,-534],[-109,-499,-183,-440,-152,-488,-129,-506],[-114,-528,-101,-522,-109,-499,-129,-506],[-97,-546,-101,-522,-114,-528,-106,-550],[-108,-568,-99,-562,-97,-546,-106,-550],[-203,-499,-203,-504,-140,-518,-146,-502],[-126,-474,-151,-454,-183,-440,-109,-499],[-336,-434,-364,-442,-349,-476,-291,-426],[-391,-444,-349,-476,-364,-442],[-349,-476,-326,-468,-291,-426],[-271,-521,-219,-572,-201,-560,-254,-516],[-241,-508,-254,-516,-201,-560,-202,-544],[-260,-483,-205,-454,-206,-434,-251,-426],[-205,-459,-205,-454,-260,-483,-247,-488],[-204,-488,-205,-459,-247,-488],[-204,-493,-204,-488,-247,-488],[-203,-499,-204,-493,-247,-488,-237,-497],[-203,-509,-203,-504,-237,-497],[-203,-511,-203,-509,-237,-497],[-203,-516,-203,-511,-237,-497,-241,-508],[-203,-521,-203,-516,-241,-508],[-202,-530,-203,-521,-241,-508],[-241,-508,-202,-544,-202,-530],[-237,-497,-203,-504,-203,-499],[-275,-485,-260,-483,-251,-426,-291,-426],[-275,-485,-291,-426,-326,-468,-290,-492],[-290,-492,-326,-468,-340,-483,-297,-499],[-340,-483,-297,-508,-297,-499],[-340,-483,-288,-517,-297,-508],[-340,-483,-219,-572,-288,-517],[-288,-517,-219,-572,-271,-521],[-441,-508,-426,-486,-445,-476,-446,-490],[-426,-486,-441,-508,-430,-522],[-123,-396,-106,-404,-97,-384,-114,-372],[-161,-386,-123,-396,-114,-372,-161,-360],[-206,-378,-161,-386,-161,-360,-206,-352],[-106,-404,-97,-402,-93,-394,-97,-384],[-321,-372,-243,-373,-264,-347,-350,-352],[-389,-368,-365,-376,-321,-372,-350,-352],[-389,-368,-417,-392,-365,-376],[-243,-373,-206,-378,-206,-352,-264,-347]]],["#f4f4f4",[[0,-878,0,-900,21,-900,26,-878],[26,-878,21,-900,47,-892,56,-874],[56,-874,47,-892,73,-880,91,-866],[159,-585,120,-584,153,-602,179,-602],[179,-610,198,-612,179,-602,153,-602],[349,-476,340,-483,348,-500,372,-486],[348,-500,354,-520,385,-504,372,-486],[354,-520,355,-538,391,-524,385,-504],[392,-542,355,-538,356,-554,384,-562],[356,-554,350,-572,363,-578,384,-562],[363,-578,350,-572,338,-590],[393,-534,391,-524,355,-538,392,-542],[197,-498,195,-510,203,-518,204,-488],[146,-502,152,-488,129,-506],[129,-506,114,-528,140,-518,146,-502],[138,-534,140,-518,114,-528],[114,-528,106,-550,141,-544,138,-534],[106,-550,108,-568,148,-568,141,-544],[148,-568,108,-568,120,-584,159,-585],[349,-476,326,-468,340,-483],[236,-518,248,-508,234,-484,217,-484],[219,-520,236,-518,217,-484,204,-488],[204,-488,203,-518,219,-520],[234,-484,248,-508,250,-496,244,-488],[-21,-900,0,-900,0,-878,-26,-878],[-47,-892,-21,-900,-26,-878,-56,-874],[-73,-880,-47,-892,-56,-874,-91,-866],[-153,-602,-120,-584,-159,-585,-179,-602],[-179,-602,-198,-612,-179,-610,-153,-602],[-348,-500,-340,-483,-349,-476,-372,-486],[-385,-504,-354,-520,-348,-500,-372,-486],[-391,-524,-355,-538,-354,-520,-385,-504],[-356,-554,-355,-538,-392,-542,-384,-562],[-363,-578,-350,-572,-356,-554,-384,-562],[-350,-572,-363,-578,-338,-590],[-355,-538,-391,-524,-393,-534,-392,-542],[-152,-488,-146,-502,-129,-506],[-140,-518,-114,-528,-129,-506,-146,-502],[-140,-518,-138,-534,-114,-528],[-141,-544,-106,-550,-114,-528,-138,-534],[-148,-568,-108,-568,-106,-550,-141,-544],[-120,-584,-108,-568,-148,-568,-159,-585],[-326,-468,-349,-476,-340,-483],[-290,-492,-288,-517,-271,-521,-275,-485],[-275,-485,-271,-521,-254,-516,-260,-483],[-260,-483,-254,-516,-241,-508,-247,-488],[-241,-508,-237,-497,-247,-488],[-297,-508,-288,-517,-290,-492,-297,-499]]],["#ff9ecd",[[0,-924,0,-946,35,-940,63,-924],[0,-848,0,-872,18,-872,34,-848],[62,-902,34,-914,63,-924,82,-908],[90,-884,62,-902,82,-908,98,-892],[90,-884,98,-892,104,-874],[74,-846,84,-862,107,-854,109,-844],[74,-846,34,-848,51,-870,84,-862],[18,-872,51,-870,34,-848],[0,-920,0,-924,63,-924,34,-914],[109,-844,107,-854,123,-844],[104,-874,98,-892,128,-850],[-35,-940,0,-946,0,-924,-63,-924],[-18,-872,0,-872,0,-848,-34,-848],[-63,-924,-34,-914,-62,-902,-82,-908],[-82,-908,-62,-902,-90,-884,-98,-892],[-90,-884,-104,-874,-98,-892],[-107,-854,-84,-862,-74,-846,-109,-844],[-51,-870,-34,-848,-74,-846,-84,-862],[-18,-872,-34,-848,-51,-870],[-63,-924,0,-924,0,-920,-34,-914],[-109,-844,-123,-844,-107,-854],[-104,-874,-128,-850,-98,-892]]],["#543324",[[200,-586,159,-585,179,-602,198,-612],[219,-572,200,-586,198,-612,235,-614],[234,-580,219,-572,235,-614],[257,-580,234,-580,235,-614,278,-610],[279,-574,257,-580,278,-610,314,-602],[299,-560,279,-574,314,-602,338,-590],[317,-518,350,-540,345,-528,332,-518],[299,-560,338,-590,350,-572,305,-542],[305,-542,350,-572,356,-554,305,-528],[350,-540,317,-518,305,-528,356,-554],[356,-554,355,-538,350,-540],[145,-540,138,-534,141,-544,148,-568],[148,-568,151,-540,145,-540],[148,-568,159,-585,200,-586,201,-560],[181,-522,196,-550,196,-534,189,-526],[164,-524,158,-530,151,-540,181,-522],[196,-550,181,-522,148,-568,201,-560],[148,-568,181,-522,151,-540],[219,-572,201,-560,200,-586],[-179,-602,-159,-585,-200,-586,-198,-612],[-198,-612,-200,-586,-219,-572,-235,-614],[-219,-572,-234,-580,-235,-614],[-235,-614,-234,-580,-257,-580,-278,-610],[-278,-610,-257,-580,-279,-574,-314,-602],[-314,-602,-279,-574,-299,-560,-338,-590],[-345,-528,-350,-540,-317,-518,-332,-518],[-350,-572,-338,-590,-299,-560,-305,-542],[-356,-554,-350,-572,-305,-542,-305,-528],[-305,-528,-317,-518,-350,-540,-356,-554],[-355,-538,-356,-554,-350,-540],[-141,-544,-138,-534,-145,-540,-148,-568],[-151,-540,-148,-568,-145,-540],[-200,-586,-159,-585,-148,-568,-201,-560],[-196,-534,-196,-550,-181,-522,-189,-526],[-151,-540,-158,-530,-164,-524,-181,-522],[-148,-568,-181,-522,-196,-550,-201,-560],[-181,-522,-148,-568,-151,-540],[-201,-560,-219,-572,-200,-586]],1]]},wink:{file:"92198p36.dat",eyes:{x:2.53,y:-5.5,w:2.6,h:1.48},inks:[["#1b2a34",[[-180,-515,-165,-531,-158,-534,-153,-524],[-148,-528,-121,-552,-132,-513],[-123,-562,-121,-552,-148,-528,-131,-558],[-153,-524,-148,-528,-132,-513],[-193,-516,-180,-515,-143,-488,-161,-465],[-132,-513,-143,-488,-180,-515,-153,-524],[-305,-434,-273,-480,-239,-428,-278,-429],[-291,-495,-327,-477,-332,-489,-312,-504],[-327,-477,-291,-495,-285,-485],[-290,-508,-291,-495,-312,-504],[-281,-518,-290,-508,-312,-504],[-273,-480,-305,-434,-327,-477,-285,-485],[-202,-533,-249,-507,-256,-518],[-401,-490,-405,-547,-384,-551,-366,-513],[-404,-464,-406,-471,-400,-484,-395,-463],[-427,-498,-430,-527,-420,-538,-420,-497],[-420,-497,-420,-538,-405,-547,-401,-490],[-374,-457,-395,-463,-400,-484,-366,-513],[-366,-513,-400,-484,-401,-490],[-322,-515,-339,-507,-342,-533,-336,-530],[-332,-489,-339,-507,-322,-515,-312,-504],[-312,-504,-322,-515,-310,-514],[-441,-499,-444,-505,-436,-520,-427,-498],[123,-570,144,-529,126,-523,120,-551],[136,-499,126,-523,144,-529,152,-518],[152,-531,162,-531,179,-515,152,-518],[136,-499,152,-518,179,-515,158,-469],[202,-541,217,-520,209,-509],[312,-504,330,-490,322,-475],[231,-522,204,-550,213,-562],[245,-488,242,-429,234,-481],[217,-520,202,-541,204,-550,231,-522],[322,-475,245,-488,249,-501,312,-504],[322,-475,290,-430,242,-429,245,-488],[342,-521,334,-531,341,-532],[334,-531,342,-521,338,-505,318,-514],[338,-505,330,-490,312,-504],[223,-569,301,-524,308,-514,312,-504],[338,-505,312,-504,308,-514,318,-514],[398,-489,404,-546,420,-537,414,-496],[427,-497,414,-496,420,-537,430,-526],[406,-470,404,-464,375,-456,398,-483],[404,-546,398,-489,357,-503,383,-550],[398,-483,357,-503,398,-489],[442,-498,440,-514,445,-503],[430,-526,440,-514,442,-498,427,-497],[-427,-498,-436,-520,-430,-527],[-161,-465,-205,-437,-200,-523,-193,-516],[-205,-437,-202,-533,-200,-523],[-202,-533,-251,-494,-249,-507],[-305,-434,-374,-457,-340,-483,-327,-477],[-202,-533,-256,-518,-214,-560,-205,-545],[-224,-568,-281,-518,-312,-504],[-224,-568,-268,-522,-281,-518],[-273,-480,-260,-484,-205,-437,-239,-428],[-214,-560,-256,-518,-268,-522,-224,-568],[-260,-484,-251,-494,-202,-533,-205,-437],[-252,-575,-298,-550,-289,-564,-273,-573],[-230,-572,-224,-568,-252,-575],[-298,-550,-252,-575,-224,-568,-303,-524],[-310,-514,-303,-524,-224,-568,-312,-504],[-374,-457,-366,-513,-340,-483],[198,-522,202,-541,206,-433],[183,-445,190,-515,198,-522,206,-433],[183,-445,158,-469,179,-515,190,-515],[243,-515,231,-522,213,-562,223,-569],[249,-501,243,-515,223,-569,312,-504],[339,-484,375,-456,290,-430,322,-475],[206,-433,202,-541,209,-509,211,-495],[220,-484,206,-433,211,-495],[242,-429,206,-433,220,-484,234,-481],[290,-560,297,-545,252,-577,271,-574],[301,-524,223,-569,252,-577,297,-545],[339,-484,357,-503,398,-483,375,-456]]],["#d3359d",[[45,-803,86,-802,72,-800],[72,-800,46,-800,20,-803,45,-803],[-32,-799,-44,-800,-14,-803],[45,-803,0,-835,120,-824,86,-802],[86,-802,120,-824,168,-812,134,-807],[-33,-829,-72,-802,-132,-808,-127,-818],[-56,-800,-72,-802,-14,-803,-44,-800],[0,-807,-14,-803,-72,-802,-33,-829],[0,-807,-33,-829,0,-835],[33,-914,0,-920,0,-924],[140,-870,131,-902,178,-844],[87,-896,131,-902,140,-870],[33,-914,106,-924,131,-902,87,-896],[-143,-857,-160,-839,-180,-830,-179,-839],[-96,-924,-85,-892,-103,-880,-127,-896],[-96,-924,0,-924,0,-920,-43,-912],[-179,-839,-180,-830,-190,-825],[134,-807,168,-812,183,-800],[-127,-818,-132,-808,-183,-800,-165,-809],[-103,-880,-143,-857,-179,-839,-127,-896],[106,-924,33,-914,0,-924],[0,-960,46,-952,106,-924,0,-924],[-85,-892,-96,-924,-43,-912],[0,-960,0,-924,-96,-924,-36,-952],[45,-803,20,-803,0,-807,0,-835]]],["#f4f4f4",[[243,-515,209,-509,217,-520,231,-522],[249,-501,245,-488,234,-481,220,-484],[209,-509,243,-515,249,-501,211,-495],[211,-495,249,-501,220,-484],[-256,-518,-249,-507,-281,-518,-268,-522],[-290,-508,-281,-518,-249,-507,-251,-494],[-291,-495,-260,-484,-273,-480,-285,-485],[-251,-494,-260,-484,-291,-495,-290,-508],[330,-490,339,-484,322,-475],[357,-503,339,-484,330,-490,338,-505],[327,-579,371,-576,383,-550,337,-560],[338,-505,342,-521,383,-550,357,-503],[337,-560,383,-550,341,-532],[341,-532,383,-550,342,-521],[371,-576,327,-579,355,-594,370,-579],[318,-597,342,-598,355,-594,327,-579],[-340,-483,-332,-489,-327,-477],[-338,-560,-357,-595,-328,-583],[-384,-551,-367,-582,-357,-595,-338,-560],[-131,-558,-148,-528,-153,-524,-158,-534],[-131,-558,-134,-585,-123,-562],[-163,-559,-131,-558,-158,-534],[-197,-625,-166,-613,-180,-586,-199,-602],[123,-570,164,-567,152,-531],[152,-518,144,-529,123,-570,152,-531],[199,-601,198,-622,222,-613],[103,-849,55,-855,31,-888,83,-870],[-82,-866,-60,-850,-116,-842,-107,-851],[-82,-866,-75,-870,-44,-884,-60,-850],[0,-893,-17,-857,-60,-850,-44,-884],[-328,-583,-357,-595,-312,-601],[-332,-489,-340,-483,-366,-513,-339,-507],[-197,-625,-199,-602,-234,-617],[177,-586,181,-619,198,-622,199,-601],[-342,-545,-366,-513,-384,-551,-338,-560],[-342,-533,-366,-513,-342,-545],[-339,-507,-366,-513,-342,-533],[-180,-586,-134,-585,-131,-558,-163,-559],[-134,-585,-180,-586,-166,-613,-136,-590],[123,-570,131,-585,177,-586,164,-567],[83,-870,134,-843,103,-849],[55,-855,0,-859,0,-893,31,-888],[0,-893,0,-859,-17,-857],[181,-619,177,-586,131,-585,144,-598]]],["#9dc3f7",[[-165,-531,-163,-559,-158,-534],[-193,-516,-200,-523,-202,-533,-180,-515],[-214,-560,-224,-568,-200,-586],[-310,-514,-322,-515,-336,-530,-303,-524],[-298,-550,-336,-530,-342,-533,-342,-545],[-328,-583,-312,-601,-289,-564,-338,-560],[-199,-602,-200,-586,-224,-568,-230,-572],[-303,-524,-336,-530,-298,-550],[-252,-575,-234,-617,-199,-602,-230,-572],[-273,-573,-234,-617,-252,-575],[-342,-545,-338,-560,-289,-564,-298,-550],[-234,-617,-273,-573,-289,-564,-312,-601],[-180,-586,-200,-586,-199,-602],[202,-541,162,-531,152,-531,164,-567],[179,-515,198,-522,190,-515],[202,-541,198,-522,179,-515,162,-531],[200,-586,177,-586,199,-601],[200,-586,223,-569,213,-562],[200,-586,213,-562,204,-550],[334,-531,318,-514,308,-514,301,-524],[334,-531,337,-560,341,-532],[252,-577,223,-569,200,-586],[337,-560,334,-531,301,-524,297,-545],[222,-613,200,-586,199,-601],[-180,-515,-202,-533,-163,-559,-165,-531],[-180,-586,-163,-559,-202,-533,-200,-586],[-205,-545,-200,-586,-202,-533],[-214,-560,-200,-586,-205,-545],[202,-541,164,-567,177,-586,200,-586],[204,-550,202,-541,200,-586],[222,-613,327,-579,252,-577,200,-586],[290,-560,327,-579,337,-560,297,-545],[271,-574,252,-577,327,-579],[271,-574,327,-579,290,-560],[327,-579,222,-613,318,-597]],1],["#91501c",[[-66,-327,-65,-323,-72,-315,-76,-315],[-133,-307,-89,-357,-72,-343,-76,-315],[-66,-327,-76,-315,-72,-343,-66,-333],[-205,-303,-206,-351,-89,-357,-133,-307],[-300,-302,-262,-349,-206,-351,-273,-298],[-273,-298,-206,-351,-205,-303],[-378,-344,-394,-369,-336,-355],[-378,-344,-336,-355,-340,-313,-361,-327],[-340,-313,-336,-355,-262,-349,-300,-302],[301,-301,205,-305,206,-354,261,-351],[376,-333,361,-357,404,-367,394,-353],[354,-314,332,-305,301,-301,304,-350],[301,-301,261,-351,304,-350],[376,-333,354,-314,304,-350,361,-357],[88,-332,93,-347,109,-359,100,-317],[88,-332,100,-317,89,-322],[205,-305,160,-308,125,-361,206,-354],[109,-359,125,-361,160,-308,100,-317],[-316,-655,-311,-661,-303,-662,-297,-657],[-316,-647,-316,-655,-297,-657,-296,-649],[-296,-649,-301,-643,-309,-642,-316,-647],[241,-659,233,-652,226,-656,227,-665],[242,-668,241,-659,227,-665,235,-671],[-224,-673,-215,-672,-212,-664],[-230,-666,-218,-658,-227,-658],[-212,-664,-218,-658,-230,-666,-224,-673],[333,-656,315,-667,323,-674,328,-673],[328,-673,337,-665,333,-656],[315,-667,333,-656,323,-652,315,-657],[-180,-691,-180,-700,-165,-695,-172,-688],[-165,-704,-165,-695,-180,-700,-172,-706],[-251,-696,-260,-693,-249,-705,-251,-697],[-256,-712,-270,-697,-273,-706,-266,-712],[-249,-705,-260,-693,-270,-697,-256,-712],[277,-697,284,-703,290,-701,290,-693],[277,-689,277,-697,290,-693,283,-687],[340,-709,345,-702,339,-696],[339,-696,330,-699,330,-708,340,-709],[-327,-716,-319,-712,-319,-705,-334,-711],[-334,-703,-334,-711,-319,-705,-326,-700],[-237,-739,-229,-741,-225,-736],[-240,-732,-231,-727,-236,-726],[-240,-732,-237,-739,-225,-736,-231,-727],[-227,-728,-231,-727,-225,-736],[258,-731,255,-723,241,-734,251,-736],[238,-726,241,-734,255,-723,245,-720],[183,-800,185,-782,177,-782,176,-788],[211,-819,228,-822,226,-808],[226,-829,228,-822,211,-819,217,-832],[206,-820,211,-819,226,-808,220,-795],[0,-893,0,-920,31,-888],[31,-888,0,-920,83,-870],[168,-812,120,-824,103,-849,134,-843],[0,-859,55,-855,120,-824,0,-835],[103,-849,120,-824,55,-855],[87,-896,83,-870,0,-920,33,-914],[168,-812,134,-843,140,-870,178,-844],[134,-843,83,-870,87,-896,140,-870],[-183,-800,-185,-784,-200,-786],[-169,-783,-174,-782,-185,-784,-183,-800],[-82,-866,-107,-851,-143,-857,-103,-880],[-116,-842,-60,-850,-33,-829,-127,-818],[-107,-851,-116,-842,-160,-839,-143,-857],[-165,-809,-160,-839,-116,-842,-127,-818],[-85,-892,-75,-870,-82,-866,-103,-880],[-44,-884,-43,-912,0,-920,0,-893],[-43,-912,-44,-884,-75,-870,-85,-892],[-60,-850,-17,-857,0,-835,-33,-829],[-218,-813,-216,-824,-209,-827,-198,-822],[-190,-825,-180,-830,-183,-800],[-198,-822,-190,-825,-183,-800],[-218,-813,-198,-822,-183,-800,-213,-796],[185,-782,183,-800,201,-785],[220,-795,201,-785,183,-800],[220,-795,183,-800,178,-844,206,-820],[178,-844,183,-800,168,-812],[-200,-786,-213,-796,-183,-800],[-183,-800,-166,-791,-169,-783],[-160,-839,-165,-809,-183,-800,-180,-830],[0,-859,0,-835,-17,-857],[182,-708,191,-709,192,-691],[182,-708,192,-691,182,-690,177,-699],[191,-709,201,-701,192,-691]]]]},freckles:{file:"92198p18.dat",eyes:{x:2.73,y:-5.39,w:3.11,h:1.99},inks:[["#1b2a34",[[206,-420,323,-397,295,-390,262,-388],[206,-397,206,-420,229,-391],[-371,-459,-419,-422,-390,-470],[-160,-500,-166,-517,-161,-519,-159,-508],[-287,-505,-299,-496,-320,-498,-238,-558],[-477,-504,-428,-505,-467,-473,-521,-499],[108,-495,107,-500,206,-420,116,-471],[-352,-490,-351,-518,-334,-500,-345,-479],[-238,-558,-311,-507,-275,-559,-257,-562],[-352,-490,-359,-508,-358,-520,-351,-518],[-206,-420,-252,-478,-250,-486,-202,-523],[155,-487,174,-497,182,-496,200,-476],[154,-517,158,-515,174,-497,151,-506],[-145,-446,-174,-418,-206,-420,-135,-463],[-364,-407,-389,-422,-206,-420,-322,-393],[-174,-418,-206,-401,-206,-420],[451,-509,439,-503,431,-530,449,-534],[-521,-499,-537,-486,-535,-496],[-525,-518,-530,-526,-520,-531,-505,-513],[285,-546,296,-530,297,-515,237,-559],[410,-442,416,-429,414,-426,363,-466],[345,-515,344,-498,338,-485],[370,-422,309,-440,320,-444,334,-448],[206,-420,262,-388,229,-391],[206,-420,370,-422,348,-407,323,-397],[-428,-505,-390,-470,-419,-422],[-202,-523,-201,-511,-206,-420],[-201,-511,-194,-500,-206,-420],[-155,-498,-120,-504,-127,-485,-206,-420],[-119,-540,-120,-504,-129,-545,-125,-546],[-155,-498,-129,-545,-120,-504],[-206,-420,-194,-500,-187,-498],[-177,-501,-166,-517,-160,-500],[-155,-498,-206,-420,-187,-498,-160,-500],[-160,-500,-187,-498,-177,-501],[-389,-422,-319,-439,-206,-420],[-389,-422,-393,-424,-371,-459,-361,-453],[-319,-439,-389,-422,-341,-446],[-393,-424,-419,-422,-371,-459],[-361,-453,-341,-446,-389,-422],[-316,-446,-284,-466,-274,-464,-319,-439],[-206,-420,-319,-439,-274,-464,-262,-467],[-298,-478,-284,-466,-316,-446,-337,-468],[-337,-468,-345,-479,-320,-498,-298,-478],[-320,-498,-299,-496,-298,-478],[-266,-505,-287,-505,-238,-558,-225,-553],[-436,-446,-428,-505,-419,-422,-436,-423],[-436,-423,-444,-432,-436,-446],[-467,-473,-436,-446,-510,-436,-503,-461],[-510,-436,-519,-437,-520,-446,-503,-461],[-521,-499,-467,-473,-520,-478,-537,-486],[-477,-504,-505,-513,-481,-534,-448,-527],[-448,-527,-440,-524,-428,-505,-477,-504],[-467,-473,-428,-505,-436,-446],[206,-420,163,-417,141,-433,116,-471],[-345,-479,-334,-500,-320,-498],[-311,-507,-238,-558,-320,-498],[-275,-559,-311,-507,-306,-536,-294,-550],[-210,-540,-252,-494,-266,-505,-225,-553],[-252,-494,-210,-540,-202,-523,-250,-486],[-252,-478,-206,-420,-262,-467],[152,-484,206,-420,107,-500],[107,-500,103,-524,137,-502,152,-484],[103,-524,109,-549,117,-542,137,-502],[200,-476,204,-472,206,-420,152,-484],[202,-538,203,-495,195,-517],[203,-495,200,-491,189,-501,195,-517],[182,-496,189,-501,200,-491,200,-476],[174,-497,155,-487,151,-506],[152,-484,155,-487,200,-476],[-135,-463,-206,-420,-127,-485],[-206,-420,-224,-397,-260,-391,-322,-393],[434,-471,421,-440,431,-530,439,-503],[451,-509,449,-534,471,-531,477,-514],[471,-531,482,-524,477,-514],[473,-452,481,-443,477,-434,421,-440],[434,-471,473,-452,421,-440],[488,-495,497,-485,487,-478,439,-503],[439,-503,487,-478,434,-471],[-505,-513,-520,-531,-481,-534],[285,-546,237,-559,264,-557],[382,-480,410,-442,363,-466],[410,-442,382,-480,416,-519,421,-440],[416,-519,431,-530,421,-440],[210,-501,203,-495,202,-538],[202,-538,212,-549,224,-504,210,-501],[224,-504,212,-549,229,-557,237,-559],[237,-500,237,-559,297,-515,245,-491],[245,-491,297,-515,298,-506,246,-479],[328,-468,307,-496,319,-498,338,-485],[246,-479,298,-506,307,-496,309,-450],[237,-500,224,-504,237,-559],[307,-496,328,-468,317,-456,309,-450],[246,-479,309,-450,307,-446,239,-469],[239,-469,307,-446,305,-442,206,-420],[206,-420,305,-442,309,-440],[206,-420,227,-464,239,-469],[206,-420,211,-465,227,-464],[211,-465,206,-420,204,-472],[363,-466,414,-426,370,-422,334,-448],[206,-420,309,-440,370,-422],[-206,-401,-208,-400,-224,-397,-206,-420],[206,-397,178,-406,163,-417,206,-420],[319,-498,341,-519,345,-515,338,-485]]],["#f4f4f4",[[-155,-498,-160,-500,-159,-508,-129,-545],[197,-632,200,-591,192,-586,149,-610],[-317,-586,-343,-562,-379,-605,-349,-624],[137,-502,151,-506,155,-487,152,-484],[-125,-563,-129,-545,-174,-555,-136,-585],[311,-579,293,-591,321,-624,347,-610],[416,-519,382,-480,363,-466,344,-498],[203,-495,224,-504,227,-464,204,-472],[328,-468,338,-485,363,-466,320,-444],[309,-440,308,-442,320,-444],[305,-442,308,-442,309,-440],[308,-442,305,-442,307,-446,320,-444],[334,-448,320,-444,363,-466],[307,-446,309,-450,317,-456,320,-444],[192,-586,124,-584,149,-610],[-371,-459,-428,-505,-359,-508,-352,-490],[-358,-520,-428,-505,-432,-543,-421,-561],[-353,-542,-421,-561,-379,-605,-343,-562],[-317,-586,-349,-624,-308,-637,-293,-598],[-293,-598,-308,-637,-274,-640,-274,-601],[-256,-601,-274,-640,-242,-639,-239,-600],[-242,-639,-197,-630,-223,-597,-239,-600],[-223,-597,-197,-630,-200,-586],[-421,-561,-353,-542,-358,-520],[-352,-490,-345,-479,-371,-459],[-428,-505,-358,-520,-359,-508],[-274,-640,-256,-601,-274,-601],[-390,-470,-428,-505,-371,-459],[-371,-459,-345,-479,-337,-468,-341,-446],[-341,-446,-337,-468,-316,-446,-319,-439],[192,-586,177,-573,124,-584],[117,-542,109,-549,124,-584,163,-556],[137,-502,117,-542,154,-517,151,-506],[163,-556,124,-584,177,-573],[117,-542,155,-534,154,-517],[117,-542,163,-556,155,-534],[-200,-586,-197,-630,-188,-628,-168,-616],[-200,-586,-168,-616,-151,-602,-136,-585],[-136,-585,-174,-555,-200,-586],[-125,-563,-125,-546,-129,-545],[-129,-545,-159,-508,-161,-519],[-129,-545,-161,-519,-174,-555],[344,-498,363,-466,338,-485],[345,-515,341,-519,342,-530,402,-554],[416,-519,344,-498,345,-515,415,-529],[335,-551,370,-591,402,-554,342,-530],[402,-554,415,-529,345,-515],[311,-579,347,-610,370,-591,335,-551],[275,-597,254,-637,294,-633,293,-591],[293,-591,294,-633,321,-624],[197,-632,216,-595,200,-591],[197,-632,254,-637,237,-600,216,-595],[237,-600,254,-637,275,-597],[224,-504,203,-495,210,-501],[239,-469,224,-504,237,-500,246,-479],[245,-491,246,-479,237,-500],[239,-469,227,-464,224,-504],[227,-464,211,-465,204,-472],[320,-444,317,-456,328,-468],[-428,-505,-440,-524,-432,-543],[-371,-459,-341,-446,-361,-453],[204,-472,200,-476,200,-491,203,-495],[-78,-866,-113,-876,-70,-897,0,-863],[-262,-467,-274,-464,-284,-466,-266,-505],[-252,-494,-252,-478,-262,-467,-266,-505],[46,-904,75,-853,0,-863,10,-911],[-113,-876,-78,-866,-127,-862],[-23,-910,0,-911,0,-863,-70,-897],[-287,-505,-284,-466,-298,-478,-299,-496],[-284,-466,-287,-505,-266,-505],[-250,-486,-252,-478,-252,-494],[0,-911,10,-911,0,-863],[75,-853,46,-904,78,-890,102,-869],[119,-840,75,-853,102,-869]]],["#bb805a",[[330,-668,330,-672,341,-662],[254,-735,252,-741,265,-729],[-319,-692,-302,-696,-325,-679],[-304,-740,-304,-752,-293,-759,-293,-731],[-360,-732,-375,-729,-386,-737,-387,-750],[-380,-698,-391,-691,-402,-696,-377,-708],[-422,-617,-427,-607,-423,-620],[-387,-659,-382,-631,-393,-630,-405,-637],[-356,-684,-355,-665,-371,-660,-368,-689],[-328,-720,-329,-705,-352,-715,-337,-725],[135,-697,150,-706,160,-693,137,-688],[177,-678,184,-685,192,-687,179,-668],[173,-716,178,-726,189,-729,191,-700],[-56,-836,0,-833,0,-804,-68,-802],[-208,-660,-215,-685,-203,-689,-194,-665],[-215,-704,-215,-726,-202,-730,-201,-699],[-286,-689,-287,-663,-319,-665,-302,-696],[-243,-713,-235,-689,-247,-688,-256,-696],[65,-792,42,-792,0,-804,104,-799],[-185,-714,-191,-703,-189,-725],[-189,-673,-194,-665,-193,-683],[-161,-707,-147,-696,-172,-694,-170,-703],[52,-933,0,-943,0,-974,69,-962],[446,-736,450,-727,448,-724,431,-741],[-49,-797,-68,-802,0,-804],[426,-715,417,-738,426,-740,441,-718],[-35,-938,-85,-952,-37,-970,0,-943],[-477,-737,-458,-741,-462,-714,-479,-720],[271,-760,283,-734,265,-729,252,-741],[338,-688,341,-662,330,-672,330,-679],[383,-657,389,-647,385,-637,374,-632],[404,-624,416,-630,421,-627,425,-612],[333,-744,337,-756,366,-736,351,-729],[389,-716,382,-695,364,-721,379,-724],[329,-703,308,-714,324,-724,335,-711],[-458,-613,-452,-629,-431,-626,-444,-604],[-500,-666,-499,-677,-480,-681,-492,-656],[140,-906,155,-857,120,-897,123,-924],[78,-823,113,-802,0,-804,12,-833],[358,-634,353,-644,355,-649,374,-632],[206,-712,199,-702,191,-700,203,-724],[207,-672,201,-663,194,-662,205,-682],[233,-711,241,-705,241,-696,233,-689],[292,-696,309,-674,299,-662,275,-692],[-277,-760,-266,-751,-266,-740,-276,-732],[-276,-732,-293,-731,-293,-759,-277,-760],[-387,-750,-381,-759,-366,-761,-360,-732],[-360,-732,-366,-761,-353,-753,-352,-741],[-377,-708,-402,-696,-395,-723,-381,-719],[-405,-637,-408,-648,-401,-658,-387,-659],[-387,-659,-376,-651,-374,-640,-382,-631],[-368,-689,-382,-667,-384,-677,-380,-686],[-382,-667,-368,-689,-371,-660],[-356,-684,-351,-674,-355,-665],[-329,-705,-328,-720,-325,-712],[-329,-705,-341,-701,-350,-707,-352,-715],[-352,-715,-347,-723,-337,-725],[155,-685,144,-682,137,-688,160,-693],[140,-704,150,-706,135,-697],[158,-702,160,-693,150,-706],[179,-668,192,-687,194,-662,186,-660],[191,-700,185,-698,175,-705,173,-716],[-56,-836,-68,-802,-93,-809,-119,-837],[-143,-835,-119,-837,-93,-809],[-193,-683,-194,-665,-203,-689],[-215,-685,-208,-660,-218,-666,-221,-677],[-202,-730,-189,-725,-191,-703,-201,-699],[-215,-704,-221,-715,-215,-726],[-325,-679,-302,-696,-319,-665],[-287,-663,-286,-689,-280,-676],[-319,-665,-287,-663,-303,-657],[-255,-707,-243,-713,-256,-696],[-235,-689,-243,-713,-231,-708,-228,-698],[104,-799,0,-804,113,-802],[-150,-687,-158,-682,-168,-686,-172,-694],[-151,-705,-147,-696,-161,-707],[-150,-687,-172,-694,-147,-696],[69,-962,110,-938,77,-924,52,-933],[123,-924,77,-924,110,-938],[426,-740,431,-741,448,-724],[419,-672,427,-677,418,-659],[437,-652,426,-652,418,-659,427,-677],[437,-652,427,-677,441,-678,453,-660],[453,-660,441,-678,457,-671],[448,-724,441,-718,426,-740],[417,-738,426,-715,412,-720,409,-729],[0,-943,-37,-970,0,-974],[-85,-952,-71,-929,-83,-924,-122,-924],[-71,-929,-85,-952,-35,-938],[-442,-735,-439,-731,-462,-714,-458,-741],[-484,-729,-477,-737,-479,-720],[252,-741,250,-746,256,-757,271,-760],[283,-734,271,-760,285,-756,289,-745],[354,-664,338,-688,352,-689,363,-672],[352,-689,363,-683,363,-672],[338,-688,354,-664,341,-662],[370,-660,374,-632,355,-649,358,-654],[370,-660,383,-657,374,-632],[403,-613,425,-612,420,-605,409,-604],[425,-612,403,-613,404,-624],[366,-736,351,-762,364,-758,371,-748],[337,-756,351,-762,366,-736],[333,-744,351,-729,337,-733],[391,-704,382,-695,389,-716],[382,-695,367,-692,357,-700,364,-721],[357,-700,355,-712,364,-721],[335,-711,324,-724,333,-719],[329,-703,318,-700,310,-706,308,-714],[324,-724,308,-714,313,-722],[-431,-626,-423,-620,-427,-607,-444,-604],[-452,-629,-458,-613,-463,-623],[-471,-649,-480,-681,-457,-674,-448,-654],[-445,-665,-448,-654,-457,-674],[-471,-649,-492,-656,-480,-681],[92,-918,77,-924,123,-924],[123,-924,120,-897,92,-918],[0,-833,12,-833,0,-804],[113,-802,78,-823,112,-814,132,-808],[374,-632,370,-630,358,-634],[191,-700,189,-729,203,-724],[205,-682,194,-662,192,-687],[214,-704,233,-689,221,-688,214,-695],[233,-689,214,-704,221,-711,233,-711],[299,-662,282,-657,268,-666,265,-680],[265,-680,275,-692,299,-662],[309,-674,292,-696,307,-688],[-122,-924,-117,-910,-155,-886],[-117,-910,-122,-924,-83,-924],[-402,-696,-416,-707,-413,-717,-395,-723],[-439,-731,-435,-726,-442,-718,-462,-714]]],["#ad6140",[[132,-808,112,-814,119,-840,173,-833],[0,-924,-71,-929,-35,-938,0,-943],[252,-362,273,-284,205,-291,206,-373],[-427,-330,-425,-369,-417,-370,-415,-324],[-56,-836,-119,-837,-78,-866,0,-863],[-263,-261,-267,-343,-205,-344,-205,-259],[155,-786,144,-791,143,-801,171,-791],[-343,-282,-358,-351,-313,-342,-320,-276],[129,-321,170,-379,188,-293,149,-292],[-104,-262,-113,-261,-117,-266,-99,-269],[-139,-269,-175,-252,-176,-344,-131,-281],[184,-839,190,-839,198,-828,179,-837],[173,-833,179,-837,183,-800,143,-803],[183,-800,143,-801,143,-803],[102,-869,120,-897,155,-857,119,-840],[173,-833,119,-840,155,-857],[143,-803,132,-808,173,-833],[92,-918,120,-897,78,-890,77,-924],[0,-924,77,-924,46,-904,10,-911],[46,-904,77,-924,78,-890],[10,-911,0,-911,0,-924],[12,-833,0,-833,0,-863,75,-853],[75,-853,119,-840,78,-823,12,-833],[102,-869,78,-890,120,-897],[112,-814,78,-823,119,-840],[-71,-929,0,-924,-83,-924],[312,-287,273,-284,252,-362],[-425,-369,-427,-330,-440,-345,-437,-362],[312,-287,252,-362,299,-351,327,-288],[387,-311,336,-353,388,-366,415,-332],[327,-288,299,-351,336,-353,360,-298],[360,-298,336,-353,387,-311],[415,-332,388,-366,416,-361],[-167,-831,-180,-834,-175,-871,-143,-835],[-175,-871,-155,-886,-127,-862,-143,-835],[-113,-876,-155,-886,-117,-910,-70,-897],[-70,-897,-117,-910,-83,-924,-23,-910],[-23,-910,-83,-924,0,-924,0,-911],[-113,-876,-127,-862,-155,-886],[-119,-837,-143,-835,-127,-862,-78,-866],[0,-863,0,-833,-56,-836],[-267,-343,-263,-261,-320,-276],[143,-801,183,-800,171,-791],[-320,-276,-313,-342,-267,-343],[-358,-351,-343,-282,-377,-298,-415,-324],[-417,-370,-358,-351,-415,-324],[206,-373,205,-291,188,-293,170,-379],[129,-321,149,-292,134,-304],[90,-313,129,-321,110,-295,93,-300],[100,-291,93,-300,110,-295],[129,-321,131,-371,156,-378,170,-379],[129,-321,98,-339,112,-358,131,-371],[98,-339,129,-321,90,-313],[-99,-287,-99,-269,-117,-266],[-99,-287,-117,-266,-131,-281,-107,-308],[-157,-255,-175,-252,-139,-269],[-176,-344,-175,-252,-205,-259,-205,-344],[-131,-281,-176,-344,-156,-342,-137,-335],[-131,-281,-137,-335,-121,-324,-107,-308],[194,-814,183,-800,179,-837,198,-828],[-180,-834,-195,-847,-193,-860,-175,-871],[0,-943,52,-933,77,-924,0,-924],[416,-361,424,-355,425,-340,415,-332]]],["#58ab41",[[237,-600,264,-557,237,-559,216,-595],[212,-549,200,-586,229,-557],[200,-586,192,-586,200,-591],[-275,-559,-294,-550,-317,-586,-293,-598],[-210,-540,-202,-531,-202,-523],[-225,-553,-200,-586,-210,-540],[155,-534,163,-556,202,-538,195,-517],[-174,-555,-166,-517,-202,-531,-200,-586],[-177,-501,-187,-498,-194,-500,-201,-511],[216,-595,237,-559,200,-586,200,-591],[264,-557,237,-600,275,-597,293,-591],[285,-546,293,-591,311,-579,335,-551],[296,-530,335,-551,342,-530,341,-519],[341,-519,319,-498,297,-515,296,-530],[293,-591,285,-546,264,-557],[335,-551,296,-530,285,-546],[229,-557,200,-586,237,-559],[200,-586,212,-549,202,-538],[-223,-597,-200,-586,-238,-558,-257,-562],[-239,-600,-223,-597,-257,-562,-275,-559],[-239,-600,-275,-559,-293,-598],[-353,-542,-343,-562,-306,-536,-351,-518],[-343,-562,-317,-586,-294,-550,-306,-536],[-353,-542,-351,-518,-358,-520],[-311,-507,-320,-498,-334,-500,-351,-518],[-306,-536,-311,-507,-351,-518],[-200,-586,-202,-531,-210,-540],[-225,-553,-238,-558,-200,-586],[192,-586,200,-586,202,-538,177,-573],[195,-517,189,-501,174,-497,158,-515],[182,-496,174,-497,189,-501],[158,-515,154,-517,155,-534,195,-517],[202,-538,163,-556,177,-573],[-161,-519,-166,-517,-174,-555],[-166,-517,-177,-501,-201,-511,-202,-523],[-202,-531,-166,-517,-202,-523],[-293,-598,-274,-601,-256,-601,-239,-600],[319,-498,307,-496,298,-506,297,-515]],1]]},o:{file:"92198p12.dat",eyes:{x:2.5,y:-5.41,w:2.87,h:1.46},inks:[["#1b2a34",[[0,-872,0,-878,26,-878,18,-872],[21,-900,0,-900,0,-920,34,-914],[47,-892,21,-900,34,-914,62,-902],[73,-880,47,-892,62,-902,90,-884],[91,-866,73,-880,90,-884,104,-874],[142,-830,147,-850,153,-842,150,-834],[142,-830,131,-830,135,-852,147,-850],[125,-838,123,-844,128,-850,131,-830],[18,-872,26,-878,56,-874,51,-870],[84,-862,51,-870,56,-874,91,-866],[91,-866,107,-854,84,-862],[107,-854,91,-866,104,-874,128,-850],[128,-850,123,-844,107,-854],[135,-852,131,-830,128,-850],[219,-572,234,-580,257,-580,279,-574],[219,-572,279,-574,299,-560,305,-542],[305,-542,305,-528,219,-572],[219,-572,305,-528,317,-518,340,-483],[348,-500,340,-483,317,-518,332,-518],[332,-518,345,-528,354,-520,348,-500],[345,-528,350,-540,355,-538,354,-520],[430,-522,391,-524,393,-534,409,-540],[405,-478,372,-486,385,-504,413,-490],[415,-450,416,-432,407,-440,411,-468],[411,-468,407,-440,391,-444,405,-478],[372,-486,405,-478,391,-444,349,-476],[385,-504,391,-524,430,-522,413,-490],[426,-486,413,-490,430,-522],[393,-534,392,-542,409,-540],[204,-488,206,-434,183,-440,197,-498],[197,-498,183,-440,152,-488,146,-502],[195,-510,197,-498,146,-502,140,-518],[195,-510,140,-518,164,-524,181,-522],[140,-518,138,-534,158,-530,164,-524],[145,-540,151,-540,158,-530,138,-534],[203,-518,195,-510,181,-522,189,-526],[203,-518,189,-526,196,-534],[196,-550,201,-560,203,-518,196,-534],[152,-488,183,-440,109,-499,129,-506],[109,-499,101,-522,114,-528,129,-506],[114,-528,101,-522,97,-546,106,-550],[97,-546,99,-562,108,-568,106,-550],[183,-440,151,-454,126,-474,109,-499],[349,-476,364,-442,336,-434,291,-426],[364,-442,349,-476,391,-444],[291,-426,326,-468,349,-476],[206,-434,204,-488,217,-484,251,-426],[234,-484,251,-426,217,-484],[251,-426,234,-484,244,-488,291,-426],[326,-468,291,-426,244,-488,250,-496],[340,-483,326,-468,250,-496,248,-508],[340,-483,248,-508,236,-518,219,-572],[201,-560,219,-572,236,-518,219,-520],[219,-520,203,-518,201,-560],[445,-476,426,-486,442,-508,447,-490],[442,-508,426,-486,430,-522],[97,-384,106,-404,123,-396,114,-372],[114,-372,123,-396,161,-386,161,-360],[161,-360,161,-386,206,-378,206,-352],[93,-394,97,-402,106,-404,97,-384],[264,-347,243,-373,321,-372,350,-352],[321,-372,365,-376,389,-368,350,-352],[417,-392,389,-368,365,-376],[206,-352,206,-378,243,-373,264,-347],[-26,-878,0,-878,0,-872,-18,-872],[0,-920,0,-900,-21,-900,-34,-914],[-34,-914,-21,-900,-47,-892,-62,-902],[-62,-902,-47,-892,-73,-880,-90,-884],[-90,-884,-73,-880,-91,-866,-104,-874],[-153,-842,-147,-850,-142,-830,-150,-834],[-135,-852,-131,-830,-142,-830,-147,-850],[-128,-850,-123,-844,-125,-838,-131,-830],[-56,-874,-26,-878,-18,-872,-51,-870],[-56,-874,-51,-870,-84,-862,-91,-866],[-107,-854,-91,-866,-84,-862],[-104,-874,-91,-866,-107,-854,-128,-850],[-123,-844,-128,-850,-107,-854],[-131,-830,-135,-852,-128,-850],[-257,-580,-234,-580,-219,-572,-279,-574],[-299,-560,-279,-574,-219,-572,-305,-542],[-305,-528,-305,-542,-219,-572],[-317,-518,-305,-528,-219,-572,-340,-483],[-317,-518,-340,-483,-348,-500,-332,-518],[-354,-520,-345,-528,-332,-518,-348,-500],[-355,-538,-350,-540,-345,-528,-354,-520],[-393,-534,-391,-524,-430,-522,-409,-540],[-385,-504,-372,-486,-405,-478,-413,-490],[-407,-440,-416,-432,-415,-450,-411,-468],[-391,-444,-407,-440,-411,-468,-405,-478],[-391,-444,-405,-478,-372,-486,-349,-476],[-430,-522,-391,-524,-385,-504,-413,-490],[-430,-522,-413,-490,-426,-486],[-409,-540,-392,-542,-393,-534],[-183,-440,-206,-434,-205,-454],[-205,-459,-183,-440,-205,-454],[-205,-459,-204,-488,-152,-488,-183,-440],[-204,-488,-204,-493,-146,-502,-152,-488],[-203,-499,-146,-502,-204,-493],[-203,-504,-203,-509,-164,-524,-140,-518],[-158,-530,-138,-534,-140,-518,-164,-524],[-158,-530,-151,-540,-145,-540,-138,-534],[-203,-509,-203,-511,-181,-522,-164,-524],[-203,-516,-181,-522,-203,-511],[-203,-516,-203,-521,-189,-526,-181,-522],[-203,-521,-202,-530,-196,-534,-189,-526],[-202,-544,-201,-560,-196,-550],[-202,-530,-202,-544,-196,-550,-196,-534],[-109,-499,-183,-440,-152,-488,-129,-506],[-114,-528,-101,-522,-109,-499,-129,-506],[-97,-546,-101,-522,-114,-528,-106,-550],[-108,-568,-99,-562,-97,-546,-106,-550],[-203,-499,-203,-504,-140,-518,-146,-502],[-126,-474,-151,-454,-183,-440,-109,-499],[-336,-434,-364,-442,-349,-476,-291,-426],[-391,-444,-349,-476,-364,-442],[-349,-476,-326,-468,-291,-426],[-271,-521,-219,-572,-201,-560,-254,-516],[-241,-508,-254,-516,-201,-560,-202,-544],[-260,-483,-205,-454,-206,-434,-251,-426],[-205,-459,-205,-454,-260,-483,-247,-488],[-204,-488,-205,-459,-247,-488],[-204,-493,-204,-488,-247,-488],[-203,-499,-204,-493,-247,-488,-237,-497],[-203,-509,-203,-504,-237,-497],[-203,-511,-203,-509,-237,-497],[-203,-516,-203,-511,-237,-497,-241,-508],[-203,-521,-203,-516,-241,-508],[-202,-530,-203,-521,-241,-508],[-241,-508,-202,-544,-202,-530],[-237,-497,-203,-504,-203,-499],[-275,-485,-260,-483,-251,-426,-291,-426],[-275,-485,-291,-426,-326,-468,-290,-492],[-290,-492,-326,-468,-340,-483,-297,-499],[-340,-483,-297,-508,-297,-499],[-340,-483,-288,-517,-297,-508],[-340,-483,-219,-572,-288,-517],[-288,-517,-219,-572,-271,-521],[-441,-508,-426,-486,-445,-476,-446,-490],[-426,-486,-441,-508,-430,-522],[-123,-396,-106,-404,-97,-384,-114,-372],[-161,-386,-123,-396,-114,-372,-161,-360],[-206,-378,-161,-386,-161,-360,-206,-352],[-106,-404,-97,-402,-93,-394,-97,-384],[-321,-372,-243,-373,-264,-347,-350,-352],[-389,-368,-365,-376,-321,-372,-350,-352],[-389,-368,-417,-392,-365,-376],[-243,-373,-206,-378,-206,-352,-264,-347]]],["#f4f4f4",[[0,-878,0,-900,21,-900,26,-878],[26,-878,21,-900,47,-892,56,-874],[56,-874,47,-892,73,-880,91,-866],[159,-585,120,-584,153,-602,179,-602],[179,-610,198,-612,179,-602,153,-602],[349,-476,340,-483,348,-500,372,-486],[348,-500,354,-520,385,-504,372,-486],[354,-520,355,-538,391,-524,385,-504],[392,-542,355,-538,356,-554,384,-562],[356,-554,350,-572,363,-578,384,-562],[363,-578,350,-572,338,-590],[393,-534,391,-524,355,-538,392,-542],[197,-498,195,-510,203,-518,204,-488],[146,-502,152,-488,129,-506],[129,-506,114,-528,140,-518,146,-502],[138,-534,140,-518,114,-528],[114,-528,106,-550,141,-544,138,-534],[106,-550,108,-568,148,-568,141,-544],[148,-568,108,-568,120,-584,159,-585],[349,-476,326,-468,340,-483],[236,-518,248,-508,234,-484,217,-484],[219,-520,236,-518,217,-484,204,-488],[204,-488,203,-518,219,-520],[234,-484,248,-508,250,-496,244,-488],[-21,-900,0,-900,0,-878,-26,-878],[-47,-892,-21,-900,-26,-878,-56,-874],[-73,-880,-47,-892,-56,-874,-91,-866],[-153,-602,-120,-584,-159,-585,-179,-602],[-179,-602,-198,-612,-179,-610,-153,-602],[-348,-500,-340,-483,-349,-476,-372,-486],[-385,-504,-354,-520,-348,-500,-372,-486],[-391,-524,-355,-538,-354,-520,-385,-504],[-356,-554,-355,-538,-392,-542,-384,-562],[-363,-578,-350,-572,-356,-554,-384,-562],[-350,-572,-363,-578,-338,-590],[-355,-538,-391,-524,-393,-534,-392,-542],[-152,-488,-146,-502,-129,-506],[-140,-518,-114,-528,-129,-506,-146,-502],[-140,-518,-138,-534,-114,-528],[-141,-544,-106,-550,-114,-528,-138,-534],[-148,-568,-108,-568,-106,-550,-141,-544],[-120,-584,-108,-568,-148,-568,-159,-585],[-326,-468,-349,-476,-340,-483],[-290,-492,-288,-517,-271,-521,-275,-485],[-275,-485,-271,-521,-254,-516,-260,-483],[-260,-483,-254,-516,-241,-508,-247,-488],[-241,-508,-237,-497,-247,-488],[-297,-508,-288,-517,-290,-492,-297,-499]]],["#d3359d",[[0,-924,0,-946,35,-940,63,-924],[0,-848,0,-872,18,-872,34,-848],[62,-902,34,-914,63,-924,82,-908],[90,-884,62,-902,82,-908,98,-892],[90,-884,98,-892,104,-874],[74,-846,84,-862,107,-854,109,-844],[74,-846,34,-848,51,-870,84,-862],[18,-872,51,-870,34,-848],[0,-920,0,-924,63,-924,34,-914],[109,-844,107,-854,123,-844],[104,-874,98,-892,128,-850],[-35,-940,0,-946,0,-924,-63,-924],[-18,-872,0,-872,0,-848,-34,-848],[-63,-924,-34,-914,-62,-902,-82,-908],[-82,-908,-62,-902,-90,-884,-98,-892],[-90,-884,-104,-874,-98,-892],[-107,-854,-84,-862,-74,-846,-109,-844],[-51,-870,-34,-848,-74,-846,-84,-862],[-18,-872,-34,-848,-51,-870],[-63,-924,0,-924,0,-920,-34,-914],[-109,-844,-123,-844,-107,-854],[-104,-874,-128,-850,-98,-892]]],["#77c9d8",[[200,-586,159,-585,179,-602,198,-612],[219,-572,200,-586,198,-612,235,-614],[234,-580,219,-572,235,-614],[257,-580,234,-580,235,-614,278,-610],[279,-574,257,-580,278,-610,314,-602],[299,-560,279,-574,314,-602,338,-590],[317,-518,350,-540,345,-528,332,-518],[299,-560,338,-590,350,-572,305,-542],[305,-542,350,-572,356,-554,305,-528],[350,-540,317,-518,305,-528,356,-554],[356,-554,355,-538,350,-540],[145,-540,138,-534,141,-544,148,-568],[148,-568,151,-540,145,-540],[148,-568,159,-585,200,-586,201,-560],[181,-522,196,-550,196,-534,189,-526],[164,-524,158,-530,151,-540,181,-522],[196,-550,181,-522,148,-568,201,-560],[148,-568,181,-522,151,-540],[219,-572,201,-560,200,-586],[-179,-602,-159,-585,-200,-586,-198,-612],[-198,-612,-200,-586,-219,-572,-235,-614],[-219,-572,-234,-580,-235,-614],[-235,-614,-234,-580,-257,-580,-278,-610],[-278,-610,-257,-580,-279,-574,-314,-602],[-314,-602,-279,-574,-299,-560,-338,-590],[-345,-528,-350,-540,-317,-518,-332,-518],[-350,-572,-338,-590,-299,-560,-305,-542],[-356,-554,-350,-572,-305,-542,-305,-528],[-305,-528,-317,-518,-350,-540,-356,-554],[-355,-538,-356,-554,-350,-540],[-141,-544,-138,-534,-145,-540,-148,-568],[-151,-540,-148,-568,-145,-540],[-200,-586,-159,-585,-148,-568,-201,-560],[-196,-534,-196,-550,-181,-522,-189,-526],[-151,-540,-158,-530,-164,-524,-181,-522],[-148,-568,-181,-522,-196,-550,-201,-560],[-181,-522,-148,-568,-151,-540],[-201,-560,-219,-572,-200,-586]],1]]},glasses:{file:"92198p32.dat",eyes:{x:2.64,y:-5.28,w:3.06,h:1.92},inks:[["#1b2a34",[[418,-409,406,-403,335,-389,419,-422],[206,-420,231,-388,206,-391],[419,-422,425,-412,418,-409],[-428,-508,-417,-482,-414,-468],[-308,-485,-300,-495,-272,-491,-284,-479],[-188,-393,-206,-391,-206,-420],[270,-545,293,-518,251,-549],[316,-432,419,-422,206,-420],[-426,-412,-419,-422,-418,-409],[168,-447,165,-455,206,-420],[-340,-467,-282,-465,-268,-454,-317,-432],[-206,-391,-231,-388,-206,-420],[103,-519,111,-519,116,-515,99,-511],[192,-494,194,-513,204,-479],[419,-422,335,-389,231,-388,206,-420],[419,-422,436,-421,425,-412],[-419,-422,-428,-508,-414,-468],[-423,-527,-413,-519,-417,-482,-428,-508],[-423,-527,-416,-528,-413,-519],[-405,-454,-391,-444,-419,-422],[-414,-468,-405,-454,-419,-422],[-206,-420,-202,-532,-195,-513,-193,-494],[-184,-485,-176,-486,-154,-478,-165,-454],[-193,-494,-184,-485,-165,-454,-206,-420],[-151,-504,-154,-478,-176,-486,-160,-503],[-206,-420,-238,-465,-240,-480,-202,-532],[-223,-543,-202,-532,-240,-480,-254,-491],[-293,-518,-251,-549,-254,-491],[-254,-491,-272,-491,-300,-495,-293,-518],[-246,-550,-223,-543,-254,-491,-251,-549],[-327,-493,-320,-487,-340,-467,-342,-481],[-320,-487,-308,-485,-284,-479,-340,-467],[-443,-426,-438,-486,-428,-508,-419,-422],[-419,-422,-437,-421,-443,-426],[206,-420,206,-391,188,-393],[127,-414,206,-420,188,-393,154,-398],[-101,-505,-131,-482,-116,-515],[-101,-505,-116,-515,-111,-519,-100,-511],[-111,-519,-103,-519,-100,-511],[-188,-393,-206,-420,-127,-414,-154,-398],[419,-422,428,-507,438,-486],[436,-421,419,-422,438,-486,443,-426],[270,-545,288,-533,293,-518],[326,-493,335,-502,346,-505,342,-481],[419,-422,390,-444,405,-454],[419,-422,405,-454,414,-468],[417,-482,412,-519,423,-527,428,-507],[428,-507,419,-422,414,-468],[417,-482,428,-507,414,-468],[412,-519,416,-528,423,-527],[204,-479,202,-532,216,-491],[222,-543,234,-491,216,-491,202,-532],[234,-491,293,-518,300,-495,247,-480],[308,-485,247,-465,247,-480,300,-495],[293,-518,234,-491,222,-543,251,-549],[339,-467,319,-487,326,-493,342,-481],[247,-465,308,-485,316,-432],[319,-487,339,-467,316,-432,308,-485],[216,-454,234,-454,206,-420],[247,-465,316,-432,206,-420,234,-454],[206,-420,205,-464,216,-454],[359,-435,390,-444,419,-422],[316,-432,359,-435,419,-422],[-426,-412,-437,-421,-419,-422],[206,-420,127,-414,168,-447],[168,-447,127,-414,112,-446,149,-458],[101,-505,130,-482,149,-458,112,-446],[-327,-493,-342,-481,-347,-505,-336,-502],[-251,-549,-293,-518,-288,-533,-270,-545],[-419,-422,-391,-444,-388,-443],[-419,-422,-388,-443,-359,-435],[-250,-454,-238,-465,-206,-420],[-206,-420,-419,-422,-317,-432],[-419,-422,-359,-435,-317,-432],[-340,-467,-284,-479,-282,-465],[-250,-454,-206,-420,-317,-432,-268,-454],[130,-482,101,-505,99,-511,116,-515],[184,-485,165,-455,154,-478,176,-486],[206,-420,165,-455,204,-465,205,-464],[176,-486,154,-478,151,-504,160,-503],[204,-465,165,-455,184,-485],[202,-532,204,-479,194,-513],[204,-465,184,-485,192,-494,204,-479],[-131,-482,-101,-505,-112,-446],[-133,-477,-112,-446,-125,-416,-149,-458],[-206,-420,-165,-454,-168,-447],[-206,-420,-168,-447,-127,-414],[-125,-416,-127,-414,-168,-447,-149,-458],[-133,-477,-131,-482,-112,-446],[-206,-420,-231,-388,-239,-387],[-419,-422,-206,-420,-239,-387,-335,-389],[-418,-409,-419,-422,-335,-389,-406,-403]]],["#069d9f",[[-280,-587,-270,-545,-288,-533,-308,-574],[-200,-580,-187,-574,-168,-554,-202,-532],[-168,-554,-156,-530,-202,-532],[-156,-530,-151,-504,-160,-503],[-176,-486,-184,-485,-193,-494],[-176,-486,-193,-494,-195,-513,-160,-503],[-160,-503,-195,-513,-202,-532,-156,-530],[251,-549,205,-583,214,-586],[214,-586,246,-591,251,-549],[246,-591,279,-587,270,-545,251,-549],[279,-587,307,-574,270,-545],[270,-545,307,-574,328,-555,288,-533],[340,-531,346,-505,335,-502],[326,-493,293,-518,340,-531,335,-502],[328,-555,340,-531,293,-518,288,-533],[202,-532,200,-581,222,-543],[251,-549,222,-543,200,-581,205,-583],[293,-518,326,-493,300,-495],[308,-485,300,-495,326,-493,319,-487],[-336,-502,-347,-505,-341,-531],[-329,-555,-308,-574,-288,-533],[-247,-591,-251,-549,-270,-545,-280,-587],[-247,-591,-214,-586,-205,-582,-251,-549],[-329,-555,-288,-533,-293,-518,-341,-531],[-327,-493,-336,-502,-341,-531,-293,-518],[-200,-580,-202,-532,-223,-543],[-246,-550,-251,-549,-205,-582],[-246,-550,-205,-582,-200,-580,-223,-543],[-327,-493,-293,-518,-300,-495],[-327,-493,-300,-495,-308,-485,-320,-487],[167,-554,187,-574,200,-581,202,-532],[160,-503,155,-530,202,-532,194,-513],[194,-513,192,-494,160,-503],[184,-485,176,-486,160,-503,192,-494],[160,-503,151,-504,155,-530],[155,-530,167,-554,202,-532]],1],["#f4f4f4",[[158,-803,80,-824,112,-842,140,-826],[-23,-899,0,-899,-38,-875,-38,-880],[-268,-454,-254,-491,-240,-480,-250,-454],[205,-464,204,-465,204,-479],[63,-862,0,-837,0,-899,20,-899],[73,-864,63,-862,20,-899,60,-887],[116,-855,73,-864,60,-887,105,-867],[156,-811,158,-803,140,-826],[80,-824,0,-837,63,-862,66,-859],[66,-859,112,-842,80,-824],[205,-464,204,-479,216,-491,216,-454],[216,-454,216,-491,234,-491,234,-454],[234,-491,247,-480,247,-465,234,-454],[0,-899,0,-837,-72,-839,-38,-875],[-72,-839,-148,-834,-142,-842],[-86,-868,-72,-839,-142,-842,-116,-859],[-86,-868,-38,-875,-72,-839],[-73,-889,-23,-899,-38,-880],[-81,-885,-73,-889,-38,-880,-76,-883],[-238,-465,-250,-454,-240,-480],[-268,-454,-282,-465,-284,-479,-272,-491],[-272,-491,-254,-491,-268,-454],[200,-586,205,-583,200,-581],[359,-435,339,-467,342,-481,390,-444],[175,-611,198,-619,200,-586],[130,-482,165,-455,149,-458],[-365,-612,-332,-623,-280,-587,-308,-574],[-200,-580,-205,-582,-200,-586],[-317,-432,-359,-435,-388,-443,-340,-467],[155,-530,151,-504,116,-515],[-176,-611,-153,-600,-134,-585,-200,-586],[-133,-477,-149,-458,-168,-447,-165,-454],[205,-583,200,-586,198,-619,214,-586],[246,-591,214,-586,198,-619,228,-624],[406,-568,328,-555,364,-612,389,-592],[328,-555,406,-568,416,-541,340,-531],[416,-528,412,-519,340,-531,416,-541],[340,-531,412,-519,417,-482,346,-505],[414,-468,342,-481,346,-505,417,-482],[331,-623,307,-574,279,-587],[331,-623,364,-612,328,-555,307,-574],[414,-468,405,-454,390,-444,342,-481],[331,-623,279,-587,246,-591,228,-624],[-131,-482,-165,-454,-154,-478],[-131,-482,-154,-478,-151,-504],[-156,-530,-112,-541,-111,-519,-116,-515],[-131,-482,-151,-504,-156,-530,-116,-515],[-168,-554,-120,-564,-112,-541,-156,-530],[-120,-564,-168,-554,-187,-574,-134,-585],[-134,-585,-187,-574,-200,-580,-200,-586],[359,-435,316,-432,339,-467],[133,-585,152,-600,175,-611,200,-586],[165,-455,168,-447,149,-458],[-342,-481,-391,-444,-405,-454],[-405,-454,-414,-468,-342,-481],[-347,-505,-342,-481,-414,-468,-417,-482],[-341,-531,-413,-519,-416,-528,-416,-541],[-341,-531,-347,-505,-417,-482,-413,-519],[-416,-541,-406,-568,-341,-531],[-341,-531,-406,-568,-390,-592,-329,-555],[-308,-574,-329,-555,-390,-592,-365,-612],[-247,-591,-280,-587,-332,-623,-229,-624],[-200,-586,-214,-586,-229,-624,-200,-619],[-247,-591,-229,-624,-214,-586],[-200,-619,-198,-619,-200,-586],[-200,-586,-205,-582,-214,-586],[-340,-467,-388,-443,-391,-444,-342,-481],[165,-455,130,-482,154,-478],[116,-515,151,-504,154,-478,130,-482],[155,-530,116,-515,111,-519,112,-541],[167,-554,155,-530,112,-541,120,-564],[133,-585,200,-586,200,-581,187,-574],[120,-564,133,-585,187,-574,167,-554],[-200,-586,-198,-619,-176,-611],[-165,-454,-131,-482,-133,-477]]],["#671f81",[[76,-377,109,-387,134,-373,95,-359],[0,-404,13,-388,0,-388],[-41,-520,-41,-437,-71,-457,-68,-499],[-71,-528,-82,-565,-61,-583,-47,-546],[0,-388,-13,-388,0,-404],[541,-421,486,-485,470,-532,516,-504],[318,-683,287,-659,216,-653,235,-680],[-439,-349,-477,-365,-462,-395,-439,-378],[76,-610,114,-643,137,-625,101,-597],[41,-520,68,-499,71,-457,41,-437],[417,-372,416,-342,380,-332,396,-362],[13,-388,0,-404,56,-400,35,-389],[56,-400,89,-406,109,-387,76,-377],[95,-359,134,-373,161,-362,176,-331],[176,-331,189,-355,206,-353,205,-326],[161,-362,189,-355,176,-331],[0,-404,86,-411,89,-406,56,-400],[0,-414,0,-404,-26,-421],[0,-404,-86,-411,-76,-430,-26,-421],[-26,-421,-76,-430,-71,-457,-41,-437],[-68,-499,-71,-528,-47,-546,-41,-520],[-82,-565,-94,-584,-61,-583],[471,-611,428,-600,414,-655,449,-637],[485,-573,445,-573,428,-600,471,-611],[516,-504,455,-556,445,-573,485,-573],[-56,-400,0,-404,-13,-388,-35,-389],[-86,-411,-56,-400,-77,-377,-89,-406],[-86,-411,0,-404,-56,-400],[-96,-359,-110,-387,-89,-406,-77,-377],[-135,-373,-176,-331,-162,-362],[-162,-362,-176,-331,-205,-326,-189,-355],[-205,-326,-206,-353,-189,-355],[-176,-331,-135,-373,-110,-387,-96,-359],[318,-683,344,-679,380,-671,353,-651],[353,-651,380,-671,414,-655,391,-636],[414,-655,428,-600,416,-617],[414,-655,416,-617,391,-636],[540,-414,486,-437,486,-485,541,-421],[470,-532,455,-556,516,-504],[416,-342,417,-372,438,-378,439,-349],[462,-395,476,-365,439,-349,438,-378],[537,-403,490,-367,479,-418],[479,-418,490,-367,476,-365,462,-395],[486,-437,540,-414,537,-403,479,-418],[-414,-656,-428,-601,-472,-611,-449,-637],[-486,-573,-472,-611,-428,-601,-446,-573],[-456,-555,-517,-503,-513,-523],[-446,-573,-456,-555,-513,-523,-486,-573],[318,-683,353,-651,324,-658],[324,-658,287,-659,318,-683],[195,-648,194,-672,235,-680,216,-653],[230,-322,205,-326,206,-353,233,-350],[233,-350,261,-350,283,-323,230,-322],[-318,-683,-353,-651,-345,-679],[-345,-679,-353,-651,-391,-636,-381,-671],[-416,-617,-414,-656,-381,-671,-391,-636],[-416,-617,-428,-601,-414,-656],[-517,-503,-456,-555,-471,-532],[-517,-503,-471,-532,-487,-485],[-487,-485,-487,-437,-540,-414,-517,-503],[-487,-437,-479,-418,-540,-414],[-416,-342,-439,-349,-439,-378,-417,-371],[-477,-365,-490,-367,-479,-418,-462,-395],[-490,-367,-538,-403,-540,-414,-479,-418],[161,-665,194,-672,195,-648,177,-643],[61,-583,76,-610,101,-597,93,-584],[114,-643,161,-665,177,-643,137,-625],[0,-414,25,-421,86,-411,0,-404],[47,-546,71,-528,68,-499,41,-520],[86,-411,25,-421,41,-437,76,-430],[71,-457,76,-430,41,-437],[261,-350,313,-351,330,-325,283,-323],[396,-362,380,-332,330,-325,313,-351],[-195,-648,-217,-653,-235,-680,-194,-672],[-217,-653,-287,-659,-235,-680],[-324,-658,-318,-683,-235,-680,-287,-659],[-353,-651,-318,-683,-324,-658],[-206,-353,-205,-326,-230,-322,-233,-350],[-233,-350,-230,-322,-283,-323,-261,-350],[71,-528,47,-546,71,-534],[52,-567,81,-565,71,-534,47,-546],[93,-584,81,-565,52,-567,61,-583],[-195,-648,-194,-672,-162,-665,-177,-643],[-177,-643,-162,-665,-115,-643,-138,-625],[-76,-610,-102,-597,-138,-625,-115,-643],[-102,-597,-76,-610,-61,-583,-94,-584],[-330,-325,-314,-351,-261,-350,-283,-323],[-417,-371,-397,-362,-380,-332,-416,-342],[-330,-325,-380,-332,-397,-362,-314,-351]]],["#5f3109",[[183,-800,188,-750,182,-762],[196,-794,200,-793,215,-784,211,-776],[107,-278,176,-331,179,-262,134,-269],[-167,-785,-168,-781,-183,-800,-176,-797],[-85,-291,-90,-283,-107,-278,-85,-303],[-107,-278,-176,-331,-86,-345,-85,-303],[182,-815,192,-799,183,-800],[-194,-792,-183,-800,-193,-792],[387,-289,380,-332,416,-342,414,-302],[-131,-887,-116,-859,-142,-842,-161,-863],[-185,-787,-193,-792,-183,-800],[134,-782,83,-796,183,-800],[183,-800,47,-803,158,-803],[158,-803,47,-803,80,-824],[80,-824,47,-803,0,-809,0,-837],[140,-826,164,-847,182,-815,156,-811],[156,-811,182,-815,183,-800,158,-803],[116,-855,105,-867,108,-897,139,-874],[139,-874,164,-847,116,-855],[0,-899,0,-924,21,-924,20,-899],[21,-924,69,-913,60,-887,20,-899],[69,-913,108,-897,105,-867,60,-887],[63,-862,73,-864,66,-859],[116,-855,112,-842,66,-859,73,-864],[112,-842,116,-855,164,-847,140,-826],[182,-762,159,-772,183,-800],[173,-744,170,-748,182,-762,188,-750],[183,-800,192,-799,196,-794],[211,-776,183,-800,196,-794],[202,-798,214,-796,215,-784,200,-793],[-178,-845,-183,-800,-196,-828],[-183,-800,-198,-798,-206,-807],[-183,-800,-206,-807,-214,-826,-196,-828],[-196,-828,-214,-826,-214,-841,-206,-843],[107,-278,85,-304,176,-331],[95,-359,176,-331,85,-304,86,-345],[86,-345,89,-354,95,-359],[176,-331,205,-326,205,-261,179,-262],[-183,-800,-162,-801,-176,-797],[-107,-278,-134,-269,-180,-262,-176,-331],[-205,-261,-205,-326,-176,-331,-180,-262],[-176,-331,-96,-359,-90,-354,-86,-345],[202,-798,206,-806,214,-809,214,-796],[414,-302,416,-342,442,-312],[470,-327,442,-312,416,-342,439,-349],[476,-365,490,-367,486,-343],[439,-349,476,-365,486,-343,470,-327],[188,-750,183,-800,211,-776,205,-762],[205,-762,194,-752,188,-750],[228,-261,205,-261,205,-326,230,-322],[283,-323,323,-272,282,-266],[283,-323,282,-266,228,-261,230,-322],[-194,-792,-198,-798,-183,-800],[-439,-349,-416,-342,-414,-302,-443,-312],[-443,-312,-470,-327,-439,-349],[-486,-343,-477,-365,-439,-349,-470,-327],[-486,-343,-490,-367,-477,-365],[323,-272,283,-323,330,-325],[323,-272,330,-325,380,-332,387,-289],[-183,-800,-178,-845,-148,-834,-162,-801],[-58,-921,-73,-889,-81,-885,-98,-908],[-33,-924,0,-924,0,-899,-23,-899],[-98,-908,-81,-885,-86,-868,-131,-887],[-161,-863,-142,-842,-148,-834,-178,-845],[-33,-924,-23,-899,-73,-889,-58,-921],[0,-837,0,-809,-20,-812],[0,-837,-20,-812,-72,-813,-72,-839],[-148,-834,-72,-839,-72,-813,-127,-811],[-131,-887,-86,-868,-116,-859],[-81,-885,-76,-883,-86,-868],[-148,-834,-127,-811,-162,-801],[-38,-880,-38,-875,-86,-868,-76,-883],[-205,-326,-205,-261,-228,-261,-230,-322],[-283,-323,-230,-322,-228,-261,-283,-266],[-283,-266,-323,-272,-283,-323],[183,-800,159,-772,134,-782],[83,-796,47,-803,183,-800],[107,-278,90,-283,85,-291,85,-304],[-168,-781,-174,-781,-185,-787,-183,-800],[-283,-323,-323,-272,-330,-325],[-416,-342,-380,-332,-388,-289,-414,-302],[-323,-272,-388,-289,-380,-332,-330,-325]]]]},shadow:{file:"92198p06.dat",eyes:{x:2.3,y:-5.44,w:2.7,h:1.4},inks:[["#1b2a34",[[28,-872,0,-876,0,-884,28,-880],[28,-872,28,-880,61,-872,60,-864],[84,-856,60,-864,61,-872,84,-864],[115,-840,84,-856,84,-864,125,-844],[123,-824,115,-840,125,-844,132,-824],[142,-828,132,-824,125,-844,147,-834],[143,-842,147,-834,125,-844,135,-846],[116,-825,112,-833,115,-840,123,-824],[187,-575,200,-586,202,-534,181,-558],[182,-545,181,-558,202,-534,191,-532],[176,-535,182,-545,191,-532,184,-522],[163,-535,176,-535,184,-522,144,-510],[144,-510,184,-522,186,-511,149,-474],[149,-474,186,-511,192,-502,181,-458],[181,-458,192,-502,203,-499,205,-450],[228,-449,205,-450,203,-499,220,-499],[265,-450,228,-449,220,-499,233,-509],[316,-457,265,-450,233,-509,232,-522],[366,-454,316,-457,232,-522,308,-491],[232,-522,215,-533,200,-586,310,-496],[215,-533,202,-534,200,-586],[329,-491,387,-447,366,-454,316,-489],[366,-454,308,-491,316,-489],[308,-491,232,-522,310,-496],[310,-496,200,-586,319,-499],[319,-499,200,-586,285,-534],[319,-499,285,-534,295,-531,328,-514],[328,-514,295,-531,310,-534,332,-534],[332,-534,310,-534,319,-548,332,-547],[332,-547,319,-548,326,-551],[281,-543,285,-534,200,-586,229,-589],[281,-562,281,-543,229,-589,252,-584],[281,-562,252,-584,270,-576],[377,-469,386,-459,387,-447,329,-491],[377,-469,329,-491,373,-476],[373,-476,329,-491,350,-502,380,-480],[391,-502,380,-480,350,-502,361,-519],[396,-507,391,-502,361,-519,365,-547],[396,-507,365,-547,371,-549,390,-542],[396,-507,390,-542,406,-527,408,-501],[408,-501,406,-527,417,-509,416,-491],[380,-480,391,-502,396,-497,396,-470],[396,-470,396,-497,405,-487,410,-471],[407,-458,396,-470,410,-471],[154,-539,163,-535,144,-510,137,-526],[154,-539,137,-526,135,-542,139,-553],[154,-539,139,-553,145,-554,152,-549],[149,-474,141,-506,144,-510],[141,-506,149,-474,119,-500,119,-530],[119,-530,119,-500,99,-532,109,-556],[109,-556,99,-532,93,-562,108,-574],[108,-574,93,-562,93,-575,101,-580],[82,-411,83,-424,88,-427,122,-414],[88,-397,82,-411,122,-414,100,-386],[144,-374,100,-386,122,-414,167,-402],[206,-365,144,-374,167,-402,206,-395],[206,-365,206,-395,229,-392,251,-363],[251,-363,229,-392,270,-389,308,-365],[308,-365,270,-389,312,-390,339,-369],[339,-369,312,-390,343,-395,372,-385],[372,-385,343,-395,383,-409,394,-401],[394,-401,383,-409,406,-418],[0,-884,0,-876,-28,-872,-28,-880],[-61,-872,-28,-880,-28,-872,-60,-864],[-61,-872,-60,-864,-84,-856,-84,-864],[-84,-864,-84,-856,-115,-840,-125,-844],[-125,-844,-115,-840,-123,-824,-132,-824],[-125,-844,-132,-824,-142,-828,-147,-834],[-125,-844,-147,-834,-143,-842,-135,-846],[-115,-840,-112,-833,-116,-825,-123,-824],[-261,-496,-205,-450,-228,-449,-265,-450],[-238,-525,-251,-529,-200,-586],[-387,-447,-329,-491,-366,-454],[-319,-499,-285,-534,-200,-586],[-295,-531,-285,-534,-319,-499,-328,-514],[-310,-534,-295,-531,-328,-514,-332,-534],[-319,-548,-310,-534,-332,-534,-332,-547],[-332,-547,-326,-551,-319,-548],[-200,-586,-285,-534,-281,-543,-229,-589],[-229,-589,-281,-543,-281,-562,-252,-584],[-281,-562,-270,-576,-252,-584],[-387,-447,-386,-459,-377,-469,-329,-491],[-329,-491,-377,-469,-373,-476,-350,-502],[-350,-502,-373,-476,-380,-480,-391,-502],[-350,-502,-391,-502,-361,-519],[-361,-519,-391,-502,-396,-507,-365,-547],[-371,-549,-365,-547,-396,-507,-390,-542],[-406,-527,-390,-542,-396,-507,-408,-501],[-417,-509,-406,-527,-408,-501,-416,-491],[-380,-480,-396,-497,-391,-502],[-396,-497,-380,-480,-396,-470,-405,-487],[-410,-471,-405,-487,-396,-470,-407,-458],[-144,-510,-163,-535,-154,-539,-137,-526],[-135,-542,-137,-526,-154,-539,-139,-553],[-145,-554,-139,-553,-154,-539,-152,-549],[-149,-474,-144,-510,-141,-506],[-119,-500,-149,-474,-141,-506,-119,-530],[-99,-532,-119,-500,-119,-530,-109,-556],[-93,-562,-99,-532,-109,-556,-108,-574],[-93,-575,-93,-562,-108,-574,-101,-580],[-88,-427,-83,-424,-82,-411,-122,-414],[-122,-414,-82,-411,-88,-397,-100,-386],[-122,-414,-100,-386,-144,-374,-167,-402],[-167,-402,-144,-374,-206,-365,-206,-395],[-229,-392,-206,-395,-206,-365,-251,-363],[-270,-389,-229,-392,-251,-363,-308,-365],[-312,-390,-270,-389,-308,-365,-339,-369],[-343,-395,-312,-390,-339,-369,-372,-385],[-383,-409,-343,-395,-372,-385,-394,-401],[-394,-401,-406,-418,-383,-409],[-276,-503,-261,-496,-265,-450,-308,-491],[-308,-491,-265,-450,-316,-457,-316,-489],[-329,-491,-316,-489,-316,-457,-366,-454],[-276,-503,-308,-491,-310,-496,-282,-516],[-282,-516,-310,-496,-319,-499,-272,-526],[-319,-499,-200,-586,-272,-526],[-272,-526,-200,-586,-251,-529],[-205,-450,-261,-496,-247,-493],[-205,-450,-247,-493,-235,-497],[-205,-450,-235,-497,-225,-506],[-200,-586,-205,-450,-225,-506,-228,-518],[-228,-518,-238,-525,-200,-586],[-176,-535,-181,-458,-205,-450,-182,-545],[-182,-545,-205,-450,-200,-586,-187,-575],[-182,-545,-187,-575,-181,-558],[-181,-458,-176,-535,-163,-535,-149,-474],[-149,-474,-163,-535,-144,-510]]],["#b40000",[[116,-825,97,-831,112,-833],[115,-840,112,-833,97,-831,84,-856],[84,-856,97,-831,64,-830,60,-864],[60,-864,64,-830,36,-829,16,-833],[28,-872,60,-864,16,-833,7,-842],[0,-876,28,-872,7,-842,0,-844],[28,-880,0,-884,0,-915,30,-914],[28,-880,30,-914,62,-903,61,-872],[61,-872,62,-903,90,-888,84,-864],[84,-864,90,-888,114,-869,125,-844],[125,-844,114,-869,135,-846],[-116,-825,-112,-833,-97,-831],[-97,-831,-112,-833,-115,-840,-84,-856],[-64,-830,-97,-831,-84,-856,-60,-864],[-36,-829,-64,-830,-60,-864,-16,-833],[-16,-833,-60,-864,-28,-872,-7,-842],[-7,-842,-28,-872,0,-876,0,-844],[0,-915,0,-884,-28,-880,-30,-914],[-62,-903,-30,-914,-28,-880,-61,-872],[-90,-888,-62,-903,-61,-872,-84,-864],[-114,-869,-90,-888,-84,-864,-125,-844],[-125,-844,-135,-846,-114,-869]]],["#97cbd9",[[292,-414,252,-412,206,-420,322,-421],[387,-447,322,-421,206,-420,366,-454],[316,-457,366,-454,206,-420,265,-450],[206,-420,228,-449,265,-450],[206,-420,205,-450,228,-449],[206,-420,181,-458,205,-450],[206,-420,95,-510,149,-474],[206,-420,149,-474,181,-458],[206,-420,162,-438,125,-464,102,-490],[206,-420,102,-490,95,-510],[-206,-420,-252,-412,-292,-414,-322,-421],[-206,-420,-322,-421,-387,-447,-366,-454],[-206,-420,-366,-454,-316,-457,-265,-450],[-206,-420,-265,-450,-228,-449],[-206,-420,-228,-449,-205,-450],[-206,-420,-205,-450,-181,-458],[-206,-420,-149,-474,-95,-510],[-206,-420,-181,-458,-149,-474],[-125,-464,-162,-438,-206,-420,-102,-490],[-206,-420,-95,-510,-102,-490]]],["#97cbd9",[[149,-474,95,-510,119,-500],[119,-500,95,-510,99,-532],[145,-554,139,-553,145,-570,157,-585],[152,-549,145,-554,157,-585,181,-558],[181,-558,157,-585,187,-575],[187,-575,157,-585,200,-586],[200,-586,157,-585,171,-600,198,-614],[200,-586,198,-614,229,-614,229,-589],[229,-589,229,-614,257,-607,252,-584],[252,-584,257,-607,289,-596,270,-576],[270,-576,289,-596,315,-582,281,-562],[281,-562,315,-582,330,-562,326,-551],[281,-562,326,-551,319,-548,281,-543],[281,-543,319,-548,310,-534,285,-534],[295,-531,285,-534,310,-534],[152,-549,181,-558,182,-545,154,-539],[163,-535,154,-539,182,-545,176,-535],[-149,-474,-119,-500,-95,-510],[-119,-500,-99,-532,-95,-510],[-145,-570,-139,-553,-145,-554,-157,-585],[-157,-585,-145,-554,-152,-549,-181,-558],[-181,-558,-187,-575,-157,-585],[-187,-575,-200,-586,-157,-585],[-171,-600,-157,-585,-200,-586,-198,-614],[-229,-614,-198,-614,-200,-586,-229,-589],[-257,-607,-229,-614,-229,-589,-252,-584],[-289,-596,-257,-607,-252,-584,-270,-576],[-315,-582,-289,-596,-270,-576,-281,-562],[-330,-562,-315,-582,-281,-562,-326,-551],[-319,-548,-326,-551,-281,-562,-281,-543],[-310,-534,-319,-548,-281,-543,-285,-534],[-295,-531,-310,-534,-285,-534],[-182,-545,-181,-558,-152,-549,-154,-539],[-182,-545,-154,-539,-163,-535,-176,-535]],1],["#f4f4f4",[[108,-574,101,-580,109,-584,145,-570],[145,-570,109,-584,157,-585],[157,-585,109,-584,135,-601,164,-612],[157,-585,164,-612,171,-600],[171,-600,164,-612,198,-614],[330,-562,315,-582,341,-569,365,-547],[330,-562,365,-547,332,-547,326,-551],[332,-534,332,-547,365,-547,361,-519],[328,-514,332,-534,361,-519,350,-502],[319,-499,328,-514,350,-502,329,-491],[310,-496,319,-499,329,-491,316,-489],[316,-489,308,-491,310,-496],[109,-556,108,-574,145,-570,139,-553],[109,-556,139,-553,135,-542,119,-530],[137,-526,119,-530,135,-542],[141,-506,119,-530,137,-526,144,-510],[232,-522,233,-509,220,-499,215,-533],[215,-533,220,-499,203,-499,202,-534],[191,-532,202,-534,203,-499,192,-502],[191,-532,192,-502,186,-511,184,-522],[-109,-584,-101,-580,-108,-574,-145,-570],[-145,-570,-157,-585,-109,-584],[-135,-601,-109,-584,-157,-585,-164,-612],[-157,-585,-171,-600,-164,-612],[-171,-600,-198,-614,-164,-612],[-341,-569,-315,-582,-330,-562,-365,-547],[-332,-547,-365,-547,-330,-562,-326,-551],[-365,-547,-332,-547,-332,-534,-361,-519],[-361,-519,-332,-534,-328,-514,-350,-502],[-350,-502,-328,-514,-319,-499,-329,-491],[-329,-491,-319,-499,-310,-496,-316,-489],[-316,-489,-310,-496,-308,-491],[-145,-570,-108,-574,-109,-556,-139,-553],[-135,-542,-139,-553,-109,-556,-119,-530],[-137,-526,-135,-542,-119,-530],[-137,-526,-119,-530,-141,-506,-144,-510],[-276,-503,-282,-516,-272,-526,-251,-529],[-261,-496,-276,-503,-251,-529,-238,-525],[-261,-496,-238,-525,-228,-518,-247,-493],[-235,-497,-247,-493,-228,-518,-225,-506]]]]},smirk:{file:"92198p25.dat",eyes:{x:2.41,y:-5.42,w:2.58,h:1.66},inks:[["#1b2a34",[[206,-420,284,-394,254,-395,222,-400],[206,-404,206,-420,222,-400],[-175,-492,-166,-491,-146,-470,-206,-420],[-309,-461,-261,-469,-249,-463,-341,-421],[-157,-417,-206,-420,-148,-465,-153,-418],[-94,-308,-72,-336,-66,-326,-87,-301],[-206,-420,-157,-417,-180,-405,-206,-398],[-372,-302,-379,-379,-308,-360,-346,-288],[-323,-411,-341,-421,-206,-420,-304,-403],[115,-475,109,-490,107,-501,125,-460],[140,-304,155,-356,178,-358,153,-288],[352,-359,367,-363,399,-293,378,-282],[450,-343,438,-324,417,-381,425,-383],[-31,-841,-21,-810,-49,-803,-57,-836],[-122,-772,-127,-753,-136,-753,-147,-756],[-358,-527,-359,-516,-393,-526,-374,-556],[-324,-510,-319,-517,-311,-505,-324,-502],[-103,-521,-92,-517,-90,-513,-114,-517],[-202,-544,-222,-482,-228,-492,-214,-549],[22,-849,49,-817,13,-815,0,-846],[-61,-299,-76,-289,-87,-301,-61,-312],[-217,-261,-234,-355,-206,-357,-205,-261],[-206,-398,-225,-396,-206,-420],[341,-497,337,-485,322,-496,342,-507],[391,-560,374,-539,364,-556,385,-568],[172,-495,182,-490,155,-476,149,-494],[251,-488,243,-499,292,-503,295,-496],[206,-420,209,-474,220,-466],[259,-354,255,-258,205,-262,206,-356],[206,-420,367,-422,344,-408,313,-397],[313,-397,344,-408,326,-401],[284,-394,206,-420,313,-397],[-185,-508,-206,-420,-202,-544,-187,-527],[-202,-544,-193,-537,-187,-527],[-137,-489,-146,-470,-162,-492,-152,-499],[-134,-510,-135,-499,-143,-512,-135,-517],[-135,-499,-137,-489,-152,-499,-143,-512],[-185,-508,-182,-499,-206,-420],[-182,-499,-175,-492,-206,-420],[-146,-470,-166,-491,-162,-492],[-206,-420,-341,-421,-249,-463,-235,-464],[-341,-421,-351,-427,-322,-468,-315,-463],[-390,-445,-362,-431,-382,-435,-387,-438],[-322,-468,-351,-427,-362,-431,-341,-482],[-222,-482,-206,-420,-225,-471],[-225,-471,-206,-420,-235,-464],[-309,-461,-341,-421,-315,-463],[-390,-445,-341,-482,-362,-431],[-267,-480,-261,-469,-309,-461,-290,-491],[-133,-480,-90,-513,-91,-497,-94,-483],[-91,-497,-90,-513,-89,-512],[-100,-470,-133,-480,-94,-483],[-133,-480,-100,-470,-107,-458,-140,-471],[-140,-471,-107,-458,-117,-447,-148,-465],[-148,-465,-117,-447,-128,-436,-153,-418],[-146,-470,-148,-465,-206,-420],[-122,-363,-94,-308,-106,-294,-137,-363],[-137,-363,-106,-294,-120,-282,-132,-276],[-137,-363,-132,-276,-147,-270,-206,-357],[-206,-357,-147,-270,-166,-265,-189,-262],[-205,-261,-206,-357,-189,-262],[-94,-308,-122,-363,-108,-360,-93,-354],[-94,-308,-93,-354,-81,-346,-72,-336],[-319,-277,-346,-288,-308,-360,-286,-356],[-258,-355,-319,-277,-286,-356],[-379,-379,-372,-302,-392,-320,-406,-341],[-379,-379,-406,-341,-410,-355,-391,-380],[-391,-380,-410,-355,-411,-365,-400,-379],[-400,-379,-411,-365,-407,-375],[-206,-420,-225,-396,-263,-395,-278,-397],[-206,-420,-278,-397,-304,-403],[206,-420,174,-418,149,-435,136,-447],[206,-420,136,-447,125,-460,107,-501],[206,-356,205,-262,181,-268,168,-275],[206,-356,168,-275,153,-288,178,-358],[106,-306,140,-304,127,-287,106,-298],[109,-284,127,-287,122,-282,115,-280],[109,-284,106,-298,127,-287],[140,-304,106,-306,114,-325,125,-339],[140,-304,125,-339,139,-350,155,-356],[206,-404,196,-407,206,-420],[174,-418,206,-420,196,-407],[328,-266,259,-354,323,-354,356,-273],[352,-359,378,-282,356,-273,323,-354],[367,-363,417,-381,414,-305,399,-293],[418,-307,414,-305,417,-381,438,-324],[454,-363,425,-383,441,-380,451,-372],[450,-343,425,-383,454,-363],[-49,-803,-132,-801,-127,-806,-106,-819],[-49,-803,-106,-819,-82,-829,-57,-836],[-21,-810,-31,-841,0,-846,0,-813],[-132,-801,-49,-803,-88,-790],[-122,-772,-146,-789,-132,-801,-88,-790],[-168,-782,-168,-787,-160,-793,-151,-789],[-147,-756,-151,-789,-146,-789,-122,-772],[-122,-772,-114,-763,-118,-756,-127,-753],[-168,-782,-151,-789,-147,-756],[-341,-482,-390,-445,-384,-462,-350,-494],[-409,-475,-384,-462,-402,-465,-406,-468],[-384,-462,-409,-475,-409,-486,-403,-505],[-357,-508,-403,-505,-393,-526,-359,-516],[-374,-556,-366,-566,-354,-537,-358,-527],[-366,-566,-359,-572,-341,-561,-354,-537],[-359,-572,-351,-573,-345,-569,-341,-561],[-345,-569,-343,-567,-341,-561],[-350,-494,-384,-462,-403,-505,-357,-508],[-323,-496,-324,-502,-311,-505],[-324,-510,-322,-519,-319,-517],[-90,-513,-133,-480,-129,-485],[-122,-496,-114,-517,-90,-513],[-122,-496,-90,-513,-129,-485],[-282,-492,-264,-490,-267,-480,-290,-491],[-295,-492,-309,-461,-321,-488,-304,-496],[-304,-496,-321,-488,-323,-496,-311,-505],[-275,-500,-254,-498,-264,-490,-282,-492],[-290,-491,-309,-461,-295,-492],[-254,-498,-275,-500,-269,-525,-240,-498],[-240,-498,-269,-525,-264,-535,-254,-543],[-240,-498,-254,-543,-242,-548,-228,-550],[-240,-498,-228,-550,-214,-549,-228,-492],[-222,-482,-202,-544,-206,-420],[13,-815,0,-813,0,-846],[49,-817,22,-849,49,-850,77,-849],[85,-816,77,-849,104,-846,121,-815],[121,-815,104,-846,130,-841,156,-833],[157,-816,156,-833,162,-830,164,-819],[162,-830,166,-825,164,-819],[156,-833,157,-816,121,-815],[85,-816,49,-817,77,-849],[-63,-320,-87,-301,-66,-326],[-87,-301,-63,-320,-61,-312],[-63,-294,-76,-289,-61,-299],[-76,-289,-63,-294,-68,-287,-71,-286],[-234,-355,-217,-261,-249,-263,-258,-355],[-249,-263,-283,-268,-258,-355],[-258,-355,-283,-268,-319,-277],[289,-521,250,-550,261,-548,273,-543],[273,-543,283,-536,289,-521],[322,-496,335,-514,342,-507],[335,-514,340,-518,342,-507],[401,-436,353,-473,356,-475,407,-457],[356,-475,369,-488,406,-461,407,-457],[411,-446,410,-441,408,-438,401,-436],[407,-457,411,-446,401,-436],[423,-470,419,-464,406,-461,424,-481],[406,-461,369,-488,377,-502,422,-494],[377,-502,380,-516,412,-524,422,-494],[422,-494,424,-481,406,-461],[412,-524,380,-516,379,-523],[374,-539,391,-560,412,-524,379,-523],[364,-556,368,-570,378,-572,385,-568],[363,-563,368,-570,364,-556],[155,-476,206,-420,107,-501,150,-481],[107,-501,105,-508,132,-516,141,-494],[105,-508,105,-514,107,-517,120,-522],[120,-522,127,-521,132,-516,105,-508],[202,-522,206,-420,200,-506],[200,-506,206,-420,195,-496],[150,-481,107,-501,141,-494],[149,-494,148,-512,161,-504,172,-495],[206,-420,189,-491,195,-496],[150,-524,161,-504,148,-512],[189,-491,206,-420,155,-476,182,-490],[214,-498,206,-486,202,-522],[228,-502,214,-498,202,-522,211,-536],[228,-502,211,-536,221,-544,234,-548],[243,-499,234,-548,250,-550,289,-521],[292,-503,243,-499,289,-521],[243,-499,228,-502,234,-548],[248,-475,251,-488,295,-496,301,-491],[325,-457,236,-467,248,-475,301,-491],[301,-491,308,-490,325,-457],[318,-493,322,-496,337,-485,325,-457],[318,-493,325,-457,308,-490],[376,-427,335,-461,353,-473,401,-436],[367,-422,325,-457,335,-461,376,-427],[325,-457,367,-422,206,-420,236,-467],[206,-420,220,-466,236,-467],[202,-522,206,-486,206,-420],[206,-486,209,-474,206,-420],[259,-354,328,-266,297,-261,255,-258],[-168,-782,-147,-756,-158,-763,-164,-770]]],["#f4f4f4",[[-328,-593,-297,-574,-308,-562,-341,-579],[-140,-539,-146,-553,-113,-557,-106,-540],[-249,-463,-254,-498,-240,-498,-235,-464],[-321,-488,-322,-468,-341,-482,-323,-496],[279,-594,259,-597,273,-625,294,-623],[132,-516,150,-524,148,-512,141,-494],[214,-498,220,-466,209,-474,206,-486],[337,-485,353,-473,335,-461,325,-457],[200,-586,152,-585,162,-594,176,-604],[176,-604,198,-615,200,-586],[-323,-496,-341,-482,-350,-494,-324,-502],[-324,-502,-350,-494,-357,-508,-324,-510],[-324,-510,-357,-508,-359,-516,-322,-519],[-322,-519,-359,-516,-358,-527,-354,-537],[-354,-537,-341,-561,-320,-534,-322,-519],[-343,-567,-345,-569,-341,-579,-308,-562],[-341,-561,-343,-567,-308,-562,-315,-548],[-320,-534,-341,-561,-315,-548],[-297,-574,-328,-593,-313,-606,-283,-584],[-283,-584,-313,-606,-294,-616,-267,-591],[-267,-591,-294,-616,-272,-622,-249,-596],[-249,-596,-272,-622,-249,-625,-230,-598],[-230,-598,-249,-625,-226,-626,-211,-596],[-211,-596,-226,-626,-204,-624,-197,-622],[-200,-594,-211,-596,-197,-622],[-133,-480,-146,-470,-137,-489,-129,-485],[-137,-489,-135,-499,-122,-496,-129,-485],[-106,-540,-103,-521,-114,-517,-136,-524],[-134,-510,-114,-517,-122,-496,-135,-499],[-140,-539,-106,-540,-136,-524],[-155,-566,-134,-585,-123,-573,-146,-553],[-146,-553,-123,-573,-113,-557],[-180,-586,-134,-585,-167,-576],[-167,-576,-134,-585,-155,-566],[-134,-510,-135,-517,-114,-517],[-135,-517,-136,-524,-114,-517],[-228,-492,-222,-482,-225,-471,-235,-464],[-235,-464,-240,-498,-228,-492],[-254,-498,-249,-463,-261,-469,-264,-490],[-261,-469,-267,-480,-264,-490],[-321,-488,-309,-461,-315,-463,-322,-468],[356,-475,353,-473,337,-485,341,-497],[380,-516,342,-507,340,-518,379,-523],[340,-518,338,-533,374,-539,379,-523],[341,-497,342,-507,369,-488,356,-475],[342,-507,380,-516,377,-502,369,-488],[364,-556,374,-539,338,-533,332,-549],[359,-584,368,-570,363,-563,323,-563],[363,-563,364,-556,332,-549,323,-563],[346,-597,359,-584,323,-563,311,-575],[296,-586,313,-617,331,-608,311,-575],[311,-575,331,-608,346,-597],[294,-623,313,-617,296,-586,279,-594],[230,-624,251,-625,238,-597,218,-593],[251,-625,273,-625,259,-597,238,-597],[218,-593,198,-615,210,-620,230,-624],[218,-593,200,-586,198,-615],[152,-585,200,-586,185,-578],[152,-585,185,-578,172,-567],[161,-555,137,-569,152,-585,172,-567],[153,-540,122,-538,128,-554,161,-555],[128,-554,137,-569,161,-555],[127,-521,120,-522,122,-538,150,-524],[149,-494,150,-481,141,-494,148,-512],[127,-521,150,-524,132,-516],[155,-476,150,-481,149,-494],[122,-538,153,-540,150,-524],[220,-466,214,-498,228,-502,236,-467],[236,-467,228,-502,243,-499,248,-475],[248,-475,243,-499,251,-488],[-200,-594,-197,-622,-184,-618,-167,-610],[-167,-610,-150,-599,-180,-586,-200,-594],[-180,-586,-150,-599,-134,-585]]],["#5f3109",[[332,-549,289,-521,283,-536,323,-563],[200,-586,221,-544,211,-536],[-211,-596,-200,-594,-200,-586,-230,-598],[-167,-576,-193,-537,-202,-544,-180,-586],[-264,-535,-311,-505,-254,-543],[318,-493,295,-496,292,-503,322,-496],[250,-550,200,-586,218,-593,238,-597],[250,-550,238,-597,259,-597,261,-548],[261,-548,259,-597,279,-594,296,-586],[273,-543,296,-586,311,-575,283,-536],[311,-575,323,-563,283,-536],[289,-521,332,-549,338,-533,335,-514],[338,-533,340,-518,335,-514],[335,-514,322,-496,289,-521],[261,-548,296,-586,273,-543],[250,-550,234,-548,200,-586],[202,-522,200,-586,211,-536],[234,-548,221,-544,200,-586],[-267,-591,-200,-586,-311,-505,-283,-584],[-311,-505,-319,-517,-320,-534,-315,-548],[-320,-534,-319,-517,-322,-519],[-311,-505,-315,-548,-308,-562,-297,-574],[-311,-505,-297,-574,-283,-584],[-200,-586,-267,-591,-249,-596,-230,-598],[-180,-586,-202,-544,-200,-586],[-193,-537,-167,-576,-155,-566,-146,-553],[-187,-527,-193,-537,-146,-553,-140,-539],[-140,-539,-136,-524,-143,-512,-187,-527],[-135,-517,-143,-512,-136,-524],[-185,-508,-143,-512,-152,-499,-162,-492],[-182,-499,-162,-492,-166,-491,-175,-492],[-182,-499,-185,-508,-162,-492],[-185,-508,-187,-527,-143,-512],[-214,-549,-200,-586,-202,-544],[-228,-550,-200,-586,-214,-549],[-275,-500,-295,-492,-304,-496,-311,-505],[-275,-500,-282,-492,-290,-491,-295,-492],[-275,-500,-311,-505,-269,-525],[-228,-550,-242,-548,-200,-586],[-242,-548,-254,-543,-200,-586],[-269,-525,-311,-505,-264,-535],[-200,-586,-254,-543,-311,-505],[185,-578,200,-586,202,-522,172,-567],[161,-504,202,-522,200,-506,172,-495],[172,-495,200,-506,195,-496,182,-490],[195,-496,189,-491,182,-490],[202,-522,161,-504,150,-524,153,-540],[202,-522,153,-540,161,-555,172,-567],[289,-521,322,-496,292,-503],[295,-496,318,-493,308,-490,301,-491],[-200,-594,-180,-586,-200,-586]],1]]}};var h3=i=>{let t=parseInt(i.slice(1),16);return .3*(t>>16)+.59*(t>>8&255)+.11*(t&255)},u3=i=>i.map(t=>{let e=[];for(let n=0;n<t.length;n+=2)e.push([t[n]/100,t[n+1]/100]);return e}),jo=i=>{let t={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};for(let[e,n]of i)t.x0=Math.min(t.x0,e),t.x1=Math.max(t.x1,e),t.y0=Math.min(t.y0,n),t.y1=Math.max(t.y1,n);return t},Ku=(i,[t,e])=>Math.hypot(Math.max(i.x0-t,0,t-i.x1),Math.max(i.y0-e,0,e-i.y1)),$u=(i,t,e)=>t.some(n=>Ku(i,n)<=e);function Ju(i,t){let e=[],n=[];for(let s=0;s<i.length;s++){let r=i[Math.max(0,s-1)],a=i[Math.min(i.length-1,s+1)],o=a[0]-r[0],c=a[1]-r[1],l=Math.hypot(o,c)||1;o/=l,c/=l,e.push([i[s][0]-c*t[s]/2,i[s][1]+o*t[s]/2]),n.push([i[s][0]+c*t[s]/2,i[s][1]-o*t[s]/2])}return[...e,...n.reverse()]}var Lc=(i,t,e,n)=>[(1-n)*(1-n)*i[0]+2*n*(1-n)*t[0]+n*n*e[0],(1-n)*(1-n)*i[1]+2*n*(1-n)*t[1]+n*n*e[1]],Dc=new Map;function ju(i){if(Dc.has(i))return Dc.get(i);let e=(qs[i]||qs.happy).inks.map(([u,d,f])=>({hex:u,kind:f,loops:u3(d),lum:h3(u)})),n=e.filter(u=>u.kind!==1),s=n.reduce((u,d)=>d.lum>u.lum?d:u),r=n.reduce((u,d)=>d.lum<u.lum?d:u),a=[],o=[];for(let u of[-1,1]){let d=Tt=>Math.sign(Tt.reduce(($,lt)=>$+lt[0],0))===u,f=e.filter(Tt=>Tt.kind===1).flatMap(Tt=>Tt.loops).filter(d);if(!f.length)continue;let _=jo(f.flat()),S=s.loops.filter(Tt=>d(Tt)&&$u(_,Tt,1.1)),m=jo([...f,...S].flat()),p=r.loops.filter(d),T=p.map(Tt=>$u(m,Tt,.12));for(let Tt=!0;Tt;){Tt=!1;for(let $=0;$<p.length;$++)if(!T[$]){let lt=jo(p[$]);for(let nt=0;nt<p.length&&!T[$];nt++)T[nt]&&p[nt].some(ht=>Ku(lt,ht)<.015)&&p[$].some(ht=>p[nt].some(tt=>Math.hypot(tt[0]-ht[0],tt[1]-ht[1])<.015))&&(T[$]=Tt=!0)}}let R=p.filter((Tt,$)=>T[$]);a.push(...f,...S,...R);let E=m.y1-m.y0,C=m.x1-m.x0,M=.06+.08*E,g=u>0?m.x0:m.x1,b=u>0?m.x1:m.x0,N=[g+u*.06*C,m.y0+.5*E],L=[b-u*.02*C,m.y0+.52*E],U=[(N[0]+L[0])/2+u*.06*C,(N[1]+L[1])/2-.34*E],O=30,z=[],P=[];for(let Tt=0;Tt<=O;Tt++){let $=Tt/O;z.push(Lc(N,U,L,$)),P.push(M*(.3+.7*Math.sin(Math.min(1,$/.8)*Math.PI/2)))}let H=L[0]-U[0],V=L[1]-U[1],Y=Math.hypot(H,V),J=H/Y,q=V/Y,et=.2*C,ot=[L[0]+J*et-u*q*et*0,L[1]+q*et+et*.25],Ct=[L[0]+J*et*.55,L[1]+q*et*.55];for(let Tt=1;Tt<=10;Tt++)z.push(Lc(L,Ct,ot,Tt/10)),P.push(M*(1-Tt/10)+.008);o.push(Ju(z,P));for(let[Tt,$]of[[.7,.2],[.86,.24]]){let lt=Math.round(Tt*O),nt=z[lt-1],ht=z[lt+1],tt=z[lt],St=ht[1]-nt[1],It=-(ht[0]-nt[0]),_t=Math.hypot(St,It);St/=_t,It/=_t,u<0&&(St=-St,It=-It);let qt=Math.atan2(It,St)+u*.6,ne=$*E,Ht=[Math.cos(qt),Math.sin(qt)],Me=[tt[0]+Ht[0]*P[lt]*.3,tt[1]+Ht[1]*P[lt]*.3],we=[Me[0]+Ht[0]*ne,Me[1]+Ht[1]*ne],ke=[Me[0]+Ht[0]*ne*.5-u*Ht[1]*ne*.15,Me[1]+Ht[1]*ne*.5+u*Ht[0]*ne*.15],de=[],Te=[];for(let xe=0;xe<=8;xe++)de.push(Lc(Me,ke,we,xe/8)),Te.push(P[lt]*.75*(1-xe/8)+.006);o.push(Ju(de,Te))}}let c=[...a,...o].flat(),l=jo(c),h={box:{x0:l.x0-.15,x1:l.x1+.15,y0:l.y0-.15,y1:l.y1+.15},gone:a,lids:o,lid:r.hex};return Dc.set(i,h),h}var Ui={head:{cx:0,cz:1.15,y0:-10.6,y1:1.6,r:5.25,W:2048,H:1024},torso:{cx:0,cz:-.8,y0:-8.2,y1:12.5,r:3.6,W:1024,H:1024,handX:7.2,handY:-3.72},hips:{cx:0,cz:-.8,y0:0,y1:27,r:4.2,W:1024,H:1024,legX:2.25,legZ:-2.2,legR:1.9},skirt:{cx:0,cz:0,y0:0,y1:32.4,r:9,W:2048,H:1024}},Qu=i=>new Ot(i);function Ys(i,t,e){return"#"+Qu(i).lerp(Qu(t),e).getHexString()}var $t=(i,t)=>Ys(i,"#0b0716",t),_e=(i,t)=>Ys(i,"#ffffff",t);function ed(i){let t=i>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}function nd(i){let t=document.createElement("canvas");return t.width=i.W,t.height=i.H,t}var nl=(i,t)=>t.width===i.W?i:{...i,W:t.width,H:t.height};function pn(i,t,e=t.r){let n=t.W/(2*Math.PI*e),s=t.H/(t.y1-t.y0);return i.setTransform(n,0,0,-s,t.W/2,t.y1*s),{sx:n,sy:s,px:r=>t.W/2+r*n,py:r=>(t.y1-r)*s}}var Ln=(i,t,e,n,s)=>{i.save(),i.setTransform(1,0,0,1,0,0),i.fillStyle=s;let r=t.H/(t.y1-t.y0);i.fillRect(0,(t.y1-n)*r,t.W,(n-e)*r),i.restore()},el=(i,t,e)=>{let n=i.H/(i.y1-i.y0);return[0,Math.round((i.y1-e)*n),i.W,Math.round((e-t)*n)]};function id(i,[t,e,n,s],r,a=3,o=7){let c=ed(a);i.save(),i.setTransform(1,0,0,1,0,0),i.beginPath(),i.rect(t,e,n,s),i.clip(),i.fillStyle=$t(r,.08),i.fillRect(t,e,n,s);let l=_e(r,.17),h=r,u=$t(r,.22);for(let d=0,f=e;f<e+s;d++,f+=o)for(let _=0,S=t;S<t+n;_++,S+=o){let m=(_+d)%2===0,p=c();i.globalAlpha=.45+p*.3,i.fillStyle=p<.5?h:p<.88?l:u,m?i.fillRect(S+.5,f+o*.22,o-1,o*.56):i.fillRect(S+o*.22,f+.5,o*.56,o-1)}for(let d=0,f=n*s/900;d<f;d++)i.globalAlpha=.2+c()*.2,i.fillStyle=c()<.5?Ys(r,"#f4c6ea",.5):c()<.5?"#2a1838":Ys(r,"#b8d4ff",.4),i.fillRect(t+c()*n,e+c()*s,2.5,2.5);i.globalAlpha=1,i.restore()}function d3(i,[t,e,n,s],r,a,o=120){i.save(),i.setTransform(1,0,0,1,0,0),i.beginPath(),i.rect(t,e,n,s),i.clip(),i.fillStyle=r,i.fillRect(t,e,n,s);for(let[c,l,h,u]of a){i.globalAlpha=u,i.fillStyle=h;for(let d=t+c;d<t+n+o;d+=o)i.fillRect(d,e,l,s);for(let d=e+c;d<e+s+o;d+=o)i.fillRect(t,d,n,l)}i.globalAlpha=.08,i.strokeStyle="#fff",i.lineWidth=1;for(let c=-s;c<n;c+=5)i.beginPath(),i.moveTo(t+c,e+s),i.lineTo(t+c+s,e),i.stroke();i.restore()}function f3(i,[t,e,n,s],r,a=26){i.save(),i.setTransform(1,0,0,1,0,0),i.fillStyle=r,i.fillRect(t,e,n,s);let o=n/a;for(let c=0;c<a;c++){let l=i.createLinearGradient(t+c*o,0,t+(c+1)*o,0);l.addColorStop(0,$t(r,.28)),l.addColorStop(.5,_e(r,.1)),l.addColorStop(1,$t(r,.28)),i.fillStyle=l,i.globalAlpha=.55,i.fillRect(t+c*o,e,o,s)}i.restore()}function Ni(i,t,[e,n,s,r],a,o,c){let l=ed(c);for(let h=0;h<o;h++)a(e+l()*(n-e),s+l()*(r-s),l)}function Dn(i,t,e,n,s,r){i.save(),i.translate(t,e),i.strokeStyle=s,i.lineWidth=r,i.lineCap="round";for(let a=0;a<6;a++)i.rotate(Math.PI/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,n),i.moveTo(0,n*.55),i.lineTo(n*.28,n*.8),i.moveTo(0,n*.55),i.lineTo(-n*.28,n*.8),i.stroke();i.restore()}function sd(i,t,e,n,s="#b22222"){i.save(),i.translate(t,e),i.fillStyle="#2f6b2a";for(let r of[-1,1])i.beginPath(),i.ellipse(r*n*.95,-n*.55,n*.62,n*.3,r*-.5,0,7),i.fill();i.fillStyle=$t(s,.25),i.beginPath(),i.arc(0,0,n,0,7),i.fill(),i.fillStyle=s;for(let r=0;r<5;r++){let a=r*1.2566;i.beginPath(),i.arc(Math.cos(a)*n*.38,Math.sin(a)*n*.38,n*.55,0,7),i.fill()}i.strokeStyle=$t(s,.45),i.lineWidth=n*.12,i.lineCap="round",i.beginPath(),i.arc(0,0,n*.52,.3,4.6),i.stroke(),i.beginPath(),i.arc(n*.06,n*.04,n*.25,2.2,7.2),i.stroke(),i.fillStyle=_e(s,.35),i.beginPath(),i.arc(-n*.3,n*.35,n*.14,0,7),i.fill(),i.restore()}function il(i,t,e,n,s,r=0){i.save(),i.translate(t,e),i.rotate(r),i.fillStyle=s,i.beginPath();for(let a=0;a<10;a++){let o=a*Math.PI/5,c=a%2?n*.45:n;i.lineTo(Math.sin(o)*c,Math.cos(o)*c)}i.closePath(),i.fill(),i.restore()}var td=i=>{let t=parseInt(i.slice(1),16);return .3*(t>>16)+.59*(t>>8&255)+.11*(t&255)},Nc=new Map,p3=i=>(Nc.has(i)||Nc.set(i,[...(qs[i]||qs.happy).inks].sort((t,e)=>(e[2]===2)-(t[2]===2)||td(e[0])-td(t[0]))),Nc.get(i)),Uc=new Map,rd=new Ki(new Uint8Array(4),1,1);rd.needsUpdate=!0;function ad(i){if(Uc.has(i))return Uc.get(i);let t=Ui.head,e=ju(i),n=e.box,s=72,r=document.createElement("canvas");r.width=Math.ceil((n.x1-n.x0)*s),r.height=Math.ceil((n.y1-n.y0)*s);let a=r.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,r.width,r.height),a.setTransform(s,0,0,-s,-n.x0*s,n.y1*s),a.globalCompositeOperation="lighter",a.lineJoin="round";let o=d=>{a.beginPath(),a.moveTo(d[0][0],d[0][1]);for(let f=1;f<d.length;f++)a.lineTo(d[f][0],d[f][1]);a.closePath()};a.fillStyle=a.strokeStyle="#ff0000",a.lineWidth=.12;for(let d of e.gone)o(d),a.fill(),a.stroke();a.fillStyle="#00ff00";for(let d of e.lids)o(d),a.fill();let c=new jn(r);c.anisotropy=4;let l=2*Math.PI*t.r,h=t.y1-t.y0,u={tex:c,box:new ue(n.x0/l+.5,(n.y0-t.y0)/h,(n.x1-n.x0)/l,(n.y1-n.y0)/h),lid:new Ot(e.lid)};return Uc.set(i,u),u}function od(i,{skin:t,face:e="happy",eyes:n=null}){let s=nl(Ui.head,i),r=i.getContext("2d");r.setTransform(1,0,0,1,0,0),r.fillStyle=t,r.fillRect(0,0,s.W,s.H);let a=pn(r,s);r.lineJoin="round",r.lineWidth=1/a.sx;for(let[o,c,l]of p3(e)){r.beginPath();for(let h of c){r.moveTo(h[0]/100,h[1]/100);for(let u=2;u<h.length;u+=2)r.lineTo(h[u]/100,h[u+1]/100);r.closePath()}r.fillStyle=r.strokeStyle=l===1&&n?n:o,r.fill(),r.stroke()}}var ld=new Set(["icegown"]);function m3(i,t,e){Ln(i,t,7.15,t.y1,e)}function Fc(i,t){let e=nl(Ui.torso,i),n=i.getContext("2d"),s=pn(n,e),r=t.color,a=t.skin;n.setTransform(1,0,0,1,0,0);let o=[0,0,e.W,e.H],c=(l,h)=>{n.fillStyle=a,n.beginPath(),n.moveTo(-l,7.6),n.quadraticCurveTo(-l*.8,h,0,h),n.quadraticCurveTo(l*.8,h,l,7.6),n.closePath(),n.fill()};switch(t.kind){case"jacket":{id(n,o,r,11),pn(n,e),n.fillStyle=t.inner||"#1b1b1b",n.beginPath(),n.moveTo(-2.15,7.4),n.lineTo(2.15,7.4),n.lineTo(0,.9),n.closePath(),n.fill(),c(1.55,6.15);for(let l of[-1,1])n.fillStyle="rgba(40,10,60,.16)",n.beginPath(),n.moveTo(2.15*l,7.4),n.lineTo(3.05*l,6.9),n.lineTo(1.95*l,4.3),n.lineTo(2.55*l,3.9),n.lineTo(.08*l,.85),n.closePath(),n.fill(),n.strokeStyle=$t(r,.62),n.lineWidth=.16,n.stroke(),n.strokeStyle=$t(r,.45),n.lineWidth=.14,n.beginPath(),n.moveTo(2.6*l,-.7),n.lineTo(4.1*l,-.55),n.stroke();for(let l of[.35,-1.55])n.fillStyle=$t(r,.62),n.beginPath(),n.arc(.42,l,.3,0,7),n.fill(),n.fillStyle=_e(r,.2),n.beginPath(),n.arc(.37,l+.08,.1,0,7),n.fill();n.strokeStyle=$t(r,.5),n.lineWidth=.12,n.beginPath(),n.moveTo(.06,.85),n.lineTo(.06,-3.05),n.stroke(),Ln(n,e,-3.75,-3.05,$t(r,.25));break}case"blouse":{n.fillStyle=r,n.fillRect(...o),pn(n,e),n.strokeStyle="rgba(120,120,140,.28)",n.lineWidth=.1;for(let h of[-1,1])for(let u of[0,1,2])n.beginPath(),n.moveTo((2.6+u*.9)*h,4.6-u),n.quadraticCurveTo((3+u)*h,1.8,(2.4+u*.8)*h,-1.6),n.stroke();c(1.2,6.55);for(let h of[-1,1])n.fillStyle=_e(r,.2),n.beginPath(),n.moveTo(.15*h,6.55),n.lineTo(1.9*h,7.35),n.lineTo(1.35*h,4.85),n.closePath(),n.fill(),n.strokeStyle="rgba(90,90,110,.55)",n.lineWidth=.12,n.stroke();let l=t.accent||"#8e1f2f";for(let[h,u,d]of[[-.2,.2,3.6],[.22,-.16,3.1]]){n.save(),n.translate(h,5.55),n.rotate(u),n.fillStyle=l,n.beginPath(),n.moveTo(-.48,0),n.lineTo(.48,0),n.lineTo(.58,-d),n.lineTo(-.58,-d),n.closePath(),n.fill(),n.strokeStyle=$t(l,.4),n.lineWidth=.08,n.stroke(),n.strokeStyle=l,n.lineWidth=.07;for(let f=-.44;f<=.45;f+=.14)n.beginPath(),n.moveTo(f,-d),n.lineTo(f*1.05,-d-.38),n.stroke();n.restore()}n.fillStyle=l,n.beginPath(),n.ellipse(0,5.95,.62,.52,0,0,7),n.fill(),n.strokeStyle=$t(l,.45),n.lineWidth=.1,n.stroke(),n.strokeStyle=_e(l,.2),n.lineWidth=.07,n.beginPath(),n.moveTo(-.3,6.2),n.quadraticCurveTo(0,5.8,.3,6.15),n.stroke(),Ln(n,e,-3.75,-3.2,$t(r,.08)),t.bracelet&&(n.fillStyle="#b9bec5",n.fillRect(-12,-3.05,11.2,.42),n.fillStyle="#eef1f4",n.fillRect(-12,-2.8,11.2,.1));break}case"snow":{let l=n.createLinearGradient(0,0,0,e.H);l.addColorStop(0,_e(r,.45)),l.addColorStop(.55,r),l.addColorStop(1,$t(r,.18)),n.fillStyle=l,n.fillRect(...o),pn(n,e),n.fillStyle=a,n.beginPath(),n.moveTo(-3.4,7.6),n.lineTo(-3.1,5.2),n.quadraticCurveTo(-1.6,3.4,0,4.6),n.quadraticCurveTo(1.6,3.4,3.1,5.2),n.lineTo(3.4,7.6),n.closePath(),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=.22,n.beginPath(),n.moveTo(-3.1,5.2),n.quadraticCurveTo(-1.6,3.4,0,4.6),n.quadraticCurveTo(1.6,3.4,3.1,5.2),n.stroke(),Dn(n,0,2.1,.9,"#ffffff",.16),Ni(n,e,[-12,12,-8,3.5],(h,u,d)=>{Math.abs(h)<1.2&&u>1||Dn(n,h,u,.25+d()*.3,"rgba(255,255,255,.85)",.07)},46,5),Ni(n,e,[-12,12,-8,5],(h,u)=>{n.fillStyle="#fff",n.beginPath(),n.arc(h,u,.07,0,7),n.fill()},120,6);break}case"icegown":{let l=Ys(a,"#bfe0f4",.45),h=Ys(r,"#ffffff",.2),u=_=>Ni(n,e,[-12,12,-8,7],(S,m,p)=>{n.fillStyle=`rgba(255,255,255,${.45+p()*.5})`,n.beginPath(),n.arc(S,m,.05+p()*.07,0,7),n.fill()},_,31);if(t.arms){n.fillStyle=h,n.fillRect(...o),pn(n,e),u(240),Ln(n,e,-3.75,-3.3,_e(r,.5));break}n.fillStyle=$t(r,.1),n.fillRect(...o),pn(n,e),u(120),n.fillStyle=r,n.fillRect(-3.6,-2.6,7.2,2.4),n.fillStyle=h,n.fillRect(-12,4.6,8.7,3.2),n.fillRect(3.3,4.6,8.7,3.2),n.fillStyle=l,n.fillRect(-3,4,6,3.7);let d=()=>{n.beginPath(),n.moveTo(-3.35,5.25),n.quadraticCurveTo(-1.7,5.75,-.05,4.4),n.quadraticCurveTo(1.7,5.75,3.35,5.25),n.lineTo(3.35,-.3),n.lineTo(0,-1.25),n.lineTo(-3.35,-.3),n.closePath()},f=n.createLinearGradient(0,5.5,0,-1.3);f.addColorStop(0,_e(r,.08)),f.addColorStop(1,$t(r,.14)),n.fillStyle=f,d(),n.fill(),n.save(),d(),n.clip(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=.05;for(let _=-8;_<=8;_++)n.beginPath(),n.moveTo(_*.8-4,-1.5),n.lineTo(_*.8+4,6),n.stroke(),n.beginPath(),n.moveTo(_*.8+4,-1.5),n.lineTo(_*.8-4,6),n.stroke();for(let _=0;_<9;_++)for(let S=-6;S<=6;S++){let m=S*.8+_%2*.4,p=-1.2+_*.74;Math.hypot(m,p-2)<1.4||(n.fillStyle="rgba(255,255,255,.9)",n.beginPath(),n.moveTo(m,p-.2),n.lineTo(m+.13,p),n.lineTo(m,p+.2),n.lineTo(m-.13,p),n.closePath(),n.fill())}Dn(n,0,2,1.05,"#ffffff",.14),Dn(n,0,2,.45,"#ffffff",.08),n.restore(),n.strokeStyle=$t(r,.35),n.lineWidth=.1,d(),n.stroke(),n.strokeStyle="#ffffff",n.lineWidth=.13,n.beginPath(),n.moveTo(-3.35,5.25),n.quadraticCurveTo(-1.7,5.75,-.05,4.4),n.quadraticCurveTo(1.7,5.75,3.35,5.25),n.stroke();break}case"golden":{let l=t.accent||"#f5d36c";n.fillStyle=l,n.fillRect(...o),pn(n,e),n.strokeStyle=$t(l,.12),n.lineWidth=.08;for(let h of[-1,1])for(let u of[-1.2,-2.4])n.beginPath(),n.moveTo(h*4.4,u),n.quadraticCurveTo(h*5.65,u-.25,h*6.9,u),n.stroke();n.fillStyle=a,n.fillRect(-4.3,5,8.6,3),n.fillRect(-12,6.1,24,2);for(let h of[-1,1])n.fillStyle=_e(r,.12),n.beginPath(),n.moveTo(h*1.2,5.25),n.quadraticCurveTo(h*3.6,5.85,h*6.9,5.6),n.lineTo(h*7,4.2),n.quadraticCurveTo(h*3.8,4.4,h*1.1,4.1),n.closePath(),n.fill(),n.strokeStyle=$t(r,.28),n.lineWidth=.09,n.stroke(),n.strokeStyle=$t(r,.18),n.lineWidth=.07,n.beginPath(),n.moveTo(h*2.2,4.9),n.quadraticCurveTo(h*4.2,5.1,h*6.4,4.95),n.stroke();n.fillStyle=r,n.beginPath(),n.moveTo(-3.4,4.6),n.quadraticCurveTo(0,4,3.4,4.6),n.lineTo(3.4,-.2),n.lineTo(0,-1.2),n.lineTo(-3.4,-.2),n.closePath(),n.fill(),n.strokeStyle=$t(r,.22),n.lineWidth=.08;for(let h of[-1.5,1.5])n.beginPath(),n.moveTo(h,4.3),n.quadraticCurveTo(h*.8,1.8,h*.5,-.7),n.stroke();n.strokeStyle=_e(r,.35),n.lineWidth=.1,n.globalAlpha=.7,n.beginPath(),n.moveTo(-2.4,3.6),n.quadraticCurveTo(-2.6,1.6,-2,.1),n.stroke(),n.globalAlpha=1,sd(n,0,4.25,.62);break}case"stars":{let l=n.createLinearGradient(0,0,0,e.H);l.addColorStop(0,_e(r,.12)),l.addColorStop(1,$t(r,.3)),n.fillStyle=l,n.fillRect(...o),pn(n,e),c(1.4,6),n.strokeStyle=t.accent||"#ffc93f",n.lineWidth=.2,n.beginPath(),n.moveTo(-1.4,7.6),n.quadraticCurveTo(-1.12,6,0,6),n.quadraticCurveTo(1.12,6,1.4,7.6),n.stroke(),n.fillStyle=t.accent||"#ffc93f",n.beginPath(),n.arc(-.2,2.6,1.15,0,7),n.fill(),n.fillStyle=l,n.beginPath(),n.arc(.25,2.85,.98,0,7),n.fill(),Ni(n,e,[-12,12,-8,5.2],(h,u,d)=>{Math.hypot(h,u-2.6)<1.6||il(n,h,u,.18+d()*.25,d()<.7?t.accent||"#ffc93f":"#fff4c8",d()*3)},40,4),Ln(n,e,-3.75,-3.1,t.accent||"#ffc93f");break}case"stripes":{n.fillStyle=_e(r,.9),n.fillRect(...o);let[,l,,h]=el(e,-8.2,7.2);for(let u=l;u<l+h;u+=34)n.fillStyle=r,n.fillRect(0,u,e.W,17);pn(n,e),c(1.3,6.3),n.strokeStyle=r,n.lineWidth=.3,n.beginPath(),n.moveTo(-1.3,7.6),n.quadraticCurveTo(-1.04,6.3,0,6.3),n.quadraticCurveTo(1.04,6.3,1.3,7.6),n.stroke(),n.fillStyle=t.accent||"#e8456b",n.beginPath(),n.moveTo(0,1.2),n.bezierCurveTo(-1.9,2.4,-1.1,4.1,0,3.2),n.bezierCurveTo(1.1,4.1,1.9,2.4,0,1.2),n.fill();break}case"hoodie":{n.fillStyle=r,n.fillRect(...o),pn(n,e),c(1.25,6.4),n.strokeStyle=$t(r,.25),n.lineWidth=.35,n.beginPath(),n.moveTo(-1.25,7.6),n.quadraticCurveTo(-1,6.4,0,6.4),n.quadraticCurveTo(1,6.4,1.25,7.6),n.stroke(),Dn(n,0,2.3,1.5,t.accent||"#ffffff",.3),n.strokeStyle=$t(r,.2),n.lineWidth=.14;for(let l of[-1.3,-1.7])n.beginPath(),n.moveTo(-12,l),n.lineTo(12,l),n.stroke();Ln(n,e,-3.75,-3,$t(r,.2));break}}m3(n,e,a)}function cd(i,t,e){let n=nl(Ui.hips,i),s=i.getContext("2d");s.setTransform(1,0,0,1,0,0);let r=t.color,a=el(n,e-.05,n.y1),o=el(n,0,e);switch(t.kind){case"tweed":id(s,a,r,21);break;case"plaid":d3(s,a,r,[[0,30,$t(r,.45),.55],[44,8,"#e9c46a",.5],[80,4,"#111",.45]],110);break;case"snow":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,r),u.addColorStop(1,_e(r,.55)),s.fillStyle=u,s.fillRect(...a);break}case"stars":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,$t(r,.25)),u.addColorStop(1,r),s.fillStyle=u,s.fillRect(...a);break}case"ice":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,$t(r,.1)),u.addColorStop(.55,r),u.addColorStop(1,_e(r,.16)),s.fillStyle=u,s.fillRect(...a);break}default:s.fillStyle=r,s.fillRect(...a)}let c={...n,r:n.legR};t.legs==="ribbed"?f3(s,o,t.legsC,30):(s.fillStyle=t.legsC,s.fillRect(...o));let l=el(n,0,t.shoeTop);s.fillStyle=t.shoes,s.fillRect(...l);let h=s.createLinearGradient(0,l[1],0,l[1]+l[3]);if(h.addColorStop(0,"rgba(255,255,255,.14)"),h.addColorStop(.3,"rgba(255,255,255,0)"),s.fillStyle=h,s.fillRect(...l),Ln(s,n,0,.55,$t(t.shoes,.45)),pn(s,c),t.boots){Ln(s,n,t.shoeTop-.45,t.shoeTop,_e(t.shoes,.18)),s.strokeStyle=_e(t.shoes,.55),s.lineWidth=.13,s.lineCap="round";for(let u=t.shoeTop-.8;u>3.6;u-=.62)s.beginPath(),s.moveTo(-.55,u),s.lineTo(.55,u-.45),s.moveTo(.55,u),s.lineTo(-.55,u-.45),s.stroke();s.fillStyle=_e(t.shoes,.65);for(let u=t.shoeTop-.8;u>3.6;u-=.62)for(let d of[-1,1])s.beginPath(),s.arc(.62*d,u,.1,0,7),s.fill()}else if(t.bow){s.fillStyle=t.bow;for(let u of[-1,1])s.beginPath(),s.ellipse(.35*u,3.25,.4,.25,0,0,7),s.fill();s.beginPath(),s.arc(0,3.25,.18,0,7),s.fill()}if(pn(s,n),t.kind==="tweed"&&t.panel&&(s.strokeStyle=$t(r,.45),s.lineWidth=.14,s.beginPath(),s.moveTo(-4.3,21.1),s.lineTo(4.3,21.1),s.moveTo(-1.05,21.1),s.lineTo(-1.05,e),s.moveTo(1.05,21.1),s.lineTo(1.05,e),s.stroke(),s.setLineDash([.2,.18]),s.strokeStyle=_e(r,.4),s.lineWidth=.07,s.beginPath(),s.moveTo(-4.3,21.35),s.lineTo(4.3,21.35),s.moveTo(-.8,21.1),s.lineTo(-.8,e+.1),s.moveTo(.8,21.1),s.lineTo(.8,e+.1),s.stroke(),s.setLineDash([])),t.kind==="snow"&&Ni(s,n,[-14,14,e,e+3.5],(u,d,f)=>Dn(s,u,d,.3+f()*.35,"#ffffff",.08),30,8),t.kind==="ice"){let u=()=>{s.beginPath(),s.moveTo(-1.1,23.4),s.quadraticCurveTo(-1.6,14,-2.8,e),s.lineTo(2.8,e),s.quadraticCurveTo(1.6,14,1.1,23.4),s.closePath()};s.fillStyle=_e(r,.22),u(),s.fill(),s.strokeStyle=$t(r,.3),s.lineWidth=.1,u(),s.stroke(),Ni(s,n,[-14,14,e,20],(d,f,_)=>{_()>1.15-(20-f)/14||Dn(s,d,f,.3+_()*.6*(1-(f-e)/16),"#ffffff",.085)},80,9),Ni(s,n,[-14,14,e,24],(d,f,_)=>{s.fillStyle=`rgba(255,255,255,${.5+_()*.5})`,s.beginPath(),s.arc(d,f,.05+_()*.05,0,7),s.fill()},180,10),Ln(s,n,23.4,n.y1,$t(r,.12))}t.kind==="stars"&&Ni(s,n,[-14,14,e,22],(u,d,f)=>il(s,u,d,.2+f()*.25,f()<.75?"#ffc93f":"#fff4c8",f()*3),34,12),t.belt&&(Ln(s,n,22.2,n.y1,t.belt),t.buckle&&(pn(s,n),s.strokeStyle="#d9dde2",s.lineWidth=.2,s.strokeRect(-.62,22.35,1.24,.95),s.strokeStyle="#8b9096",s.lineWidth=.1,s.beginPath(),s.moveTo(-.1,22.8),s.lineTo(.5,22.8),s.stroke()))}function hd(i,t){let e=nl(Ui.skirt,i),n=i.getContext("2d"),s=t.color;n.setTransform(1,0,0,1,0,0);let r=n.createLinearGradient(0,0,0,e.H);r.addColorStop(0,_e(s,.08)),r.addColorStop(.75,s),r.addColorStop(1,$t(s,.06)),n.fillStyle=r,n.fillRect(0,0,e.W,e.H),pn(n,e);let a=2*Math.PI*e.r,o=8,c=a/o,l=t.accent||_e(s,.25),h=$t(s,.32);for(let u=0;u<o*2;u++){let d=-a/2+(u+.5)*c/2;n.fillStyle=u%2?"rgba(255,255,255,.08)":"rgba(120,70,0,.07)",n.beginPath(),n.moveTo(d-.15,28),n.lineTo(d+.15,28),n.lineTo(d+c*.22,0),n.lineTo(d-c*.22,0),n.closePath(),n.fill()}for(let u=0;u<=o;u++){let d=-a/2+u*c,f=d+c,_=19.2,S=13.2;n.fillStyle=l,n.beginPath(),n.moveTo(d,_),n.quadraticCurveTo((d+f)/2,_-1,f,_),n.lineTo(f,_-1.2),n.quadraticCurveTo((d+f)/2,S-2.2,d,_-1.2),n.closePath(),n.fill(),n.strokeStyle=h,n.lineWidth=.14,n.beginPath(),n.moveTo(f,_-1.2),n.quadraticCurveTo((d+f)/2,S-2.2,d,_-1.2),n.stroke(),n.strokeStyle=$t(s,.2),n.lineWidth=.08;for(let p of[.35,.65])n.beginPath(),n.moveTo(d+.4,_-.6-p),n.quadraticCurveTo((d+f)/2,S-1.4+p*2.2,f-.4,_-.6-p),n.stroke();n.strokeStyle=_e(s,.45),n.lineWidth=.1,n.globalAlpha=.7,n.beginPath(),n.moveTo(d+.7,_-.45),n.quadraticCurveTo((d+f)/2,_-1.3,f-.7,_-.45),n.stroke(),n.globalAlpha=1,sd(n,d,_-.9,.62);let m=(d+f)/2;n.strokeStyle=$t(s,.2),n.lineWidth=.16,n.lineCap="round";for(let p of[-1,1])n.beginPath(),n.moveTo(m,1.6),n.bezierCurveTo(m+p*.9,3.6,m+p*2.4,3.4,m+p*2.2,2.2),n.bezierCurveTo(m+p*2,1.3,m+p*1.2,1.6,m+p*1.4,2.3),n.stroke();n.beginPath(),n.moveTo(m,1.4),n.lineTo(m,4.4),n.stroke(),n.beginPath(),n.arc(m,4.75,.32,0,7),n.stroke()}Ln(n,e,0,.7,$t(s,.15)),Ln(n,e,26.2,e.y1,s)}var Qo=["#include <common>",`#include <common>
attribute float ao; varying float vAO;`,"#include <begin_vertex>",`#include <begin_vertex>
vAO = ao;`],tl=["#include <common>",`#include <common>
varying float vAO;`,"#include <aomap_fragment>",`#include <aomap_fragment>
{ float o = mix(1., smoothstep(0., .95, vAO), .9);
  reflectedLight.indirectDiffuse *= o; reflectedLight.indirectSpecular *= o * o;
  reflectedLight.directDiffuse *= mix(.55, 1., o); reflectedLight.directSpecular *= o;
  #ifdef USE_CLEARCOAT
  clearcoatSpecularIndirect *= o * o; clearcoatSpecularDirect *= o;
  #endif
}`];function ud(i){i.vertexShader=i.vertexShader.replace(Qo[0],Qo[1]).replace(Qo[2],Qo[3]),i.fragmentShader=i.fragmentShader.replace(tl[0],tl[1]).replace(tl[2],tl[3])}function dd(i){return $r(new dn({color:i,roughness:.52,specularIntensity:.8,ior:1.53}))}function fd(i,t=.4){return new dn({color:i,roughness:t,clearcoat:.85,clearcoatRoughness:.08,ior:1.53})}function $r(i){return i.onBeforeCompile=ud,i.customProgramCacheKey=()=>"ao",i}function pd(i,t,{hands:e=!1,legs:n=null,rough:s=.45,skin:r=!1}={}){let a=new dn(r?{color:"#ffffff",roughness:.24,ior:1.53}:{color:"#ffffff",roughness:s,clearcoat:.42,clearcoatRoughness:.22,ior:1.53}),o={tPrint:{value:t},uWrap:{value:new ue(i.cx,i.cz,i.y0,i.y1)},uLegs:{value:new ue(n?n.hem:-99,i.legX||0,i.legZ||0,n?1:0)},uHand:{value:new ue(i.handX||99,i.handY||-99,e?1:0,0)},uSkin:{value:new Ot("#d6a284")},uBlink:{value:new ue},tShut:{value:rd},uShutBox:{value:new ue},uLid:{value:new Ot}};return a.userData.u=o,a.onBeforeCompile=c=>{Object.assign(c.uniforms,o),ud(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOP = position;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tPrint, tShut; uniform vec4 uWrap, uLegs, uHand, uBlink, uShutBox; uniform vec3 uSkin, uLid; varying vec3 vOP;`).replace("#include <map_fragment>",`{
  vec3 p = vOP; vec2 c = uWrap.xy;
  if (uLegs.w > .5 && p.y < uLegs.x) c = vec2(sign(p.x) * uLegs.y, uLegs.z);
  vec2 uv = vec2(atan(p.x - c.x, p.z - c.y) * .15915494 + .5, (p.y - uWrap.z) / (uWrap.w - uWrap.z));
  vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x + .5); dy.x -= floor(dy.x + .5);
  diffuseColor.rgb *= textureGrad(tPrint, uv, dx, dy).rgb;
  if (uHand.z > .5 && abs(p.x) > uHand.x && p.y < uHand.y) diffuseColor.rgb = uSkin;
  if (uBlink.x > .5 && uShutBox.z > 0.) {   // eyes shut for a moment: the open eyes go, and a shut lid is drawn
    vec2 sb = (uv - uShutBox.xy) / uShutBox.zw;
    if (sb.x > 0. && sb.x < 1. && sb.y > 0. && sb.y < 1.) {
      vec2 m = textureGrad(tShut, sb, dx / uShutBox.zw, dy / uShutBox.zw).rg;
      // the edge of what goes is pushed out by as much as the print is blurred where it is seen small
      diffuseColor.rgb = mix(mix(diffuseColor.rgb, uSkin, smoothstep(.04, .4, m.r)), uLid, m.g);
    }
  }
}`)},a.customProgramCacheKey=()=>"print",a}function Oc(i){let t=new jn(i);return t.colorSpace=We,t.anisotropy=8,t.wrapS=ws,t.generateMipmaps=!0,t.minFilter=Hn,t}var Bc=["#f3d2bd","#e8b996","#d6a284","#d19c7c","#a8724f","#7a4b31"],zc=["#2c211d","#3d2314","#5e1a33","#f0e7c6","#e8d29b","#b5582c","#141018","#8f6a3f","#b7a6e8","#f2f4ff"],Zs=["#784b8e","#c0262f","#3d5fd9","#12917f","#e97b27","#ffffff","#1b1b1b","#f29bb8","#6cbde6","#2c201a","#244c32","#ffc93f"],$s={updo:{part:"hairTopBun",label:"\u05E4\u05E7\u05E2\u05EA \u05D5\u05E4\u05D5\u05E0\u05D9"},swept:{part:"hairBraidR",label:"\u05E6\u05DE\u05D4 \u05DE\u05D4\u05E6\u05D3"},icy:{part:"hairIceBraid",label:"\u05E6\u05DE\u05D4 \u05E2\u05DC \u05D4\u05DB\u05EA\u05E3"},rose:{part:"hairBelle",label:"\u05EA\u05DC\u05EA\u05DC\u05D9\u05DD \u05D5\u05E4\u05E7\u05E2\u05EA"},half:{part:"hairHalf",label:"\u05D2\u05DC\u05D9 \u05D7\u05E6\u05D9 \u05D0\u05E1\u05D5\u05E3"},braid:{part:"hairClip",label:"\u05D2\u05DC\u05D9 \u05E2\u05DD \u05E1\u05D9\u05DB\u05D4"},bun:{part:"hairBigBun",label:"\u05E4\u05E7\u05E2\u05EA \u05D2\u05D1\u05D5\u05D4\u05D4"},curls:{part:"hairCurls",label:"\u05D2\u05DC\u05D9 \u05E2\u05DD \u05E4\u05D5\u05E0\u05D9"},wavy:{part:"hairWavy",label:"\u05D2\u05DC\u05D9"},braids:{part:"hairBraid",label:"\u05E6\u05DE\u05D5\u05EA"},side:{part:"hairSide",label:"\u05E4\u05D5\u05E0\u05D9"},pony:{part:"hairPony",label:"\u05E7\u05D5\u05E7\u05D5"},straight:{part:"hairStraight",label:"\u05D7\u05DC\u05E7"},bob:{part:"hairBob",label:"\u05E7\u05E6\u05E8"},knot:{part:"hairKnot",label:"\u05E7\u05E9\u05E8"}},sl={bright:{label:"\u05E2\u05D9\u05E0\u05D9 \u05EA\u05DB\u05DC\u05EA"},happy:{label:"\u05E6\u05D5\u05D7\u05E7\u05EA"},grin:{label:"\u05D7\u05D9\u05D5\u05DA \u05D2\u05D3\u05D5\u05DC"},sweet:{label:"\u05DE\u05D7\u05D9\u05D9\u05DB\u05EA"},wink:{label:"\u05E0\u05DE\u05E9\u05D9\u05DD \u05E7\u05D8\u05E0\u05D9\u05DD"},freckles:{label:"\u05E0\u05DE\u05E9\u05D9\u05DD"},o:{label:"\u05E9\u05E4\u05EA\u05D9\u05D9\u05DD \u05D5\u05E8\u05D5\u05D3\u05D5\u05EA"},glasses:{label:"\u05DE\u05E9\u05E7\u05E4\u05D9\u05D9\u05DD"},shadow:{label:"\u05E6\u05DC\u05DC\u05D9\u05EA"},smirk:{label:"\u05D2\u05D1\u05D5\u05EA \u05E2\u05D1\u05D5\u05EA"}},kc=["#5f3109","#91501c","#543324","#58ab41","#62a7c7","#9dc3f7","#069d9f"],Fi={jacket:{body:"torsoWoman",label:"\u05D6\u05F3\u05E7\u05D8",color:"#7d4f96",inner:"#343641"},blouse:{body:"torsoGirl",label:"\u05D7\u05D5\u05DC\u05E6\u05D4 \u05D5\u05E6\u05E2\u05D9\u05E3",color:"#f7f5f0",accent:"#8e1f2f",bracelet:!0},icegown:{body:"torsoWoman",label:"\u05E9\u05DE\u05DC\u05EA \u05E7\u05E8\u05D7",color:"#5eb3e0"},golden:{body:"torsoWoman",label:"\u05E9\u05DE\u05DC\u05D4 \u05D6\u05D4\u05D5\u05D1\u05D4",color:"#f7c81e",accent:"#f5d36c"},snow:{body:"torsoGirl",label:"\u05E4\u05EA\u05D9\u05EA\u05D9 \u05E9\u05DC\u05D2",color:"#7cc4ef"},stars:{body:"torsoGirl",label:"\u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",color:"#3b2466",accent:"#ffc93f"},stripes:{body:"torsoGirl",label:"\u05E4\u05E1\u05D9\u05DD",color:"#3d5fd9",accent:"#e8456b"},hoodie:{body:"torsoGirl",label:"\u05E1\u05D5\u05D5\u05D3\u05E8",color:"#12917f",accent:"#ffffff"}},Oi={pencil:{part:"legsWrap",hem:11.25,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E6\u05E8\u05D4",kind:"tweed",panel:!0,color:"#7d4f96",legs:"plain",legsC:"#6e5550",shoes:"#0f0f0f",shoeTop:3.5},pleated:{part:"legsPleated",hem:14.25,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E7\u05E4\u05DC\u05D9\u05DD",kind:"plain",color:"#221a19",belt:"#16110f",buckle:!0,legs:"ribbed",legsC:"#1d4434",shoes:"#4d1a25",shoeTop:7.6,boots:!0},short:{part:"legsShort",hips:"hipsThin",hem:13.75,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E7\u05E6\u05E8\u05D4",kind:"plaid",color:"#c0262f",legs:"plain",legsC:"#f3d2bd",shoes:"#3d5fd9",shoeTop:3.6,bow:"#ffffff"},icegown:{part:"legsGown",hem:.9,label:"\u05E9\u05DE\u05DC\u05EA \u05E7\u05E8\u05D7 \u05D0\u05E8\u05D5\u05DB\u05D4",kind:"ice",color:"#5eb3e0",legs:"plain",legsC:"#a9d9f2",shoes:"#a9d9f2",shoeTop:.6},ballgown:{part:"legsAnkle",over:"skirtBall",hem:6.85,label:"\u05E9\u05DE\u05DC\u05EA \u05E0\u05E9\u05E3",kind:"plain",color:"#f7c81e",accent:"#f5d36c",legs:"plain",legsC:"#f3d2bd",shoes:"#f7c81e",shoeTop:4.2},long:{part:"legsAnkle",hem:6.85,label:"\u05E9\u05DE\u05DC\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4",kind:"snow",color:"#7cc4ef",legs:"plain",legsC:"#f3d2bd",shoes:"#dff3ff",shoeTop:4.2,bow:"#9fd8f5"},starry:{part:"legsAnkle",hem:6.85,label:"\u05E9\u05DE\u05DC\u05EA \u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",kind:"stars",color:"#3b2466",legs:"plain",legsC:"#1b1b1b",shoes:"#1b1b1b",shoeTop:4.2}},yi={none:{label:"\u05D1\u05DC\u05D9"},shawl:{label:"\u05E6\u05E2\u05D9\u05E3 \u05D0\u05D3\u05D5\u05DD",color:"#7c1828",kind:"wool",fringe:!0},cape:{label:"\u05D2\u05DC\u05D9\u05DE\u05D4",color:"#3b2466",kind:"stars"},snowcape:{label:"\u05D2\u05DC\u05D9\u05DE\u05EA \u05E9\u05DC\u05D2",color:"#bfe6ff",kind:"snow"},frost:{label:"\u05D2\u05DC\u05D9\u05DE\u05D4 \u05E9\u05E7\u05D5\u05E4\u05D4",color:"#7fc2ea",kind:"frost"}},os=[{id:"mom",label:"\u05D0\u05DE\u05D0 \u05D1\u05E1\u05D2\u05D5\u05DC",hair:"updo",hairC:"#2c211d",skin:"#d6a284",face:"grin",eyes:"#5f3109",top:"jacket",topC:"#7d4f96",bottom:"pencil",bottomC:"#7d4f96",cape:"none"},{id:"teen",label:"\u05E0\u05E2\u05E8\u05D4 \u05E2\u05DD \u05E6\u05DE\u05D4",hair:"swept",hairC:"#5e1a33",skin:"#d19c7c",face:"grin",eyes:"#5f3109",top:"blouse",topC:"#f7f5f0",bottom:"pleated",bottomC:"#221a19",cape:"shawl",capeC:"#7c1828"},{id:"ice",label:"\u05E0\u05E1\u05D9\u05DB\u05EA \u05D4\u05E7\u05E8\u05D7",hair:"icy",hairC:"#f0e7c6",skin:"#f2d3c0",face:"bright",eyes:"#62a7c7",top:"icegown",topC:"#5eb3e0",bottom:"icegown",bottomC:"#5eb3e0",cape:"frost",capeC:"#7fc2ea"},{id:"rose",label:"\u05E0\u05E1\u05D9\u05DB\u05D4 \u05D1\u05E9\u05DE\u05DC\u05D4 \u05D6\u05D4\u05D5\u05D1\u05D4",hair:"rose",hairC:"#3d2314",skin:"#d19c7c",face:"sweet",eyes:"#543324",top:"golden",topC:"#f7c81e",bottom:"ballgown",bottomC:"#f7c81e",cape:"none"},{id:"star",label:"\u05DE\u05DB\u05E9\u05E4\u05EA \u05D4\u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",hair:"side",hairC:"#b7a6e8",skin:"#e8b996",face:"wink",eyes:"#9dc3f7",top:"stars",topC:"#3b2466",bottom:"starry",bottomC:"#3b2466",cape:"cape",capeC:"#3b2466"}];var En={torso:25.3,head:25.3+18.36},g3={15:"#f4f2ec",0:"#1b1b1b",80:"#c9ccd1",9:"#a9d9f0",14:"#f2c318"},_3={};var gd={legs:"bottom",skirt:"bottom",hips:"bottom",torso:"top",armR:"top",armL:"top",cape:"cape",head:"head",hair:"hair"},Js={x:4.4,y:4.72,z:-1.48};function x3(i,t){let a=new Float32Array(4032),o=new k;for(let{geo:l,mat:h,skip:u}of i){let d=l.attributes.position;for(let f=0;f<d.count;f++){if(o.fromBufferAttribute(d,f).applyMatrix4(h),u&&u(o))continue;let _=Math.floor((o.y- -20)/28*56);if(_<0||_>=56)continue;let S=Math.atan2(o.x,-(o.z-t)),m=Math.hypot(o.x,o.z-t),p=(Math.round(S/(2*Math.PI)*72)%72+72)%72;m>a[_*72+p]&&(a[_*72+p]=m)}}let c=new Float32Array(4032);for(let l=0;l<56;l++)for(let h=0;h<72;h++){let u=0;for(let d=-1;d<=2;d++)for(let f=-4;f<=4;f++){let _=l+d;_<0||_>=56||(u=Math.max(u,a[_*72+(h+f+72)%72]))}c[l*72+h]=u}return{at(l,h){let u=re.clamp((h- -20)/28*56,0,54.999),d=(l/(2*Math.PI)*72%72+72)%72,f=Math.floor(u),_=Math.floor(d),S=u-f,m=d-_,p=(_+1)%72,T=Math.min(f+1,55);return re.lerp(re.lerp(c[f*72+_],c[f*72+p],m),re.lerp(c[T*72+_],c[T*72+p],m),S)}}}function md(i,t){let e=document.createElement("canvas");e.width=1024,e.height=1024;let n=e.getContext("2d");if(n.fillStyle=t,n.fillRect(0,0,1024,940),i==="wool"){for(let[r,a,o,c]of[[0,3,_e(t,.18),.3],[12,3,$t(t,.45),.45],[86,2,_e(t,.15),.22],[96,3,$t(t,.45),.4]]){n.globalAlpha=c,n.fillStyle=o;for(let l=r;l<1194;l+=170)n.fillRect(l,0,a,940),n.fillRect(0,l,1024,a)}n.globalAlpha=.06,n.strokeStyle="#fff";for(let r=-1024;r<1024;r+=5)n.beginPath(),n.moveTo(r,940),n.lineTo(r+940,0),n.stroke();n.globalAlpha=1}else if(i==="plaid"){for(let[r,a,o,c]of[[0,46,$t(t,.5),.6],[70,12,"#e9c46a",.55],[100,6,"#141018",.5],[128,20,_e(t,.25),.35]]){n.globalAlpha=c,n.fillStyle=o;for(let l=r;l<1194;l+=170)n.fillRect(l,0,a,940),n.fillRect(0,l,1024,a)}n.globalAlpha=.1,n.strokeStyle="#fff";for(let r=-1024;r<1024;r+=6)n.beginPath(),n.moveTo(r,940),n.lineTo(r+940,0),n.stroke();n.globalAlpha=1}else if(i==="stars"){let r=n.createLinearGradient(0,0,0,940);r.addColorStop(0,t),r.addColorStop(1,$t(t,.35)),n.fillStyle=r,n.fillRect(0,0,1024,940);let a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<60;c++)il(n,o()*1024,60+o()*860,8+o()*14,o()<.7?"#ffc93f":"#fff4c8",o()*3)}else if(i==="frost"){n.fillStyle=t,n.fillRect(0,0,1024,940);let r=23,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<110;o++){let c=940*Math.sqrt(a());Dn(n,a()*1024,30+c*.95,6+22*(c/940)**1.5*a()+4,`rgba(255,255,255,${.55+.45*c/940})`,2+2.5*c/940)}for(let[o,c,l]of[[.5,.5,88],[.36,.66,56],[.64,.64,60],[.44,.86,48],[.57,.87,52],[.5,.26,46],[.29,.88,40],[.71,.88,42],[.38,.36,32],[.62,.37,34]])Dn(n,o*1024,c*940,l,"rgba(255,255,255,.95)",l*.09),Dn(n,o*1024,c*940,l*.42,"rgba(255,255,255,.95)",l*.06);for(let o=0;o<900;o++)n.fillStyle=`rgba(255,255,255,${.4+a()*.6})`,n.beginPath(),n.arc(a()*1024,a()*940,1+a()*2,0,7),n.fill()}else{let r=n.createLinearGradient(0,0,0,940);r.addColorStop(0,_e(t,.5)),r.addColorStop(1,t),n.fillStyle=r,n.fillRect(0,0,1024,940);let a=11,o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<50;c++)Dn(n,o()*1024,60+o()*860,10+o()*16,"rgba(255,255,255,.9)",3)}if(n.clearRect(0,940,1024,84),i==="plaid"||i==="wool"){n.strokeStyle=$t(t,.15),n.lineWidth=5,n.lineCap="round";for(let r=4;r<1024;r+=11)n.beginPath(),n.moveTo(r,936),n.quadraticCurveTo(r+3,975,r-1,1020),n.stroke()}else i==="stars"?(n.fillStyle="#ffc93f",n.fillRect(0,940,1024,84),n.fillStyle="#c4830c",n.fillRect(0,1004,1024,20)):i==="frost"?(n.fillStyle="#ffffff",n.fillRect(0,940,1024,30)):(n.fillStyle="#ffffff",n.fillRect(0,940,1024,84));let s=Oc(e);return s.wrapS=Rn,s}function v3(i,t){let e=yi[i.cape];if(!e||!e.kind)return null;let n=-1.4,s=x3(t,n),r=e.kind==="wool",a=e.kind==="plaid"||r?2.55:e.kind==="frost"?2.3:2.75,o=e.kind==="frost",c=e.kind==="plaid"?-16.8:r?-17.6:o?-24.6:-20.5,l=O=>{let z=Math.abs(O)/a;if(o){let V=re.smoothstep(z,.68,.97);return re.lerp(c,6.4,V)}if(r){let V=re.smoothstep(z,.5,.8);return z>.82?re.lerp(3.2,1.7,(z-.82)/.18):re.lerp(c,3.2,V)}let P=re.smoothstep(z,0,.62),H=re.lerp(c,3.2,Math.pow(P,.9));return z>.62?re.lerp(3.2,e.kind==="plaid"?1.4:2.6,(z-.62)/.38):H},h=90,u=46,d=3,f=7.45,_=.32,S=e.fringe?1.3:o?.35:.7,m=[],p=[],T=[],R=[],E=(O,z)=>{let P=0;for(let H=f;H>=z-.01;H-=.5)P=Math.max(P,s.at(O,H));return Math.max(P,s.at(O,z))+_+(f-z)*(o?.07:.03)},C=f-c,M=a*2*5.4/C,g=(O,z)=>{let P=m.length/3;for(let H=0;H<=O;H++)for(let V=0;V<=h;V++){let Y=V/h*2-1,J=Y*a,[q,et]=z(H/O,J),ot=E(J,q);m.push(Math.sin(J)*ot,q,n-Math.cos(J)*ot),p.push(.5+Y*.5*Math.min(1,M),et)}for(let H=0;H<O;H++)for(let V=0;V<h;V++){let Y=P+H*(h+1)+V,J=Y+1,q=Y+h+1,et=q+1;T.push(Y,q,J,J,q,et)}},b=940/1024;g(u,(O,z)=>{let P=re.lerp(f,l(z),O);return[P,1-(f-P)/C*b]}),g(d,(O,z)=>[l(z)-O*S+.001,(1-b)*(1-O)*.98]);let N=new Ze;N.setAttribute("position",new Ae(m,3)),N.setAttribute("uv",new Ae(p,2)),N.setIndex(T),N.computeVertexNormals();let L=new dn(o?{map:md(e.kind,i.capeC||e.color),roughness:.3,transparent:!0,opacity:.6,depthWrite:!1,side:fn,sheen:.25,sheenColor:new Ot("#d8f0ff"),sheenRoughness:.3,clearcoat:.4}:{map:md(e.kind,i.capeC||e.color),roughness:e.kind==="plaid"||r?.85:.55,sheen:r?.35:1,sheenRoughness:.6,sheenColor:new Ot(_e(i.capeC||e.color,r?.15:.4)),side:fn,alphaTest:.5}),U=new ge(N,L);return U.castShadow=!0,U.receiveShadow=!0,U.userData.own=[N,L,L.map],U}var rl=new Map,Ks=class{constructor(t,{res:e=1}={}){this.parts=t,this.res=e,this.root=new ye,this.slot={},this.spec={}}print(t,e,n,s){let r=s&&`${t}|${this.res}|${s}`,a=r&&rl.get(r);if(a)return a.n++,a.m;let o=Ui[t],c=nd({W:o.W*this.res,H:o.H*this.res});e(c);let l=Oc(c),h=pd(Ui[t],l,n);return h.userData.own=[l,h],r&&(h.userData.key=r,rl.set(r,{m:h,n:1})),h}piece(t,e){return e.userData.piece=t,e.userData.home={p:e.position.clone(),q:e.quaternion.clone()},e.traverse(n=>{n.isMesh&&(n.userData.piece=t)}),e}slotOf(t,e,n){let s=new ye;return s.userData.cat=e.userData.cat,s.position.y=n,s.add(this.piece(t,e)),s}mesh(t,e,n){let s=new ye;for(let r of this.parts[t]){let a=g3[r.code],o=new ge(r.geo,a?_3[r.code]||=$r(fd(a,.3)):e);o.castShadow=!0,o.receiveShadow=!0,o.userData.cat=n,s.add(o)}return s.userData.cat=n,s}diff(t){let e=this.spec,n=new Set;return(e.bottom!==t.bottom||e.bottomC!==t.bottomC)&&n.add("bottom"),(e.top!==t.top||e.topC!==t.topC||e.skin!==t.skin)&&n.add("top"),(e.face!==t.face||e.skin!==t.skin||e.eyes!==t.eyes)&&n.add("head"),(e.hair!==t.hair||e.hairC!==t.hairC)&&n.add("hair"),(e.cape!==t.cape||e.capeC!==t.capeC||n.has("top")||n.has("bottom"))&&n.add("cape"),n}build(t,e){let n={},s=t.skin;if(e.has("bottom")){let r=Oi[t.bottom],a=t.bottomC||r.color,o=this.print("hips",l=>cd(l,{...r,color:a},r.hem),{legs:{hem:r.hem}},`${t.bottom}|${a}`),c=n.bottom=new ye;if(c.userData.cat="bottom",c.userData.own=o.userData.own,c.add(this.piece("legs",this.mesh(r.part,o,"bottom")),this.piece("hips",this.mesh(r.hips||"hips",o,"bottom"))),r.over){let l=this.print("skirt",u=>hd(u,{...r,color:a}),{},`${t.bottom}|${a}`),h=this.mesh(r.over,l,"bottom");for(let u of h.children)u.scale.set(.93,.86,.93);c.add(this.piece("skirt",h)),c.userData.own=[...o.userData.own,...l.userData.own]}}if(e.has("top")){let r=Fi[t.top],a={...r,kind:t.top,color:t.topC||r.color,skin:s},o=`${t.top}|${a.color}|${s}`,c=this.print("torso",u=>Fc(u,a),{hands:!0},o),l=ld.has(t.top)?this.print("torso",u=>Fc(u,{...a,arms:!0}),{hands:!0},o+"|arms"):c;for(let u of new Set([c,l]))u.userData.u.uSkin.value.set(s);let h=n.top=new ye;h.userData.cat="top",h.position.y=En.torso,h.userData.own=l===c?c.userData.own:[...c.userData.own,...l.userData.own],h.add(this.piece("torso",this.mesh(r.body,c,"top")));for(let[u,d]of[["armR",-1],["armL",1]]){let f=new ye,_=this.mesh(u,l,"top");f.position.set(d*Js.x,Js.y,Js.z),_.position.set(-d*Js.x,-Js.y,-Js.z),f.add(_),h.add(this.piece(u,f))}}if(e.has("head")){let r=this.print("head",c=>od(c,{skin:s,face:t.face,eyes:t.eyes}),{skin:!0},`${s}|${t.face}|${t.eyes}`);r.userData.u.uSkin.value.set(s);let a=ad(t.face),o=r.userData.u;o.tShut.value=a.tex,o.uShutBox.value.copy(a.box),o.uLid.value.copy(a.lid),n.head=this.slotOf("head",this.mesh("head",r,"head"),En.head),n.head.userData.own=r.userData.own}if(e.has("hair")){let r=dd(t.hairC),a=this.mesh($s[t.hair].part,r,"hair");a.userData.own=[r],n.hair=this.slotOf("hair",a,En.head),n.hair.userData.own=[r]}if(e.has("cape")){let r=n.top||this.slot.top,a=n.bottom||this.slot.bottom,o=[];for(let[h,u]of[[r,En.torso],[a,0]])h&&h.traverse(d=>{d.isMesh&&o.push({geo:d.geometry,mat:new se().makeTranslation(0,u-En.torso,0),skip:h===r?f=>Math.abs(f.x)>6.3&&f.y<3.4||f.y>7.6:null})});let c=v3(t,o),l=new ye;l.userData.cat="cape",c&&(c.userData.cat="cape",l.add(c)),n.cape=this.slotOf("cape",l,En.torso)}return n}place(t,e=!1){let n=[];for(let s in t)this.slot[s]&&(n.push(this.slot[s]),e||this.drop(this.slot[s])),this.slot[s]=t[s],this.root.add(t[s]);return n}drop(t){t.removeFromParent();let e=new Set,n=new Set;t.traverse(s=>{if(s.isMesh){s.geometry.userData.shared||e.add(s.geometry);for(let r of[].concat(s.material))n.add(r)}});for(let s of n){let r=s.userData.key&&rl.get(s.userData.key);r&&--r.n>0||(r&&rl.delete(s.userData.key),e.add(s),s.map&&e.add(s.map),s.userData.u&&e.add(s.userData.u.tPrint.value))}for(let s of e)s.dispose()}set(t){let e=this.diff(t),n=this.build(t,e);return this.place(n),this.spec={...t},e}};var Xn=8,Jr=3.2,ae=16,al=60,y3=400,_d=6,Gc=["brick2x4","brick2x2","brick1x4","brick1x2","brick1x1","plate2x4","plate2x2","plate1x2","tile2x2","slope2x2","slope1x2","arch1x4","round2x2","round1x1","cone1x1","flower1x1","tree"],Bi="#aee9ef",ll=["#c91a09","#fe8a18","#f2cd37","#bbe90b","#237841","#36aebf","#0055bf","#8346c2","#e4adc8","#f4f4f4","#a0a5a9","#1b2a34","#582a12","#e4cd9e",Bi],Kr=["#7cc4ef","#4f9e45","#e9f1ff","#e4cd9e","#4f86d6","#a0a5a9"],Hc={fx:2,fz:2,occ:14},ol=class{constructor(t,e){this.fx=e,this.group=new ye,this.bricks=[],this.undoes=[],this.mats=new Map,this.top=new Int16Array(ae*ae),this.info={};for(let a of Gc){let o=t[a];if(!o)continue;let c=new Ye;o.forEach(f=>c.union(f.geo.boundingBox));let l=(c.min.x+c.max.x)/2,h=(c.min.z+c.max.z)/2,u=o.map(f=>{let _=f.geo.clone();return _.translate(-l,0,-h),_.computeBoundingBox(),_.computeBoundingSphere(),_.userData.shared=!0,_}),d=Math.round(-c.min.y/Jr);this.info[a]={geos:u,fx:Math.max(1,Math.round((c.max.x-c.min.x)/Xn)),fz:Math.max(1,Math.round((c.max.z-c.min.z)/Xn)),below:d,occ:d+Math.floor(c.max.y/Jr+.1)}}this.plateMat=new dn({color:Kr[0],roughness:.4,clearcoat:.55,clearcoatRoughness:.12,ior:1.53});let n=new ge(new Qn(ae*Xn,Jr,ae*Xn),this.plateMat);n.position.y=-Jr/2;let s=new br(new ji(2.4,2.4,1.7,22),this.plateMat,ae*ae),r=new se;for(let a=0;a<ae;a++)for(let o=0;o<ae;o++)s.setMatrixAt(a*ae+o,r.makeTranslation((a+.5-ae/2)*Xn,.85,(o+.5-ae/2)*Xn));for(let a of[n,s])a.receiveShadow=!0,a.castShadow=!0,a.userData.plate=!0,this.group.add(a);this.plate=[n,s]}mat(t){return this.mats.has(t)||this.mats.set(t,$r(t===Bi?new dn({color:t,roughness:.06,transparent:!0,opacity:.55,clearcoat:1}):new dn({color:t,roughness:.38,clearcoat:.6,clearcoatRoughness:.1,ior:1.53}))),this.mats.get(t)}setPlate(t){this.plateColor=t,this.plateMat.color.set(t)}size(t,e){if(t==="doll")return[Hc.fx,Hc.fz];let n=this.info[t];return e&1?[n.fz,n.fx]:[n.fx,n.fz]}occ(t){return t==="doll"?Hc.occ:this.info[t].occ}get dolls(){return this.bricks.filter(t=>t.kind==="doll")}fit(t,e,n,s,r){let[a,o]=this.size(t,e),c=re.clamp(n-(a-1>>1),0,ae-a),l=re.clamp(s-(o-1>>1),0,ae-o),h=r?this.heights(r):this.top,u=0;for(let d=c;d<c+a;d++)for(let f=l;f<l+o;f++)u=Math.max(u,h[d*ae+f]);return{i0:c,j0:l,lvl:u}}heights(t){let e=new Int16Array(ae*ae),n=(s,r,a,o,c)=>{for(let l=s;l<s+a;l++)for(let h=r;h<r+o;h++)e[l*ae+h]=Math.max(e[l*ae+h],c)};for(let s of this.bricks)if(s!==t&&!s.carry){let[r,a]=this.size(s.kind,s.r);n(s.i0,s.j0,r,a,s.lvl+this.occ(s.kind))}return e}refresh(){this.top=this.heights(null)}settle(t=!0){let e=new Int16Array(ae*ae),n=[];for(let s of[...this.bricks].filter(r=>!r.carry).sort((r,a)=>r.lvl-a.lvl)){let[r,a]=this.size(s.kind,s.r),o=0;for(let c=s.i0;c<s.i0+r;c++)for(let l=s.j0;l<s.j0+a;l++)o=Math.max(o,e[c*ae+l]);o<s.lvl&&(n.push([s,s.lvl]),s.lvl=o);for(let c=s.i0;c<s.i0+r;c++)for(let l=s.j0;l<s.j0+a;l++)e[c*ae+l]=Math.max(e[c*ae+l],s.lvl+this.occ(s.kind))}this.refresh();for(let[s]of n)s.obj&&this.move(s,t,!0);return t&&n.length&&this.undoes.length&&(this.undoes[this.undoes.length-1].fell=n),n}pos(t,e,n,s,r){let[a,o]=this.size(t,e);return new k((n+a/2-ae/2)*Xn,(r+(t==="doll"?0:this.info[t].below))*Jr,(s+o/2-ae/2)*Xn)}cellOf(t){let e=this.group.worldToLocal(t.point.clone()),n=t.face?t.face.normal.clone().transformDirection(t.object.matrixWorld):new k(0,1,0),s=new nn;this.group.getWorldQuaternion(s),n.applyQuaternion(s.invert()),n.y<.5&&!t.object.userData.plate&&e.addScaledVector(n.setY(0).normalize(),Xn*.55);let r=Math.floor(e.x/Xn+ae/2),a=Math.floor(e.z/Xn+ae/2);return r>=0&&a>=0&&r<ae&&a<ae?[r,a]:null}mesh(t){let e;if(t.kind==="doll")e=this.fx.doll(t),e.traverse(n=>{n.isMesh&&(n.userData.brick=t)});else{e=new ye;for(let n of this.info[t.kind].geos){let s=new ge(n,this.mat(t.color));s.castShadow=t.color!==Bi,s.receiveShadow=!0,s.userData.brick=t,e.add(s)}}return e.rotation.y=t.r*Math.PI/2,e.position.copy(this.pos(t.kind,t.r,t.i0,t.j0,t.lvl)),e}remake(t){if(!t.obj)return;let e=t.obj;t.obj=this.mesh(t),t.obj.position.copy(e.position),t.obj.rotation.y=e.rotation.y,this.group.add(t.obj),e.removeFromParent(),this.fx.free(e)}ghostOf(t){let e=new ye;if(e.userData.kind=t,t==="doll"){let n=new ge(new ji(7.4,7.4,1.2,40),this.ghMat);n.position.y=.6,e.add(n);let s=new ge(new ji(3.4,4.6,40,24,1,!0),this.ghMat);s.position.y=20,e.add(s)}else for(let n of this.info[t].geos)e.add(new ge(n,this.ghMat));return e}preview(t,e,n,s){if(!s||!(this.info[t]||t==="doll"))return this.gh&&(this.gh.visible=!1),!1;let r=this.fit(t,n,s[0],s[1]),a=this.room(t)&&r.lvl+this.occ(t)<=al;(!this.gh||this.gh.userData.kind!==t)&&(this.gh&&this.gh.removeFromParent(),this.ghMat=this.ghMat||new Us({transparent:!0,opacity:.5,depthWrite:!1,roughness:.5}),this.gh=this.ghostOf(t),this.group.add(this.gh));let o=new Ot(a?t==="doll"?"#d9c2ff":e:"#ff3355");return this.ghMat.color.copy(o),this.ghMat.emissive.copy(o).multiplyScalar(.35),this.gh.rotation.y=n*Math.PI/2,this.gh.position.copy(this.pos(t,n,r.i0,r.j0,r.lvl)),this.gh.visible=!0,a}nope(){let t=this.gh;if(!t||!t.visible)return;let e=t.position.x;this.fx.tween(300,n=>{t.position.x=e+Math.sin(n*Math.PI*6)*(1-n)*1.6},()=>{t.position.x=e})}room(t){return t==="doll"?this.dolls.length<_d:this.bricks.length-this.dolls.length<y3}place(t,e,n,s,r=!0){if(!this.room(t))return null;let a=this.fit(t,n,s[0],s[1]);if(a.lvl+this.occ(t)>al)return null;let o={kind:t,color:e,r:n,...a};return this.put(o,r),this.undoes.push({op:"add",rec:o}),o}put(t,e){t.obj=this.mesh(t),this.group.add(t.obj),this.bricks.push(t),this.refresh(),e&&this.drop(t.obj)}take(t,e){this.bricks.splice(this.bricks.indexOf(t),1),this.refresh();let n=t.obj;t.obj=null;let s=()=>{n.removeFromParent(),t.kind==="doll"&&this.fx.free(n)};if(!e){s();return}let r=n.position.y;this.fx.tween(240,a=>{let o=a*a;n.scale.setScalar(1-o*.9),n.position.y=r+o*6,n.rotation.y+=.08},s)}remove(t){this.take(t,!0),this.undoes.push({op:"del",rec:t}),this.settle()}riders(t){let e=[],n=[t],s=(r,a)=>{let[o,c]=this.size(r.kind,r.r),[l,h]=this.size(a.kind,a.r);return r.i0<a.i0+l&&a.i0<r.i0+o&&r.j0<a.j0+h&&a.j0<r.j0+c};for(;n.length;){let r=n.pop(),a=r.lvl+this.occ(r.kind);for(let o of this.bricks)o!==t&&!e.includes(o)&&o.lvl===a&&s(r,o)&&(e.push(o),n.push(o))}return e}lift(t){t.group=[t,...this.riders(t)];for(let n of t.group)n.carry={i0:n.i0,j0:n.j0,lvl:n.lvl,r:n.r};t.to=null,this.refresh();let e=t.group.map(n=>n.obj);this.fx.tween(140,n=>{for(let s of e)s.scale.setScalar(1+.06*this.fx.ease(n))})}fitGroup(t,e){let n=t.carry,[s,r]=this.size(t.kind,t.r),a=e[0]-(s-1>>1)-n.i0,o=e[1]-(r-1>>1)-n.j0;for(let h of t.group){let[u,d]=this.size(h.kind,h.r);a=re.clamp(a,-h.carry.i0,ae-u-h.carry.i0),o=re.clamp(o,-h.carry.j0,ae-d-h.carry.j0)}let c=0,l=0;for(let h of t.group){let[u,d]=this.size(h.kind,h.r),f=h.carry.i0+a,_=h.carry.j0+o,S=h.carry.lvl-n.lvl;for(let m=f;m<f+u;m++)for(let p=_;p<_+d;p++)c=Math.max(c,this.top[m*ae+p]-S);l=Math.max(l,S+this.occ(h.kind))}return{di:a,dj:o,lvl:c,ok:c+l<=al}}placeGroup(t,e,n){for(let s of t.group){let r=this.pos(s.kind,s.r,s.carry.i0+e.di,s.carry.j0+e.dj,e.lvl+s.carry.lvl-t.carry.lvl);s.obj.position.copy(r),s.obj.position.y+=n}}hover(t,e,n){if(e){let s=this.fitGroup(t,e);if(t.to=s.ok?s:null,this.placeGroup(t,s,5),!s.ok){this.preview(t.kind,t.color,t.r,e);return}}else if(t.to="away",n){let s=t.obj.position.clone();t.obj.position.set(n.x,Math.max(n.y,0)+5,n.z);let r=t.obj.position.clone().sub(s);for(let a of t.group)a!==t&&a.obj.position.add(r)}this.preview(null)}land(t){let e=t.group,n=t.to,s=e.map(r=>r.carry);delete t.to,delete t.group,this.preview(null);for(let r of e)r.obj.scale.setScalar(1);if(n==="away"){for(let r of e)delete r.carry;this.refresh();for(let r of e)this.take(r,!0);return this.undoes.push({op:"clear",recs:e}),this.settle(),"away"}e.forEach((r,a)=>{let o=s[a];Object.assign(r,n?{i0:o.i0+n.di,j0:o.j0+n.dj,lvl:n.lvl+o.lvl-s[0].lvl}:o),delete r.carry}),this.refresh();for(let r of e)this.move(r,!0,r===t);return n&&(n.di||n.dj||n.lvl!==s[0].lvl)?(this.undoes.push({op:"move",recs:e,prev:s}),this.settle(),"moved"):"back"}paint(t,e){return t.kind==="doll"||t.color===e?!1:(this.undoes.push({op:"paint",rec:t,prev:t.color}),this.recolor(t,e),!0)}recolor(t,e){t.color=e;let n=this.mat(e);t.obj.traverse(r=>{r.isMesh&&(r.material=n,r.castShadow=e!==Bi)});let s=t.obj;this.fx.tween(220,r=>{let a=Math.sin(r*Math.PI);s.scale.set(1+a*.06,1+a*.1,1+a*.06)},()=>s.scale.setScalar(1))}turn(t){let e={r:t.r,i0:t.i0,j0:t.j0,lvl:t.lvl},[n,s]=this.size(t.kind,t.r),r=t.i0+(n-1>>1),a=t.j0+(s-1>>1),o=(t.r+1)%4,c=this.fit(t.kind,o,r,a,t);Object.assign(t,{r:o,...c}),this.refresh(),this.move(t,!0),this.undoes.push({op:"turn",rec:t,prev:e}),this.settle()}move(t,e,n=!1){let s=t.obj,r=s.position.clone(),a=s.rotation.y,o=this.pos(t.kind,t.r,t.i0,t.j0,t.lvl),c=t.r*Math.PI/2;for(;c<a-.01;)c+=Math.PI*2;if(!e){s.position.copy(o),s.rotation.y=c;return}this.fx.tween(n?200:300,l=>{let h=this.fx.ease(l);s.position.lerpVectors(r,o,h),n||(s.position.y+=Math.sin(l*Math.PI)*4),s.rotation.y=a+(c-a)*h},n?()=>{this.fx.land&&this.fx.land(s),this.fx.tween(170,l=>{let h=Math.sin(l*Math.PI);s.scale.set(1+h*.035,1-h*.07,1+h*.035)},()=>s.scale.setScalar(1))}:null)}clear(){if(!this.bricks.length)return!1;let t=[...this.bricks];return t.forEach((e,n)=>setTimeout(()=>e.obj&&this.take(e,!0),Math.min(600,n*12))),this.undoes.push({op:"clear",recs:t}),!0}undo(){let t=this.undoes.pop();if(!t)return!1;if(t.fell)for(let[e,n]of t.fell)e.lvl=n;if(t.op==="add")this.take(t.rec,!0);else if(t.op==="del")this.put(t.rec,!0);else if(t.op==="turn")Object.assign(t.rec,t.prev),this.refresh(),this.move(t.rec,!0);else if(t.op==="move"){t.recs.forEach((e,n)=>Object.assign(e,t.prev[n])),this.refresh();for(let e of t.recs)e.obj&&this.move(e,!0)}else t.op==="paint"?this.recolor(t.rec,t.prev):t.op==="clear"&&t.recs.forEach(e=>this.put(e,!0));if(t.fell){this.refresh();for(let[e]of t.fell)e.obj&&this.bricks.includes(e)&&this.move(e,!0)}return!0}drop(t){let e=t.position.y;t.position.y=e+14,t.scale.setScalar(.6),this.fx.tween(260,n=>{let s=n*n;t.position.y=e+14*(1-s),t.scale.setScalar(.6+.4*Math.min(1,n*1.4))},()=>{t.position.y=e,this.fx.land&&this.fx.land(t),this.fx.tween(170,n=>{let s=Math.sin(n*Math.PI);t.scale.set(1+s*.035,1-s*.07,1+s*.035)},()=>t.scale.setScalar(1))})}save(){return{v:2,plate:this.plateColor,b:this.bricks.map(t=>{let e=t.carry||t;return[t.kind,t.color,e.i0,e.j0,e.lvl,e.r]})}}load(t){for(let n of[...this.bricks])this.take(n,!1);this.undoes=[],this.setPlate(t&&Kr.includes(t.plate)?t.plate:Kr[0]);let e=(n,s)=>re.clamp(n|0,0,ae-s);for(let n of t&&Array.isArray(t.b)&&t.b||[]){let[s,r,a,o,c,l]=n;if(s==="doll"?!this.fx.dollOK(r)||this.dolls.length>=_d:!this.info[s]||!ll.includes(r))continue;let[h,u]=this.size(s,l&3);this.put({kind:s,color:r,i0:e(a,h),j0:e(o,u),lvl:re.clamp(c|0,0,al),r:l&3},!1)}if(this.settle(!1),t&&t.v!==2&&Array.isArray(t.d)&&!this.dolls.length){let n=this.fit("doll",0,re.clamp(t.d[0]|0,0,ae-1),re.clamp(t.d[1]|0,0,ae-1));this.put({kind:"doll",color:"me",r:0,...n},!1)}return!!t}};var xd="kesem-dolls-v1",vd="kesem-build-v1",js=matchMedia("(prefers-reduced-motion: reduce)").matches,jr=i=>1-Math.pow(1-i,4),M3=i=>i*i*i,S3={doll:'<circle cx="12" cy="5.6" r="3.1"/><path d="M7.2 21l1.9-8.6h5.8l1.9 8.6z"/><path d="M9.1 12.4L6 15.6M14.9 12.4l3.1 3.2"/>',hair:'<path d="M5.5 19.5V12a6.5 6.5 0 0 1 13 0v7.5"/><path d="M8.6 9.6c2.4 1.9 4.6 1.9 7 0M5.5 19.5c1.4-.4 2.2-1.5 2.4-3M18.5 19.5c-1.4-.4-2.2-1.5-2.4-3"/>',face:'<circle cx="12" cy="12" r="8.6"/><path d="M8.4 14.2c1.9 2.4 5.3 2.4 7.2 0"/><path d="M9.2 9.4v1.2M14.8 9.4v1.2"/>',top:'<path d="M8.3 4.2L3.4 7.8l2.4 3.4 2.3-1.4V20h7.8V9.8l2.3 1.4 2.4-3.4-4.9-3.6c-.6 1.5-2 2.4-3.7 2.4s-3.1-.9-3.7-2.4z"/>',bottom:'<path d="M8.2 4.5h7.6L20 19.5H4z"/><path d="M8.2 7.6h7.6M10 7.6L8.8 19.5M14 7.6l1.2 11.9"/>',cape:'<path d="M9 4h6l5.2 15.6c-2.8 1.3-5.2-.6-8.2-.6s-5.4 1.9-8.2.6z"/><path d="M9.6 4.2c.6 2.2 4.2 2.2 4.8 0"/>',mix:'<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="8.5" cy="8.5" r="1.4" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',apart:'<path d="M12 2.8v6.4M9 5.8l3-3 3 3M12 21.2v-6.4M9 18.2l3 3 3-3M4.5 12h15"/>',spin:'<path d="M19.6 12.6A7.7 7.7 0 1 1 17 6.2"/><path d="M19.6 3.6v4.3h-4.3"/>',home:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',skin:'<path d="M7 20v-8.5a1.6 1.6 0 0 1 3.2 0V10a1.6 1.6 0 0 1 3.2 0v1a1.6 1.6 0 0 1 3.2 0v1.2a1.6 1.6 0 0 1 3.2 0V16a6 6 0 0 1-6 6h-1.6A5.2 5.2 0 0 1 7 20z"/>',eye:'<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',none:'<circle cx="12" cy="12" r="8"/><path d="M6.4 17.6L17.6 6.4"/>',brick:'<path d="M3 10.5h18v9H3z"/><path d="M5.5 10.5V8.2h4v2.3M14.5 10.5V8.2h4v2.3"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',turn:'<path d="M4.4 11.4A7.7 7.7 0 0 1 17.8 6.6"/><path d="M18.2 2.6v4.3h-4.3"/><path d="M8 13h8v7H8z"/>',erase:'<path d="M20 20H9.5L4.2 14.7a1.6 1.6 0 0 1 0-2.3l8.2-8.2a1.6 1.6 0 0 1 2.3 0l5.1 5.1a1.6 1.6 0 0 1 0 2.3L12 19.5"/><path d="M8.4 8.6l7 7"/>',trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',paint:'<path d="M20.4 3.6l-8.3 8.3"/><path d="M12.1 11.9c-1.7-1.6-4.6-1-5.5 1.3-.7 1.7-.3 3.5-2.6 5.2 3.4 1 7.4.2 8.8-2.3.8-1.4.7-3-.7-4.2z"/>',plate:'<path d="M2.5 15l9.5 4.5 9.5-4.5L12 10.5z"/><path d="M8 13.5v-1.3M12 11.8v-1.3M16 13.5v-1.3M12 15.6v-1.3"/>'},rn=i=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${S3[i]}</svg>`,yd=[{id:"doll",label:"\u05D1\u05D5\u05D1\u05D5\u05EA",tint:"#8346c2",edge:"#552a8a"},{id:"hair",label:"\u05E9\u05D9\u05E2\u05E8",tint:"#d94b76",edge:"#962d4f"},{id:"face",label:"\u05E4\u05E0\u05D9\u05DD",tint:"#e97b27",edge:"#a4500d"},{id:"top",label:"\u05D7\u05D5\u05DC\u05E6\u05D4",tint:"#3d5fd9",edge:"#26399a"},{id:"bottom",label:"\u05D7\u05E6\u05D0\u05D9\u05EA",tint:"#12917f",edge:"#0a5d52"},{id:"cape",label:"\u05D2\u05DC\u05D9\u05DE\u05D4",tint:"#b8455d",edge:"#7d2639"}],b3={hair:$s,face:sl,top:Fi,bottom:Oi,cape:yi},T3={hair:["hair"],face:["head"],top:["top","cape"],bottom:["bottom","cape"],cape:["cape"]},E3=`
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
`;function Md(){let i=new Ji;i.add(new ge(new Qn(10,10,10),new gi({color:"#2b2433",side:Je})));let t=(e,n,s,r,a)=>{let o=new ge(new Ri(e,n),new gi({color:new Ot(s).multiplyScalar(r),side:fn}));o.position.set(...a),o.lookAt(0,0,0),i.add(o)};return t(6,6,"#ffeedd",8,[1.4,4.4,2]),t(8,3,"#ffd9b8",2.2,[0,-3.6,3.2]),t(1.6,6,"#e2ecff",3.5,[-4.6,.6,2.2]),t(6,.7,"#fff6ee",5,[0,1.6,-4.6]),i}async function vg(i,t){if(!document.getElementById("dz-css")){let v=document.createElement("style");v.id="dz-css",v.textContent=E3,document.head.appendChild(v)}i.innerHTML=`<div class="dz" data-m="dress">
    <div class="dz-panel"><div class="dz-mode"><button class="dz-m" data-mode="dress" aria-pressed="true">${rn("doll")}\u05D1\u05D5\u05D1\u05D4</button><button class="dz-m" data-mode="build" aria-pressed="false">${rn("brick")}\u05D1\u05E0\u05D9\u05D9\u05D4</button></div><div class="dz-tabs" role="tablist"></div><div class="dz-opts"></div><div class="dz-sw"></div></div>
    <div class="dz-stage"><canvas aria-label="\u05D4\u05D1\u05D5\u05D1\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E1\u05D5\u05D1\u05D1 \u05D0\u05D5\u05EA\u05D4 \u05E2\u05DD \u05D4\u05D0\u05E6\u05D1\u05E2"></canvas>
      <div class="dz-tools">
        <button class="dz-t" data-for="dress" data-act="mix" aria-label="\u05E2\u05E8\u05D1\u05D5\u05D1">${rn("mix")}</button>
        <button class="dz-t" data-for="dress" data-act="apart" aria-label="\u05DC\u05E4\u05E8\u05E7 \u05D5\u05DC\u05D7\u05D1\u05E8" aria-pressed="false">${rn("apart")}</button>
        <button class="dz-t" data-for="dress" data-act="spin" aria-label="\u05E1\u05D9\u05D1\u05D5\u05D1" aria-pressed="false">${rn("spin")}</button>
        <button class="dz-t" data-for="build" data-act="undo" aria-label="\u05D1\u05D9\u05D8\u05D5\u05DC">${rn("undo")}</button>
        <button class="dz-t" data-for="build" data-act="turn" aria-label="\u05DC\u05E1\u05D5\u05D1\u05D1 \u05D0\u05EA \u05D4\u05DC\u05D1\u05E0\u05D4">${rn("turn")}</button>
        <button class="dz-t" data-for="build" data-act="paint" aria-label="\u05DC\u05E6\u05D1\u05D5\u05E2 \u05DC\u05D1\u05E0\u05D4" aria-pressed="false">${rn("paint")}</button>
        <button class="dz-t" data-for="build" data-act="erase" aria-label="\u05DE\u05D7\u05E7" aria-pressed="false">${rn("erase")}</button>
        <button class="dz-t" data-for="build" data-act="trash" aria-label="\u05DC\u05E4\u05E0\u05D5\u05EA \u05D4\u05DB\u05D5\u05DC">${rn("trash")}</button>
      </div>
      <div class="dz-load"><svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M0-10V10M-8.7-5L8.7 5M-8.7 5L8.7-5M0-6l-2.4-2.4M0-6l2.4-2.4M0 6l-2.4 2.4M0 6l2.4 2.4"/></svg></div>
    </div>
    <button class="ib dz-home" aria-label="\u05DC\u05DE\u05E1\u05DA \u05D4\u05E4\u05EA\u05D9\u05D7\u05D4">${rn("home")}</button>
  </div>`;let e=v=>i.querySelector(v),n=e(".dz"),s=e(".dz-stage"),r=e("canvas");e(".dz-home").addEventListener("click",()=>{t.sfx.tap(),t.home()});let a=new qr({canvas:r,antialias:!0,alpha:!0});a.setPixelRatio(Math.min(devicePixelRatio||1,2)),a.toneMapping=ks,a.toneMappingExposure=1,a.shadowMap.enabled=!0,a.shadowMap.type=ts;let o=new Ji,l=new as(a).fromScene(Md(),.02).texture;o.environment=l,o.environmentIntensity=1;let h=new en(26,1,5,1e3);o.add(new Fs("#fff1e4","#6b4a3c",.4));let u=new Qi("#fff0dc",2.15);u.position.set(40,90,70),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-30,right:30,top:60,bottom:-10,near:20,far:200}),u.shadow.bias=-6e-4,u.shadow.normalBias=.09,u.shadow.radius=5,o.add(u);let d=new Qi("#d4e2ff",1.05);d.position.set(-50,45,-95),o.add(d);let f=new ye;o.add(f);let _=[[0,-5],[15.2,-5],[16.6,-4.2],[17,-2.6],[16.6,-1],[15.6,-.1],[14,.15],[0,.2]].map(([v,w])=>new Zt(v,w)),S=new ge(new Cr(_,96),new dn({color:"#f4f8ff",roughness:.55,sheen:1,sheenColor:new Ot("#bfe6ff"),sheenRoughness:.4}));S.receiveShadow=!0,f.add(S);let m=(()=>{let v=document.createElement("canvas");v.width=v.height=512;let w=v.getContext("2d");for(let rt=0;rt<260;rt++){let wt=Math.random()*6.283,Kt=Math.sqrt(Math.random())*250;w.fillStyle=`rgba(255,255,255,${.5+Math.random()*.5})`,w.beginPath(),w.arc(256+Math.cos(wt)*Kt,256+Math.sin(wt)*Kt,Math.random()*1.8+.4,0,7),w.fill()}let F=new jn(v);F.colorSpace=We;let K=new ge(new Rr(14,64),new gi({map:F,transparent:!0,depthWrite:!1,opacity:.7}));return K.rotation.x=-Math.PI/2,K.position.y=.22,K})();f.add(m);let p=(()=>{let v=document.createElement("canvas");v.width=v.height=128;let w=v.getContext("2d"),F=w.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"rgba(10,14,50,.42)"),F.addColorStop(1,"rgba(10,14,50,0)"),w.fillStyle=F,w.fillRect(0,0,128,128);let K=new ge(new Ri(22,18),new gi({map:new jn(v),transparent:!0,depthWrite:!1}));return K.rotation.x=-Math.PI/2,K.position.y=.25,K})();f.add(p);let T=await Zu(t.parts),R=new Ks(T);f.add(R.root);let E=v=>v==="me"?R.spec:os.find(w=>w.id===v),C=.5,M=new ol(T,{tween:(...v)=>ht(...v),ease:jr,sfx:t.sfx,dollOK:v=>v==="me"||os.some(w=>w.id===v),doll:v=>{let w=new ye;if(g!=="build")return w.userData.pending=!0,w;let F=new Ks(T,{res:C});return F.set({...E(v.color)}),v.look=JSON.stringify(F.spec),F.root.userData.doll=F,F.root},free:v=>{let w=v.userData.doll;if(w)for(let F in w.slot)w.drop(w.slot[F])},land:v=>{let w=new Ye().setFromObject(v),F=w.getCenter(new k);F.y=w.max.y;let K=f.worldToLocal(F.clone()),rt=Math.max(w.max.x-w.min.x,w.max.z-w.min.z)*.5;Dt(K,{n:16,ring:rt,speed:10,life:380,size:2.6,fall:4,col:"#ffffff"}),t.sfx.click(Math.min(1.6,1+Math.max(0,K.y)/120))}});M.group.visible=!1,f.add(M.group);let g="dress",b="brick2x4",N="me",L=ll[0],U=0,O=!1,z=!1,P=null,H=null,V=null,Y={dress:{yaw:-.35,pitch:.12,zoom:1,vy:0,lo:-.12,hi:.55,zmax:2.8},build:{yaw:-.55,pitch:.62,zoom:1,vy:0,lo:.12,hi:1.25,zmax:2.6}},J=Y.dress,q=1,et=1;function ot(){let v=J.zoom,w=g==="build",F=new k(0,w?4+(v-1)*6:re.lerp(re.lerp(24,37,re.clamp((v-1)/1.6,0,1)),33,qn),0),K=(w?132:66+6*qn)/v,rt=(w?196:52+24*qn)/v,wt=Math.tan(re.degToRad(h.fov/2)),Kt=Math.max(K/2/wt,rt/2/wt/h.aspect)+14;h.position.set(0,F.y+Math.sin(J.pitch)*Kt,Math.cos(J.pitch)*Kt),h.lookAt(F)}function Ct(){let v=s.getBoundingClientRect();q=Math.max(1,v.width),et=Math.max(1,v.height),a.setSize(q,et,!1),h.aspect=q/et,h.updateProjectionMatrix(),ot(),tt()}new ResizeObserver(Ct).observe(s);let Tt=new Set,$=0,lt=!1,nt=!0;function ht(v,w,F){let K={t0:performance.now(),ms:js?1:v,step:w,done:F};return Tt.add(K),tt(),K}function tt(){!$&&nt&&($=requestAnimationFrame(St))}function St(v){$=0;for(let K of[...Tt]){let rt=Math.min(1,(v-K.t0)/K.ms);K.step(rt),rt>=1&&(Tt.delete(K),K.done&&K.done())}!xe&&Math.abs(J.vy)>4e-4&&(J.yaw+=J.vy,J.vy*=.93),lt&&(J.yaw+=.012),f.rotation.y=J.yaw,ot(),M.gh&&M.gh.visible&&(g!=="build"||O||z)&&M.preview(null);let w=ne(),F=Ht();if(w){let K=v/1e3;R.root.rotation.z=Math.sin(K*1.1)*.012;for(let rt of["head","hair"])R.slot[rt]&&(R.slot[rt].rotation.y=Math.sin(K*.5)*.13+Math.sin(K*1.27)*.035);for(let[rt,wt]of[["armL",0],["armR",2.4]]){let Kt=zi(rt);Kt&&!Kt.userData.busy&&Kt.quaternion.setFromAxisAngle(Me,Math.sin(K*.8+wt)*.06)}}if(F){let K=v/1e3;for(let rt of Un())if(rt.userData.off&&!rt.userData.busy&&rt.userData.at){let wt=(Qs[rt.userData.piece]||1)*4.1;rt.position.copy(rt.userData.at),rt.position.y+=Math.sin(K*1.5+wt)*.45,rt.quaternion.copy(rt.userData.atQ).multiply(ke.setFromAxisAngle(we,Math.sin(K*.9+wt)*.12))}}er.uniforms.uA.value=qn,a.render(o,h),Tt.size||lt||!xe&&Math.abs(J.vy)>4e-4?tt():(w||F)&&(clearTimeout(_t),_t=setTimeout(tt,33))}let It=performance.now(),_t=0,qt=!1,ne=()=>nt&&g==="dress"&&!js&&!I&&!qt&&performance.now()-It<2e4,Ht=()=>nt&&g==="dress"&&!js&&I&&!qt&&performance.now()-It<2e4,Me=new k(1,0,0),we=new k(0,1,0),ke=new nn,de=()=>{It=performance.now(),tt()};(function v(){setTimeout(()=>{let w=zi("head")?.children[0]?.material,F=w&&w.userData.u;F&&nt&&g==="dress"&&!js&&!qt&&(F.uBlink.value.x=1,tt(),setTimeout(()=>{F.uBlink.value.x=0,tt(),Math.random()<.2&&setTimeout(()=>{F.uBlink.value.x=1,tt(),setTimeout(()=>{F.uBlink.value.x=0,tt()},110)},160)},120)),v()},2400+Math.random()*3600)})();let Te=new Map,xe=!1,Se=null,an=0,on=1;r.addEventListener("pointerdown",v=>{de();try{r.setPointerCapture(v.pointerId)}catch{}if(Te.set(v.pointerId,{x:v.clientX,y:v.clientY}),Te.size===1&&(xe=!0,Se={x:v.clientX,y:v.clientY,t:performance.now(),moved:0},J.vy=0,Ce(v),I&&g==="dress"&&na(v),g==="build"&&!O&&!z)){le(v);let w=xt();H=w&&w.object.userData.brick||null}if(Te.size===2){let[w,F]=[...Te.values()];an=Math.hypot(w.x-F.x,w.y-F.y),on=J.zoom,Se=null,Ie&&yt(!1),V&&ct(),H=null}}),r.addEventListener("pointerleave",v=>{v.pointerType!=="touch"&&!Te.size&&(M.preview(null),tt())}),r.addEventListener("pointermove",v=>{let w=Te.get(v.pointerId);if(!w){v.pointerType!=="touch"&&!Te.size&&Ce(v);return}let F=v.clientX-w.x,K=v.clientY-w.y;if(w.x=v.clientX,w.y=v.clientY,Te.size===2){let[rt,wt]=[...Te.values()];J.zoom=re.clamp(on*Math.hypot(rt.x-wt.x,rt.y-wt.y)/(an||1),.85,J.zmax),tt();return}if(Se&&(Se.moved+=Math.abs(F)+Math.abs(K),Se.moved>=10&&!V&&M.preview(null)),Ie){(!Se||Se.moved>=6)&&X(v);return}if(H&&!V&&Se&&Se.moved>=8&&H.obj&&(V=H,M.lift(V),t.sfx.tap()),V){W(v);return}H||(J.yaw+=F*.011,J.vy=F*.011*.6,J.pitch=re.clamp(J.pitch+K*.004,J.lo,J.hi),lt&&ft(!1),tt())});let B=v=>{if(Te.delete(v.pointerId)&&Te.size===0){xe=!1;let w=Se&&Se.moved<10&&performance.now()-Se.t<700;V?ct():Ie?yt(w):w?be(v):M.preview(null),Se=null,H=null,tt()}};r.addEventListener("pointerup",B),r.addEventListener("pointercancel",B),r.addEventListener("wheel",v=>{v.preventDefault(),J.zoom=re.clamp(J.zoom*Math.exp(-v.deltaY*.0015),.85,J.zmax),tt()},{passive:!1});let Oe=new Nr;function le(v){let w=r.getBoundingClientRect();Oe.setFromCamera(new Zt((v.clientX-w.left)/w.width*2-1,-(v.clientY-w.top)/w.height*2+1),h)}function be(v){if(le(v),g==="build")return Gt();let w=Oe.intersectObject(R.root,!0)[0];if(!w)return;let F={head:"face",hair:"hair",top:"top",bottom:"bottom",cape:"cape"}[w.object.userData.cat],K=/^arm/.test(w.object.userData.piece)&&ki(w.object);F&&(t.sfx.tap(),Ke(F),K?Pt(K):Yt([{head:"head"}[w.object.userData.cat]||w.object.userData.cat]))}function xt(v){let w=[...M.plate,...M.bricks.map(F=>F.obj).filter(F=>F&&F!==v)];return Oe.intersectObjects(w,!0)[0]}function Ce(v){if(g!=="build"||O||z||V){V||M.preview(null);return}le(v);let w=xt();M.preview(b,L,U,w?M.cellOf(w):null),tt()}function Bt(v){let w=M.place(b,b==="doll"?N:L,U,v);if(!w)return M.preview(b,L,U,v),M.nope(),t.sfx.tap(),null;M.preview(null),P=w,j(),b==="doll"&&setTimeout(()=>t.sfx.chime(),280);let F=M.bricks.length;return[10,25,50,100,200].includes(F)&&setTimeout(()=>{ut(),t.sfx.chime()},300),w}function Gt(){let v=xt();if(!v)return;let w=v.object.userData.brick;if(O){w&&(M.remove(w),t.sfx.tap(),j());return}if(z){w&&M.paint(w,L)?(t.sfx.click(1.2),j()):t.sfx.tap();return}let F=M.cellOf(v);F&&Bt(F)}let A=new vn,x=new k;function W(v){le(v);let w=xt(V.obj),F=w?M.cellOf(w):null,K=null;F||(A.setFromNormalAndCoplanarPoint(we,M.group.getWorldPosition(x)),Oe.ray.intersectPlane(A,x)&&(K=M.group.worldToLocal(x.clone()),K.clampLength(0,110))),M.hover(V,F,K),tt()}function ct(){let v=M.land(V),w=V;V=null,H=null,v==="away"?(t.sfx.tap(),P=null):P=w,j(),tt()}function at(v){let w=u.shadow.camera;Object.assign(w,v?{left:-95,right:95,top:110,bottom:-75}:{left:-30,right:30,top:60,bottom:-10}),w.updateProjectionMatrix(),u.shadow.mapSize.set(v?2048:1024,v?2048:1024),u.shadow.map&&(u.shadow.map.dispose(),u.shadow.map=null)}function pt(v){if(v===g)return;g=v,n.dataset.m=v,i.querySelectorAll(".dz-m").forEach(F=>F.setAttribute("aria-pressed",F.dataset.mode===v));let w=v==="build";w&&(I&&cl(),ft(!1));for(let F of[S,m,p,R.root])F.visible=!w;M.group.visible=w,w?mt():V&&ct(),at(w),J=Y[v],J.vy=0,cn(),ra(),tt()}i.querySelector(".dz-mode").addEventListener("click",v=>{let w=v.target.closest(".dz-m");w&&(t.sfx.tap(),pt(w.dataset.mode))});let Mt=()=>{try{return JSON.parse(localStorage.getItem(vd)||"{}")}catch{return{}}};function j(){try{let v=Mt();v[bt]=M.save(),localStorage.setItem(vd,JSON.stringify(v))}catch{}}function it(){M.load(Mt()[bt])||M.put({kind:"doll",color:"me",r:0,...M.fit("doll",0,4,11)},!1)}function mt(){let v=JSON.stringify(R.spec);for(let w of M.dolls)w.obj&&(w.obj.userData.pending||w.color==="me"&&w.look!==v)&&M.remake(w)}let I=!1,st=v=>v==="top"||v==="cape"?En.torso:v==="head"||v==="hair"?En.head:0;function Q(v,w){w.position.y=st(v),w.position.z=0}let vt=(()=>{let v=document.createElement("canvas");v.width=v.height=64;let w=v.getContext("2d"),F=w.createRadialGradient(32,32,0,32,32,30);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.25,"rgba(255,255,255,.55)"),F.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=F,w.fillRect(0,0,64,64),w.fillStyle="#fff",w.beginPath();for(let rt=0;rt<8;rt++){let wt=rt*Math.PI/4,Kt=rt%2?5:30;w.lineTo(32+Math.sin(wt)*Kt,32+Math.cos(wt)*Kt)}w.closePath(),w.fill();let K=new jn(v);return K.colorSpace=We,K})(),dt={bottom:8,top:31,cape:31,head:47,hair:50};function gt(v,w){return{bottom:w.bottomC,top:w.topC,cape:w.capeC||"#bfe6ff",head:w.skin,hair:w.hairC}[v]||"#ffffff"}function Dt(v,{n:w=26,col:F="#ffffff",speed:K=15,up:rt=.9,life:wt=560,size:Kt=2.4,ring:Wt=0,fall:Ge=12,spread:De=0}={}){if(js)return;let je=new Float32Array(w*3),_n=[],Zn=[],Fn=new Ot(F).lerp(new Ot("#ffffff"),.35);for(let xn=0;xn<w;xn++){let wn=Wt?xn/w*Math.PI*2:Math.random()*Math.PI*2,ar=K*(Wt?1:.5+Math.random()),hl=Wt?.25:Math.random()*rt+.2;_n.push([Math.cos(wn)*ar,hl*ar,Math.sin(wn)*ar]),Zn.push(Wt?[Math.cos(wn)*Wt,0,Math.sin(wn)*Wt]:[(Math.random()-.5)*De,Math.random()*De*.3,(Math.random()-.5)*De])}let $n=new Ze;$n.setAttribute("position",new Xe(je,3));let Vi=new Ns({map:vt,color:Fn,size:Kt,transparent:!0,depthWrite:!1,blending:Ur}),Wi=new Tr($n,Vi);Wi.position.copy(v),f.add(Wi),ht(wt,xn=>{for(let wn=0;wn<w;wn++){let[ar,hl,bd]=_n[wn],[Td,Ed,wd]=Zn[wn];je[wn*3]=Td+ar*xn*.5,je[wn*3+1]=Ed+hl*xn*.5-Ge*xn*xn,je[wn*3+2]=wd+bd*xn*.5}$n.attributes.position.needsUpdate=!0,Vi.opacity=1-xn*xn,Vi.size=Kt*(1-xn*.5)},()=>{f.remove(Wi),$n.dispose(),Vi.dispose()})}function jt(v,w){g==="dress"&&Dt(new k(0,dt[v]||30,0),{col:w})}function ut(){Dt(new k(0,70,0),{n:90,col:"#dff4ff",speed:6,up:.2,life:1800,size:3.2,fall:75,spread:120})}function Ut(v,{quiet:w=!1,stagger:F=0}={}){let K=R.diff(v);if(!K.size)return;let rt=R.build(v,K),wt=["bottom","top","cape","head","hair"].filter(Wt=>rt[Wt]),Kt=R.place(rt,!0);R.spec={...v},I&&(Un().some(Wt=>Wt.userData.off)?nr():ta()),Vt(),de(),js||ht(170,Wt=>{let Ge=Math.sin(Wt*Math.PI);R.root.scale.set(1+Ge*.02,1-Ge*.045,1+Ge*.02)},()=>R.root.scale.setScalar(1)),Kt.forEach((Wt,Ge)=>{let De=Wt.position.x,je=Wt.position.y,_n=Wt.scale.x,Zn=Ge%2?1:-1;ht(300,Fn=>{let $n=M3(Fn);Wt.position.x=De+Zn*$n*18,Wt.position.y=je+Math.sin(Fn*Math.PI*.8)*9,Wt.rotation.z=-Zn*$n*2.2,Wt.scale.setScalar(_n*(1-$n*.7))},()=>R.drop(Wt))}),wt.forEach((Wt,Ge)=>{let De=rt[Wt];Q(Wt,De);let je=De.position.y,_n=140+Ge*(F||70);De.position.y=je+22,De.scale.setScalar(.001);let Zn=performance.now();ht(_n+420,()=>{let Fn=(performance.now()-Zn-_n)/420;if(Fn<0)return;let $n=jr(Math.min(1,Fn));De.position.y=je+22*(1-$n);let Vi=Math.min(1,Fn*1.7),Wi=Vi<1?Vi*1.08:1.08-.08*Math.min(1,(Fn-1/1.7)/.3),xn=Fn>.72?1-Math.sin((Fn-.72)/.28*Math.PI)*.07:1;De.scale.set(Wi,Wi*xn,Wi)},()=>{De.position.y=je,De.scale.setScalar(1),w||jt(Wt,gt(Wt,v))})}),w||setTimeout(()=>t.sfx.click(),140+(wt.length-1)*(F||70)+300)}function Yt(v){for(let w of v){let F=R.slot[w];if(!F)continue;let K=st(w);ht(320,rt=>{F.position.y=K+Math.sin(rt*Math.PI)*2.2},()=>{F.position.y=K})}}let Et={hair:[-21,51,0,0,.7,0],head:[21,50,2,0,-.45,0],armR:[-26,33,2,0,0,-.45],armL:[26,33,2,0,0,.45],torso:[-21,13,6,0,.45,0],skirt:[0,15,-24,0,0,0],hips:[20,7,8,0,-.5,0],cape:[0,21,-19,0,0,0]},ce=Object.keys(Et),Re=7.5;function Nn(v){if(v.userData.mid)return v.userData.mid;let w=new Ye,F=new Ye,K=new se;v.updateMatrixWorld(!0);let rt=v.matrixWorld.clone().invert();return v.traverse(wt=>{wt.isMesh&&(wt.geometry.boundingBox||wt.geometry.computeBoundingBox(),w.union(F.copy(wt.geometry.boundingBox).applyMatrix4(K.multiplyMatrices(rt,wt.matrixWorld))))}),v.userData.mid=w.getCenter(new k)}let Qs={hips:.82,skirt:.86,torso:.95,cape:1,armR:1.1,armL:1.16,head:1.26,hair:1.4};function Un(){let v=[];for(let w in R.slot)for(let F of R.slot[w].children)F.userData.home&&F.userData.piece!=="legs"&&v.push(F);return v.sort((w,F)=>ce.indexOf(w.userData.piece)-ce.indexOf(F.userData.piece))}function zi(v){for(let w in R.slot)for(let F of R.slot[w].children)if(F.userData.piece===v)return F;return null}let ki=v=>{for(;v&&!v.userData.home;)v=v.parent;return v},qn=0,Ie=null,tr=0,er=new Pn({transparent:!0,depthWrite:!1,uniforms:{uC:{value:new Ot("#cdeeff")},uA:{value:0}},vertexShader:"varying vec3 vN, vV; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec3 vN, vV; void main() { float r = 1. - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uC, uA * (.06 + .62 * r * r * r)); }"}),ii=null;function Hi(v){let w=v.isMesh?new ge(v.geometry,er):new ye;w.position.copy(v.position),w.quaternion.copy(v.quaternion),w.scale.copy(v.scale),v.isMesh&&(w.raycast=()=>{},w.renderOrder=2);for(let F of v.children)(F.isMesh||F.isGroup)&&w.add(Hi(F));return w}function nr(){Gi(),ii=new ye,R.root.add(ii);for(let v in R.slot){let w=new ye;w.position.y=st(v),ii.add(w);for(let F of R.slot[v].children)if(F.userData.home&&F.userData.piece!=="legs"){let K=Hi(F);K.position.copy(F.userData.home.p),K.quaternion.copy(F.userData.home.q),K.visible=!!F.userData.off,F.userData.ghost=K,w.add(K)}}}function Gi(){ii&&(ii.removeFromParent(),ii=null)}let si=(v,w)=>{let F=qn;ht(650,K=>{qn=F+(v-F)*jr(K)},w)};function Qr(v,w,F,K,rt,wt){let Kt=v.position.clone(),Wt=v.quaternion.clone(),Ge=performance.now(),De=++tr,je=Math.min(6,Kt.distanceTo(w)*.35);v.userData.flight=De,v.userData.busy=!0,ht(K+rt,()=>{if(v.userData.flight!==De)return;let _n=Math.min(1,Math.max(0,(performance.now()-Ge-rt)/K)),Zn=jr(_n);v.position.lerpVectors(Kt,w,Zn),v.position.y+=Math.sin(_n*Math.PI)*je,v.quaternion.slerpQuaternions(Wt,F,Zn)},()=>{v.userData.flight===De&&(v.position.copy(w),v.quaternion.copy(F),v.userData.busy=!1,wt&&wt())})}function ir(v,w=0){let F=Et[v.userData.piece]||[0,60,0],K=new nn().setFromEuler(new kn(F[3]||0,F[4]||0,F[5]||0)),rt=new k(F[0],F[1]-st(gd[v.userData.piece]),F[2]).sub(Nn(v).clone().applyQuaternion(K));v.userData.off=!0,v.userData.at=rt,v.userData.atQ=K,v.userData.ghost&&(v.userData.ghost.visible=!0),Qr(v,rt,K,460,w),setTimeout(()=>t.sfx.tap(),w+40)}function ls(v,w=0,F=!1){let K=v.userData.home;v.userData.off=!1,Qr(v,K.p,K.q,F?380:260,w,()=>{if(v.userData.ghost&&(v.userData.ghost.visible=!1),F)return;t.sfx.click(Qs[v.userData.piece]||1);let rt=new Ye().setFromObject(v),wt=f.worldToLocal(rt.getCenter(new k));Dt(wt,{n:14,ring:Math.min(5,(rt.max.x-rt.min.x)*.4),speed:8,life:380,size:2.2,fall:3,col:"#ffffff"});let Kt=v.scale.clone();ht(170,Wt=>{let Ge=Math.sin(Wt*Math.PI);v.scale.set(Kt.x*(1+Ge*.05),Kt.y*(1-Ge*.08),Kt.z*(1+Ge*.05))},()=>v.scale.copy(Kt)),I&&Un().every(Wt=>!Wt.userData.off)&&ta()})}function ta(){I=!1,e("[data-act=apart]").setAttribute("aria-pressed",!1),si(0,()=>{I||Gi()}),setTimeout(()=>{t.sfx.chime(),Dt(new k(0,30,0),{n:44,col:"#dff4ff",speed:17,life:950,spread:8}),Yt(["bottom","top","cape","head","hair"])},260)}function ea(v){if(Ie&&yt(!1),I=v,e("[data-act=apart]").setAttribute("aria-pressed",v),v){ft(!1),R.root.rotation.z=0;for(let w of["head","hair"])R.slot[w]&&(R.slot[w].rotation.y=0);nr(),Un().forEach((w,F)=>ir(w,60+F*70)),si(1)}else Un().filter(w=>w.userData.off||w.userData.busy).forEach((w,F)=>ls(w,F*50,!0)),setTimeout(()=>t.sfx.click(),330),si(0,()=>{I||Gi()})}function cl(){Ie=null,I=!1,qn=0,e("[data-act=apart]").setAttribute("aria-pressed",!1);for(let v of Un())v.userData.flight=0,v.userData.busy=!1,v.userData.off=!1,v.position.copy(v.userData.home.p),v.quaternion.copy(v.userData.home.q);Gi()}function na(v){le(v);let w=Oe.intersectObject(R.root,!0).filter(rt=>{let wt=ki(rt.object);return wt&&wt.userData.piece!=="legs"}),F=w.find(rt=>ki(rt.object).userData.off)||w[0],K=F&&ki(F.object);K&&(K.userData.flight=0,K.userData.busy=!0,Ie={g:K,plane:new vn().setFromNormalAndCoplanarPoint(h.getWorldDirection(new k),F.point),grab:K.parent.worldToLocal(F.point.clone()).sub(K.position)})}let y=new k,D=new k,Z=new k;function G(v,w){return v.parent.localToWorld(y.copy(w)),v.parent.localToWorld(D.copy(v.userData.home.p)),h.getWorldDirection(Z),y.sub(D),y.addScaledVector(Z,-y.dot(Z)).length()}function X(v){le(v);let w=new k;if(!Oe.ray.intersectPlane(Ie.plane,w))return;let F=Ie.g,K=F.userData.home,rt=F.parent.worldToLocal(w).sub(Ie.grab),wt=G(F,rt);Ie.lifted||(Ie.lifted=!0,t.sfx.tap(),F.userData.off||(F.userData.off=!0,F.userData.ghost&&(F.userData.ghost.visible=!0))),wt<Re&&rt.lerp(K.p,.6*(1-wt/Re)),F.position.copy(rt),wt<Re*2&&F.quaternion.slerp(K.q,.25),de()}function yt(v){let w=Ie.g;if(Ie=null,w.userData.busy=!1,v){w.userData.off?ls(w):ir(w);return}G(w,w.position)<Re?ls(w):(w.userData.off=!0,w.userData.at=w.position.clone(),w.userData.atQ=w.quaternion.clone(),w.userData.ghost&&(w.userData.ghost.visible=!0))}function Pt(v){if(v.userData.busy)return;v.userData.busy=!0;let w=v.userData.home.q.clone(),F=new nn;ht(1150,K=>{let rt=re.smoothstep(K,0,.22)*(1-re.smoothstep(K,.8,1));v.quaternion.copy(w).multiply(F.setFromAxisAngle(Me,-2.25*rt+Math.sin(K*Math.PI*8)*.2*rt))},()=>{v.quaternion.copy(w),v.userData.busy=!1})}function ft(v){lt=v,e("[data-act=spin]").setAttribute("aria-pressed",v),tt()}let bt=t.player,Nt=()=>{try{return JSON.parse(localStorage.getItem(xd)||"{}")}catch{return{}}};function Vt(){try{let v=Nt();v[bt]=R.spec,localStorage.setItem(xd,JSON.stringify(v))}catch{}}let te=v=>v&&$s[v.hair]&&sl[v.face]&&Fi[v.top]&&Oi[v.bottom]&&yi[v.cape],Lt=()=>{let v=Nt()[bt];return te(v)?v:{...os[1]}},Jt=new qr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Jt.setSize(240,240,!1),Jt.toneMapping=ks,Jt.toneMappingExposure=.95;let ve=new Ji;{let v=new as(Jt);ve.environment=v.fromScene(Md(),.02).texture,v.dispose(),ve.environmentIntensity=1}ve.add(new Fs("#fff1e4","#6b4a3c",.75));let pe=new Qi("#fff3e2",2);pe.position.set(40,80,90),ve.add(pe);let he=new en(24,1,1,1e3),Ne=new Ks(T),Rt=new Map;function He(v,{focus:w,lift:F=.12,pad:K=1.04}={}){ve.add(v),v.updateMatrixWorld(!0);let rt=new Ye().setFromObject(v);w==="face"&&(rt.min.y=En.head-11,rt.max.y=En.head+2,rt.min.x=-6,rt.max.x=6),w==="hair"&&rt.set(new k(-9,En.head-15,-8),new k(9,En.head+10,8));let wt=rt.getCenter(new k),Kt=rt.getSize(new k),Wt=Math.max(Kt.y,Kt.x,Kt.z*.8)/2*K,Ge=Wt/Math.tan(re.degToRad(12));he.position.set(wt.x,wt.y+Ge*F,wt.z+Ge),he.lookAt(wt);let De=[];v.traverse(je=>{let _n=je.material?.userData?.u;_n?.uBlink?.value.x&&(De.push(_n),_n.uBlink.value.x=0)}),Jt.render(ve,he);for(let je of De)je.uBlink.value.x=1;return ve.remove(v),Jt.domElement.toDataURL("image/png")}function oe(v,w,F){let K=w.join(",")+"|"+JSON.stringify(v);if(Rt.has(K))return Rt.get(K);Ne.spec={};let rt=Ne.build(v,new Set(w)),wt=new ye;for(let Wt of w)rt[Wt]&&wt.add(rt[Wt]);wt.rotation.y=-.42;let Kt=He(wt,{focus:F});for(let Wt of w)rt[Wt]&&Ne.drop(rt[Wt]);return Rt.set(K,Kt),Kt}function ri(v,w){let F="b|"+v+"|"+w;if(Rt.has(F))return Rt.get(F);let K=new ye;for(let wt of M.info[v].geos)K.add(new ge(wt,M.mat(w)));K.rotation.set(0,-.62,0);let rt=He(K,{lift:.7,pad:v==="tree"?1:1.25});return Rt.set(F,rt),rt}let Ue=e(".dz-tabs"),ln=e(".dz-opts"),mn=e(".dz-sw"),Yn=e(".dz-panel");Ue.innerHTML=yd.map(v=>`<button class="dz-tab" role="tab" data-cat="${v.id}" style="--t:${v.tint};--e:${v.edge}" aria-selected="false">${rn(v.id)}<span>${v.label}</span></button>`).join(""),Ue.addEventListener("click",v=>{let w=v.target.closest(".dz-tab");w&&(t.sfx.tap(),Ke(w.dataset.cat))});let Ft="doll",Pe=0;function Ke(v){Ft=v;let w=yd.find(F=>F.id===v);Yn.style.setProperty("--t",w.tint),Yn.style.setProperty("--e",w.edge),Ue.querySelectorAll(".dz-tab").forEach(F=>F.setAttribute("aria-selected",F.dataset.cat===v)),cn(),ra()}let me=()=>R.spec;function Le(){if(Ft==="doll")return os.map(w=>({id:w.id,label:w.label,on:!1,spec:w,slots:["bottom","top","cape","head","hair"]}));let v=me();return Object.entries(b3[Ft]).map(([w,F])=>{let K,rt;return Ft==="hair"?(K={...v,hair:w},rt=["head","hair"]):Ft==="face"?(K={...v,face:w},rt=["head"]):Ft==="top"?(K={...v,top:w,topC:F.color},rt=["top"]):Ft==="bottom"?(K={...v,bottom:w,bottomC:F.color},rt=["bottom"]):(K={...v,cape:w,capeC:F.color||v.capeC},rt=w==="none"?[]:["top","bottom","cape"]),{id:w,label:F.label,on:v[Ft]===w,spec:K,slots:rt,focus:Ft==="face"||Ft==="hair"?Ft:null}})}function cn(){if(g==="build")return Sd();let v=Le(),w=++Pe;ln.innerHTML=v.map(rt=>`<button class="dz-o" data-id="${rt.id}" aria-label="${rt.label}" aria-pressed="${rt.on}">${rt.slots.length?'<img alt="">':rn("none")}</button>`).join(""),ln.scrollTop=0,ln.scrollLeft=0;let F=0,K=()=>{if(w!==Pe||F>=v.length)return;let rt=v[F],wt=ln.children[F]?.querySelector("img");F++,wt&&(wt.src=oe(rt.spec,rt.slots,rt.focus),wt.onload=()=>wt.classList.add("in")),setTimeout(K,0)};requestAnimationFrame(K)}let ia=["me",...os.map(v=>v.id)],Vc=v=>v.startsWith("doll:")?b==="doll"&&N===v.slice(5):v===b;function Sd(){let v=++Pe,w=[...ia.map(wt=>"doll:"+wt),...Gc.filter(wt=>M.info[wt])],F=wt=>wt==="doll:me"?"\u05D4\u05D1\u05D5\u05D1\u05D4 \u05E9\u05DC\u05D9":wt.startsWith("doll:")?os.find(Kt=>Kt.id===wt.slice(5)).label:"\u05DC\u05D1\u05E0\u05D4";ln.innerHTML=w.map(wt=>`<button class="dz-o${wt.startsWith("doll:")?" dl":""}" data-id="${wt}" aria-label="${F(wt)}" aria-pressed="${Vc(wt)}"><img alt="" draggable="false"></button>`).join("");let K=0,rt=()=>{if(v!==Pe||K>=w.length)return;let wt=w[K],Kt=ln.children[K]?.querySelector("img");K++,Kt&&(Kt.src=wt.startsWith("doll:")?oe(E(wt.slice(5)),["bottom","top","cape","head","hair"]):ri(wt,L),Kt.onload=()=>Kt.classList.add("in")),setTimeout(rt,0)};requestAnimationFrame(rt)}function Wc(v){v.startsWith("doll:")?(b="doll",N=v.slice(5)):b=v,sa(null),ln.querySelectorAll(".dz-o").forEach(w=>w.setAttribute("aria-pressed",Vc(w.dataset.id)))}function Xc(){let v=new Ot(L===Bi?"#bfeff5":L),w=.2126*v.r+.7152*v.g+.0722*v.b,F=e("[data-act=paint]");F.style.setProperty("--pc",L===Bi?"#bfeff5":L),F.style.setProperty("--pf",w>.35?"#1b1030":"#ffffff")}function sa(v){O=v==="erase",z=v==="paint",e("[data-act=erase]").setAttribute("aria-pressed",O),e("[data-act=paint]").setAttribute("aria-pressed",z),v&&M.preview(null)}let gn=null,ai=null,qc=0;ln.addEventListener("pointerdown",v=>{let w=g==="build"&&v.isPrimary&&v.target.closest(".dz-o");gn=w?{id:w.dataset.id,el:w,pid:v.pointerId,x:v.clientX,y:v.clientY,on:!1}:null});let Yc=v=>{let w=r.getBoundingClientRect();return v.clientX>=w.left&&v.clientX<=w.right&&v.clientY>=w.top&&v.clientY<=w.bottom};addEventListener("pointermove",v=>{if(!gn||v.pointerId!==gn.pid)return;let w=v.clientX-gn.x,F=v.clientY-gn.y;if(!gn.on){if(!(innerHeight>innerWidth?F<-14&&-F>Math.abs(w)*1.2:Math.abs(w)>14&&Math.abs(w)>Math.abs(F)*1.2)){Math.hypot(w,F)>14&&(gn=null);return}gn.on=!0,Wc(gn.id),t.sfx.tap(),ai=document.createElement("div"),ai.className="dz-chip",ai.style.setProperty("--t",b==="doll"?"#8346c2":L),ai.innerHTML=`<img alt="" src="${gn.el.querySelector("img")?.src||""}">`,document.body.appendChild(ai)}ai.style.transform=`translate(${v.clientX}px,${v.clientY}px)`;let K=Yc(v);if(ai.style.opacity=K?0:1,K){le(v);let rt=xt();M.preview(b,L,U,rt?M.cellOf(rt):null)}else M.preview(null);tt()});let Zc=v=>{if(!gn||v.pointerId!==gn.pid)return;let w=gn;if(gn=null,!!w.on){if(ai?.remove(),ai=null,qc=performance.now(),v.type==="pointerup"&&Yc(v)){le(v);let F=xt(),K=F&&M.cellOf(F);if(K){Bt(K),tt();return}}M.preview(null),tt()}};addEventListener("pointerup",Zc),addEventListener("pointercancel",Zc),ln.addEventListener("click",v=>{let w=v.target.closest(".dz-o");if(!w)return;if(g==="build"){performance.now()-qc>400&&(Wc(w.dataset.id),t.sfx.tap());return}let F=Le().find(K=>K.id===w.dataset.id);if(F){if(Ft==="doll")Ut({...F.spec},{stagger:90});else{let K=me(),rt={...K,[Ft]:F.id};if(Ft==="top"&&K.top!==F.id&&(rt.topC=Fi[F.id].color),Ft==="bottom"&&K.bottom!==F.id&&(rt.bottomC=Oi[F.id].color),Ft==="cape"&&yi[F.id].color&&K.cape!==F.id&&(rt.capeC=yi[F.id].color),K[Ft]===F.id){Yt(T3[Ft]),t.sfx.tap();return}Ut(rt)}ln.querySelectorAll(".dz-o").forEach(K=>K.setAttribute("aria-pressed",Ft!=="doll"&&K===w)),Ft!=="face"&&Ft!=="doll"&&ra()}});function cs(v,w,F){let K=me()[F];return`<div class="dz-row" data-key="${F}">${rn(v)}${w.map(rt=>`<button class="dz-c" style="--c:${rt}" data-c="${rt}" aria-label="\u05E6\u05D1\u05E2" aria-pressed="${K===rt}"></button>`).join("")}</div>`}function ra(){if(g==="build"){mn.innerHTML=`<div class="dz-row" data-key="brick">${rn("brick")}${ll.map(w=>`<button class="dz-c" style="--c:${w===Bi?"linear-gradient(135deg,#e8fbff,#9fdbe6)":w}" data-c="${w}" aria-label="\u05E6\u05D1\u05E2" aria-pressed="${w===L}"></button>`).join("")}</div><div class="dz-row" data-key="plate">${rn("plate")}${Kr.map(w=>`<button class="dz-c" style="--c:${w}" data-c="${w}" aria-label="\u05E6\u05D1\u05E2 \u05D4\u05DC\u05D5\u05D7" aria-pressed="${w===M.plateColor}"></button>`).join("")}</div>`;return}let v=me();mn.innerHTML=Ft==="hair"?cs("hair",zc,"hairC"):Ft==="face"?cs("skin",Bc,"skin")+cs("eye",kc,"eyes"):Ft==="top"?cs("top",Zs,"topC"):Ft==="bottom"?cs("bottom",Zs,"bottomC"):Ft==="cape"&&v.cape!=="none"?cs("cape",Zs,"capeC"):""}mn.addEventListener("click",v=>{let w=v.target.closest(".dz-c");if(!w)return;let F=w.closest(".dz-row").dataset.key,K=me();if(F==="brick"||F==="plate"){t.sfx.tap(),F==="brick"?(L=w.dataset.c,Xc(),O&&sa(null),cn()):(M.setPlate(w.dataset.c),j(),tt()),w.closest(".dz-row").querySelectorAll(".dz-c").forEach(rt=>rt.setAttribute("aria-pressed",rt===w));return}K[F]!==w.dataset.c&&(Ut({...K,[F]:w.dataset.c},{stagger:40}),w.closest(".dz-row").querySelectorAll(".dz-c").forEach(rt=>rt.setAttribute("aria-pressed",rt===w)),clearTimeout(mn.t),mn.t=setTimeout(cn,500))});let sr=v=>{let w=Object.keys(v);return w[Math.random()*w.length|0]},rr=v=>v[Math.random()*v.length|0];e(".dz-tools").addEventListener("click",v=>{let w=v.target.closest(".dz-t");if(!w)return;let F=w.dataset.act;if(F==="mix"){let K=sr(Fi),rt=sr(Oi),wt=Math.random()<.45?sr(yi):"none";if(Ut({hair:sr($s),hairC:rr(zc),skin:rr(Bc),face:sr(sl),eyes:rr(kc),top:K,topC:Math.random()<.5?Fi[K].color:rr(Zs),bottom:rt,bottomC:Math.random()<.5?Oi[rt].color:rr(Zs),cape:wt,capeC:yi[wt].color||"#8b2635"},{stagger:110}),setTimeout(()=>t.sfx.chime(),900),!lt){let Kt=J.yaw;ht(1400,Wt=>{J.yaw=Kt+jr(Wt)*Math.PI*2})}setTimeout(()=>{cn(),ra()},700)}else F==="apart"?ea(!I):F==="spin"?(t.sfx.tap(),ft(!lt)):F==="undo"?M.undo()&&(t.sfx.tap(),j()):F==="turn"?(U=(U+1)%4,t.sfx.tap(),P&&P.obj&&M.bricks.includes(P)&&(M.turn(P),j())):F==="erase"?(sa(O?null:"erase"),t.sfx.tap()):F==="paint"?(sa(z?null:"paint"),t.sfx.tap()):F==="trash"&&M.clear()&&(t.sfx.chime(),j())}),R.set(Lt());for(let v in R.slot)Q(v,R.slot[v]);return it(),Xc(),Ct(),Ke("doll"),n.classList.add("ready"),{show(v){nt=!0,v!==void 0&&v!==bt&&(bt=v,Ut(Lt(),{quiet:!0}),it(),g==="build"&&mt()),Ct(),Ke(Ft),tt()},hide(){nt=!1,lt=!1,e("[data-act=spin]").setAttribute("aria-pressed",!1)},dev:{doll:R,kick:()=>tt(),set:v=>Ut({...R.spec,...v},{quiet:!0}),view:v=>{Object.assign(J,v),ot(),tt()},still:(v=!0)=>{if(qt=v,v){R.root.rotation.z=0;for(let w of["head","hair"])R.slot[w]&&(R.slot[w].rotation.y=0);for(let w of["armL","armR"])zi(w)?.quaternion.identity()}tt()},apart:v=>ea(v),pieces:()=>Un(),wave:v=>Pt(zi(v)),frame:()=>St(performance.now()),onScreen:v=>{let w=zi(v),F=r.getBoundingClientRect(),K=Wt=>(Wt.project(h),[F.left+(Wt.x+1)/2*F.width,F.top+(1-Wt.y)/2*F.height]),rt=Nn(w),wt=w.localToWorld(rt.clone()),Kt=w.parent.localToWorld(rt.clone().applyQuaternion(w.userData.home.q).add(w.userData.home.p));return{now:K(wt),home:K(Kt),off:!!w.userData.off}},cam:()=>h,scene:()=>o,renderer:()=>a,builder:()=>M,hires:v=>{C=v?1:.5},lights:v=>{for(let[w,F]of[[u,"key"],[d,"rim"]])F in v&&(w.visible=v[F]);o.traverse(w=>{w.isHemisphereLight&&"hemi"in v&&(w.visible=v.hemi)}),"env"in v&&(o.environmentIntensity=v.env)}}}}export{vg as mount};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
