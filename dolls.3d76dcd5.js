var wh=0,Hl=1,Ah=2;var es=1,Rh=2,zs=3,Ni=0,je=1,mn=2,ns=0,Hs=1,Fr=2,Gl=3,Vl=4,Ch=5;var is=100,Ph=101,Ih=102,Lh=103,Dh=104,Nh=200,Uh=201,Fh=202,Oh=203,Wl=204,Xl=205,Bh=206,kh=207,zh=208,Hh=209,Gh=210,Vh=211,Wh=212,Xh=213,qh=214,La=0,Da=1,Na=2,As=3,Ua=4,Fa=5,Oa=6,Ba=7,ql=0,Yh=1,Zh=2,ei=0,Yl=1,Zl=2,$l=3,Jl=4,Kl=5,jl=6,Gs=7;var Ql=300,ss=301,Vs=302,oo=303,lo=304,Rs=1e3,Cn=1001,ka=1002,Ze=1003,$h=1004;var Or=1005;var dn=1006,co=1007;var Hn=1008;var Mn=1009,tc=1010,ec=1011,Ws=1012,ho=1013,Gn=1014,Ln=1015,Vn=1016,uo=1017,fo=1018,rs=1020,nc=35902,ic=35899,sc=1021,rc=1022,Wn=1023,mi=1026,vi=1027,po=1028,mo=1029,Ui=1030,go=1031;var _o=1033,Br=33776,kr=33777,zr=33778,Hr=33779,xo=35840,yo=35841,vo=35842,Mo=35843,So=36196,bo=37492,To=37496,Eo=37488,wo=37489,Gr=37490,Ao=37491,Ro=37808,Co=37809,Po=37810,Io=37811,Lo=37812,Do=37813,No=37814,Uo=37815,Fo=37816,Oo=37817,Bo=37818,ko=37819,zo=37820,Ho=37821,Go=36492,Vo=36494,Wo=36495,Xo=36283,qo=36284,Vr=36285,Yo=36286;var gr=2300,za=2301,Pa=2302,Ll=2303,Dl=2400,Nl=2401,Ul=2402;var Jh=3200;var Zo=0,Kh=1,Mi="",qe="srgb",_r="srgb-linear",xr="linear",pe="srgb";var Ia=7680;var jh=519,Qh=512,tu=513,eu=514,ac=515,nu=516,iu=517,oc=518,lc=519,su=35044;var cc="300 es",Pn=2e3,Cs=2001;function Cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){let i=yr("canvas");return i.style.display="block",i}var Jc={},Ps=null;function hc(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function au(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=au(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=au(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ji(...i){let t=i.join(" ");t in Jc||(Jc[t]=!0,zt(...i))}function ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lu={[La]:La,[Na]:Oa,[Ua]:Ua,[As]:Fa,[Da]:Da,[Oa]:Na,[Ba]:Ba,[Fa]:As},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kc=1234567,pr=Math.PI/180,Is=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function uc(i,t){return(i%t+t)%t}function Id(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ld(i,t,e){return i!==t?(e-i)/(t-i):0}function mr(i,t,e){return(1-e)*i+e*t}function Dd(i,t,e,n){return mr(i,t,1-Math.exp(-e*n))}function Nd(i,t=1){return t-Math.abs(uc(i,t*2)-t)}function Ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Od(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bd(i,t){return i+Math.random()*(t-i)}function kd(i){return i*(.5-Math.random())}function zd(i){i!==void 0&&(Kc=i);let t=Kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hd(i){return i*pr}function Gd(i){return i*Is}function Vd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(i,t){if(t.constructor===Float32Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hu(i,t){if(t.constructor===Float32Array)return i;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ae={DEG2RAD:pr,RAD2DEG:Is,generateUUID:Xs,clamp:ee,euclideanModulo:uc,mapLinear:Id,inverseLerp:Ld,lerp:mr,damp:Dd,pingpong:Nd,smoothstep:Ud,smootherstep:Fd,randInt:Od,randFloat:Bd,randFloatSpread:kd,seededRandom:zd,degToRad:Hd,radToDeg:Gd,isPowerOfTwo:Vd,ceilPowerOfTwo:Wd,floorPowerOfTwo:dc,setQuaternionFromProperEuler:Xd,normalize:hu,denormalize:cu},xc=class xc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xc.prototype.isVector2=!0;var $t=xc,rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*x;p<0&&(d=-d,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),R=Math.sin(b);m=Math.sin(m*b)/R,o=Math.sin(o*b)/R,c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+x*o;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yc=class yc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yc.prototype.isVector3=!0;var z=yc,dl=new z,jc=new rn,vc=class vc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],b=s[1],R=s[4],E=s[7],C=s[2],S=s[5],_=s[8];return r[0]=a*x+o*b+c*C,r[3]=a*p+o*R+c*S,r[6]=a*m+o*E+c*_,r[1]=l*x+h*b+u*C,r[4]=l*p+h*R+u*S,r[7]=l*m+h*E+u*_,r[2]=d*x+f*b+g*C,r[5]=d*p+f*R+g*S,r[8]=d*m+f*E+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vc.prototype.isMatrix3=!0;var qt=vc,fl=new qt,Qc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var se=qd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=yr("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,Ls=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Zd=0,ml=new z,fn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=dn,a=Hn,o=Wn,c=Mn,l=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Xs(),this.name="",this.source=new Ls(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ql;fn.DEFAULT_ANISOTROPY=1;var Mc=class Mc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(l+1)/2,E=(f+1)/2,C=(m+1)/2,S=(h+d)/4,_=(u+x)/4,T=(g+p)/4;return R>E&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=S/n,r=_/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=S/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mc.prototype.isVector4=!0;var de=Mc,Ga=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ls(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ao=class ao{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,p)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Jd)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),bi.crossVectors(n,Sn),bi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),bi.crossVectors(n,Sn)),bi.normalize(),oa.crossVectors(Sn,bi),s[0]=bi.x,s[4]=oa.x,s[8]=Sn.x,s[1]=bi.y,s[5]=oa.y,s[9]=Sn.y,s[2]=bi.z,s[6]=oa.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],b=n[3],R=n[7],E=n[11],C=n[15],S=s[0],_=s[4],T=s[8],N=s[12],L=s[1],U=s[5],O=s[9],k=s[13],P=s[2],H=s[6],V=s[10],Y=s[14],J=s[3],q=s[7],et=s[11],ot=s[15];return r[0]=a*S+o*L+c*P+l*J,r[4]=a*_+o*U+c*H+l*q,r[8]=a*T+o*O+c*V+l*et,r[12]=a*N+o*k+c*Y+l*ot,r[1]=h*S+u*L+d*P+f*J,r[5]=h*_+u*U+d*H+f*q,r[9]=h*T+u*O+d*V+f*et,r[13]=h*N+u*k+d*Y+f*ot,r[2]=g*S+x*L+p*P+m*J,r[6]=g*_+x*U+p*H+m*q,r[10]=g*T+x*O+p*V+m*et,r[14]=g*N+x*k+p*Y+m*ot,r[3]=b*S+R*L+E*P+C*J,r[7]=b*_+R*U+E*H+C*q,r[11]=b*T+R*O+E*V+C*et,r[15]=b*N+R*k+E*Y+C*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],p=t[11],m=t[15],b=c*f-l*d,R=o*f-l*u,E=o*d-c*u,C=a*f-l*h,S=a*d-c*h,_=a*u-o*h;return e*(x*b-p*R+m*E)-n*(g*b-p*C+m*S)+s*(g*R-x*C+m*_)-r*(g*E-x*S+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],p=t[14],m=t[15],b=e*o-n*a,R=e*c-s*a,E=e*l-r*a,C=n*c-s*o,S=n*l-r*o,_=s*l-r*c,T=h*x-u*g,N=h*p-d*g,L=h*m-f*g,U=u*p-d*x,O=u*m-f*x,k=d*m-f*p,P=b*k-R*O+E*U+C*L-S*N+_*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(o*k-c*O+l*U)*H,t[1]=(s*O-n*k-r*U)*H,t[2]=(x*_-p*S+m*C)*H,t[3]=(d*S-u*_-f*C)*H,t[4]=(c*L-a*k-l*N)*H,t[5]=(e*k-s*L+r*N)*H,t[6]=(p*E-g*_-m*R)*H,t[7]=(h*_-d*E+f*R)*H,t[8]=(a*O-o*L+l*T)*H,t[9]=(n*L-e*O-r*T)*H,t[10]=(g*S-x*E+m*b)*H,t[11]=(u*E-h*S-f*b)*H,t[12]=(o*N-a*U-c*T)*H,t[13]=(e*U-n*N+s*T)*H,t[14]=(x*R-g*C-p*b)*H,t[15]=(h*C-u*R+d*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,p=a*u,m=o*u,b=c*l,R=c*h,E=c*u,C=n.x,S=n.y,_=n.z;return s[0]=(1-(x+m))*C,s[1]=(f+E)*C,s[2]=(g-R)*C,s[3]=0,s[4]=(f-E)*S,s[5]=(1-(d+m))*S,s[6]=(p+b)*S,s[7]=0,s[8]=(g+R)*_,s[9]=(p-b)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),c=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let l=1/a,h=1/o,u=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Pn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Pn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Cs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Pn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Cs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ao.prototype.isMatrix4=!0;var re=ao,fs=new z,On=new re,$d=new z(0,0,0),Jd=new z(1,1,1),bi=new z,oa=new z,Sn=new z,eh=new re,nh=new rn,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ds=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,ih=new z,ps=new rn,ci=new re,la=new z,lr=new z,jd=new z,Qd=new rn,sh=new z(1,0,0),rh=new z(0,1,0),ah=new z(0,0,1),oh={type:"added"},t1={type:"removed"},ms={type:"childadded",child:null},gl={type:"childremoved",child:null},Ke=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new zn,n=new rn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ds,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(lr,la,this.up):ci.lookAt(la,lr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ci),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),ms.child=t,this.dispatchEvent(ms),ms.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t1),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new z(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ve=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},e1={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ca={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=uc(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_l(a,r,t+1/3),this.g=_l(a,r,t),this.b=_l(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return se.workingToColorSpace(nn.copy(this),t),Math.round(ee(nn.r*255,0,255))*65536+Math.round(ee(nn.g*255,0,255))*256+Math.round(ee(nn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=qe){se.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(ca);let n=mr(Ti.h,ca.h,e),s=mr(Ti.s,ca.s,e),r=mr(Ti.l,ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Bt;Bt.NAMES=uu;var Ki=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new z,hi=new z,xl=new z,ui=new z,gs=new z,_s=new z,lh=new z,yl=new z,vl=new z,Ml=new z,Sl=new de,bl=new de,Tl=new de,Ri=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),hi.subVectors(n,e),xl.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(hi),c=Bn.dot(xl),l=hi.dot(hi),h=hi.dot(xl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sl.setScalar(0),bl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,n),_s.subVectors(r,n),yl.subVectors(t,n);let c=gs.dot(yl),l=_s.dot(yl);if(c<=0&&l<=0)return e.copy(n);vl.subVectors(t,s);let h=gs.dot(vl),u=_s.dot(vl);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(gs,a);Ml.subVectors(t,r);let f=gs.dot(Ml),g=_s.dot(Ml);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(_s,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return lh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(lh,o);let m=1/(p+x+d);return a=x*m,o=d*m,e.copy(n).addScaledVector(gs,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$e=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),ua.subVectors(this.max,cr),xs.subVectors(t.a,cr),ys.subVectors(t.b,cr),vs.subVectors(t.c,cr),Ei.subVectors(ys,xs),wi.subVectors(vs,ys),qi.subVectors(xs,vs);let e=[0,-Ei.z,Ei.y,0,-wi.z,wi.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,wi.z,0,-wi.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-wi.y,wi.x,0,-qi.y,qi.x,0];return!El(e,xs,ys,vs,ua)||(e=[1,0,0,0,1,0,0,0,1],!El(e,xs,ys,vs,ua))?!1:(da.crossVectors(Ei,wi),e=[da.x,da.y,da.z],El(e,xs,ys,vs,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new z,new z,new z,new z,new z,new z,new z,new z],kn=new z,ha=new $e,xs=new z,ys=new z,vs=new z,Ei=new z,wi=new z,qi=new z,cr=new z,ua=new z,da=new z,Yi=new z;function El(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Oe=new z,fa=new $t,n1=0,Ye=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hu(t,this.array)}};var Mr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ae=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},i1=new $e,hr=new z,wl=new z,gi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(wl)),this.expandByPoint(hr.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s1=0,Rn=new re,Al=new Ke,Ms=new z,bn=new $e,ur=new $e,Xe=new z,Je=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Al.lookAt(t),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(bn.min,ur.min),bn.expandByPoint(Xe),Xe.addVectors(bn.max,ur.max),bn.expandByPoint(Xe)):(bn.expandByPoint(ur.min),bn.expandByPoint(ur.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xe.fromBufferAttribute(o,l),c&&(Ms.fromBufferAttribute(t,l),Xe.add(Ms)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new z,c[N]=new z;let h=new z,u=new z,d=new z,f=new $t,g=new $t,x=new $t,p=new z,m=new z;function b(N,L,U){l[N]=l[L]=l[U]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,L),x.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(f),x.sub(f);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(O),o[N].add(p),o[L].add(p),o[U].add(p),c[N].add(m),c[L].add(m),c[U].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let N=0,L=R.length;N<L;++N){let U=R[N],O=U.start,k=U.count;for(let P=O,H=O+k;P<H;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let E=new z,C=new z,S=new z,_=new z;function T(N){S.fromBufferAttribute(s,N),_.copy(S);let L=o[N];E.copy(L),E.sub(S.multiplyScalar(S.dot(L))).normalize(),C.crossVectors(_,L);let O=C.dot(c[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,O)}for(let N=0,L=n.count;N<L;++N)l[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Ye(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rl=new z,r1=new z,a1=new qt,vn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rl.subVectors(n,e).cross(r1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a1.getNormalMatrix(t),s=this.coplanarPoint(Rl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o1=0,_i=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=Hs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new z,Cl=new z,pa=new z,ma=new z,Us=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),ma.copy(this.origin).sub(Cl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),c=-ma.dot(pa),l=ma.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(pa,d),f}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,b=n.y-a.y,R=n.z-a.z,E=Math.abs(c),C=Math.abs(l),S=Math.abs(h),_,T,N,L,U,O,k,P,H,V,Y,J;if(E>=C&&E>=S?(N=c,O=u,H=g,J=m,c>=0?(_=l,T=h,L=d,U=f,k=x,P=p,V=b,Y=R):(_=h,T=l,L=f,U=d,k=p,P=x,V=R,Y=b)):C>=S?(N=l,O=d,H=x,J=b,l>=0?(_=h,T=c,L=f,U=u,k=p,P=g,V=R,Y=m):(_=c,T=h,L=u,U=f,k=g,P=p,V=m,Y=R)):(N=h,O=f,H=p,J=R,h>=0?(_=c,T=l,L=u,U=d,k=g,P=x,V=m,Y=b):(_=l,T=c,L=d,U=u,k=x,P=g,V=b,Y=m)),N===0)return null;let q=_/N,et=T/N,ot=1/N,Ct=L-q*O,Tt=U-et*O,$=k-q*H,lt=P-et*H,nt=V-q*J,ht=Y-et*J,tt=nt*lt-ht*$,St=Ct*ht-Tt*nt,Lt=$*Tt-lt*Ct;if(s){if(tt<0||St<0||Lt<0)return null}else if((tt<0||St<0||Lt<0)&&(tt>0||St>0||Lt>0))return null;let _t=tt+St+Lt;if(_t===0)return null;let Yt=ot*(tt*O+St*H+Lt*J);return(_t>0?Yt<0:Yt>0)?null:this.at(Yt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ch=new re,Zi=new Us,ga=new gi,hh=new z,_a=new z,xa=new z,ya=new z,Pl=new z,va=new z,uh=new z,Ma=new z,_e=class extends Ke{constructor(t=new Je,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Pl.fromBufferAttribute(u,t),a?va.addScaledVector(Pl,h):va.addScaledVector(Pl.sub(e),h))}e.add(va)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(ga.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ga,hh)===null||Zi.origin.distanceToSquared(hh)>(t.far-t.near)**2))&&(ch.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(ch),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let E=b,C=R;E<C;E+=3){let S=o.getX(E),_=o.getX(E+1),T=o.getX(E+2);s=Sa(this,m,t,n,l,h,u,S,_,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let b=o.getX(p),R=o.getX(p+1),E=o.getX(p+2);s=Sa(this,a,t,n,l,h,u,b,R,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),R=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let E=b,C=R;E<C;E+=3){let S=E,_=E+1,T=E+2;s=Sa(this,m,t,n,l,h,u,S,_,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let b=p,R=p+1,E=p+2;s=Sa(this,a,t,n,l,h,u,b,R,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function l1(i,t,e,n,s,r,a,o){let c;if(t.side===je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ni,o),c===null)return null;Ma.copy(o),Ma.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ma);return l<e.near||l>e.far?null:{distance:l,point:Ma.clone(),object:i}}function Sa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,_a),i.getVertexPosition(c,xa),i.getVertexPosition(l,ya);let h=l1(i,t,e,n,_a,xa,ya,uh);if(h){let u=new z;Ri.getBarycoord(uh,_a,xa,ya,u),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,c,l,u,new $t)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,c,l,u,new $t)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new z,materialIndex:0};Ri.getNormal(_a,xa,ya,d.normal),h.face=d,h.barycoord=u}return h}var ji=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,h=Ze,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new re,dh=new re,ba=[],fh=new $e,c1=new re,dr=new _e,fr=new gi,Tr=class extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),fh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),fr.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),dh.multiplyMatrices(n,Ss),dr.matrixWorld=dh,dr.raycast(t,ba);for(let a=0,o=ba.length;a<o;a++){let c=ba[a];c.instanceId=r,c.object=this,e.push(c)}ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ji(new Float32Array(s*this.count),s,this.count,po,Ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$i=new gi,h1=new $t(.5,.5),Ta=new z,Ci=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],b=r[12],R=r[13],E=r[14],C=r[15];if(s[0].setComponents(l-a,f-h,m-g,C-b).normalize(),s[1].setComponents(l+a,f+h,m+g,C+b).normalize(),s[2].setComponents(l+o,f+u,m+x,C+R).normalize(),s[3].setComponents(l-o,f-u,m-x,C-R).normalize(),n)s[4].setComponents(c,d,p,E).normalize(),s[5].setComponents(l-c,f-d,m-p,C-E).normalize();else if(s[4].setComponents(l-c,f-d,m-p,C-E).normalize(),e===Pn)s[5].setComponents(l+c,f+d,m+p,C+E).normalize();else if(e===Cs)s[5].setComponents(c,d,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){$i.center.set(0,0,0);let e=h1.distanceTo(t.center);return $i.radius=.7071067811865476+e,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ta.x=s.normal.x>0?t.max.x:t.min.x,Ta.y=s.normal.y>0?t.max.y:t.min.y,Ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ph=new re,Wa=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ph.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(ph,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fs=class extends _i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mh=new re,Fl=new Us,Ea=new gi,wa=new z,Er=class extends Ke{constructor(t=new Je,e=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;mh.copy(s).invert(),Fl.copy(t.ray).applyMatrix4(mh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let p=l.getX(g);wa.fromBufferAttribute(u,p),gh(wa,p,c,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)wa.fromBufferAttribute(u,g),gh(wa,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gh(i,t,e,n,s,r,a){let o=Fl.distanceSqToPoint(i);if(o<e){let c=new z;Fl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wr=class extends fn{constructor(t=[],e=ss,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends fn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends fn{constructor(t,e,n=Gn,s,r,a,o=Ze,c=Ze,l,h=mi,u=1){if(h!==mi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ls(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ar=class extends yi{constructor(t,e=Gn,n=ss,s,r,a=Ze,o=Ze,c,l=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2));function g(x,p,m,b,R,E,C,S,_,T,N){let L=E/_,U=C/T,O=E/2,k=C/2,P=S/2,H=_+1,V=T+1,Y=0,J=0,q=new z;for(let et=0;et<V;et++){let ot=et*U-k;for(let Ct=0;Ct<H;Ct++){let Tt=Ct*L-O;q[x]=Tt*b,q[p]=ot*R,q[m]=P,l.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[m]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ct/_),u.push(1-et/T),Y+=1}}for(let et=0;et<T;et++)for(let ot=0;ot<_;ot++){let Ct=d+ot+H*et,Tt=d+ot+H*(et+1),$=d+(ot+1)+H*(et+1),lt=d+(ot+1)+H*et;c.push(Ct,Tt,lt),c.push(Tt,$,lt),J+=6}o.addGroup(f,J,N),f+=J,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cr=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new z,h=new $t;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qi=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],p=n/2,m=0;b(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(f,2));function b(){let E=new z,C=new z,S=0,_=(e-t)/n;for(let T=0;T<=r;T++){let N=[],L=T/r,U=L*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,P=k*c+o,H=Math.sin(P),V=Math.cos(P);C.x=U*H,C.y=-L*n+p,C.z=U*V,u.push(C.x,C.y,C.z),E.set(H,_,V).normalize(),d.push(E.x,E.y,E.z),f.push(k,1-L),N.push(g++)}x.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let L=x[N][T],U=x[N+1][T],O=x[N+1][T+1],k=x[N][T+1];(t>0||N!==0)&&(h.push(L,U,k),S+=3),(e>0||N!==r-1)&&(h.push(U,O,k),S+=3)}l.addGroup(m,S,0),m+=S}function R(E){let C=g,S=new $t,_=new z,T=0,N=E===!0?t:e,L=E===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*L,0),d.push(0,L,0),f.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let P=O/s*c+o,H=Math.cos(P),V=Math.sin(P);_.x=N*V,_.y=p*L,_.z=N*H,u.push(_.x,_.y,_.z),d.push(0,L,0),S.x=H*.5+.5,S.y=V*.5*L+.5,f.push(S.x,S.y),g++}for(let O=0;O<s;O++){let k=C+O,P=U+O;E===!0?h.push(P,P+1,k):h.push(P+1,P,k),T+=3}l.addGroup(m,T,E===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pr=class i extends Je{constructor(t=[new $t(0,-.5),new $t(.5,0),new $t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new z,d=new $t,f=new z,g=new z,x=new z,p=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:p=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let b=0;b<=e;b++){let R=n+b*h*s,E=Math.sin(R),C=Math.cos(R);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*E,u.y=t[S].y,u.z=t[S].x*C,a.push(u.x,u.y,u.z),d.x=b/e,d.y=S/(t.length-1),o.push(d.x,d.y);let _=c[3*S+0]*E,T=c[3*S+1],N=c[3*S+0]*C;l.push(_,T,N)}}for(let b=0;b<e;b++)for(let R=0;R<t.length-1;R++){let E=R+b*t.length,C=E,S=E+t.length,_=E+t.length+1,T=E+1;r.push(C,S,T),r.push(_,T,S)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Pi=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let b=m*d-a;for(let R=0;R<l;R++){let E=R*u-r;g.push(E,-b,0),x.push(0,0,1),p.push(R/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<o;b++){let R=b+l*m,E=b+l*(m+1),C=b+1+l*(m+1),S=b+1+l*m;f.push(R,E,S),f.push(E,C,S)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_h(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_h(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function _h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function pc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var du={clone:as,merge:an},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=f1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=u1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zo,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pn=class extends Os{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var qa=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,o=2*e-n;break;case Ul:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:a=t,c=2*n-e;break;case Ul:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,b=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,R=(-1-f)*p+(1.5+f)*x+.5*g,E=f*p-f*x;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+b*a[l+C]+R*a[c+C]+E*a[u+C];return r}},$a=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ja=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let x=a[l+g],p=a[c+g],m=f*d+g*2,b=u[m],R=u[m+1],E=t*d+g*2,C=h[E],S=h[E+1],_=m1(n,e,b,C,s);r[g]=fu(_,x,R,S,p)}return r}};function fu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function p1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function m1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=fu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=p1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Aa(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case Ll:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return Ll}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Aa(this.settings)&&(xh(this.settings.inTangents,t),xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Aa(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ht("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ht("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Pd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ht("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=za;var Li=class extends En{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=gr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="color";var Qa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="number";var to=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ir=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends En{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=gr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="vector";var no=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pu=new no,io=class{constructor(t){this.manager=t!==void 0?t:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Bs=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Il=new re,vh=new z,Mh=new z,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),Mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Il,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new z,Ca=new rn,Kn=new z,Dr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Ca,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ra,Ca,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ai=new z,Sh=new $t,bh=new $t,sn=class extends Dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,bh),e.subVectors(bh,Sh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nr=class extends Dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ol=class extends so{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Ol}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,Es=1,ks=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ts,Es,t,e);s.layers=this.layers,this.add(s);let r=new sn(Ts,Es,t,e);r.layers=this.layers,this.add(r);let a=new sn(Ts,Es,t,e);a.layers=this.layers,this.add(a);let o=new sn(Ts,Es,t,e);o.layers=this.layers,this.add(o);let c=new sn(Ts,Es,t,e);c.layers=this.layers,this.add(c);let l=new sn(Ts,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",g1=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",_1="[^"+mc.replace("\\.","")+"]",x1=/((?:WC+[\/:])*)/.source.replace("WC",gc),y1=/(WCOD+)?/.source.replace("WCOD",_1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),M1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),S1=new RegExp("^"+x1+y1+v1+M1+"$"),b1=["material","materials","bones","map"],Bl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g1,"")}static parseTrackName(t){let e=S1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Bl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R4=new Float32Array(1);var Th=new re,Ur=class{constructor(t,e,n=0,s=1/0){this.ray=new Us(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ds,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,n=[]){return kl(t,this,n,e),n.sort(Eh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)kl(t[s],this,n,e);return n.sort(Eh),n}};function Eh(i,t){return i.distance-t.distance}function kl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)kl(r[a],t,e,!0)}}var Sc=class Sc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Sc.prototype.isMatrix2=!0;var zl=Sc;function _c(i,t,e,n){let s=T1(n);switch(e){case sc:return i*t;case po:return i*t/s.components*s.byteLength;case mo:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case go:return i*t*2/s.components*s.byteLength;case rc:return i*t*3/s.components*s.byteLength;case Wn:return i*t*4/s.components*s.byteLength;case _o:return i*t*4/s.components*s.byteLength;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yo:case Mo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case vo:return Math.max(i,8)*Math.max(t,8)/2;case So:case bo:case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case To:case Gr:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Go:case Vo:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vr:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T1(i){switch(i){case Mn:case tc:return{byteLength:1,components:1};case Ws:case ec:case Vn:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case Gn:case ho:case Ln:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Fu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function w1(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var A1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R1=`#ifdef USE_ALPHAHASH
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
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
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
#endif`,N1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U1=`#ifdef USE_BATCHING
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
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,J1=`#define PI 3.141592653589793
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
} // validated`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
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
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yf=`#ifdef USE_ENVMAP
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
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Ef=`uniform sampler2D dfgLUT;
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
}`,wf=`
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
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
}`,C0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`#include <common>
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
}`,N0=`#if DEPTH_PACKING == 3200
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
}`,U0=`#define DISTANCE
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
}`,F0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,W0=`#define LAMBERT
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
}`,X0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,$0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,K0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define TOON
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
}`,t2=`#define TOON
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
}`,e2=`uniform float size;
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#include <common>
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
}`,s2=`uniform vec3 color;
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
}`,r2=`uniform float rotation;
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
}`,a2=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:A1,alphahash_pars_fragment:R1,alphamap_fragment:C1,alphamap_pars_fragment:P1,alphatest_fragment:I1,alphatest_pars_fragment:L1,aomap_fragment:D1,aomap_pars_fragment:N1,batching_pars_vertex:U1,batching_vertex:F1,begin_vertex:O1,beginnormal_vertex:B1,bsdfs:k1,iridescence_fragment:z1,bumpmap_pars_fragment:H1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:W1,clipping_planes_vertex:X1,color_fragment:q1,color_pars_fragment:Y1,color_pars_vertex:Z1,color_vertex:$1,common:J1,defaultnormal_vertex:K1,displacementmap_pars_vertex:j1,displacementmap_vertex:Q1,emissivemap_fragment:tf,emissivemap_pars_fragment:ef,colorspace_fragment:nf,colorspace_pars_fragment:sf,envmap_fragment:rf,envmap_common_pars_fragment:af,envmap_pars_fragment:of,envmap_pars_vertex:lf,envmap_physical_pars_fragment:yf,envmap_vertex:cf,fog_vertex:hf,fog_pars_vertex:uf,fog_fragment:df,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:_f,lights_pars_begin:xf,lights_toon_fragment:vf,lights_toon_pars_fragment:Mf,lights_phong_fragment:Sf,lights_phong_pars_fragment:bf,lights_physical_fragment:Tf,lights_physical_pars_fragment:Ef,lights_fragment_begin:wf,lights_fragment_maps:Af,lights_fragment_end:Rf,lightprobes_pars_fragment:Cf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:Df,map_fragment:Nf,map_pars_fragment:Uf,map_particle_fragment:Ff,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:kf,morphinstance_vertex:zf,morphcolor_vertex:Hf,morphnormal_vertex:Gf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:qf,normal_pars_fragment:Yf,normal_pars_vertex:Zf,normal_vertex:$f,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:t0,opaque_fragment:e0,packing:n0,premultiplied_alpha_fragment:i0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:a0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:h0,shadowmap_vertex:u0,shadowmask_pars_fragment:d0,skinbase_vertex:f0,skinning_pars_vertex:p0,skinning_vertex:m0,skinnormal_vertex:g0,specularmap_fragment:_0,specularmap_pars_fragment:x0,tonemapping_fragment:y0,tonemapping_pars_fragment:v0,transmission_fragment:M0,transmission_pars_fragment:S0,uv_pars_fragment:b0,uv_pars_vertex:T0,uv_vertex:E0,worldpos_vertex:w0,background_vert:A0,background_frag:R0,backgroundCube_vert:C0,backgroundCube_frag:P0,cube_vert:I0,cube_frag:L0,depth_vert:D0,depth_frag:N0,distance_vert:U0,distance_frag:F0,equirect_vert:O0,equirect_frag:B0,linedashed_vert:k0,linedashed_frag:z0,meshbasic_vert:H0,meshbasic_frag:G0,meshlambert_vert:V0,meshlambert_frag:W0,meshmatcap_vert:X0,meshmatcap_frag:q0,meshnormal_vert:Y0,meshnormal_frag:Z0,meshphong_vert:$0,meshphong_frag:J0,meshphysical_vert:K0,meshphysical_frag:j0,meshtoon_vert:Q0,meshtoon_frag:t2,points_vert:e2,points_frag:n2,shadow_vert:i2,shadow_frag:s2,sprite_vert:r2,sprite_frag:a2},At={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},ii={basic:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:an([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:an([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:an([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:an([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:an([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:an([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:an([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:an([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:an([At.common,At.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:an([At.lights,At.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ii.physical={uniforms:an([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var $o={r:0,b:0,g:0},o2=new re,Ou=new qt;Ou.set(-1,0,0,0,1,0,0,0,1);function l2(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(b){let R=b.isScene===!0?b.background:null;if(R&&R.isTexture){let E=b.backgroundBlurriness>0;R=t.get(R,E)}return R}function g(b){let R=!1,E=f(b);E===null?p(a,o):E&&E.isColor&&(p(E,1),R=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,R){let E=f(R);E&&E.isCubeTexture?(l===void 0&&(l=new _e(new ti(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:as(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o2.makeRotationFromEuler(R.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ou),l.material.toneMapped=se.getTransfer(E.colorSpace)!==pe,(h!==E||u!==E.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new _e(new Pi(2,2),new In({name:"BackgroundMaterial",uniforms:as(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.toneMapped=se.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,R){b.getRGB($o,pc(i)),e.buffers.color.setClear($o.r,$o.g,$o.b,R,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,R=1){a.set(b),o=R,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(a,o)},render:g,addToRenderList:x,dispose:m}}function c2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,O,k,P,H){let V=!1,Y=u(U,P,k,O);r!==Y&&(r=Y,l(r.object)),V=f(U,P,k,H),V&&g(U,P,k,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,E(U,O,k,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,O,k,P){let H=P.wireframe===!0,V=n[O.id];V===void 0&&(V={},n[O.id]=V);let Y=U.isInstancedMesh===!0?U.id:0,J=V[Y];J===void 0&&(J={},V[Y]=J);let q=J[k.id];q===void 0&&(q={},J[k.id]=q);let et=q[H];return et===void 0&&(et=d(c()),q[H]=et),et}function d(U){let O=[],k=[],P=[];for(let H=0;H<e;H++)O[H]=0,k[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,O,k,P){let H=r.attributes,V=O.attributes,Y=0,J=k.getAttributes();for(let q in J)if(J[q].location>=0){let ot=H[q],Ct=V[q];if(Ct===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Ct=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Ct=U.instanceColor)),ot===void 0||ot.attribute!==Ct||Ct&&ot.data!==Ct.data)return!0;Y++}return r.attributesNum!==Y||r.index!==P}function g(U,O,k,P){let H={},V=O.attributes,Y=0,J=k.getAttributes();for(let q in J)if(J[q].location>=0){let ot=V[q];ot===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let Ct={};Ct.attribute=ot,ot&&ot.data&&(Ct.data=ot.data),H[q]=Ct,Y++}r.attributes=H,r.attributesNum=Y,r.index=P}function x(){let U=r.newAttributes;for(let O=0,k=U.length;O<k;O++)U[O]=0}function p(U){m(U,0)}function m(U,O){let k=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;k[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),H[U]!==O&&(i.vertexAttribDivisor(U,O),H[U]=O)}function b(){let U=r.newAttributes,O=r.enabledAttributes;for(let k=0,P=O.length;k<P;k++)O[k]!==U[k]&&(i.disableVertexAttribArray(k),O[k]=0)}function R(U,O,k,P,H,V,Y){Y===!0?i.vertexAttribIPointer(U,O,k,H,V):i.vertexAttribPointer(U,O,k,P,H,V)}function E(U,O,k,P){x();let H=P.attributes,V=k.getAttributes(),Y=O.defaultAttributeValues;for(let J in V){let q=V[J];if(q.location>=0){let et=H[J];if(et===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),et!==void 0){let ot=et.normalized,Ct=et.itemSize,Tt=t.get(et);if(Tt===void 0)continue;let $=Tt.buffer,lt=Tt.type,nt=Tt.bytesPerElement,ht=lt===i.INT||lt===i.UNSIGNED_INT||et.gpuType===ho;if(et.isInterleavedBufferAttribute){let tt=et.data,St=tt.isInterleavedBuffer===!0?tt.stride:tt.itemSize,Lt=et.offset;if(tt.isInstancedInterleavedBuffer||tt.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t,tt.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<q.locationSize;_t++)p(q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,$);for(let _t=0;_t<q.locationSize;_t++)R(q.location+_t,Ct/q.locationSize,lt,ot,St*nt,(Lt+Ct/q.locationSize*_t)*nt,ht)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<q.locationSize;tt++)m(q.location+tt,et.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<q.locationSize;tt++)p(q.location+tt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let tt=0;tt<q.locationSize;tt++)R(q.location+tt,Ct/q.locationSize,lt,ot,Ct*nt,Ct/q.locationSize*tt*nt,ht)}}else if(Y!==void 0){let ot=Y[J];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(q.location,ot);break;case 3:i.vertexAttrib3fv(q.location,ot);break;case 4:i.vertexAttrib4fv(q.location,ot);break;default:i.vertexAttrib1fv(q.location,ot)}}}}b()}function C(){N();for(let U in n){let O=n[U];for(let k in O){let P=O[k];for(let H in P){let V=P[H];for(let Y in V)h(V[Y].object),delete V[Y];delete P[H]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let O=n[U.id];for(let k in O){let P=O[k];for(let H in P){let V=P[H];for(let Y in V)h(V[Y].object),delete V[Y];delete P[H]}}delete n[U.id]}function _(U){for(let O in n){let k=n[O];for(let P in k){let H=k[P];if(H[U.id]===void 0)continue;let V=H[U.id];for(let Y in V)h(V[Y].object),delete V[Y];delete H[U.id]}}}function T(U){for(let O in n){let k=n[O],P=U.isInstancedMesh===!0?U.id:0,H=k[P];if(H!==void 0){for(let V in H){let Y=H[V];for(let J in Y)h(Y[J].object),delete Y[J];delete H[V]}delete k[P],Object.keys(k).length===0&&delete n[O]}}}function N(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function h2(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Wn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Mn&&_!==Ln&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(zt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:E,maxSamples:C,samples:S}}function d2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let b=r?0:n,R=b*4,E=m.clippingState||null;c.value=E,E=h(g,d,R,f);for(let C=0;C!==R;++C)E[C]=e[C];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,E=f;R!==x;++R,E+=4)a.copy(u[R]).applyMatrix4(b,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var qr=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ns});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=dn),new ks(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},mu=256,f2=3,p2=20,Bu=256,ku=16,m2=3,g2=new z,_2=new Bt,os=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ks(1,10,null),this._boxMesh=new _e(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=g2}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(_2));let p=new ks(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,dc(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Vs?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gu(t,!1,!1),n=Math.log2(t)-f2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ss||t.mapping===Vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x2(),this._integrationMaterial=y2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-m2)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Bu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function gu(i,t,e){return new qr(i,{minFilter:Hn,generateMipmaps:t,type:Vn,colorSpace:_r,depthBuffer:e})}function Zr(i,t,e){return new In({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:je,blending:ns,depthTest:!1,depthWrite:!1})}function x2(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bu}u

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
	`)}function y2(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function v2(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p2}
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
	`)}function _u(){return Zr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xu(){return Zr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function M2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===oo||f===lo)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new qr(g.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===oo||f===lo,x=f===ss||f===Vs;if(g||x){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new os(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let b=d.image;return g&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new os(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===oo?d.mapping=ss:f===lo&&(d.mapping=Vs),d}function c(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function S2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ji("WebGLRenderer: "+n+" extension not supported."),s}}}function b2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let b=x!==null?x.array.length:p.array.length/3-1,R=p.count>=65535?Sr:Mr,E=new R(Math.ceil(b/3)*6,1),C=E.array;if(x!==null){let _=x.array;m=x.version;for(let T=0,N=0;T<b;T+=3){let L=_[T+0],U=_[T+1],O=_[T+2];C[N++]=L,C[N++]=U,C[N++]=U,C[N++]=O,C[N++]=O,C[N++]=L}}else{m=p.version;for(let _=0,T=0;_<b;_+=3){let N=_+0,L=_+1,U=_+2;C[T++]=N,C[T++]=L,C[T++]=L,C[T++]=U,C[T++]=U,C[T++]=N}}E.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,E)}function d(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function T2(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function E2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w2(i,t,e){let n=new WeakMap,s=new de;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],R=0;f===!0&&(R=1),g===!0&&(R=2),x===!0&&(R=3);let E=o.attributes.position.count*R,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*C*4*u),_=new vr(S,E,C,u);_.type=Ln,_.needsUpdate=!0;let T=R*4;for(let L=0;L<u;L++){let U=p[L],O=m[L],k=b[L],P=E*C*4*L;for(let H=0;H<U.count;H++){let V=H*T;f===!0&&(s.fromBufferAttribute(U,H),S[P+V+0]=s.x,S[P+V+1]=s.y,S[P+V+2]=s.z,S[P+V+3]=0),g===!0&&(s.fromBufferAttribute(O,H),S[P+V+4]=s.x,S[P+V+5]=s.y,S[P+V+6]=s.z,S[P+V+7]=0),x===!0&&(s.fromBufferAttribute(k,H),S[P+V+8]=s.x,S[P+V+9]=s.y,S[P+V+10]=s.z,S[P+V+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new $t(E,C)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function A2(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var R2={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[$l]:"CINEON_TONE_MAPPING",[Jl]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Gs]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function C2(i,t,e,n,s,r){let a=new Tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Je;h.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let u=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _e(h,u),f=new Nr(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,b=null,R=[],E=!1;this.setSize=function(C,S){a.setSize(C,S),o!==null&&o.setSize(C,S),c!==null&&c.setSize(C,S);for(let _=0;_<R.length;_++){let T=R[_];T.setSize&&T.setSize(C,S)}},this.setEffects=function(C){R=C,E=R.length>0&&R[0].isRenderPass===!0;let S=a.width,_=a.height;R.length>0&&o===null&&(o=new Tn(S,_,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new Tn(S,_,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&R.some(N=>N.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new yi(S,_),r===!0&&(l.format=vi,l.type=rs)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let N=0;N<R.length;N++){let L=R[N];L.setSize&&L.setSize(S,_),T&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(C,S){if(p||C.toneMapping===ei&&R.length===0)return!1;if(b=S,S!==null){let _=S.width,T=S.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return E===!1&&C.setRenderTarget(a),m=C.toneMapping,C.toneMapping=ei,!0},this.hasRenderPass=function(){return E},this.end=function(C,S){C.toneMapping=m,p=!0;let _=a,T=o;for(let N=0;N<R.length;N++){let L=R[N];L.enabled!==!1&&(L.render(C,T,_,S),L.needsSwap!==!1&&(_=T,T=T===o?c:o))}if(g!==C.outputColorSpace||x!==C.toneMapping){g=C.outputColorSpace,x=C.toneMapping,u.defines={},se.getTransfer(g)===pe&&(u.defines.SRGB_TRANSFER="");let N=R2[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(b),C.render(d,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zu=new fn,Hu=new yi(1,1),Gu=new Ar(1),Vu=new vr,Wu=new Va,Xu=new wr,yu=[],vu=[],Mu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function L2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function D2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function N2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),ze(e,n)}}function U2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),ze(e,n)}}function F2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),ze(e,n)}}function O2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function k2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function z2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function H2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function V2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function W2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function jo(i){return i.version===0&&(i.compareFunction=lc,i.needsUpdate=!0),i}function X2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jo(Hu):r=zu,e.setTexture2D(t||r,s)}function q2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wu,s)}function Y2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jo(Gu):r=Xu,e.setTextureCube(t||r,s)}function Z2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vu,s)}function $2(i){switch(i){case 5126:return P2;case 35664:return I2;case 35665:return L2;case 35666:return D2;case 35674:return N2;case 35675:return U2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return B2;case 35668:case 35672:return k2;case 35669:case 35673:return z2;case 5125:return H2;case 36294:return G2;case 36295:return V2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return Z2}}function J2(i,t){i.uniform1fv(this.addr,t)}function K2(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function j2(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Q2(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function t3(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e3(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n3(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i3(i,t){i.uniform1iv(this.addr,t)}function s3(i,t){i.uniform2iv(this.addr,t)}function r3(i,t){i.uniform3iv(this.addr,t)}function a3(i,t){i.uniform4iv(this.addr,t)}function o3(i,t){i.uniform1uiv(this.addr,t)}function l3(i,t){i.uniform2uiv(this.addr,t)}function c3(i,t){i.uniform3uiv(this.addr,t)}function h3(i,t){i.uniform4uiv(this.addr,t)}function u3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jo(Hu):a=zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function d3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wu,r[a])}function f3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jo(Gu):a=Xu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function p3(i,t,e){let n=this.cache,s=t.length,r=Ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vu,r[a])}function m3(i){switch(i){case 5126:return J2;case 35664:return K2;case 35665:return j2;case 35666:return Q2;case 35674:return t3;case 35675:return e3;case 35676:return n3;case 5124:case 35670:return i3;case 35667:case 35671:return s3;case 35668:case 35672:return r3;case 35669:case 35673:return a3;case 5125:return o3;case 36294:return l3;case 36295:return c3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return p3}}var Ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$2(e.type)}},wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m3(e.type)}},Ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,t){i.seq.push(t),i.map[t.id]=t}function g3(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Tu(e,l===void 0?new Ec(o,i,t):new wc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ac(o),Tu(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);g3(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _3=37297,x3=0;function y3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wu=new qt;function v3(i){se._getMatrix(wu,se.workingColorSpace,i);let t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Au(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+y3(i.getShaderSource(t),o)}else return r}function M3(i,t){let e=v3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S3={[Yl]:"Linear",[Zl]:"Reinhard",[$l]:"Cineon",[Jl]:"ACESFilmic",[jl]:"AgX",[Gs]:"Neutral",[Kl]:"Custom"};function b3(i,t){let e=S3[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new z;function T3(){se.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function w3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Xr(i){return i!==""}function Ru(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(R3,C3)}function C3(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rc(e)}var P3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(P3,I3)}function I3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Iu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var L3={[es]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function D3(i){return L3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N3={[Vs]:"ENVMAP_MODE_REFRACTION"};function U3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F3={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Yh]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function O3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F3[i.combine]||"ENVMAP_BLENDING_NONE"}function B3(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=D3(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U3(e),u=O3(e),d=E3(e),f=w3(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(x=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Qt.tonemapping_pars_fragment:"",e.toneMapping!==ei?b3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,M3("linearToOutputTexel",e.outputColorSpace),T3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Rc(a),a=Ru(a,e),a=Cu(a,e),o=Rc(o),o=Ru(o,e),o=Cu(o,e),a=Pu(a),o=Pu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+x+a,R=m+p+o,E=Eu(s,s.VERTEX_SHADER,b),C=Eu(s,s.FRAGMENT_SHADER,R);s.attachShader(g,E),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(L){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(C)||"",P=U.trim(),H=O.trim(),V=k.trim(),Y=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,C);else{let q=Au(s,E,"vertex"),et=Au(s,C,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+q+`
`+et)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(H===""||V==="")&&(J=!1);J&&(L.diagnostics={runnable:Y,programLog:P,vertexShader:{log:H,prefix:x},fragmentShader:{log:V,prefix:p}})}s.deleteShader(E),s.deleteShader(C),_=new qs(s,g),T=A3(s,g)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,_3)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=C,this}var k3=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=k3++,this.code=t,this.usedTimes=0}};function z3(i){return i===Ui||i===Gr||i===Vr}function H3(i,t,e,n,s,r){let a=new Ds,o=new Cc,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,T,N,L,U,O){let k=L.fog,P=U.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=t.get(_.envMap||H,V),J=d[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ot=et!==void 0?et.length:0,Ct=0;P.morphAttributes.position!==void 0&&(Ct=1),P.morphAttributes.normal!==void 0&&(Ct=2),P.morphAttributes.color!==void 0&&(Ct=3);let Tt,$,lt,nt;if(J){let Et=ii[J];Tt=Et.vertexShader,$=Et.fragmentShader}else{Tt=_.vertexShader,$=_.fragmentShader;let Et=o.getVertexShaderStage(_),he=o.getFragmentShaderStage(_);o.update(_,Et,he),lt=Et.id,nt=he.id}let ht=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),St=U.isInstancedMesh===!0,Lt=U.isBatchedMesh===!0,_t=!!_.map,Yt=!!_.matcap,ie=!!Y,Gt=ie&&Y.isPMREMTexture===!0,Me=!!_.aoMap,we=!!_.lightMap,Ge=!!_.bumpMap&&_.wireframe===!1,fe=!!_.normalMap,Te=!!_.displacementMap,xe=!!_.emissiveMap,Se=!!_.metalnessMap,ln=!!_.roughnessMap,cn=_.anisotropy>0,B=_.clearcoat>0,Be=_.diffuseRoughness>0,ce=_.dispersion>0,be=_.retroreflectivity>0,xt=_.iridescence>0,Ce=_.sheen>0,kt=_.transmission>0,Vt=cn&&!!_.anisotropyMap,A=B&&!!_.clearcoatMap,y=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,ct=Be&&!!_.diffuseRoughnessMap,at=xt&&!!_.iridescenceMap,pt=xt&&!!_.iridescenceThicknessMap,Mt=Ce&&!!_.sheenColorMap,j=Ce&&!!_.sheenRoughnessMap,it=!!_.specularMap,mt=!!_.specularColorMap,I=!!_.specularIntensityMap,st=kt&&!!_.transmissionMap,Q=kt&&!!_.thicknessMap,yt=!!_.gradientMap,dt=!!_.alphaMap,gt=_.alphaTest>0,Nt=!!_.alphaHash,jt=!!_.extensions,ut=ei;_.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ut=i.toneMapping);let Ft=Gt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Zt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:Tt,fragmentShader:$,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Lt,batchingColor:Lt&&U._colorsTexture!==null,instancing:St,instancingColor:St&&U.instanceColor!==null,instancingMorph:St&&U.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_t,matcap:Yt,envMap:ie,envMapMode:ie&&Y.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Ft.length-1:null,envMapSize:Gt?Ft[0].width:null,aoMap:Me,lightMap:we,bumpMap:Ge,normalMap:fe,displacementMap:Te,emissiveMap:xe,normalMapObjectSpace:fe&&_.normalMapType===Kh,normalMapTangentSpace:fe&&_.normalMapType===Zo,packedNormalMap:fe&&_.normalMapType===Zo&&z3(_.normalMap.format),metalnessMap:Se,roughnessMap:ln,anisotropy:cn,anisotropyMap:Vt,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:Be,diffuseRoughnessMap:ct,dispersion:ce,retroreflection:be,iridescence:xt,iridescenceMap:at,iridescenceThicknessMap:pt,sheen:Ce,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:it,specularColorMap:mt,specularIntensityMap:I,transmission:kt,transmissionMap:st,thicknessMap:Q,gradientMap:yt,opaque:_.transparent===!1&&_.blending===Hs&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:gt,alphaHash:Nt,combine:_.combine,mapUv:_t&&f(_.map.channel),aoMapUv:Me&&f(_.aoMap.channel),lightMapUv:we&&f(_.lightMap.channel),bumpMapUv:Ge&&f(_.bumpMap.channel),normalMapUv:fe&&f(_.normalMap.channel),displacementMapUv:Te&&f(_.displacementMap.channel),emissiveMapUv:xe&&f(_.emissiveMap.channel),metalnessMapUv:Se&&f(_.metalnessMap.channel),roughnessMapUv:ln&&f(_.roughnessMap.channel),anisotropyMapUv:Vt&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:it&&f(_.specularMap.channel),specularColorMapUv:mt&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:st&&f(_.transmissionMap.channel),thicknessMapUv:Q&&f(_.thicknessMap.channel),alphaMapUv:dt&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(fe||cn),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(_t||dt),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&fe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Ct,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:_t&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:xe&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)T.push(N),T.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(p(T,_),m(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function p(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let T=d[_.type],N;if(T){let L=ii[T];N=du.clone(L.uniforms)}else N=_.uniforms;return N}function R(_,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new B3(i,T,_,s),l.push(N),h.set(T,N)),N}function E(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:R,releaseProgram:E,releaseShaderCache:C,programs:l,dispose:S}}function G3(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function V3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Du(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,x,p,m){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},i[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=p,b.group=m),t++,b}function c(d,f,g,x,p,m,b){b.reversedDepth===!0&&(p=-p);let R=o(d,f,g,x,p,m);g.transmission>0?n.push(R):g.transparent===!0?s.push(R):e.push(R)}function l(d,f,g,x,p,m){let b=o(d,f,g,x,p,m);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||V3),n.length>1&&n.sort(f||Lu),s.length>1&&s.sort(f||Lu)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function W3(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Du,i.set(n,[a])):s>=r.length?(a=new Du,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function X3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Bt};break;case"SpotLight":e={position:new z,direction:new z,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function q3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y3=0;function Z3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $3(i){let t=new X3,e=q3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new re,a=new re;function o(l){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,b=0,R=0,E=0,C=0,S=0,_=0,T=0,N=0,L=0;l.sort(Z3);for(let O=0,k=l.length;O<k;O++){let P=l[O],H=P.color,V=P.intensity,Y=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*V,u+=H.g*V,d+=H.b*V;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],V);L++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[g]=ot,n.sunShadowMap[g]=J;let Ct=et.getViewportCount();for(let Tt=0;Tt<Ct;Tt++)n.sunShadowMatrix[x+Tt]=et.getMatrix(Tt),n.sunShadowCascade[x+Tt]=et._cascadeData[Tt];x+=Ct,g++}n.sun[f]=q,f++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.directionalShadow[p]=ot,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=P.shadow.matrix,C++}n.directional[p]=q,p++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(H).multiplyScalar(V),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[b]=q;let et=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,et.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[b]=et.matrix,P.castShadow){let ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,n.spotShadow[b]=ot,n.spotShadowMap[b]=J,_++}b++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(H).multiplyScalar(V),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[R]=q,R++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let et=P.shadow,ot=e.get(P);ot.shadowIntensity=et.intensity,ot.shadowBias=et.bias,ot.shadowNormalBias=et.normalBias,ot.shadowRadius=et.radius,ot.shadowMapSize=et.mapSize,ot.shadowCameraNear=et.camera.near,ot.shadowCameraFar=et.camera.far,n.pointShadow[m]=ot,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=q,m++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(V),q.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[E]=q,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==b||U.rectAreaLength!==R||U.hemiLength!==E||U.numSunShadows!==g||U.numDirectionalShadows!==C||U.numPointShadows!==S||U.numSpotShadows!==_||U.numSpotMaps!==T||U.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=R,n.point.length=m,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=b,U.rectAreaLength=R,U.hemiLength=E,U.numSunShadows=g,U.numDirectionalShadows=C,U.numPointShadows=S,U.numSpotShadows=_,U.numSpotMaps=T,U.numLightProbes=L,n.version=Y3++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let b=0,R=l.length;b<R;b++){let E=l[b];if(E.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(m),u++}else if(E.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),d++}else if(E.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Nu(i){let t=new $3(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function J3(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nu(i),t.set(s,[o])):r>=a.length?(o=new Nu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var K3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j3=`uniform sampler2D shadow_pass;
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
}`,Q3=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],t4=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Uu=new re,Wr=new z,Tc=new z;function e4(i,t,e){let n=new Ci,s=new $t,r=new $t,a=new de,o=new qa,c=new Ya,l={},h=e.maxTextureSize,u={[Ni]:je,[je]:Ni,[mn]:mn},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:K3,fragmentShader:j3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let m=this.type;this.render=function(S,_,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Rh&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);let N=i.getRenderTarget(),L=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ns),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=m!==this.type;k&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=S.length;P<H;P++){let V=S[P],Y=V.shadow;if(Y===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let J=Y.getFrameExtents();s.multiply(J),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,Y.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=q,Y.map===null||k===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===zs){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Tn(s.x,s.y,{format:Ui,type:Vn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),Y.map.texture.name=V.name+".shadowMap",Y.map.depthTexture=new yi(s.x,s.y,Ln),Y.map.depthTexture.name=V.name+".shadowMapDepth",Y.map.depthTexture.format=mi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ze,Y.map.depthTexture.magFilter=Ze}else V.isPointLight?(Y.map=new qr(s.x),Y.map.depthTexture=new Ar(s.x,Gn)):(Y.map=new Tn(s.x,s.y),Y.map.depthTexture=new yi(s.x,s.y,Gn)),Y.map.depthTexture.name=V.name+".shadowMap",Y.map.depthTexture.format=mi,this.type===es?(Y.map.depthTexture.compareFunction=q?oc:ac,Y.map.depthTexture.minFilter=dn,Y.map.depthTexture.magFilter=dn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ze,Y.map.depthTexture.magFilter=Ze);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let et=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();V.isPointLight!==!0&&Y.updateMatrices(V,T);let ot=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let Ct=0;Ct<et;Ct++){let Tt=Y.getCamera(Ct);if(V.isPointLight){let $=Y.camera,lt=Y.matrix,nt=V.distance||$.far;nt!==$.far&&($.far=nt,$.updateProjectionMatrix()),Wr.setFromMatrixPosition(V.matrixWorld),$.position.copy(Wr),Tc.copy($.position),Tc.add(Q3[Ct]),$.up.copy(t4[Ct]),$.lookAt(Tc),$.updateMatrixWorld(),lt.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Uu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Uu,$.coordinateSystem,$.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(Y.map),i.clear());let $=Y.getViewport(Ct);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}n=Y.getFrustum(Ct),E(_,T,Tt,V,ot,this.type)}Y.isPointLightShadow!==!0&&this.type===zs&&b(Y,T),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(N,L,U)};function b(S,_){let T=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Tn(s.x,s.y,{format:Ui,type:Vn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function R(S,_,T,N){let L=null,U=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)L=U;else if(L=T.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=L.uuid,k=_.uuid,P=l[O];P===void 0&&(P={},l[O]=P);let H=P[k];H===void 0&&(H=L.clone(),P[k]=H,_.addEventListener("dispose",C)),L=H}if(L.visible=_.visible,L.wireframe=_.wireframe,N===zs?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:u[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,T.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=i.properties.get(L);O.light=T}return L}function E(S,_,T,N,L,U){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===zs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let P=t.update(S),H=S.material;if(Array.isArray(H)){let V=P.groups;for(let Y=0,J=V.length;Y<J;Y++){let q=V[Y],et=H[q.materialIndex];if(et&&et.visible){let ot=R(S,et,N,U);S.onBeforeShadow(i,S,_,T,P,ot,q),i.renderBufferDirect(T,null,P,ot,S,q),S.onAfterShadow(i,S,_,T,P,ot,q)}}}else if(H.visible){let V=R(S,H,N,U);S.onBeforeShadow(i,S,_,T,P,V,null),i.renderBufferDirect(T,null,P,V,S,null),S.onAfterShadow(i,S,_,T,P,V,null)}}let k=S.children;for(let P=0,H=k.length;P<H;P++)E(k[P],_,T,N,L,U)}function C(S){S.target.removeEventListener("dispose",C);for(let T in l){let N=l[T],L=S.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function n4(i,t){function e(){let I=!1,st=new de,Q=null,yt=new de(0,0,0,0);return{setMask:function(dt){Q!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),Q=dt)},setLocked:function(dt){I=dt},setClear:function(dt,gt,Nt,jt,ut){ut===!0&&(dt*=jt,gt*=jt,Nt*=jt),st.set(dt,gt,Nt,jt),yt.equals(st)===!1&&(i.clearColor(dt,gt,Nt,jt),yt.copy(st))},reset:function(){I=!1,Q=null,yt.set(-1,0,0,0)}}}function n(){let I=!1,st=!1,Q=null,yt=null,dt=null;return{setReversed:function(gt){if(st!==gt){let Nt=t.get("EXT_clip_control");gt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),st=gt;let jt=dt;dt=null,this.setClear(jt)}},getReversed:function(){return st},setTest:function(gt){gt?tt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(gt){Q!==gt&&!I&&(i.depthMask(gt),Q=gt)},setFunc:function(gt){if(st&&(gt=lu[gt]),yt!==gt){switch(gt){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){dt!==gt&&(dt=gt,st&&(gt=1-gt),i.clearDepth(gt))},reset:function(){I=!1,Q=null,yt=null,dt=null,st=!1}}}function s(){let I=!1,st=null,Q=null,yt=null,dt=null,gt=null,Nt=null,jt=null,ut=null;return{setTest:function(Ft){I||(Ft?tt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(Ft){st!==Ft&&!I&&(i.stencilMask(Ft),st=Ft)},setFunc:function(Ft,Zt,Et){(Q!==Ft||yt!==Zt||dt!==Et)&&(i.stencilFunc(Ft,Zt,Et),Q=Ft,yt=Zt,dt=Et)},setOp:function(Ft,Zt,Et){(gt!==Ft||Nt!==Zt||jt!==Et)&&(i.stencilOp(Ft,Zt,Et),gt=Ft,Nt=Zt,jt=Et)},setLocked:function(Ft){I=Ft},setClear:function(Ft){ut!==Ft&&(i.clearStencil(Ft),ut=Ft)},reset:function(){I=!1,st=null,Q=null,yt=null,dt=null,gt=null,Nt=null,jt=null,ut=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],x=null,p=!1,m=null,b=null,R=null,E=null,C=null,S=null,_=null,T=new Bt(0,0,0),N=0,L=!1,U=null,O=null,k=null,P=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,J=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),Y=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Y=J>=2);let et=null,ot={},Ct=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),$=new de().fromArray(Ct),lt=new de().fromArray(Tt);function nt(I,st,Q,yt){let dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(I,gt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Q;Nt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(st+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}let ht={};ht[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(As),Ge(!1),fe(Hl),tt(i.CULL_FACE),Me(ns);function tt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function St(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Lt(I,st){return d[I]!==st?(i.bindFramebuffer(I,st),d[I]=st,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=st),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=st),!0):!1}function _t(I,st){let Q=g,yt=!1;if(I){Q=f.get(st),Q===void 0&&(Q=[],f.set(st,Q));let dt=I.textures;if(Q.length!==dt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Nt=dt.length;gt<Nt;gt++)Q[gt]=i.COLOR_ATTACHMENT0+gt;Q.length=dt.length,yt=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,yt=!0);yt&&i.drawBuffers(Q)}function Yt(I){return x!==I?(i.useProgram(I),x=I,!0):!1}let ie={[is]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};ie[Lh]=i.MIN,ie[Dh]=i.MAX;let Gt={[Nh]:i.ZERO,[Uh]:i.ONE,[Fh]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Gh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[Oh]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[Hh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Vh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[qh]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(I,st,Q,yt,dt,gt,Nt,jt,ut,Ft){if(I===ns){p===!0&&(St(i.BLEND),p=!1);return}if(p===!1&&(tt(i.BLEND),p=!0),I!==Ch){if(I!==m||Ft!==L){if((b!==is||C!==is)&&(i.blendEquation(i.FUNC_ADD),b=is,C=is),Ft)switch(I){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}R=null,E=null,S=null,_=null,T.set(0,0,0),N=0,m=I,L=Ft}return}dt=dt||st,gt=gt||Q,Nt=Nt||yt,(st!==b||dt!==C)&&(i.blendEquationSeparate(ie[st],ie[dt]),b=st,C=dt),(Q!==R||yt!==E||gt!==S||Nt!==_)&&(i.blendFuncSeparate(Gt[Q],Gt[yt],Gt[gt],Gt[Nt]),R=Q,E=yt,S=gt,_=Nt),(jt.equals(T)===!1||ut!==N)&&(i.blendColor(jt.r,jt.g,jt.b,ut),T.copy(jt),N=ut),m=I,L=!1}function we(I,st){I.side===mn?St(i.CULL_FACE):tt(i.CULL_FACE);let Q=I.side===je;st&&(Q=!Q),Ge(Q),I.blending===Hs&&I.transparent===!1?Me(ns):Me(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let yt=I.stencilWrite;o.setTest(yt),yt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function fe(I){I!==wh?(tt(i.CULL_FACE),I!==O&&(I===Hl?i.cullFace(i.BACK):I===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),O=I}function Te(I){I!==k&&(Y&&i.lineWidth(I),k=I)}function xe(I,st,Q){I?(tt(i.POLYGON_OFFSET_FILL),(P!==st||H!==Q)&&(P=st,H=Q,a.getReversed()&&(st=-st,Q=-Q),i.polygonOffset(st,Q))):St(i.POLYGON_OFFSET_FILL)}function Se(I){I?tt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function ln(I){I===void 0&&(I=i.TEXTURE0+V-1),et!==I&&(i.activeTexture(I),et=I)}function cn(I,st,Q){Q===void 0&&(et===null?Q=i.TEXTURE0+V-1:Q=et);let yt=ot[Q];yt===void 0&&(yt={type:void 0,texture:void 0},ot[Q]=yt),(yt.type!==I||yt.texture!==st)&&(et!==Q&&(i.activeTexture(Q),et=Q),i.bindTexture(I,st||ht[I]),yt.type=I,yt.texture=st)}function B(){let I=ot[et];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Be(){try{i.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function be(){try{i.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function xt(){try{i.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Vt(){try{i.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function A(){try{i.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function y(){try{i.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ct(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function at(I,st){u[I]!==st&&(i.pixelStorei(I,st),u[I]=st)}function pt(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Mt(I){lt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),lt.copy(I))}function j(I,st){let Q=l.get(st);Q===void 0&&(Q=new WeakMap,l.set(st,Q));let yt=Q.get(I);yt===void 0&&(yt=i.getUniformBlockIndex(st,I.name),i.uniformBlockBinding(st,yt,yt),Q.set(I,yt))}function it(I,st,Q){let dt=l.get(st).get(I);c[dt]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,Q),c[dt]=Q)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,ot={},d={},c={},f=new WeakMap,g=[],x=null,p=!1,m=null,b=null,R=null,E=null,C=null,S=null,_=null,T=new Bt(0,0,0),N=0,L=!1,U=null,O=null,k=null,P=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:St,bindFramebuffer:Lt,drawBuffers:_t,useProgram:Yt,setBlending:Me,setMaterial:we,setFlipSided:Ge,setCullFace:fe,setLineWidth:Te,setPolygonOffset:xe,setScissorTest:Se,activeTexture:ln,bindTexture:cn,unbindTexture:B,compressedTexImage2D:Be,compressedTexImage3D:ce,texImage2D:y,texImage3D:W,pixelStorei:at,getParameter:ct,updateUBOMapping:j,uniformBlockBinding:it,texStorage2D:Vt,texStorage3D:A,texSubImage2D:be,texSubImage3D:xt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:kt,scissor:pt,viewport:Mt,reset:mt}}function i4(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return p?new OffscreenCanvas(A,y):yr("canvas")}function b(A,y,W){let ct=1,at=Vt(A);if((at.width>W||at.height>W)&&(ct=W/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pt=Math.floor(ct*at.width),Mt=Math.floor(ct*at.height);d===void 0&&(d=m(pt,Mt));let j=y?m(pt,Mt):d;return j.width=pt,j.height=Mt,j.getContext("2d").drawImage(A,0,0,pt,Mt),zt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+pt+"x"+Mt+")."),j}else return"data"in A&&zt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),A;return A}function R(A){return A.generateMipmaps}function E(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,y,W,ct,at,pt=!1){if(A!==null){if(i[A]!==void 0)return i[A];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Mt;ct&&(Mt=t.get("EXT_texture_norm16"),Mt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.R16_EXT),W===i.SHORT&&Mt&&(j=Mt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),y===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RG16_EXT),W===i.SHORT&&Mt&&(j=Mt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGB16_EXT),W===i.SHORT&&Mt&&(j=Mt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let it=pt?xr:se.getTransfer(at);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=it===pe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Mt&&(j=Mt.RGBA16_EXT),W===i.SHORT&&Mt&&(j=Mt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(A,y){let W;return A?y===null||y===Gn||y===rs?W=i.DEPTH24_STENCIL8:y===Ln?W=i.DEPTH32F_STENCIL8:y===Ws&&(W=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gn||y===rs?W=i.DEPTH_COMPONENT24:y===Ln?W=i.DEPTH_COMPONENT32F:y===Ws&&(W=i.DEPTH_COMPONENT16),W}function T(A,y){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ze&&A.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function N(A){let y=new WeakRef(A);n.get(A).__ref=y,g.add(y),x.register(A,y,y)}function L(A){let y=n.get(A).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function U(A){k(A.target)}function O(A){P(A.target)}function k(A){A.removeEventListener("dispose",U),L(A),V(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",O),L(A),J(A)}function H(){for(let A of g){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):k(y))}g.clear(),u.clear()}function V(A){let y=n.get(A);if(y.__webglInit===void 0)return;let W=A.source,ct=f.get(W);if(ct){let at=ct[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&Y(A),Object.keys(ct).length===0&&f.delete(W)}n.remove(A)}function Y(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let W=A.source,ct=f.get(W);delete ct[y.__cacheKey],a.memory.textures--}function J(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&k(W),A.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(y.__webglFramebuffer[at]))for(let pt=0;pt<y.__webglFramebuffer[at].length;pt++)i.deleteFramebuffer(y.__webglFramebuffer[at][pt]);else i.deleteFramebuffer(y.__webglFramebuffer[at]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[at])}else{if(Array.isArray(y.__webglFramebuffer))for(let at=0;at<y.__webglFramebuffer.length;at++)i.deleteFramebuffer(y.__webglFramebuffer[at]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let at=0;at<y.__webglColorRenderbuffer.length;at++)y.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[at]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ct=A.textures;for(let at=0,pt=ct.length;at<pt;at++){let Mt=n.get(ct[at]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ct[at])}n.remove(A)}let q=0;function et(){q=0}function ot(){return q}function Ct(A){q=A}function Tt(){let A=q;return A>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function $(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function lt(A,y){let W=n.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let ct=A.image;if(ct===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(W,A,y);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function nt(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){we(W,A,y);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function ht(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){we(W,A,y);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function tt(A,y){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Ge(W,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let St={[Rs]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},Lt={[Ze]:i.NEAREST,[$h]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},_t={[Qh]:i.NEVER,[lc]:i.ALWAYS,[tu]:i.LESS,[ac]:i.LEQUAL,[eu]:i.EQUAL,[oc]:i.GEQUAL,[nu]:i.GREATER,[iu]:i.NOTEQUAL};function Yt(A,y){if(y.type===Ln&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===dn||y.magFilter===co||y.magFilter===Or||y.magFilter===Hn||y.minFilter===dn||y.minFilter===co||y.minFilter===Or||y.minFilter===Hn)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,St[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,St[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,St[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Lt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Lt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ze||y.minFilter!==Or&&y.minFilter!==Hn||y.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ie(A,y){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",U),N(y));let ct=y.source,at=f.get(ct);at===void 0&&(at={},f.set(ct,at));let pt=$(y);if(pt!==A.__cacheKey){at[pt]===void 0&&(at[pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[pt].usedTimes++;let Mt=at[A.__cacheKey];Mt!==void 0&&(at[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&Y(y)),A.__cacheKey=pt,A.__webglTexture=at[pt].texture}return W}function Gt(A,y,W){return Math.floor(Math.floor(A/W)/y)}function Me(A,y,W,ct){let pt=A.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,ct,y.data);else{pt.sort((I,st)=>I.start-st.start);let Mt=0;for(let I=1;I<pt.length;I++){let st=pt[Mt],Q=pt[I],yt=st.start+st.count,dt=Gt(Q.start,y.width,4),gt=Gt(st.start,y.width,4);Q.start<=yt+1&&dt===gt&&Gt(Q.start+Q.count-1,y.width,4)===dt?st.count=Math.max(st.count,Q.start+Q.count-st.start):(++Mt,pt[Mt]=Q)}pt.length=Mt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let I=0,st=pt.length;I<st;I++){let Q=pt[I],yt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),gt=yt%y.width,Nt=Math.floor(yt/y.width),jt=dt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,gt,Nt,jt,ut,W,ct,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function we(A,y,W){let ct=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ct=i.TEXTURE_3D);let at=ie(A,y),pt=y.source;e.bindTexture(ct,A.__webglTexture,i.TEXTURE0+W);let Mt=n.get(pt);if(pt.version!==Mt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ut=se.getPrimaries(se.workingColorSpace),Ft=y.colorSpace===Mi?null:se.getPrimaries(y.colorSpace),Zt=y.colorSpace===Mi||ut===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let it=b(y.image,!1,s.maxTextureSize);it=kt(y,it);let mt=r.convert(y.format,y.colorSpace),I=r.convert(y.type),st=S(y.internalFormat,mt,I,y.normalized,y.colorSpace,y.isVideoTexture);Yt(ct,y);let Q,yt=y.mipmaps,dt=y.isVideoTexture!==!0,gt=Mt.__version===void 0||at===!0,Nt=pt.dataReady,jt=T(y,it);if(y.isDepthTexture)st=_(y.format===vi,y.type),gt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,mt,I,null));else if(y.isDataTexture)if(yt.length>0){dt&&gt&&e.texStorage2D(i.TEXTURE_2D,jt,st,yt[0].width,yt[0].height);for(let ut=0,Ft=yt.length;ut<Ft;ut++)Q=yt[ut],dt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,mt,I,Q.data):e.texImage2D(i.TEXTURE_2D,ut,st,Q.width,Q.height,0,mt,I,Q.data);y.generateMipmaps=!1}else dt?(gt&&e.texStorage2D(i.TEXTURE_2D,jt,st,it.width,it.height),Nt&&Me(y,it,mt,I)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,mt,I,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){dt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,st,yt[0].width,yt[0].height,it.depth);for(let ut=0,Ft=yt.length;ut<Ft;ut++)if(Q=yt[ut],y.format!==Wn)if(mt!==null)if(dt){if(Nt)if(y.layerUpdates.size>0){let Zt=_c(Q.width,Q.height,y.format,y.type);for(let Et of y.layerUpdates){let he=Q.data.subarray(Et*Zt/Q.data.BYTES_PER_ELEMENT,(Et+1)*Zt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Et,Q.width,Q.height,1,mt,he)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,mt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,st,Q.width,Q.height,it.depth,0,Q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Q.width,Q.height,it.depth,mt,I,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,st,Q.width,Q.height,it.depth,0,mt,I,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{dt&&gt&&e.texStorage2D(i.TEXTURE_2D,jt,st,yt[0].width,yt[0].height);for(let ut=0,Ft=yt.length;ut<Ft;ut++)Q=yt[ut],y.format!==Wn?mt!==null?dt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,mt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,st,Q.width,Q.height,0,Q.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q.width,Q.height,mt,I,Q.data):e.texImage2D(i.TEXTURE_2D,ut,st,Q.width,Q.height,0,mt,I,Q.data)}else if(y.isDataArrayTexture)if(dt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,st,it.width,it.height,it.depth),Nt)if(y.layerUpdates.size>0){let ut=_c(it.width,it.height,y.format,y.type);for(let Ft of y.layerUpdates){let Zt=it.data.subarray(Ft*ut/it.data.BYTES_PER_ELEMENT,(Ft+1)*ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,it.width,it.height,1,mt,I,Zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,mt,I,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,mt,I,it.data);else if(y.isData3DTexture)dt?(gt&&e.texStorage3D(i.TEXTURE_3D,jt,st,it.width,it.height,it.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,mt,I,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,mt,I,it.data);else if(y.isFramebufferTexture){if(gt)if(dt)e.texStorage2D(i.TEXTURE_2D,jt,st,it.width,it.height);else{let ut=it.width,Ft=it.height;for(let Zt=0;Zt<jt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,st,ut,Ft,0,mt,I,null),ut>>=1,Ft>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),it.parentNode!==ut){ut.appendChild(it),u.add(y),ut.onpaint=Ft=>{let Zt=Ft.changedElements;for(let Et of u)Zt.includes(Et.image)&&(Et.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{let Zt=i.RGBA,Et=i.RGBA,he=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Zt,Et,he,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(dt&&gt){let ut=Vt(yt[0]);e.texStorage2D(i.TEXTURE_2D,jt,st,ut.width,ut.height)}for(let ut=0,Ft=yt.length;ut<Ft;ut++)Q=yt[ut],dt?Nt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,mt,I,Q):e.texImage2D(i.TEXTURE_2D,ut,st,mt,I,Q);y.generateMipmaps=!1}else if(dt){if(gt){let ut=Vt(it);e.texStorage2D(i.TEXTURE_2D,jt,st,ut.width,ut.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,I,it)}else e.texImage2D(i.TEXTURE_2D,0,st,mt,I,it);R(y)&&y.mipmapsAutoUpdate===!0&&E(ct),Mt.__version=pt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Ge(A,y,W){if(y.image.length!==6)return;let ct=ie(A,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let pt=n.get(at);if(at.version!==pt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);let Mt=se.getPrimaries(se.workingColorSpace),j=y.colorSpace===Mi?null:se.getPrimaries(y.colorSpace),it=y.colorSpace===Mi||Mt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let mt=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,st=[];for(let Et=0;Et<6;Et++)!mt&&!I?st[Et]=b(y.image[Et],!0,s.maxCubemapSize):st[Et]=I?y.image[Et].image:y.image[Et],st[Et]=kt(y,st[Et]);let Q=st[0],yt=r.convert(y.format,y.colorSpace),dt=r.convert(y.type),gt=S(y.internalFormat,yt,dt,y.normalized,y.colorSpace),Nt=y.isVideoTexture!==!0,jt=pt.__version===void 0||ct===!0,ut=at.dataReady,Ft=T(y,Q);Yt(i.TEXTURE_CUBE_MAP,y);let Zt;if(y.isDepthTexture){if(gt=_(y.format===vi,y.type),jt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,Q.width,Q.height,0,yt,dt,null)}else if(mt){Nt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,gt,Q.width,Q.height);for(let Et=0;Et<6;Et++){Zt=st[Et].mipmaps;for(let he=0;he<Zt.length;he++){let Re=Zt[he];y.format!==Wn?yt!==null?Nt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,0,0,Re.width,Re.height,yt,Re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,gt,Re.width,Re.height,0,Re.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,0,0,Re.width,Re.height,yt,dt,Re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he,gt,Re.width,Re.height,0,yt,dt,Re.data)}}}else{if(Zt=y.mipmaps,Nt&&jt){Zt.length>0&&Ft++;let Et=Vt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,gt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(I){Nt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,st[Et].width,st[Et].height,yt,dt,st[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,st[Et].width,st[Et].height,0,yt,dt,st[Et].data);for(let he=0;he<Zt.length;he++){let Nn=Zt[he].image[Et].image;Nt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,0,0,Nn.width,Nn.height,yt,dt,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,gt,Nn.width,Nn.height,0,yt,dt,Nn.data)}}else{Nt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,yt,dt,st[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,yt,dt,st[Et]);for(let he=0;he<Zt.length;he++){let Re=Zt[he];Nt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,0,0,yt,dt,Re.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,he+1,gt,yt,dt,Re.image[Et])}}}R(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),pt.__version=at.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function fe(A,y,W,ct,at,pt){let Mt=r.convert(W.format,W.colorSpace),j=r.convert(W.type),it=S(W.internalFormat,Mt,j,W.normalized,W.colorSpace),mt=n.get(y),I=n.get(W);if(I.__renderTarget=y,!mt.__hasExternalTextures){let st=Math.max(1,y.width>>pt),Q=Math.max(1,y.height>>pt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,pt,it,st,Q,y.depth,0,Mt,j,null):e.texImage2D(at,pt,it,st,Q,0,Mt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),xt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,at,I.__webglTexture,0,be(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,at,I.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Te(A,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let ct=y.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,pt=_(y.stencilBuffer,at),Mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(y),pt,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(y),pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,A)}else{let ct=y.textures;for(let at=0;at<ct.length;at++){let pt=ct[at],Mt=r.convert(pt.format,pt.colorSpace),j=r.convert(pt.type),it=S(pt.internalFormat,Mt,j,pt.normalized,pt.colorSpace);xt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(y),it,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(y),it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(A,y,W){let ct=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=n.get(y.depthTexture);at.__renderTarget=y;let pt=ct?y.depthTexture.image[0]:y.depthTexture.image;(!at.__webglTexture||pt.width!==y.width||pt.height!==y.height)&&(pt.width=y.width,pt.height=y.height,y.depthTexture.needsUpdate=!0),ct?tt(y.depthTexture,0):lt(y.depthTexture,0);let Mt=at.__webglTexture,j=be(y),it=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,mt=y.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===mi)xt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,it,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,it,Mt,0);else if(y.depthTexture.format===vi)xt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,it,Mt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,it,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(A){let y=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ct){let at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=ct}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)xe(y.__webglFramebuffer[ct],A,ct);else A.texture.mipmaps.length>0?xe(y.__webglFramebuffer[0],A,0):xe(y.__webglFramebuffer,A,0);else if(W){y.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ct]),y.__webglDepthbuffer[ct]===void 0)y.__webglDepthbuffer[ct]=i.createRenderbuffer(),Te(y.__webglDepthbuffer[ct],A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=y.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Te(y.__webglDepthbuffer,A,!1);else{let at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(A,y,W){let ct=n.get(A);y!==void 0&&fe(ct.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Se(A)}function cn(A){let y=A.texture,W=n.get(A),ct=n.get(y);A.addEventListener("dispose",O),N(A);let at=A.textures,pt=A.isWebGLCubeRenderTarget===!0,Mt=at.length>1;if(Mt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=y.version,a.memory.textures++),pt){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let it=0;it<y.mipmaps.length;it++)W.__webglFramebuffer[j][it]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let j=0,it=at.length;j<it;j++){let mt=n.get(at[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<at.length;j++){let it=at[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let mt=r.convert(it.format,it.colorSpace),I=r.convert(it.type),st=S(it.internalFormat,mt,I,it.normalized,it.colorSpace,A.isXRRenderTarget===!0),Q=be(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,st,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Te(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)fe(W.__webglFramebuffer[j][it],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,it);else fe(W.__webglFramebuffer[j],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);R(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let j=0,it=at.length;j<it;j++){let mt=at[j],I=n.get(mt),st=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,I.__webglTexture),Yt(st,mt),fe(W.__webglFramebuffer,A,mt,i.COLOR_ATTACHMENT0+j,st,0),R(mt)&&E(st)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(j=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ct.__webglTexture),Yt(j,y),y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)fe(W.__webglFramebuffer[it],A,y,i.COLOR_ATTACHMENT0,j,it);else fe(W.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,j,0);R(y)?E(j):y.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Se(A)}function B(A){let y=A.textures;for(let W=0,ct=y.length;W<ct;W++){let at=y[W];if(R(at)&&at.mipmapsAutoUpdate===!0){let pt=C(A),Mt=n.get(at).__webglTexture;e.bindTexture(pt,Mt),E(pt),e.unbindTexture()}}}let Be=[];function ce(A){if(A.samples>0){if(xt(A)===!1){let y=A.textures,W=A.width,ct=A.height,at=i.COLOR_BUFFER_BIT,pt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(A),j=y.length>1;if(j)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);let I=n.get(y[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,ct,0,0,W,ct,at,i.NEAREST),c===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+mt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Be.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);let I=n.get(y[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function be(A){return Math.min(s.maxSamples,A.samples)}function xt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ce(A){let y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function kt(A,y){let W=A.colorSpace,ct=A.format,at=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==_r&&W!==Mi&&(se.getTransfer(W)===pe?(ct!==Wn||at!==Mn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",W)),y}function Vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Tt,this.resetTextureUnits=et,this.getTextureUnits=ot,this.setTextureUnits=Ct,this.setTexture2D=lt,this.setTexture2DArray=nt,this.setTexture3D=ht,this.setTextureCube=tt,this.rebindTextures=ln,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xt,this.dispose=H}function s4(i,t){function e(n,s=Mi){let r,a=se.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tc)return i.BYTE;if(n===ec)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===rc)return i.RGB;if(n===Wn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===go)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Hr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===yo||n===vo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===To||n===Eo||n===wo||n===Gr||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Vo||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===qo||n===Vr||n===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a4=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:r4,fragmentShader:a4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lc=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Ic,m={},b=e.getContextAttributes(),R=null,E=null,C=[],S=[],_=new $t,T=null,N=null,L=new sn;L.viewport=new de;let U=new sn;U.viewport=new de;let O=[L,U],k=new ro,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let lt=C[$];return lt===void 0&&(lt=new Ns,C[$]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function($){let lt=C[$];return lt===void 0&&(lt=new Ns,C[$]=lt),lt.getGripSpace()},this.getHand=function($){let lt=C[$];return lt===void 0&&(lt=new Ns,C[$]=lt),lt.getHandSpace()};function V($){let lt=S.indexOf($.inputSource);if(lt===-1)return;let nt=C[lt];nt!==void 0&&(nt.update($.inputSource,$.frame,l||a),nt.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",J);for(let $=0;$<C.length;$++){let lt=S[$];lt!==null&&(S[$]=null,C[$].disconnect(lt))}P=null,H=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(R),f=null,d=null,u=null,s=null,E=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,ht=null,tt=null;b.depth&&(tt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=b.stencil?vi:mi,ht=b.stencil?rs:Gn);let St={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Tn(d.textureWidth,d.textureHeight,{format:Wn,type:Mn,depthTexture:new yi(d.textureWidth,d.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let nt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J($){for(let lt=0;lt<$.removed.length;lt++){let nt=$.removed[lt],ht=S.indexOf(nt);ht>=0&&(S[ht]=null,C[ht].disconnect(nt))}for(let lt=0;lt<$.added.length;lt++){let nt=$.added[lt],ht=S.indexOf(nt);if(ht===-1){for(let St=0;St<C.length;St++)if(St>=S.length){S.push(nt),ht=St;break}else if(S[St]===null){S[St]=nt,ht=St;break}if(ht===-1)break}let tt=C[ht];tt&&tt.connect(nt)}}function q($,lt){lt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(lt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let lt=$.near,nt=$.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(nt=p.depthFar)),k.near=U.near=L.near=lt,k.far=U.far=L.far=nt,(P!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,H=k.far),k.layers.mask=$.layers.mask|6,L.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let ht=$.parent,tt=k.cameras;q(k,ht);for(let St=0;St<tt.length;St++)q(tt[St],ht);k.projectionMatrix.copy(L.projectionMatrix),k.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),et($,k,ht)};function et($,lt,nt){nt===null?$.matrix.copy(lt.matrixWorld):($.matrix.copy(nt.matrixWorld),$.matrix.invert(),$.matrix.multiply(lt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(lt.projectionMatrix),$.projectionMatrixInverse.copy(lt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Is*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function($){return m[$]};let ot=null;function Ct($,lt){if(h=lt.getViewerPose(l||a),g=lt,h!==null){let nt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let ht=!1;nt.length!==k.cameras.length&&(k.cameras.length=0,ht=!0);for(let _t=0;_t<nt.length;_t++){let Yt=nt[_t],ie=null;if(f!==null)ie=f.getViewport(Yt);else{let Me=u.getViewSubImage(d,Yt);ie=Me.viewport,_t===0&&(t.setRenderTargetTextures(E,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(E))}let Gt=O[_t];Gt===void 0&&(Gt=new sn,Gt.layers.enable(_t),Gt.viewport=new de,O[_t]=Gt),Gt.matrix.fromArray(Yt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Yt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ie.x,ie.y,ie.width,ie.height),_t===0&&(k.matrix.copy(Gt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ht===!0&&k.cameras.push(Gt)}let tt=s.enabledFeatures;if(tt&&tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let _t=u.getDepthInformation(nt[0]);_t&&_t.isValid&&_t.texture&&p.init(_t,s.renderState)}if(tt&&tt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let _t=0;_t<nt.length;_t++){let Yt=nt[_t].camera;if(Yt){let ie=m[Yt];ie||(ie=new Rr,m[Yt]=ie);let Gt=u.getCameraImage(Yt);ie.sourceTexture=Gt}}}}for(let nt=0;nt<C.length;nt++){let ht=S[nt],tt=C[nt];ht!==null&&tt!==void 0&&tt.update(ht,lt,l||a)}ot&&ot($,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Tt=new Fu;Tt.setAnimationLoop(Ct),this.setAnimationLoop=function($){ot=$},this.dispose=function(){}}},o4=new re,qu=new qt;qu.set(-1,0,0,0,1,0,0,0,1);function l4(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,pc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,R,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,b,R):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),R=b.envMap,E=b.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(o4.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,b,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=R*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c4(i,t,e,n){let s={},r={};function a(b,R){let E=R.program;n.uniformBlockBinding(b,E,s[b.id])}function o(b,R){let E=s[b.id];E===void 0&&(g(b),E=c(b),s[b.id]=E,b.addEventListener("dispose",p));let C=R.program;n.updateUBOMapping(b,C);let S=t.render.frame;r[b.id]!==S&&(l(b),r[b.id]=S)}function c(b){let R=i.createBuffer(),E=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(b){let R=s[b.id],E=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let S=0,_=E.length;S<_;S++){let T=E[S];if(Array.isArray(T))for(let N=0,L=T.length;N<L;N++)h(T[N],S,N,C);else h(T,S,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,R,E,C){if(d(b,R,E,C)===!0){let S=b.__offset,_=b.value;if(Array.isArray(_)){let T=0;for(let N=0;N<_.length;N++){let L=_[N],U=x(L,!0);u(L,b.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function u(b,R,E){typeof b=="number"||typeof b=="boolean"?R[E]=b:b.isMatrix3?(R[E]=b.elements[0],R[E+1]=b.elements[1],R[E+2]=b.elements[2],R[E+3]=0,R[E+4]=b.elements[3],R[E+5]=b.elements[4],R[E+6]=b.elements[5],R[E+7]=0,R[E+8]=b.elements[6],R[E+9]=b.elements[7],R[E+10]=b.elements[8],R[E+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-E),E):b.toArray(R,E)}function d(b,R,E,C){let S=b.value,_=R+"_"+E;if(Array.isArray(S)){C[_]===void 0&&(C[_]=[]);let T=C[_],N=!1;for(let L=0;L<S.length;L++)f(S[L],T,L)===!0&&(N=!0);return N}return f(S,C,_)}function f(b,R,E){if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:ArrayBuffer.isView(b)?R[E]=b.slice():R[E]=b.clone(),!0;{let C=R[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function g(b){let R=b.uniforms,E=0,C=16;for(let _=0,T=R.length;_<T;_++){let N=Array.isArray(R[_])?R[_]:[R[_]];for(let L=0,U=N.length;L<U;L++){let O=N[L],k=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(R[_])||Array.isArray(O.value),H=E;for(let Y=0,J=k.length;Y<J;Y++){let q=k[Y],et=x(q,P),ot=E%C,Ct=ot%et.boundary,Tt=ot+Ct;E+=Ct,Tt!==0&&C-Tt<et.storage&&(E+=C-Tt),Y===0&&(H=E),E+=et.storage}let V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((E-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let S=E%C;return S>0&&(E+=C-S),b.__size=E,b.__cache={},this}function x(b,R){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(b){let R=b.target;R.removeEventListener("dispose",p),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var h4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function u4(){return ni===null&&(ni=new ji(h4,16,16,Ui,Vn),ni.name="DFG_LUT",ni.minFilter=dn,ni.magFilter=dn,ni.wrapS=Cn,ni.wrapT=Cn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Yr=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,p=new Set([_o,go,mo]),m=new Set([Mn,Gn,Ws,rs,uo,fo]),b=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},C=null,S=null,_=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,U=!1,O=null,k=null,P=null,H=null;this._outputColorSpace=qe;let V=0,Y=0,J=null,q=-1,et=null,ot=new de,Ct=new de,Tt=null,$=new Bt(0),lt=0,nt=e.width,ht=e.height,tt=1,St=null,Lt=null,_t=new de(0,0,nt,ht),Yt=new de(0,0,nt,ht),ie=!1,Gt=new Ci,Me=new Wa,we=!1,Ge=!1,fe=new re,Te=new z,xe=new de,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function cn(){return J===null?tt:1}let B=n;function Be(M,D){return e.getContext(M,D)}let ce,be,xt,Ce,kt,Vt,A,y,W,ct,at,pt,Mt,j,it,mt,I,st,Q,yt,dt,gt,Nt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),B===null){let D="webgl2";if(B=Be(D,M),B===null)throw Be(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(M){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ht("WebGLRenderer: "+M.message),M}function jt(){ce=new S2(B),ce.init(),dt=new s4(B,ce),be=new u2(B,ce,t,dt),xt=new n4(B,ce),be.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),k=B.createFramebuffer(),P=B.createFramebuffer(),H=B.createFramebuffer(),Ce=new E2(B),kt=new G3,Vt=new i4(B,ce,xt,kt,be,dt,Ce),A=new M2(L),y=new w1(B),gt=new c2(B,y),W=new b2(B,y,Ce,gt),ct=new A2(B,W,y,gt,Ce),st=new w2(B,be,Vt),it=new d2(kt),at=new H3(L,A,ce,be,gt,it),pt=new l4(L,kt),Mt=new W3,j=new J3(ce),I=new l2(L,A,xt,ct,g,c),mt=new e4(L,ct,be),Nt=new c4(B,Ce,be,xt),Q=new h2(B,ce,Ce),yt=new T2(B,ce,Ce),Ce.programs=at.programs,L.capabilities=be,L.extensions=ce,L.properties=kt,L.renderLists=Mt,L.shadowMap=mt,L.state=xt,L.info=Ce}x!==Mn&&(N=new C2(x,e.width,e.height,o,s,r));let ut=new Lc(L,B);this.xr=ut,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=ce.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ce.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(M){M!==void 0&&(tt=M,this.setSize(nt,ht,!1))},this.getSize=function(M){return M.set(nt,ht)},this.setSize=function(M,D,Z=!0){if(ut.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}nt=M,ht=D,e.width=Math.floor(M*tt),e.height=Math.floor(D*tt),Z===!0&&(e.style.width=M+"px",e.style.height=D+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(nt*tt,ht*tt).floor()},this.setDrawingBufferSize=function(M,D,Z){nt=M,ht=D,tt=Z,e.width=Math.floor(M*Z),e.height=Math.floor(D*Z),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===Mn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ot)},this.getViewport=function(M){return M.copy(_t)},this.setViewport=function(M,D,Z,G){M.isVector4?_t.set(M.x,M.y,M.z,M.w):_t.set(M,D,Z,G),xt.viewport(ot.copy(_t).multiplyScalar(cn()).round())},this.getScissor=function(M){return M.copy(Yt)},this.setScissor=function(M,D,Z,G){M.isVector4?Yt.set(M.x,M.y,M.z,M.w):Yt.set(M,D,Z,G),xt.scissor(Ct.copy(Yt).multiplyScalar(cn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(M){xt.setScissorTest(ie=M)},this.setOpaqueSort=function(M){St=M},this.setTransparentSort=function(M){Lt=M},this.getClearColor=function(M){return M.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,Z=!0){let G=0;if(M){let X=!1;if(J!==null){let vt=J.texture.format;X=p.has(vt)}if(X){let vt=J.texture.type,It=m.has(vt),ft=I.getClearColor(),bt=I.getClearAlpha(),Ut=ft.r,Wt=ft.g,te=ft.b;It?(b[0]=Ut,b[1]=Wt,b[2]=te,b[3]=bt,B.clearBufferuiv(B.COLOR,0,b)):(R[0]=Ut,R[1]=Wt,R[2]=te,R[3]=bt,B.clearBufferiv(B.COLOR,0,R))}else G|=B.COLOR_BUFFER_BIT}D&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),I.dispose(),Mt.dispose(),j.dispose(),Vt.dispose(),kt.dispose(),A.dispose(),ct.dispose(),W.dispose(),gt.dispose(),Nt.dispose(),at.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Hi),ut.removeEventListener("sessionend",Yn),Ie.stop()};function Ft(M){M.preventDefault(),hc("WebGLRenderer: Context Lost."),U=!0}function Zt(){hc("WebGLRenderer: Context Restored."),U=!1;let M=Ce.autoReset,D=mt.enabled,Z=mt.autoUpdate,G=mt.needsUpdate,X=mt.type;jt(),Ce.autoReset=M,mt.enabled=D,mt.autoUpdate=Z,mt.needsUpdate=G,mt.type=X}function Et(M){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function he(M){let D=M.target;D.removeEventListener("dispose",he),Re(D)}function Re(M){Nn(M),kt.remove(M)}function Nn(M){let D=kt.get(M).programs;D!==void 0&&(D.forEach(function(Z){at.releaseProgram(Z)}),M.isShaderMaterial&&at.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,Z,G,X,vt){D===null&&(D=Se);let It=X.isMesh&&X.matrixWorld.determinantAffine()<0,ft=ea(M,D,Z,G,X);xt.setMaterial(G,It);let bt=Z.index,Ut=1;if(G.wireframe===!0){if(bt=W.getWireframeAttribute(Z),bt===void 0)return;Ut=2}let Wt=Z.drawRange,te=Z.attributes.position,Dt=Wt.start*Ut,Jt=(Wt.start+Wt.count)*Ut;vt!==null&&(Dt=Math.max(Dt,vt.start*Ut),Jt=Math.min(Jt,(vt.start+vt.count)*Ut)),bt!==null?(Dt=Math.max(Dt,0),Jt=Math.min(Jt,bt.count)):te!=null&&(Dt=Math.max(Dt,0),Jt=Math.min(Jt,te.count));let ye=Jt-Dt;if(ye<0||ye===1/0)return;gt.setup(X,G,ft,Z,bt);let me,ue=Q;if(bt!==null&&(me=y.get(bt),ue=yt,ue.setIndex(me)),X.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*cn()),ue.setMode(B.LINES)):ue.setMode(B.TRIANGLES);else if(X.isLine){let Ue=G.linewidth;Ue===void 0&&(Ue=1),xt.setLineWidth(Ue*cn()),X.isLineSegments?ue.setMode(B.LINES):X.isLineLoop?ue.setMode(B.LINE_LOOP):ue.setMode(B.LINE_STRIP)}else X.isPoints?ue.setMode(B.POINTS):X.isSprite&&ue.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))ue.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ue=X._multiDrawStarts,Rt=X._multiDrawCounts,Ve=X._multiDrawCount,le=bt?y.get(bt).bytesPerElement:1,oi=kt.get(G).currentProgram.getUniforms();for(let Fe=0;Fe<Ve;Fe++)oi.setValue(B,"_gl_DrawID",Fe),ue.render(Ue[Fe]/le,Rt[Fe])}else if(X.isInstancedMesh)ue.renderInstances(Dt,ye,X.count);else if(Z.isInstancedBufferGeometry){let Ue=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Rt=Math.min(Z.instanceCount,Ue);ue.renderInstances(Dt,ye,Rt)}else ue.render(Dt,ye)};function tr(M,D,Z,G){O!==null&&M.isNodeMaterial&&O.setObject(G,M),we===!0&&it.setState(M,Z,!1),M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=je,M.needsUpdate=!0,ai(M,D,G),M.side=Ni,M.needsUpdate=!0,ai(M,D,G),M.side=mn):ai(M,D,G)}this.compile=function(M,D,Z=null){Z===null&&(Z=M),O!==null&&O.renderStart(M,D,Z),S=j.get(Z),S.init(D),T.push(S),Z.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),M!==Z&&M.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Ge=this.localClippingEnabled,we=it.init(this.clippingPlanes,Ge),we===!0&&it.setGlobalState(this.clippingPlanes,D),O!==null&&mt.render(S.state.shadowsArray,Z,D);let G=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let vt=X.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let ft=vt[It];tr(ft,Z,D,X),G.add(ft)}else tr(vt,Z,D,X),G.add(vt)}),S=T.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(M,D,Z=null){let G=this.compile(M,D,Z);return new Promise(X=>{function vt(){if(G.forEach(function(It){let bt=kt.get(It).currentProgram;(bt===void 0||bt.isReady())&&G.delete(It)}),G.size===0){X(M);return}setTimeout(vt,10)}ce.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Un=null;function zi(M){Un&&Un(M)}function Hi(){Ie.stop()}function Yn(){Ie.start()}let Ie=new Fu;Ie.setAnimationLoop(zi),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(M){Un=M,ut.setAnimationLoop(M),M===null?Ie.stop():Ie.start()},ut.addEventListener("sessionstart",Hi),ut.addEventListener("sessionend",Yn),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(M,D);let Z=ut.enabled===!0&&ut.isPresenting===!0,G=N!==null&&(J===null||Z)&&N.begin(L,J);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(D),D=ut.getCamera()),M.isScene===!0&&M.onBeforeRender(L,M,D,J),S=j.get(M,T.length),S.init(D),S.state.textureUnits=Vt.getTextureUnits(),T.push(S),fe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Me.setFromArrayCamera(D):Gt.setFromProjectionMatrix(fe,Pn,D.reversedDepth),Ge=this.localClippingEnabled,we=it.init(this.clippingPlanes,Ge),C=Mt.get(M,_.length),C.init(),_.push(C),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let It=L.xr.getDepthSensingMesh();It!==null&&er(It,D,-1/0,L.sortObjects)}er(M,D,0,L.sortObjects),C.finish(),O!==null&&O.updateLights(S.state.lightsArray),L.sortObjects===!0&&C.sort(St,Lt),ln=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ln&&I.addToRenderList(C,M),this.info.autoReset===!0&&this.info.reset(),we===!0&&it.beginShadows();let X=S.state.shadowsArray;if(mt.render(X,M,D),we===!0&&it.endShadows(),(G&&N.hasRenderPass())===!1){let It=C.opaque,ft=C.transmissive;if(S.setupLights(),D.isArrayCamera){let bt=D.cameras;if(ft.length>0)for(let Ut=0,Wt=bt.length;Ut<Wt;Ut++){let te=bt[Ut];ri(It,ft,M,te)}ln&&I.render(M);for(let Ut=0,Wt=bt.length;Ut<Wt;Ut++){let te=bt[Ut];nr(C,M,te,te.viewport)}}else ft.length>0&&ri(It,ft,M,D),ln&&I.render(M),nr(C,M,D)}J!==null&&Y===0&&(Vt.updateMultisampleRenderTarget(J),Vt.updateRenderTargetMipmap(J)),G&&N.end(L),M.isScene===!0&&M.onAfterRender(L,M,D),gt.resetDefaultState(),q=-1,et=null,T.pop(),T.length>0?(S=T[T.length-1],Vt.setTextureUnits(S.state.textureUnits),we===!0&&it.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,O!==null&&O.renderEnd()};function er(M,D,Z,G){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let It=D.isArrayCamera?Me:Gt;if(!M.frustumCulled||M.intersectsFrustum(It)){G&&xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(fe);let ft=ct.update(M),bt=M.material;bt.visible&&C.push(M,ft,bt,Z,xe.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let It=D.isArrayCamera?Me:Gt;if(!M.frustumCulled||M.intersectsFrustum(It)){let ft=ct.update(M),bt=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),xe.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),xe.copy(ft.boundingSphere.center)),xe.applyMatrix4(M.matrixWorld).applyMatrix4(fe)),Array.isArray(bt)){let Ut=ft.groups;for(let Wt=0,te=Ut.length;Wt<te;Wt++){let Dt=Ut[Wt],Jt=bt[Dt.materialIndex];Jt&&Jt.visible&&C.push(M,ft,Jt,Z,xe.z,Dt,D)}}else bt.visible&&C.push(M,ft,bt,Z,xe.z,null,D)}}}let vt=M.children;for(let It=0,ft=vt.length;It<ft;It++)er(vt[It],D,Z,G)}function nr(M,D,Z,G){let{opaque:X,transmissive:vt,transparent:It}=M;S.setupLightsView(Z),we===!0&&it.setGlobalState(L.clippingPlanes,Z),G&&xt.viewport(ot.copy(G)),X.length>0&&Gi(X,D,Z),vt.length>0&&Gi(vt,D,Z),It.length>0&&Gi(It,D,Z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ri(M,D,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Dt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Tn(1,1,{generateMipmaps:!0,type:Dt?Vn:Mn,minFilter:Hn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let vt=S.state.transmissionRenderTarget[G.id],It=G.viewport||ot;vt.setSize(It.z*L.transmissionResolutionScale,It.w*L.transmissionResolutionScale);let ft=L.getRenderTarget(),bt=L.getActiveCubeFace(),Ut=L.getActiveMipmapLevel();L.setRenderTarget(vt),L.getClearColor($),lt=L.getClearAlpha(),lt<1&&L.setClearColor(16777215,.5),L.clear(),ln&&I.render(Z);let Wt=L.toneMapping;L.toneMapping=ei;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),we===!0&&it.setGlobalState(L.clippingPlanes,G),Gi(M,Z,G),Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let Jt=0,ye=D.length;Jt<ye;Jt++){let me=D[Jt],{object:ue,geometry:Ue,material:Rt,group:Ve}=me;if(Rt.side===mn&&ue.layers.test(G.layers)){let le=Rt.side;Rt.side=je,Rt.needsUpdate=!0,ir(ue,Z,G,Ue,Rt,Ve),Rt.side=le,Rt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Vt.updateMultisampleRenderTarget(vt),Vt.updateRenderTargetMipmap(vt))}L.setRenderTarget(ft,bt,Ut),L.setClearColor($,lt),te!==void 0&&(G.viewport=te),L.toneMapping=Wt}function Gi(M,D,Z){let G=D.isScene===!0?D.overrideMaterial:null;for(let X=0,vt=M.length;X<vt;X++){let It=M[X],{object:ft,geometry:bt,group:Ut}=It,Wt=It.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),ft.layers.test(Z.layers)&&ir(ft,D,Z,bt,Wt,Ut)}}function ir(M,D,Z,G,X,vt){O!==null&&X.isNodeMaterial&&O.setObject(M,X),M.onBeforeRender(L,D,Z,G,X,vt),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(L,D,Z,G,M,vt),X.transparent===!0&&X.side===mn&&X.forceSinglePass===!1?(X.side=je,X.needsUpdate=!0,L.renderBufferDirect(Z,D,G,X,M,vt),X.side=Ni,X.needsUpdate=!0,L.renderBufferDirect(Z,D,G,X,M,vt),X.side=mn):L.renderBufferDirect(Z,D,G,X,M,vt),M.onAfterRender(L,D,Z,G,X,vt)}function Vi(M){let D=0;for(let Z of M)Z.texture!==null&&D++;return D}function ai(M,D,Z){D.isScene!==!0&&(D=Se);let G=kt.get(M),X=S.state.lights,vt=S.state.shadowsArray,It=X.state.version,ft=at.getParameters(M,X.state,vt,D,Z,S.state.lightProbeGridArray),bt=at.getProgramCacheKey(ft),Ut=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Wt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;G.envMap=A.get(M.envMap||G.environment,Wt),G.envMapRotation=G.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Ut===void 0&&(M.addEventListener("dispose",he),Ut=new Map,G.programs=Ut,G.programVariants=new Map);let te=Ut.get(bt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===It)return hs(M,ft),te}else ft.uniforms=at.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,Z,ft),M.onBeforeCompile(ft,L),te=at.acquireProgram(ft,bt),Ut.set(bt,te),G.uniforms=ft.uniforms;let Dt=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Dt.clippingPlanes=it.uniform),hs(M,ft),G.needsLights=hl(M),G.lightsStateVersion=It,G.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.sunLights.value=X.state.sun,Dt.sunLightShadows.value=X.state.sunShadow,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.sunShadowMatrix.value=X.state.sunShadowMatrix,Dt.sunShadowCascade.value=X.state.sunShadowCascade,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=Vi(S.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function ta(M,D,Z,G,X){let vt=kt.get(M),It=vt.currentProgram.id+","+G+","+X,ft=vt.programVariants.get(It);return ft===void 0?(ft=ai(M,D,Z),vt.programVariants.set(It,ft)):(vt.currentProgram=ft,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=X),ft}function sr(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=qs.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function hs(M,D){let Z=kt.get(M);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function ea(M,D,Z,G,X){D.isScene!==!0&&(D=Se),Vt.resetTextureUnits();let vt=D.fog,It=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,ft=J===null?L.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:se.workingColorSpace,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ut=A.get(G.envMap||It,bt),Wt=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,te=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!Z.morphAttributes.position,Jt=!!Z.morphAttributes.normal,ye=!!Z.morphAttributes.color,me=ei;G.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(me=L.toneMapping);let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ue=ue!==void 0?ue.length:0,Rt=kt.get(G),Ve=S.state.lights;if(we===!0&&(Ge===!0||M!==et)){let ge=M===et&&G.id===q;it.setState(G,M,ge)}let le=!1,oi=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Ve.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Ut||G.fog===!0&&Rt.fog!==vt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==Wt||Rt.vertexTangents!==te||Rt.morphTargets!==Dt||Rt.morphNormals!==Jt||Rt.morphColors!==ye||Rt.morphTargetsCount!==Ue||Rt.numLightProbeGrids!==Vi(S.state.lightProbeGridArray)?le=!0:(Rt.outputColorSpace!==ft||Rt.toneMapping!==me)&&(oi=!0):(le=!0,Rt.__version=G.version);let Fe=Rt.currentProgram;(le===!0||oi===!0)&&(Fe=oi===!0?ta(G,D,X,ft,me):ai(G,D,X),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Fe,Rt));let hn=!1,gn=!1,Zn=!1,Ot=Fe.getUniforms(),Pe=Rt.uniforms;if(xt.useProgram(Fe.program)&&(hn=!0,gn=!0,Zn=!0),G.id!==q&&(q=G.id,gn=!0),hn||et!==M){xt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ot.setValue(B,"projectionMatrix",M.projectionMatrix),Ot.setValue(B,"viewMatrix",M.matrixWorldInverse);let Le=Ot.map.cameraPosition;Le!==void 0&&Le.setValue(B,Te.setFromMatrixPosition(M.matrixWorld)),be.logarithmicDepthBuffer&&Ot.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ot.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),et!==M&&(et=M,gn=!0,Zn=!0)}if(Rt.needsLights&&(Ve.state.sunShadowMap.length>0&&Ot.setValue(B,"sunShadowMap",Ve.state.sunShadowMap,Vt),Ve.state.directionalShadowMap.length>0&&Ot.setValue(B,"directionalShadowMap",Ve.state.directionalShadowMap,Vt),Ve.state.spotShadowMap.length>0&&Ot.setValue(B,"spotShadowMap",Ve.state.spotShadowMap,Vt),Ve.state.pointShadowMap.length>0&&Ot.setValue(B,"pointShadowMap",Ve.state.pointShadowMap,Vt)),X.isSkinnedMesh){Ot.setOptional(B,X,"bindMatrix"),Ot.setOptional(B,X,"bindMatrixInverse");let ge=X.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),Ot.setValue(B,"boneTexture",ge.boneTexture,Vt))}X.isBatchedMesh&&(Ot.setOptional(B,X,"batchingTexture"),Ot.setValue(B,"batchingTexture",X._matricesTexture,Vt),Ot.setOptional(B,X,"batchingIdTexture"),Ot.setValue(B,"batchingIdTexture",X._indirectTexture,Vt),Ot.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Ot.setValue(B,"batchingColorTexture",X._colorsTexture,Vt));let Qe=Z.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&st.update(X,Z,Fe),(gn||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,Ot.setValue(B,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(Pe.envMapIntensity.value=D.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=u4()),gn){if(Ot.setValue(B,"toneMappingExposure",L.toneMappingExposure),Rt.needsLights&&na(Pe,Zn),vt&&G.fog===!0&&pt.refreshFogUniforms(Pe,vt),pt.refreshMaterialUniforms(Pe,G,tt,ht,S.state.transmissionRenderTarget[M.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let ge=E,Le=0;for(let un of S.state.lightProbeGridArray)un.texture!==null&&(ge.textures[Le]=un.texture,ge.min[Le]=un.boundingBox.min,ge.max[Le]=un.boundingBox.max,ge.resolution[Le]=un.resolution,Le++);for(let un in ge)ge[un].length=Le;Pe.probesSH.value=ge.textures,Pe.probesMin.value=ge.min,Pe.probesMax.value=ge.max,Pe.probesResolution.value=ge.resolution}qs.upload(B,sr(Rt),Pe,Vt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qs.upload(B,sr(Rt),Pe,Vt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ot.setValue(B,"center",X.center),Ot.setValue(B,"modelViewMatrix",X.modelViewMatrix),Ot.setValue(B,"normalMatrix",X.normalMatrix),Ot.setValue(B,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let ge=G.uniformsGroups;for(let Le=0,un=ge.length;Le<un;Le++){let sa=ge[Le];Nt.update(sa,Fe),Nt.bind(sa,Fe)}}return Fe}function na(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function hl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(M,D,Z){let G=kt.get(M);G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),kt.get(M.texture).__webglTexture=D,kt.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let Z=kt.get(M);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,Z=0){J=M,V=D,Y=Z;let G=null,X=!1,vt=!1;if(M){let ft=kt.get(M);if(ft.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(B.FRAMEBUFFER,ft.__webglFramebuffer),ot.copy(M.viewport),Ct.copy(M.scissor),Tt=M.scissorTest,xt.viewport(ot),xt.scissor(Ct),xt.setScissorTest(Tt),q=-1;return}else if(ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(M);else if(ft.__hasExternalTextures)Vt.rebindTextures(M,kt.get(M.texture).__webglTexture,kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Wt=M.depthTexture;if(ft.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(M.width!==Wt.image.width||M.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(M)}}let bt=M.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(vt=!0);let Ut=kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?G=Ut[D][Z]:G=Ut[D],X=!0):M.samples>0&&Vt.useMultisampledRTT(M)===!1?G=kt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ut)?G=Ut[Z]:G=Ut,ot.copy(M.viewport),Ct.copy(M.scissor),Tt=M.scissorTest}else ot.copy(_t).multiplyScalar(tt).floor(),Ct.copy(Yt).multiplyScalar(tt).floor(),Tt=ie;if(Z!==0&&(G=k),xt.bindFramebuffer(B.FRAMEBUFFER,G)&&xt.drawBuffers(M,G),xt.viewport(ot),xt.scissor(Ct),xt.setScissorTest(Tt),X){let ft=kt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,Z)}else if(vt){let ft=D;for(let bt=0;bt<M.textures.length;bt++){let Ut=kt.get(M.textures[bt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+bt,Ut.__webglTexture,Z,ft)}}else if(M!==null&&Z!==0){let ft=kt.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ft.__webglTexture,Z)}q=-1};function ia(M){let D=kt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=be.textureFormatReadable(M.format),D.__typeReadable=be.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,Z,G,X,vt,It,ft=0){if(!(M&&M.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It],Array.isArray(bt)&&(bt=bt[0])),bt){xt.bindFramebuffer(B.FRAMEBUFFER,bt);try{let Ut=M.textures[ft],Wt=Ut.format,te=Ut.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Dt=ia(Ut);if(Dt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-G&&Z>=0&&Z<=M.height-X&&B.readPixels(D,Z,G,X,dt.convert(Wt),dt.convert(te),vt)}finally{let Ut=J!==null?kt.get(J).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(M,D,Z,G,X,vt,It,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It],Array.isArray(bt)&&(bt=bt[0])),bt)if(D>=0&&D<=M.width-G&&Z>=0&&Z<=M.height-X){xt.bindFramebuffer(B.FRAMEBUFFER,bt);let Ut=M.textures[ft],Wt=Ut.format,te=Ut.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ft);let Dt=ia(Ut);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(D,Z,G,X,dt.convert(Wt),dt.convert(te),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ye=J!==null?kt.get(J).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,ye);let me=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ou(B,me,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Jt),B.deleteSync(me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,Z=0){let G=Math.pow(2,-Z),X=Math.floor(M.image.width*G),vt=Math.floor(M.image.height*G),It=D!==null?D.x:0,ft=D!==null?D.y:0;Vt.setTexture2D(M,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,It,ft,X,vt),xt.unbindTexture()},this.copyTextureToTexture=function(M,D,Z=null,G=null,X=0,vt=0){let It,ft,bt,Ut,Wt,te,Dt,Jt,ye,me=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(Z!==null)It=Z.max.x-Z.min.x,ft=Z.max.y-Z.min.y,bt=Z.isBox3?Z.max.z-Z.min.z:1,Ut=Z.min.x,Wt=Z.min.y,te=Z.isBox3?Z.min.z:0;else{let Ot=Math.pow(2,-X);It=Math.floor(me.width*Ot),ft=Math.floor(me.height*Ot),M.isDataArrayTexture?bt=me.depth:M.isData3DTexture?bt=Math.floor(me.depth*Ot):bt=1,Ut=0,Wt=0,te=0}G!==null?(Dt=G.x,Jt=G.y,ye=G.z):(Dt=0,Jt=0,ye=0);let ue=dt.convert(D.format),Ue=dt.convert(D.type),Rt;D.isData3DTexture?(Vt.setTexture3D(D,0),Rt=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Vt.setTexture2DArray(D,0),Rt=B.TEXTURE_2D_ARRAY):(Vt.setTexture2D(D,0),Rt=B.TEXTURE_2D),xt.activeTexture(B.TEXTURE0),xt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),xt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),xt.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let Ve=xt.getParameter(B.UNPACK_ROW_LENGTH),le=xt.getParameter(B.UNPACK_IMAGE_HEIGHT),oi=xt.getParameter(B.UNPACK_SKIP_PIXELS),Fe=xt.getParameter(B.UNPACK_SKIP_ROWS),hn=xt.getParameter(B.UNPACK_SKIP_IMAGES);xt.pixelStorei(B.UNPACK_ROW_LENGTH,me.width),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me.height),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ut),xt.pixelStorei(B.UNPACK_SKIP_ROWS,Wt),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,te);let gn=M.isDataArrayTexture||M.isData3DTexture,Zn=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let Ot=kt.get(M),Pe=kt.get(D),Qe=kt.get(Ot.__renderTarget),ge=kt.get(Pe.__renderTarget);xt.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Le=0;Le<bt;Le++)gn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(M).__webglTexture,X,te+Le),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(D).__webglTexture,vt,ye+Le)),B.blitFramebuffer(Ut,Wt,Ut+It,Wt+ft,Dt,Jt,Dt+It,Jt+ft,B.DEPTH_BUFFER_BIT,B.NEAREST);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||kt.has(M)){let Ot=kt.get(M),Pe=kt.get(D);xt.bindFramebuffer(B.READ_FRAMEBUFFER,P),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Qe=0;Qe<bt;Qe++)gn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.__webglTexture,X,te+Qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,X),Zn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.__webglTexture,vt,ye+Qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pe.__webglTexture,vt),X!==0?B.blitFramebuffer(Ut,Wt,Ut+It,Wt+ft,Dt,Jt,Dt+It,Jt+ft,B.COLOR_BUFFER_BIT,B.NEAREST):Zn?B.copyTexSubImage3D(Rt,vt,Dt,Jt,ye+Qe,Ut,Wt,It,ft):B.copyTexSubImage2D(Rt,vt,Dt,Jt,Ut,Wt,It,ft);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Zn?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Rt,vt,Dt,Jt,ye,It,ft,bt,ue,Ue,me.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,vt,Dt,Jt,ye,It,ft,bt,ue,me.data):B.texSubImage3D(Rt,vt,Dt,Jt,ye,It,ft,bt,ue,Ue,me):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Dt,Jt,It,ft,ue,Ue,me.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Dt,Jt,me.width,me.height,ue,me.data):B.texSubImage2D(B.TEXTURE_2D,vt,Dt,Jt,It,ft,ue,Ue,me);xt.pixelStorei(B.UNPACK_ROW_LENGTH,Ve),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,oi),xt.pixelStorei(B.UNPACK_SKIP_ROWS,Fe),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,hn),vt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),xt.unbindTexture()},this.initRenderTarget=function(M){kt.get(M).__webglFramebuffer===void 0&&Vt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Vt.setTextureCube(M,0):M.isData3DTexture?Vt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Vt.setTexture2DArray(M,0):Vt.setTexture2D(M,0),xt.unbindTexture()},this.resetState=function(){V=0,Y=0,J=null,xt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};function Yu(i,t,e,n,s){let r=i.length/3,a=new Int32Array(r),o=new Map,c=0;for(let S=0;S<r;S++){let _=i[S*3]+","+i[S*3+1]+","+i[S*3+2],T=o.get(_);T===void 0&&(T=c++,o.set(_,T)),a[S]=T}let l=new Float64Array(c*3),h=new Map,u=(S,_)=>S<_?S*1048576+_:_*1048576+S;for(let S=0;S<n.length;S+=3){let _=n[S]*3,T=n[S+1]*3,N=n[S+2]*3,L=i[T]-i[_],U=i[T+1]-i[_+1],O=i[T+2]-i[_+2],k=i[N]-i[_],P=i[N+1]-i[_+1],H=i[N+2]-i[_+2],V=U*H-O*P,Y=O*k-L*H,J=L*P-U*k;for(let q=0;q<3;q++){let et=a[n[S+q]]*3;l[et]+=V,l[et+1]+=Y,l[et+2]+=J}for(let q=0;q<3;q++){let et=u(a[n[S+q]],a[n[S+(q+1)%3]]);h.set(et,(h.get(et)||0)+1)}}for(let S=0;S<c;S++){let _=Math.hypot(l[S*3],l[S*3+1],l[S*3+2])||1;l[S*3]/=_,l[S*3+1]/=_,l[S*3+2]/=_}let d=new Map,f=[],g=[],x=[],p=[],m=(S,_,T,N,L,U,O)=>{let k=Math.hypot(N,L,U)||1;N/=k,L/=k,U/=k;let P=Math.round(S*2e3)+","+Math.round(_*2e3)+","+Math.round(T*2e3)+","+Math.round(N*300)+","+Math.round(L*300)+","+Math.round(U*300),H=d.get(P);return H===void 0&&(H=x.length,d.set(P,H),f.push(S,_,T),g.push(N,L,U),x.push(O)),H},b=[0,0,0],R=[0,0,0],E=[0,0,0],C=[];for(let S=0;S<n.length;S+=3){let _=[n[S],n[S+1],n[S+2]],T=_.map(nt=>a[nt]),N=_.map(nt=>[i[nt*3],i[nt*3+1],i[nt*3+2]]),L=T.map(nt=>[l[nt*3],l[nt*3+1],l[nt*3+2]]),U=_.map(nt=>[t[nt*3],t[nt*3+1],t[nt*3+2]]),O=_.map(nt=>e[nt]),k=(nt,ht)=>{let tt=h.get(u(T[nt],T[ht]))===2,St=N[nt],Lt=N[ht],_t=L[nt],Yt=tt?(Lt[0]-St[0])*_t[0]+(Lt[1]-St[1])*_t[1]+(Lt[2]-St[2])*_t[2]:0;return[(2*St[0]+Lt[0]-Yt*_t[0])/3,(2*St[1]+Lt[1]-Yt*_t[1])/3,(2*St[2]+Lt[2]-Yt*_t[2])/3]},P=k(0,1),H=k(1,0),V=k(1,2),Y=k(2,1),J=k(2,0),q=k(0,2),et=[0,1,2].map(nt=>{let ht=(P[nt]+H[nt]+V[nt]+Y[nt]+J[nt]+q[nt])/6,tt=(N[0][nt]+N[1][nt]+N[2][nt])/3;return ht+(ht-tt)/2}),ot=(nt,ht)=>{let tt=U[nt],St=U[ht],Lt=[N[ht][0]-N[nt][0],N[ht][1]-N[nt][1],N[ht][2]-N[nt][2]],_t=Lt[0]*Lt[0]+Lt[1]*Lt[1]+Lt[2]*Lt[2]||1,Yt=2*(Lt[0]*(tt[0]+St[0])+Lt[1]*(tt[1]+St[1])+Lt[2]*(tt[2]+St[2]))/_t;return[tt[0]+St[0]-Yt*Lt[0],tt[1]+St[1]-Yt*Lt[1],tt[2]+St[2]-Yt*Lt[2]]},Ct=ot(0,1),Tt=ot(1,2),$=ot(2,0);C.length=0;for(let nt=0;nt<=s;nt++)for(let ht=0;ht<=s-nt;ht++){let tt=nt/s,St=ht/s,Lt=1-tt-St;for(let _t=0;_t<3;_t++)b[_t]=N[0][_t]*Lt*Lt*Lt+N[1][_t]*tt*tt*tt+N[2][_t]*St*St*St+3*(P[_t]*Lt*Lt*tt+H[_t]*Lt*tt*tt+q[_t]*Lt*Lt*St+V[_t]*tt*tt*St+J[_t]*Lt*St*St+Y[_t]*tt*St*St)+6*et[_t]*Lt*tt*St,E[_t]=U[0][_t]*Lt*Lt+U[1][_t]*tt*tt+U[2][_t]*St*St+Ct[_t]*Lt*tt+Tt[_t]*tt*St+$[_t]*Lt*St;C.push(m(b[0],b[1],b[2],E[0],E[1],E[2],O[0]*Lt+O[1]*tt+O[2]*St))}let lt=(nt,ht)=>C[nt*(s+1)-nt*(nt-1)/2+ht];for(let nt=0;nt<s;nt++)for(let ht=0;ht<s-nt;ht++)p.push(lt(nt,ht),lt(nt+1,ht),lt(nt,ht+1)),ht<s-nt-1&&p.push(lt(nt+1,ht),lt(nt+1,ht+1),lt(nt,ht+1))}return{pos:new Float32Array(f),nor:new Float32Array(g),ao:new Float32Array(x),index:x.length>65535?new Uint32Array(p):new Uint16Array(p)}}var Zu={head:3,hairWavy:2,hairSide:2,hairBob:2,hairStraight:2,hairPony:2,hairBraid:2,hairCurls:2,hairBigBun:2,hairKnot:2,hairTopBun:2,hairBraidR:2,hairIceBraid:2,hairBelle:2,hairHalf:2,hairClip:2};async function $u(i){let t=await fetch(i),e=/\.txt([?#]|$)/.test(i)?Uint8Array.from(atob((await t.text()).trim()),o=>o.charCodeAt(0)).buffer:await t.arrayBuffer(),n=new Uint32Array(e,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n+(4-(4+n)%4)%4,a={};for(let[o,c]of Object.entries(s)){let l=()=>c.map(u=>{let d=new Int16Array(e,r+u.p,u.n*3),f=new Int8Array(e,r+u.nm,u.n*3),g=u.big?new Uint32Array(e,r+u.ix,u.i):new Uint16Array(e,r+u.ix,u.i),x=new Float32Array(u.n*3),p=new Float32Array(u.n*3),m=new Float32Array(u.n),b=g.slice();for(let E=0;E<x.length;E++)x[E]=d[E]/100;for(let E=0;E<p.length;E+=3){let C=f[E],S=f[E+1],_=f[E+2],T=Math.hypot(C,S,_)||1;p[E]=C/T,p[E+1]=S/T,p[E+2]=_/T}if(u.ao!==void 0){let E=new Uint8Array(e,r+u.ao,u.n);for(let C=0;C<u.n;C++)m[C]=E[C]/255}else m.fill(1);Zu[o]&&({pos:x,nor:p,ao:m,index:b}=Yu(x,p,m,b,Zu[o]));let R=new Je;return R.setAttribute("position",new Ye(x,3)),R.setAttribute("normal",new Ye(p,3)),R.setIndex(new Ye(b,1)),R.setAttribute("ao",new Ye(m,1)),R.computeBoundingBox(),R.computeBoundingSphere(),R.userData.shared=!0,{code:u.code,geo:R}}),h=null;Object.defineProperty(a,o,{enumerable:!0,get:()=>h||(h=l())})}return a}var Zs={bright:{file:"traced from a photo of the real print",eyes:{x:2.89,y:-5.65,w:3.17,h:2.15},inks:[["#2a2729",[[275,-422,268,-424,252,-426,234,-431,214,-439,201,-443,193,-447,183,-455,174,-460,170,-462,148,-484,141,-494,134,-501,131,-511,124,-523,121,-534,120,-546,115,-560,114,-576,112,-587,113,-623,115,-632,117,-641,118,-645,120,-647,122,-647,124,-646,125,-644,126,-623,128,-614,129,-602,131,-595,132,-583,140,-558,143,-554,152,-551,157,-547,162,-540,175,-532,180,-531,184,-532,189,-534,193,-538,196,-544,203,-566,209,-576,213,-581,233,-595,238,-597,243,-598,254,-598,262,-599,275,-598,292,-593,298,-589,309,-579,317,-567,319,-561,320,-552,322,-546,323,-540,325,-536,328,-534,336,-533,343,-534,350,-538,359,-546,364,-550,368,-551,372,-549,373,-547,376,-539,376,-535,373,-529,371,-517,367,-510,362,-498,357,-492,351,-486,345,-481,338,-474,333,-470,325,-463,324,-461,325,-459,345,-457,371,-461,376,-463,386,-467,398,-470,401,-471,412,-476,423,-483,429,-486,431,-488,436,-497,437,-510,437,-515,435,-521,436,-530,434,-540,434,-558,432,-566,432,-578,431,-585,432,-588,434,-589,439,-587,442,-584,444,-582,445,-576,450,-567,452,-558,454,-554,456,-547,459,-540,461,-530,465,-521,467,-518,473,-513,480,-510,511,-505,518,-503,526,-498,535,-491,538,-488,538,-487,536,-485,524,-479,522,-477,522,-476,522,-475,524,-472,535,-462,548,-449,549,-446,549,-440,548,-434,547,-431,542,-429,538,-429,491,-441,452,-446,431,-446,421,-445,410,-438,400,-435,392,-431,383,-428,372,-425,361,-423,350,-421,335,-420,322,-419,301,-420,291,-422,280,-421],[-301,-424,-307,-425,-326,-424,-338,-425,-349,-425,-374,-429,-381,-431,-406,-442,-421,-450,-430,-451,-484,-450,-490,-449,-502,-445,-522,-441,-537,-437,-544,-437,-545,-438,-547,-440,-548,-451,-547,-454,-546,-457,-538,-465,-519,-479,-515,-483,-515,-484,-515,-484,-527,-487,-531,-488,-535,-492,-535,-493,-535,-494,-528,-500,-518,-505,-498,-510,-475,-513,-470,-515,-464,-519,-459,-526,-458,-529,-457,-540,-453,-547,-452,-553,-448,-560,-446,-566,-443,-572,-441,-576,-439,-579,-436,-580,-434,-579,-433,-577,-435,-572,-435,-567,-435,-532,-436,-528,-439,-518,-440,-507,-438,-501,-432,-492,-430,-490,-417,-482,-403,-476,-391,-469,-377,-465,-370,-463,-359,-461,-346,-459,-336,-459,-329,-460,-328,-461,-327,-463,-326,-466,-328,-468,-338,-476,-345,-483,-351,-488,-356,-493,-359,-502,-365,-509,-367,-516,-370,-522,-371,-528,-374,-534,-374,-541,-374,-546,-372,-549,-368,-551,-364,-550,-358,-542,-350,-537,-343,-534,-338,-532,-333,-533,-328,-536,-325,-539,-323,-543,-318,-564,-315,-569,-313,-577,-311,-581,-302,-589,-294,-593,-289,-595,-278,-597,-269,-600,-266,-600,-248,-599,-242,-597,-236,-594,-220,-585,-217,-582,-214,-577,-208,-568,-205,-555,-200,-543,-197,-538,-193,-534,-189,-532,-181,-532,-177,-533,-171,-536,-167,-539,-161,-548,-158,-551,-155,-552,-151,-552,-149,-553,-145,-559,-142,-564,-141,-573,-136,-587,-135,-600,-132,-610,-131,-635,-129,-638,-127,-638,-126,-638,-121,-629,-120,-625,-120,-616,-119,-608,-119,-604,-120,-596,-119,-589,-119,-580,-121,-569,-122,-557,-127,-548,-129,-539,-133,-528,-134,-518,-136,-513,-140,-505,-149,-495,-156,-483,-166,-475,-171,-468,-180,-460,-217,-441,-228,-438,-235,-435,-246,-433,-254,-431,-265,-429,-273,-426,-294,-424],[223,-497,227,-496,230,-495,243,-497,247,-499,253,-504,258,-508,258,-513,257,-519,256,-521,248,-529,242,-532,233,-535,227,-535,216,-531,212,-529,211,-526,208,-520,207,-517,209,-509,212,-505,215,-501],[-292,-498,-282,-497,-271,-499,-265,-504,-261,-508,-260,-511,-259,-516,-259,-520,-260,-524,-261,-527,-265,-531,-269,-534,-273,-536,-277,-537,-286,-538,-290,-538,-295,-536,-302,-531,-305,-527,-308,-523,-308,-519,-308,-511,-307,-506,-305,-503,-301,-501]]],["#e4dde4",[[-345,-459,-370,-463,-391,-469,-403,-476,-418,-482,-430,-490,-432,-492,-438,-499,-439,-503,-440,-517,-439,-520,-436,-528,-435,-532,-435,-569,-434,-571,-430,-576,-428,-579,-426,-588,-427,-597,-429,-601,-435,-604,-438,-606,-437,-610,-435,-613,-424,-619,-416,-625,-408,-629,-406,-632,-401,-640,-398,-642,-392,-645,-384,-650,-369,-653,-357,-658,-347,-661,-339,-663,-326,-666,-312,-666,-245,-672,-231,-671,-223,-672,-206,-672,-191,-670,-183,-668,-149,-668,-144,-668,-140,-667,-135,-663,-133,-659,-132,-629,-132,-610,-135,-599,-136,-585,-140,-574,-143,-563,-147,-555,-149,-553,-151,-554,-153,-557,-155,-565,-161,-583,-167,-591,-173,-601,-181,-611,-189,-620,-197,-625,-205,-629,-220,-632,-246,-641,-267,-643,-289,-641,-303,-643,-330,-640,-334,-638,-353,-627,-362,-617,-369,-612,-371,-609,-377,-591,-378,-582,-380,-574,-380,-571,-379,-565,-373,-553,-373,-551,-375,-544,-374,-537,-365,-509,-359,-502,-356,-495,-354,-490,-343,-482,-338,-476,-329,-469,-326,-466,-327,-462,-329,-460,-336,-459],[324,-460,324,-462,326,-464,332,-469,338,-474,344,-480,360,-495,370,-516,373,-529,376,-535,375,-541,372,-549,371,-553,372,-574,371,-579,369,-585,366,-598,358,-612,344,-625,325,-636,319,-639,299,-644,254,-648,242,-644,216,-640,205,-635,196,-633,189,-630,183,-625,178,-618,172,-613,152,-590,150,-580,145,-569,142,-560,142,-559,141,-559,138,-564,136,-571,132,-580,131,-595,129,-603,129,-609,132,-621,133,-651,135,-655,140,-660,146,-664,155,-667,169,-667,179,-669,190,-670,197,-671,206,-672,214,-673,225,-673,236,-674,274,-671,287,-669,298,-669,310,-668,323,-664,339,-662,352,-658,371,-655,379,-653,400,-647,405,-645,410,-641,415,-638,421,-634,433,-632,438,-630,445,-627,449,-623,451,-621,454,-610,452,-603,449,-599,446,-598,439,-599,431,-603,427,-604,421,-604,415,-605,413,-605,412,-604,414,-601,423,-598,425,-596,428,-586,432,-578,432,-566,434,-555,434,-536,436,-530,435,-521,437,-515,437,-510,436,-497,431,-488,429,-486,423,-483,412,-476,401,-471,398,-470,386,-467,376,-463,371,-461,345,-457,327,-459],[225,-496,218,-499,211,-506,209,-509,208,-513,207,-517,208,-520,211,-527,213,-530,218,-532,226,-535,231,-535,234,-535,238,-533,246,-530,254,-523,256,-520,258,-516,259,-513,258,-510,255,-505,244,-498,232,-495],[-290,-497,-294,-498,-299,-500,-305,-503,-307,-506,-308,-511,-308,-519,-308,-523,-305,-527,-302,-531,-297,-535,-292,-537,-288,-538,-280,-537,-272,-535,-266,-532,-262,-529,-261,-526,-259,-522,-259,-516,-259,-512,-262,-507,-266,-503,-270,-500,-277,-498],[-76,-880,-79,-881,-82,-883,-84,-885,-84,-886,-80,-890,-72,-897,-68,-900,-63,-902,-45,-907,-33,-911,-21,-913,-12,-915,4,-915,18,-913,33,-910,45,-906,52,-903,60,-899,68,-893,79,-888,82,-885,83,-883,82,-881,80,-880,77,-879,62,-879,52,-881,45,-881,36,-882,18,-884,6,-886,-6,-884,-58,-882,-70,-880]]],["#62a7c7",[[-190,-533,-195,-536,-200,-542,-205,-555,-208,-568,-217,-583,-234,-593,-242,-597,-248,-599,-266,-600,-269,-600,-278,-597,-291,-595,-297,-592,-303,-588,-312,-579,-315,-575,-318,-559,-321,-550,-323,-543,-325,-538,-329,-535,-335,-532,-338,-532,-344,-533,-349,-536,-357,-541,-360,-544,-365,-551,-373,-556,-375,-558,-379,-565,-380,-570,-380,-575,-378,-582,-377,-591,-374,-599,-370,-611,-362,-617,-355,-626,-351,-629,-341,-633,-333,-638,-328,-640,-305,-643,-287,-641,-262,-642,-244,-641,-220,-632,-205,-629,-197,-625,-193,-622,-179,-610,-172,-600,-167,-591,-162,-585,-155,-565,-155,-558,-156,-554,-169,-538,-174,-535,-178,-533,-184,-532],[177,-532,172,-534,163,-539,156,-548,152,-551,145,-554,143,-555,143,-557,145,-571,150,-580,152,-589,153,-591,164,-604,182,-623,191,-630,196,-633,205,-635,213,-639,227,-642,242,-644,254,-648,291,-645,300,-644,321,-638,330,-634,336,-630,349,-620,357,-613,361,-607,365,-599,371,-577,371,-562,370,-557,367,-553,358,-546,351,-539,343,-534,338,-533,331,-534,326,-535,324,-537,323,-540,322,-546,320,-552,319,-561,318,-566,312,-575,301,-586,295,-590,280,-597,275,-598,266,-599,255,-598,243,-598,238,-597,231,-594,216,-584,211,-579,206,-573,202,-563,196,-544,193,-538,190,-535,186,-533,181,-531]],1],["#b49cbf",[[-296,-382,-304,-383,-317,-382,-329,-383,-348,-383,-351,-384,-359,-390,-369,-393,-378,-398,-390,-402,-397,-408,-405,-412,-409,-415,-411,-417,-414,-424,-417,-428,-420,-429,-433,-433,-439,-437,-442,-442,-442,-444,-441,-447,-439,-450,-432,-451,-423,-450,-406,-442,-381,-431,-374,-429,-365,-428,-349,-425,-338,-425,-326,-424,-307,-425,-294,-424,-273,-426,-265,-429,-254,-431,-246,-433,-235,-435,-228,-438,-219,-440,-205,-447,-178,-461,-172,-467,-166,-475,-160,-479,-156,-483,-149,-495,-139,-507,-135,-515,-133,-529,-129,-539,-127,-548,-125,-551,-123,-552,-118,-551,-116,-548,-115,-544,-115,-524,-118,-516,-121,-500,-126,-489,-134,-465,-136,-461,-141,-453,-147,-443,-164,-420,-172,-416,-181,-410,-187,-407,-194,-403,-199,-401,-206,-397,-219,-392,-230,-390,-243,-386,-289,-382],[249,-385,220,-394,209,-398,202,-403,195,-406,186,-412,172,-424,165,-433,153,-446,147,-460,142,-467,141,-478,139,-487,139,-491,140,-492,143,-492,150,-483,171,-461,183,-455,190,-449,198,-445,219,-437,230,-432,241,-430,248,-427,268,-424,279,-421,290,-422,301,-420,306,-420,328,-419,336,-420,346,-420,355,-422,368,-424,390,-430,400,-435,410,-438,421,-445,430,-446,450,-446,454,-446,457,-444,459,-441,459,-438,457,-419,455,-415,450,-411,428,-402,416,-398,404,-392,391,-390,378,-384,370,-383,360,-380,355,-380,328,-382,323,-381,317,-378,312,-378,255,-384]]],["#bc864f",[[-292,-243,-299,-244,-309,-244,-318,-245,-325,-245,-340,-248,-356,-252,-365,-254,-373,-258,-385,-262,-399,-268,-410,-278,-426,-287,-433,-294,-443,-300,-452,-307,-463,-313,-472,-322,-473,-324,-472,-326,-469,-330,-463,-334,-456,-334,-447,-332,-435,-326,-415,-318,-393,-302,-378,-296,-366,-292,-355,-286,-342,-284,-332,-281,-315,-280,-296,-281,-283,-283,-272,-287,-267,-289,-256,-292,-239,-298,-224,-303,-211,-311,-206,-314,-197,-316,-171,-329,-166,-330,-157,-331,-152,-330,-140,-327,-135,-323,-117,-307,-113,-302,-111,-298,-110,-292,-111,-286,-113,-284,-116,-281,-129,-273,-134,-272,-148,-270,-156,-267,-172,-264,-186,-258,-195,-257,-202,-254,-215,-252,-228,-248,-285,-243],[337,-258,332,-260,317,-262,310,-265,302,-267,289,-272,279,-277,271,-280,260,-285,248,-288,238,-293,226,-298,212,-301,201,-306,185,-308,174,-311,154,-312,140,-316,130,-316,121,-315,111,-317,105,-315,101,-316,99,-319,102,-331,115,-345,128,-355,146,-362,160,-366,182,-365,190,-362,199,-361,222,-354,230,-351,241,-347,253,-342,295,-320,307,-312,316,-309,323,-305,348,-296,364,-291,379,-290,395,-292,424,-302,438,-306,452,-316,456,-317,463,-318,471,-318,475,-316,479,-314,482,-310,482,-307,476,-294,473,-290,465,-286,458,-283,452,-277,438,-274,431,-272,413,-266,404,-261,388,-256,375,-256,365,-254,344,-256]]],["#9c186f",[[-59,-838,-84,-844,-96,-845,-104,-846,-147,-846,-152,-848,-157,-853,-157,-856,-154,-864,-151,-868,-144,-876,-140,-884,-129,-895,-126,-902,-125,-904,-113,-914,-105,-925,-96,-931,-72,-945,-54,-949,-37,-953,0,-954,29,-953,49,-950,64,-946,77,-940,96,-929,103,-923,110,-914,118,-907,126,-895,132,-886,143,-874,152,-862,156,-855,157,-851,156,-847,154,-845,150,-843,146,-842,131,-845,108,-845,99,-844,84,-844,69,-839,54,-839,43,-837,38,-837,20,-839,15,-841,6,-846,1,-847,-4,-848,-9,-847,-18,-842,-30,-838,-52,-837],[-78,-881,-72,-880,-58,-882,-6,-884,8,-886,17,-884,34,-883,45,-881,52,-881,62,-879,77,-879,80,-880,82,-881,83,-883,83,-884,81,-887,79,-888,71,-891,57,-901,46,-906,39,-908,33,-910,17,-914,3,-916,-10,-915,-21,-913,-33,-911,-45,-907,-63,-902,-68,-900,-74,-896,-83,-887,-84,-885,-83,-884,-81,-882]]]]},golden:{file:"traced from a photo of the real print",eyes:{x:2.84,y:-5.21,w:3.15,h:2.43},inks:[["#2a2729",[[-525,-342,-528,-344,-532,-347,-532,-355,-531,-359,-528,-363,-496,-384,-494,-387,-494,-393,-495,-395,-499,-397,-508,-398,-518,-398,-531,-396,-538,-396,-543,-397,-546,-399,-547,-402,-547,-403,-545,-406,-543,-408,-524,-420,-517,-423,-506,-426,-503,-429,-502,-431,-502,-433,-506,-436,-512,-440,-527,-444,-530,-446,-532,-448,-532,-449,-530,-451,-522,-456,-499,-459,-493,-461,-490,-463,-489,-465,-491,-469,-494,-473,-503,-479,-504,-480,-503,-482,-498,-483,-483,-481,-473,-480,-469,-481,-464,-483,-460,-487,-459,-490,-457,-501,-456,-508,-456,-513,-455,-516,-453,-518,-450,-520,-446,-520,-444,-519,-443,-515,-442,-481,-440,-475,-435,-465,-422,-449,-417,-443,-414,-439,-393,-420,-370,-409,-364,-407,-354,-405,-345,-403,-331,-400,-327,-400,-323,-402,-323,-403,-324,-405,-328,-407,-344,-414,-348,-417,-370,-441,-374,-449,-381,-461,-389,-479,-390,-489,-390,-494,-389,-497,-388,-499,-386,-500,-381,-500,-377,-497,-369,-488,-363,-484,-353,-480,-350,-480,-345,-481,-341,-483,-337,-488,-333,-503,-332,-514,-327,-527,-325,-529,-316,-537,-302,-542,-293,-548,-285,-550,-280,-550,-273,-550,-259,-549,-254,-547,-248,-544,-238,-542,-233,-540,-221,-525,-213,-512,-212,-508,-210,-491,-208,-487,-205,-483,-199,-479,-195,-477,-191,-476,-182,-477,-177,-480,-167,-490,-165,-491,-162,-492,-155,-489,-153,-489,-148,-492,-144,-498,-142,-503,-137,-527,-134,-535,-132,-546,-128,-563,-126,-586,-125,-588,-123,-587,-121,-577,-118,-562,-118,-522,-120,-512,-122,-501,-127,-480,-130,-457,-134,-447,-136,-438,-140,-432,-142,-427,-146,-421,-149,-414,-177,-386,-185,-381,-190,-377,-197,-375,-205,-369,-209,-367,-223,-362,-234,-361,-243,-357,-264,-353,-300,-353,-310,-355,-319,-355,-329,-356,-341,-360,-362,-363,-370,-363,-380,-365,-404,-366,-417,-364,-439,-363,-453,-361,-485,-352,-514,-343,-520,-342],[-305,-443,-291,-442,-284,-443,-275,-447,-272,-449,-270,-453,-269,-457,-269,-461,-271,-465,-274,-472,-277,-476,-282,-480,-285,-482,-290,-483,-304,-484,-311,-483,-318,-478,-321,-475,-323,-471,-324,-465,-324,-459,-323,-457,-310,-445,-308,-444],[520,-342,514,-343,485,-352,453,-361,439,-363,417,-364,404,-366,380,-365,370,-363,362,-363,341,-360,329,-356,319,-355,310,-355,300,-353,264,-353,243,-357,234,-361,223,-362,209,-367,205,-369,197,-375,190,-377,185,-381,177,-386,149,-414,146,-421,142,-427,140,-432,136,-438,134,-447,130,-457,127,-480,122,-501,120,-512,118,-522,118,-562,121,-577,123,-587,125,-588,126,-586,128,-563,132,-546,134,-535,137,-527,142,-503,144,-498,148,-492,153,-489,155,-489,162,-492,165,-491,167,-490,177,-480,182,-477,191,-476,195,-477,199,-479,205,-483,208,-487,210,-491,212,-508,213,-512,221,-525,233,-540,238,-542,248,-544,254,-547,259,-549,273,-550,280,-550,285,-550,293,-548,302,-542,316,-537,325,-529,327,-527,332,-514,333,-503,337,-488,341,-483,345,-481,350,-480,353,-480,363,-484,369,-488,377,-497,381,-500,386,-500,388,-499,389,-497,390,-494,390,-489,389,-479,381,-461,374,-449,370,-441,348,-417,344,-414,328,-407,324,-405,323,-403,323,-402,327,-400,331,-400,345,-403,354,-405,364,-407,370,-409,393,-420,414,-439,417,-443,422,-449,435,-465,440,-475,442,-481,443,-515,444,-519,446,-520,450,-520,453,-518,455,-516,456,-513,456,-508,457,-501,459,-490,460,-487,464,-483,469,-481,473,-480,483,-481,498,-483,503,-482,504,-480,503,-479,494,-473,491,-469,489,-465,490,-463,493,-461,499,-459,522,-456,530,-451,532,-449,532,-448,530,-446,527,-444,512,-440,506,-436,502,-433,502,-431,503,-429,506,-426,517,-423,524,-420,543,-408,545,-406,547,-403,547,-402,546,-399,543,-397,538,-396,531,-396,518,-398,508,-398,499,-397,495,-395,494,-393,494,-387,496,-384,528,-363,531,-359,532,-355,532,-347,528,-344,525,-342],[308,-444,310,-445,323,-457,324,-459,324,-465,323,-471,321,-475,318,-478,311,-483,304,-484,290,-483,285,-482,282,-480,277,-476,274,-472,271,-465,269,-461,269,-457,270,-453,272,-449,275,-447,284,-443,291,-442,305,-443]]],["#e4dde4",[[-46,-855,-56,-857,-94,-859,-98,-860,-100,-861,-100,-863,-99,-866,-95,-870,-79,-878,-63,-885,-39,-891,-21,-891,-7,-893,26,-893,48,-888,57,-886,76,-878,86,-874,101,-862,102,-860,100,-859,92,-859,81,-860,70,-859,59,-858,49,-856,28,-854,18,-855,-11,-856,-27,-854],[-331,-400,-367,-408,-394,-422,-406,-432,-418,-443,-422,-449,-435,-465,-441,-477,-442,-482,-442,-522,-441,-526,-433,-532,-430,-545,-430,-547,-432,-549,-438,-550,-439,-551,-434,-557,-431,-564,-428,-570,-419,-580,-416,-586,-407,-593,-401,-601,-399,-602,-392,-604,-388,-609,-380,-612,-376,-615,-373,-615,-365,-615,-354,-618,-347,-622,-337,-626,-328,-632,-324,-634,-319,-635,-305,-634,-293,-635,-282,-634,-280,-635,-274,-639,-271,-640,-245,-639,-227,-643,-196,-642,-182,-643,-173,-642,-166,-642,-151,-639,-148,-638,-144,-633,-131,-623,-129,-621,-128,-618,-129,-607,-127,-597,-127,-586,-127,-565,-132,-546,-134,-535,-137,-527,-142,-503,-144,-498,-147,-494,-150,-491,-154,-489,-162,-492,-170,-491,-171,-493,-174,-499,-177,-511,-179,-520,-181,-528,-186,-536,-188,-543,-191,-548,-201,-560,-212,-572,-239,-589,-262,-595,-274,-596,-290,-601,-294,-602,-304,-600,-318,-600,-337,-596,-344,-593,-360,-585,-373,-575,-383,-565,-387,-560,-395,-541,-396,-530,-398,-523,-398,-519,-397,-515,-392,-504,-390,-482,-381,-461,-374,-449,-371,-443,-361,-432,-354,-423,-350,-418,-345,-414,-340,-412,-329,-408,-324,-405,-323,-403,-324,-401,-328,-400],[-308,-444,-310,-445,-323,-457,-324,-459,-324,-466,-324,-470,-323,-472,-320,-476,-317,-479,-312,-482,-309,-484,-303,-484,-287,-483,-284,-481,-280,-478,-276,-475,-273,-471,-270,-464,-269,-460,-270,-456,-272,-450,-273,-448,-276,-446,-287,-442,-301,-443],[-194,-476,-201,-480,-208,-487,-210,-493,-210,-498,-209,-499,-209,-498,-207,-493,-206,-490,-196,-482,-191,-478,-191,-478,-192,-477],[328,-400,324,-401,323,-403,324,-405,329,-408,340,-412,345,-414,350,-418,354,-423,361,-432,371,-443,374,-449,381,-461,390,-482,392,-504,397,-515,398,-519,398,-523,396,-530,395,-541,387,-560,383,-565,373,-575,360,-585,344,-593,337,-596,318,-600,304,-600,294,-602,290,-601,274,-596,262,-595,239,-589,212,-572,201,-560,191,-548,188,-543,186,-536,181,-528,179,-520,177,-511,174,-499,171,-493,170,-491,162,-492,154,-489,150,-491,147,-494,144,-498,142,-503,137,-527,134,-535,132,-546,127,-565,127,-586,127,-597,129,-607,128,-618,129,-621,131,-623,144,-633,148,-638,151,-639,166,-642,173,-642,182,-643,196,-642,227,-643,245,-639,271,-640,274,-639,280,-635,282,-634,293,-635,305,-634,319,-635,324,-634,328,-632,337,-626,347,-622,354,-618,365,-615,373,-615,376,-615,380,-612,388,-609,392,-604,399,-602,401,-601,407,-593,416,-586,419,-580,428,-570,431,-564,434,-557,439,-551,438,-550,432,-549,430,-547,430,-545,433,-532,441,-526,442,-522,442,-482,441,-477,435,-465,422,-449,418,-443,406,-432,394,-422,367,-408,331,-400],[301,-443,287,-442,276,-446,273,-448,272,-450,270,-456,269,-460,270,-464,273,-471,276,-475,280,-478,284,-481,287,-483,303,-484,309,-484,312,-482,317,-479,320,-476,323,-472,324,-470,324,-466,324,-459,323,-457,310,-445,308,-444],[192,-477,191,-478,191,-478,196,-482,206,-490,207,-493,209,-498,209,-499,210,-498,210,-493,208,-487,201,-480,194,-476]]],["#a9916d",[[-355,-480,-367,-486,-370,-489,-379,-498,-381,-500,-387,-501,-389,-502,-389,-503,-386,-505,-378,-511,-376,-515,-376,-520,-378,-522,-382,-526,-384,-529,-384,-532,-383,-534,-380,-537,-376,-540,-359,-547,-354,-550,-354,-553,-356,-558,-356,-562,-346,-579,-345,-581,-342,-582,-339,-583,-333,-581,-331,-581,-327,-587,-324,-588,-306,-594,-299,-593,-286,-589,-281,-588,-272,-588,-265,-590,-260,-590,-228,-577,-217,-568,-201,-560,-197,-557,-194,-552,-189,-544,-183,-531,-183,-524,-181,-517,-181,-513,-182,-508,-184,-507,-189,-506,-191,-504,-192,-502,-192,-499,-189,-495,-189,-494,-193,-488,-195,-486,-197,-486,-200,-486,-202,-487,-205,-490,-207,-494,-209,-502,-214,-515,-221,-525,-233,-540,-238,-542,-248,-544,-257,-549,-280,-550,-289,-549,-293,-548,-304,-541,-314,-537,-325,-529,-328,-526,-332,-514,-334,-502,-337,-490,-339,-486,-341,-482,-345,-481,-350,-480],[350,-480,345,-481,341,-482,339,-486,337,-490,334,-502,332,-514,328,-526,325,-529,314,-537,304,-541,293,-548,289,-549,280,-550,257,-549,248,-544,238,-542,233,-540,221,-525,214,-515,209,-502,207,-494,205,-490,202,-487,200,-486,197,-486,195,-486,193,-488,189,-494,189,-495,192,-499,192,-502,191,-504,189,-506,184,-507,182,-508,181,-513,181,-517,183,-524,183,-531,189,-544,194,-552,197,-557,201,-560,217,-568,228,-577,260,-590,265,-590,272,-588,281,-588,286,-589,299,-593,306,-594,324,-588,327,-587,331,-581,333,-581,339,-583,342,-582,345,-581,346,-579,356,-562,356,-558,354,-553,354,-550,359,-547,376,-540,380,-537,383,-534,384,-532,384,-529,382,-526,378,-522,376,-520,376,-515,378,-511,386,-505,389,-503,389,-502,387,-501,381,-500,379,-498,370,-489,367,-486,355,-480]],1],["#793733",[[-367,-217,-380,-220,-401,-228,-413,-235,-441,-249,-457,-260,-473,-270,-480,-276,-487,-284,-490,-289,-491,-293,-490,-295,-487,-298,-481,-300,-475,-299,-471,-297,-454,-285,-410,-264,-390,-258,-382,-256,-357,-254,-342,-256,-313,-255,-299,-258,-282,-259,-271,-261,-261,-260,-258,-260,-230,-267,-219,-268,-209,-270,-197,-274,-189,-276,-185,-276,-159,-275,-143,-269,-135,-264,-132,-259,-130,-254,-131,-247,-133,-244,-139,-239,-144,-236,-152,-232,-158,-231,-175,-230,-184,-225,-188,-224,-210,-224,-213,-224,-220,-221,-225,-220,-262,-219,-274,-216,-290,-215,-304,-212,-358,-215],[261,-207,249,-210,230,-211,210,-214,201,-213,197,-213,185,-216,178,-219,173,-220,167,-223,158,-226,147,-228,135,-232,125,-233,121,-235,116,-240,111,-248,110,-252,110,-255,113,-260,124,-267,131,-270,134,-270,143,-270,156,-272,165,-271,172,-271,185,-269,196,-264,218,-258,226,-258,237,-256,249,-256,280,-252,297,-252,312,-249,323,-248,340,-247,343,-248,356,-253,368,-254,372,-257,375,-261,384,-267,393,-277,405,-282,428,-287,433,-290,445,-299,449,-301,453,-303,460,-303,463,-301,465,-299,465,-295,466,-294,469,-293,470,-291,468,-289,462,-285,458,-281,455,-277,451,-270,446,-265,438,-260,429,-258,425,-256,408,-243,398,-239,388,-230,376,-224,374,-221,372,-214,371,-212,368,-211,365,-210,360,-211,348,-215,343,-214,337,-210,334,-209,323,-210,308,-208,296,-208,283,-207,271,-208]]],["#e068b9",[[-52,-818,-62,-820,-87,-821,-97,-823,-103,-823,-112,-825,-131,-826,-136,-827,-139,-829,-144,-833,-147,-837,-148,-841,-149,-848,-148,-852,-146,-856,-138,-865,-135,-873,-132,-877,-101,-899,-92,-905,-81,-913,-63,-921,-57,-923,-11,-931,22,-931,28,-930,42,-926,52,-924,65,-919,71,-917,86,-913,92,-910,107,-900,117,-896,123,-889,130,-884,142,-867,154,-854,157,-849,159,-844,158,-838,156,-833,154,-829,148,-826,140,-824,124,-823,111,-821,83,-819,73,-818,26,-818,12,-820,-3,-821,-8,-821,-16,-819,-28,-818,-38,-817],[-43,-855,-25,-854,-11,-856,18,-855,28,-854,49,-856,59,-858,70,-859,81,-860,92,-859,100,-859,102,-860,101,-862,86,-874,76,-878,57,-886,46,-888,25,-893,-8,-893,-21,-891,-39,-891,-64,-884,-79,-878,-95,-870,-99,-866,-100,-863,-100,-861,-98,-860,-94,-859,-56,-858]]]]},winter:{file:"traced from a photo of the real print",eyes:{x:2.85,y:-5.48,w:3.18,h:2.03},inks:[["#2a2729",[[256,-424,249,-426,236,-429,225,-433,216,-436,208,-442,195,-449,186,-456,178,-463,166,-475,161,-485,156,-492,153,-501,148,-509,144,-516,142,-529,143,-530,145,-530,155,-520,161,-512,164,-510,166,-510,169,-512,171,-515,172,-524,173,-526,175,-527,177,-527,179,-526,187,-519,191,-517,200,-514,207,-515,212,-518,216,-523,219,-533,222,-541,224,-549,230,-558,234,-562,250,-572,267,-577,280,-579,295,-578,303,-576,311,-572,328,-557,330,-555,332,-550,337,-528,340,-523,343,-520,351,-519,357,-519,362,-523,373,-533,375,-534,376,-533,380,-523,380,-515,378,-510,372,-497,367,-490,362,-481,348,-462,346,-460,333,-455,331,-453,330,-452,331,-449,333,-448,337,-447,353,-450,362,-452,372,-453,383,-458,426,-488,437,-495,441,-498,444,-503,444,-507,442,-514,441,-516,442,-539,439,-548,438,-557,435,-566,434,-572,431,-580,425,-590,425,-593,425,-595,426,-596,429,-595,434,-593,441,-588,453,-570,458,-559,460,-551,467,-540,472,-522,478,-512,482,-507,488,-503,502,-498,510,-494,521,-487,526,-483,527,-479,526,-474,524,-472,520,-470,515,-468,507,-467,478,-467,472,-466,470,-464,469,-463,470,-461,474,-457,488,-450,500,-440,501,-438,500,-436,496,-435,490,-435,471,-439,453,-440,420,-440,417,-438,415,-435,415,-433,419,-428,420,-425,419,-423,416,-421,409,-419,391,-420,370,-418,348,-418,323,-415,264,-422],[250,-478,259,-479,269,-482,278,-488,280,-491,281,-494,279,-507,276,-512,269,-517,256,-523,246,-524,242,-523,237,-521,234,-518,231,-516,228,-511,227,-507,227,-496,228,-491,231,-487,234,-484,238,-482,244,-480],[-264,-422,-323,-415,-348,-418,-370,-418,-391,-420,-409,-419,-416,-421,-419,-423,-420,-425,-419,-428,-415,-433,-415,-435,-417,-438,-420,-440,-453,-440,-471,-439,-490,-435,-496,-435,-500,-436,-501,-438,-500,-440,-488,-450,-474,-457,-470,-461,-469,-463,-470,-464,-472,-466,-478,-467,-507,-467,-515,-468,-520,-470,-524,-472,-526,-474,-527,-479,-526,-483,-521,-487,-510,-494,-502,-498,-488,-503,-482,-507,-478,-512,-472,-522,-467,-540,-460,-551,-458,-559,-453,-570,-441,-588,-434,-593,-429,-595,-426,-596,-425,-595,-425,-593,-425,-590,-431,-580,-434,-572,-435,-566,-438,-557,-439,-548,-442,-539,-441,-516,-442,-514,-444,-507,-444,-503,-441,-498,-437,-495,-426,-488,-383,-458,-372,-453,-362,-452,-353,-450,-337,-447,-333,-448,-331,-449,-330,-452,-331,-453,-333,-455,-346,-460,-348,-462,-362,-481,-367,-490,-372,-497,-378,-510,-380,-515,-380,-523,-376,-533,-375,-534,-373,-533,-362,-523,-357,-519,-351,-519,-343,-520,-340,-523,-337,-528,-332,-550,-330,-555,-328,-557,-311,-572,-303,-576,-295,-578,-280,-579,-267,-577,-250,-572,-234,-562,-230,-558,-224,-549,-222,-541,-219,-533,-216,-523,-212,-518,-207,-515,-200,-514,-191,-517,-187,-519,-179,-526,-177,-527,-175,-527,-173,-526,-172,-524,-171,-515,-169,-512,-166,-510,-164,-510,-161,-512,-155,-520,-145,-530,-143,-530,-142,-529,-144,-516,-148,-509,-153,-501,-156,-492,-161,-485,-166,-475,-178,-463,-186,-456,-195,-449,-208,-442,-216,-436,-225,-433,-236,-429,-249,-426,-256,-424],[-244,-480,-238,-482,-234,-484,-231,-487,-228,-491,-227,-496,-227,-507,-228,-511,-231,-516,-234,-518,-237,-521,-242,-523,-246,-524,-256,-523,-269,-517,-276,-512,-279,-507,-281,-494,-280,-491,-278,-488,-269,-482,-259,-479,-250,-478]]],["#e4dde4",[[18,-894,-1,-897,-16,-898,-32,-898,-43,-896,-52,-896,-62,-895,-72,-896,-81,-894,-87,-894,-93,-895,-98,-899,-100,-900,-101,-902,-99,-905,-95,-907,-86,-911,-78,-916,-79,-917,-84,-918,-82,-920,-65,-925,-55,-929,-45,-931,-28,-933,-16,-935,-10,-935,0,-935,22,-934,59,-927,87,-915,93,-911,98,-906,100,-903,98,-902,91,-898,87,-893,84,-893,68,-890,24,-893],[334,-447,331,-449,331,-453,333,-455,346,-460,349,-463,352,-469,362,-481,367,-490,372,-497,379,-511,380,-516,383,-553,380,-569,369,-588,363,-595,357,-600,336,-612,325,-616,308,-620,298,-620,274,-622,249,-619,237,-616,229,-610,216,-605,207,-598,197,-592,194,-588,188,-579,182,-570,180,-566,176,-552,174,-537,174,-531,171,-523,170,-514,168,-511,165,-509,162,-511,159,-514,153,-531,141,-550,135,-565,129,-571,127,-581,126,-588,126,-593,127,-597,129,-598,135,-599,137,-601,139,-603,141,-610,144,-613,147,-615,149,-616,158,-616,162,-617,169,-625,172,-631,175,-634,181,-636,187,-634,191,-633,200,-638,215,-640,222,-643,235,-645,244,-648,273,-649,281,-650,290,-648,303,-648,315,-645,325,-645,333,-643,343,-641,353,-638,366,-636,375,-631,383,-630,385,-628,391,-623,399,-617,408,-607,416,-597,428,-583,431,-579,434,-572,435,-564,438,-557,439,-548,442,-539,441,-516,442,-514,444,-507,444,-504,441,-499,437,-495,426,-488,380,-457,370,-453,338,-447],[250,-478,245,-479,238,-482,234,-484,231,-487,228,-491,227,-496,227,-508,228,-512,232,-517,238,-521,246,-524,258,-523,262,-521,269,-517,273,-515,277,-511,280,-506,281,-493,279,-490,277,-487,268,-481,259,-479],[-338,-447,-370,-453,-380,-457,-426,-488,-437,-495,-441,-499,-444,-504,-444,-507,-442,-514,-441,-516,-442,-539,-439,-548,-438,-557,-435,-564,-434,-572,-431,-579,-428,-583,-416,-597,-408,-607,-399,-617,-391,-623,-385,-628,-383,-630,-375,-631,-366,-636,-353,-638,-343,-641,-333,-643,-325,-645,-315,-645,-303,-648,-290,-648,-281,-650,-273,-649,-244,-648,-235,-645,-222,-643,-215,-640,-200,-638,-191,-633,-187,-634,-181,-636,-175,-634,-172,-631,-169,-625,-162,-617,-158,-616,-149,-616,-147,-615,-144,-613,-141,-610,-139,-603,-137,-601,-135,-599,-129,-598,-127,-597,-126,-593,-126,-588,-127,-581,-129,-571,-135,-565,-141,-550,-153,-531,-159,-514,-162,-511,-165,-509,-168,-511,-170,-514,-171,-523,-174,-531,-174,-537,-176,-552,-180,-566,-182,-570,-188,-579,-194,-588,-197,-592,-207,-598,-216,-605,-229,-610,-237,-616,-249,-619,-274,-622,-298,-620,-308,-620,-325,-616,-336,-612,-357,-600,-363,-595,-369,-588,-380,-569,-383,-553,-380,-516,-379,-511,-372,-497,-367,-490,-362,-481,-352,-469,-349,-463,-346,-460,-333,-455,-331,-453,-331,-449,-334,-447],[-259,-479,-268,-481,-277,-487,-279,-490,-281,-493,-280,-506,-277,-511,-273,-515,-269,-517,-262,-521,-258,-523,-246,-524,-238,-521,-232,-517,-228,-512,-227,-508,-227,-496,-228,-491,-231,-487,-234,-484,-238,-482,-245,-479,-250,-478]]],["#1c8fa7",[[197,-515,191,-517,187,-519,176,-529,174,-532,174,-537,176,-552,180,-566,188,-578,194,-588,196,-591,207,-598,217,-606,228,-610,236,-615,241,-617,252,-620,276,-622,298,-620,308,-620,328,-615,349,-606,361,-597,369,-588,380,-570,383,-553,380,-531,379,-531,377,-534,374,-533,360,-522,355,-519,352,-519,346,-519,342,-521,340,-523,336,-529,332,-550,330,-555,328,-557,312,-571,306,-574,300,-577,278,-579,267,-577,259,-574,252,-573,233,-561,229,-556,224,-549,221,-538,219,-533,217,-525,215,-522,211,-518,207,-515,201,-514],[-201,-514,-207,-515,-211,-518,-215,-522,-217,-525,-219,-533,-221,-538,-224,-549,-229,-556,-233,-561,-252,-573,-259,-574,-267,-577,-278,-579,-300,-577,-306,-574,-312,-571,-328,-557,-330,-555,-332,-550,-336,-529,-340,-523,-342,-521,-346,-519,-352,-519,-355,-519,-360,-522,-374,-533,-377,-534,-379,-531,-380,-531,-383,-553,-380,-570,-369,-588,-361,-597,-349,-606,-328,-615,-308,-620,-298,-620,-276,-622,-252,-620,-241,-617,-236,-615,-228,-610,-217,-606,-207,-598,-196,-591,-194,-588,-188,-578,-180,-566,-176,-552,-174,-537,-174,-532,-176,-529,-187,-519,-191,-517,-197,-515]],1],["#b14f24",[[218,-319,209,-323,204,-327,201,-328,198,-327,193,-326,190,-325,182,-327,161,-328,149,-331,131,-332,118,-335,100,-337,89,-341,84,-345,80,-351,80,-356,80,-364,82,-369,88,-379,99,-386,107,-387,112,-390,115,-391,118,-390,122,-387,124,-386,141,-384,151,-382,162,-380,180,-375,195,-373,205,-371,214,-371,225,-366,238,-364,251,-360,264,-358,272,-356,287,-355,300,-353,308,-352,318,-349,339,-347,343,-347,347,-350,351,-350,381,-348,383,-349,389,-352,396,-354,421,-359,440,-364,450,-367,456,-368,470,-366,472,-366,474,-364,475,-359,474,-355,470,-351,466,-348,447,-342,434,-338,426,-334,415,-330,407,-327,371,-316,363,-315,344,-314,331,-311,318,-313,305,-311,300,-312,295,-316,292,-316,286,-314,282,-313,239,-318,226,-318],[-226,-318,-239,-318,-282,-313,-286,-314,-292,-316,-295,-316,-300,-312,-305,-311,-318,-313,-331,-311,-344,-314,-363,-315,-371,-316,-407,-327,-415,-330,-426,-334,-434,-338,-447,-342,-466,-348,-470,-351,-474,-355,-475,-359,-474,-364,-472,-366,-470,-366,-456,-368,-450,-367,-440,-364,-421,-359,-396,-354,-389,-352,-383,-349,-381,-348,-351,-350,-347,-350,-343,-347,-339,-347,-318,-349,-308,-352,-300,-353,-287,-355,-272,-356,-264,-358,-251,-360,-238,-364,-225,-366,-214,-371,-205,-371,-195,-373,-180,-375,-162,-380,-151,-382,-141,-384,-124,-386,-122,-387,-118,-390,-115,-391,-112,-390,-107,-387,-99,-386,-88,-379,-82,-369,-80,-364,-80,-356,-80,-351,-84,-345,-89,-341,-100,-337,-118,-335,-131,-332,-149,-331,-161,-328,-182,-327,-190,-325,-193,-326,-198,-327,-201,-328,-204,-327,-209,-323,-218,-319]]],["#b45a32",[[455,-638,452,-640,451,-643,451,-645,452,-647,460,-654,464,-654,469,-652,473,-649,476,-645,475,-642,473,-639,469,-637,464,-636,460,-637],[368,-664,362,-666,357,-670,355,-673,355,-678,358,-683,363,-689,367,-691,373,-690,378,-689,385,-685,388,-682,388,-679,386,-672,381,-667,374,-664,371,-663],[144,-695,142,-697,141,-699,143,-701,147,-701,149,-699,150,-697,148,-695],[247,-690,245,-692,243,-695,243,-703,244,-705,247,-706,249,-706,253,-705,257,-703,260,-699,261,-697,260,-694,258,-692,254,-690,251,-689],[192,-729,189,-730,186,-733,185,-735,185,-739,188,-742,192,-745,196,-746,198,-746,202,-744,205,-741,206,-738,206,-736,204,-733,199,-730,195,-729],[441,-700,436,-703,435,-707,436,-709,438,-713,443,-716,447,-717,455,-717,462,-716,477,-713,483,-712,484,-710,483,-710,472,-707,462,-699,459,-698,454,-698],[306,-734,301,-736,298,-739,296,-743,296,-747,297,-749,301,-752,307,-754,311,-754,315,-752,320,-748,321,-745,321,-743,318,-739,313,-735,309,-734],[-460,-637,-464,-636,-469,-637,-473,-639,-475,-642,-476,-645,-473,-649,-469,-652,-464,-654,-460,-654,-452,-647,-451,-645,-451,-643,-452,-640,-455,-638],[-371,-663,-374,-664,-381,-667,-386,-672,-388,-679,-388,-682,-385,-685,-378,-689,-373,-690,-367,-691,-363,-689,-358,-683,-355,-678,-355,-673,-357,-670,-362,-666,-368,-664],[-148,-695,-150,-697,-149,-699,-147,-701,-143,-701,-141,-699,-142,-697,-144,-695],[-251,-689,-254,-690,-258,-692,-260,-694,-261,-697,-260,-699,-257,-703,-253,-705,-249,-706,-247,-706,-244,-705,-243,-703,-243,-695,-245,-692,-247,-690],[-195,-729,-199,-730,-204,-733,-206,-736,-206,-738,-205,-741,-202,-744,-198,-746,-196,-746,-192,-745,-188,-742,-185,-739,-185,-735,-186,-733,-189,-730,-192,-729],[-454,-698,-459,-698,-462,-699,-472,-707,-483,-710,-484,-710,-483,-712,-477,-713,-462,-716,-455,-717,-447,-717,-443,-716,-438,-713,-436,-709,-435,-707,-436,-703,-441,-700],[-309,-734,-313,-735,-318,-739,-321,-743,-321,-745,-320,-748,-315,-752,-311,-754,-307,-754,-301,-752,-297,-749,-296,-747,-296,-743,-298,-739,-301,-736,-306,-734]]],["#be5532",[[-200,-845,-206,-847,-209,-850,-210,-852,-211,-857,-211,-859,-211,-861,-209,-862,-199,-865,-192,-867,-176,-879,-169,-883,-158,-903,-142,-918,-134,-922,-124,-930,-109,-937,-83,-944,-59,-952,-53,-953,-26,-954,-15,-956,-3,-957,35,-955,57,-952,78,-945,93,-940,101,-936,116,-930,124,-924,136,-915,145,-910,150,-902,156,-895,161,-885,164,-880,171,-874,175,-871,179,-870,194,-868,196,-866,198,-865,199,-863,199,-860,198,-857,196,-853,190,-848,183,-845,175,-846,171,-847,169,-848,164,-854,156,-858,135,-862,120,-861,117,-862,112,-865,107,-866,17,-870,3,-869,-15,-868,-27,-870,-49,-870,-61,-872,-82,-872,-96,-873,-101,-873,-112,-871,-129,-870,-131,-869,-137,-866,-139,-865,-159,-865,-167,-859,-175,-855,-181,-849,-184,-847,-190,-846],[-73,-890,-2,-891,15,-893,68,-890,86,-893,88,-894,92,-898,99,-902,100,-904,99,-906,92,-912,87,-915,62,-926,55,-928,21,-934,0,-935,-15,-935,-28,-933,-42,-932,-55,-929,-65,-925,-81,-921,-100,-914,-111,-907,-117,-902,-120,-898,-120,-896,-119,-894,-113,-892,-107,-891,-84,-891]]],["#fd9183",[[7,-840,-2,-841,-42,-840,-52,-841,-60,-844,-74,-845,-79,-847,-84,-850,-87,-851,-102,-854,-116,-860,-134,-864,-135,-865,-134,-867,-132,-868,-130,-869,-112,-871,-99,-873,-93,-873,-82,-872,-61,-872,-49,-870,-29,-870,-12,-868,3,-869,18,-870,107,-865,113,-864,114,-862,112,-859,99,-856,88,-849,82,-848,68,-847,64,-847,55,-844,47,-839,40,-839,28,-841],[-173,-883,-175,-884,-176,-887,-173,-896,-168,-907,-165,-914,-163,-919,-159,-925,-149,-940,-147,-946,-145,-948,-138,-953,-132,-959,-125,-964,-118,-971,-108,-977,-95,-984,-85,-987,-66,-994,-36,-998,-25,-1003,-20,-1004,-9,-1003,0,-1003,12,-1e3,24,-999,35,-996,59,-995,67,-993,74,-989,80,-986,91,-982,97,-978,105,-971,111,-966,117,-961,123,-957,128,-952,134,-947,137,-943,138,-938,139,-925,142,-919,143,-917,142,-914,140,-914,138,-914,136,-915,123,-925,119,-929,115,-931,104,-935,93,-940,77,-946,57,-952,40,-955,0,-957,-11,-957,-26,-954,-53,-953,-74,-947,-84,-943,-107,-938,-124,-930,-134,-922,-144,-916,-156,-906,-160,-900,-168,-884,-171,-882]]]]},sunny:{file:"traced from a photo of the real print",eyes:{x:2.78,y:-5.42,w:3.17,h:2.13},inks:[["#2a2729",[[-505,-370,-509,-372,-515,-378,-517,-382,-516,-385,-502,-406,-499,-410,-490,-418,-486,-425,-482,-429,-482,-431,-485,-434,-493,-436,-503,-436,-514,-435,-521,-435,-522,-435,-525,-437,-525,-440,-525,-443,-523,-445,-518,-448,-508,-455,-499,-458,-481,-463,-467,-465,-455,-468,-444,-469,-439,-471,-438,-474,-439,-480,-438,-486,-439,-492,-437,-501,-438,-512,-437,-525,-429,-549,-426,-537,-423,-499,-415,-480,-410,-474,-399,-464,-391,-455,-380,-448,-375,-446,-366,-445,-354,-439,-337,-435,-331,-434,-322,-435,-321,-436,-320,-439,-324,-444,-336,-454,-339,-458,-345,-469,-354,-480,-358,-490,-362,-507,-361,-513,-358,-517,-355,-518,-352,-517,-341,-509,-336,-503,-331,-501,-328,-500,-325,-500,-317,-503,-313,-506,-312,-508,-309,-520,-307,-530,-303,-541,-301,-545,-292,-554,-285,-558,-272,-564,-264,-566,-250,-567,-232,-564,-229,-563,-211,-552,-202,-542,-200,-538,-198,-528,-193,-516,-191,-506,-190,-503,-187,-501,-181,-498,-175,-497,-169,-498,-166,-499,-161,-504,-150,-515,-148,-516,-140,-516,-137,-516,-136,-518,-135,-521,-128,-546,-128,-556,-123,-574,-122,-588,-117,-603,-116,-610,-115,-610,-113,-602,-109,-595,-110,-585,-109,-559,-110,-550,-110,-543,-112,-533,-113,-518,-120,-489,-119,-481,-128,-465,-133,-450,-135,-446,-138,-443,-144,-437,-148,-432,-153,-428,-158,-421,-167,-415,-183,-407,-192,-404,-197,-401,-200,-400,-225,-395,-239,-390,-244,-389,-257,-391,-301,-390,-315,-393,-324,-397,-334,-399,-355,-400,-374,-405,-418,-403,-431,-400,-445,-398,-451,-396,-456,-394,-462,-388,-468,-384,-480,-380,-491,-373,-497,-371,-501,-369],[524,-374,516,-376,474,-395,466,-398,450,-402,424,-407,399,-408,377,-405,341,-396,322,-395,307,-391,259,-392,251,-392,236,-395,224,-397,209,-400,198,-405,188,-411,180,-414,176,-416,162,-428,153,-434,145,-446,139,-452,137,-457,135,-467,130,-473,128,-479,126,-488,124,-497,123,-509,119,-526,121,-537,121,-544,119,-548,116,-554,115,-560,115,-576,119,-588,120,-600,122,-605,122,-612,122,-615,124,-617,126,-607,128,-599,130,-572,132,-558,137,-544,143,-520,144,-518,147,-517,156,-514,164,-506,172,-502,176,-499,179,-498,187,-498,190,-498,193,-499,198,-504,200,-506,201,-510,202,-529,203,-533,212,-542,217,-549,230,-558,243,-563,254,-565,281,-563,287,-562,293,-560,300,-557,303,-555,309,-549,314,-542,318,-535,322,-525,324,-514,328,-505,329,-503,332,-501,335,-499,339,-499,343,-499,346,-500,364,-515,368,-517,372,-516,374,-514,376,-512,377,-508,376,-502,368,-482,366,-473,365,-470,346,-446,337,-439,337,-437,338,-436,343,-436,364,-438,372,-440,388,-447,402,-453,411,-459,415,-463,418,-467,423,-480,426,-491,434,-506,434,-513,435,-515,436,-516,439,-517,443,-517,448,-512,452,-506,452,-476,453,-473,456,-470,463,-467,483,-464,507,-459,528,-449,532,-447,535,-444,534,-441,531,-439,522,-437,502,-435,496,-432,495,-429,495,-428,497,-425,509,-417,524,-403,532,-391,534,-386,533,-379,531,-376,529,-375],[230,-462,235,-462,243,-463,250,-465,259,-473,264,-481,265,-484,264,-487,257,-499,255,-502,252,-503,244,-505,238,-507,234,-506,220,-502,215,-498,210,-490,208,-486,207,-483,208,-480,211,-474,223,-464,226,-463],[-275,-464,-266,-464,-259,-467,-252,-473,-250,-475,-249,-478,-250,-488,-251,-491,-252,-494,-264,-503,-267,-505,-272,-505,-280,-504,-289,-500,-295,-494,-297,-490,-298,-485,-298,-482,-297,-478,-291,-471,-285,-467]]],["#e4dde4",[[-336,-435,-355,-439,-366,-445,-376,-447,-389,-454,-398,-463,-412,-475,-414,-479,-417,-487,-422,-496,-423,-502,-427,-547,-427,-558,-428,-560,-432,-563,-434,-567,-433,-576,-433,-586,-432,-589,-429,-593,-425,-601,-422,-603,-414,-607,-404,-619,-391,-625,-380,-628,-372,-632,-365,-634,-353,-641,-349,-642,-185,-648,-174,-646,-164,-645,-154,-642,-131,-642,-124,-639,-120,-637,-118,-635,-116,-630,-115,-626,-114,-621,-117,-609,-118,-603,-123,-586,-124,-574,-128,-556,-128,-548,-129,-541,-131,-533,-133,-524,-135,-520,-137,-517,-140,-516,-143,-516,-147,-518,-150,-521,-156,-550,-160,-559,-168,-575,-178,-590,-191,-598,-197,-604,-200,-606,-233,-618,-241,-619,-293,-617,-322,-607,-329,-603,-343,-592,-355,-578,-358,-571,-363,-563,-368,-548,-369,-543,-368,-527,-365,-518,-363,-507,-360,-500,-358,-490,-354,-482,-352,-478,-345,-469,-339,-458,-336,-454,-324,-444,-320,-439,-321,-436,-321,-436,-324,-435,-331,-434],[338,-436,337,-437,337,-439,346,-446,365,-470,366,-473,368,-482,376,-500,377,-506,376,-511,373,-515,366,-522,364,-525,363,-530,362,-540,358,-557,350,-571,347,-578,342,-585,333,-592,327,-598,319,-604,310,-607,304,-610,295,-614,286,-620,280,-621,258,-617,235,-616,209,-610,200,-608,194,-605,187,-600,183,-597,177,-588,168,-580,157,-565,154,-558,150,-551,149,-547,147,-534,146,-532,144,-531,142,-532,139,-535,137,-546,132,-558,130,-572,129,-597,128,-603,129,-617,128,-621,124,-632,124,-635,128,-637,143,-639,157,-643,192,-643,199,-644,211,-647,217,-648,324,-644,346,-639,369,-637,375,-636,380,-633,397,-623,407,-619,410,-617,425,-603,428,-600,432,-586,435,-580,436,-565,430,-547,432,-544,437,-540,439,-536,438,-524,434,-515,435,-509,434,-506,426,-491,423,-480,418,-467,415,-463,409,-458,400,-452,388,-447,376,-441,370,-439,364,-438,343,-436],[229,-462,223,-465,212,-474,208,-480,208,-483,208,-487,210,-492,214,-497,217,-500,220,-502,234,-506,242,-506,252,-503,257,-499,264,-489,265,-486,264,-483,259,-473,257,-470,250,-466,247,-464,241,-463,233,-462],[-278,-464,-287,-468,-294,-473,-296,-478,-298,-481,-298,-488,-296,-492,-294,-495,-289,-500,-285,-502,-280,-504,-277,-505,-268,-505,-265,-504,-261,-501,-254,-496,-251,-492,-250,-488,-250,-476,-251,-474,-254,-471,-261,-466,-268,-464],[-96,-862,-98,-864,-98,-865,-98,-868,-97,-870,-74,-897,-70,-900,-57,-907,-49,-912,-44,-914,-28,-916,-8,-921,12,-921,29,-917,44,-914,58,-906,69,-898,77,-892,81,-887,83,-882,83,-881,81,-880,74,-879,0,-880,-10,-880,-34,-874,-50,-873,-65,-868,-77,-866,-87,-862,-93,-862]]],["#51a446",[[-181,-498,-186,-500,-191,-504,-192,-507,-194,-517,-198,-528,-201,-540,-203,-544,-209,-550,-218,-557,-229,-563,-252,-567,-262,-566,-269,-565,-283,-559,-292,-554,-300,-546,-302,-543,-307,-529,-311,-510,-313,-506,-316,-504,-323,-501,-326,-500,-331,-501,-336,-503,-342,-510,-352,-517,-355,-518,-362,-516,-364,-517,-366,-521,-368,-528,-369,-546,-363,-563,-360,-567,-358,-571,-355,-578,-341,-593,-326,-605,-306,-614,-297,-616,-290,-617,-241,-619,-232,-618,-224,-616,-198,-605,-192,-599,-179,-590,-177,-588,-167,-574,-159,-557,-156,-548,-154,-539,-152,-530,-152,-521,-153,-515,-157,-508,-167,-498,-173,-497],[176,-499,172,-502,164,-506,156,-514,147,-517,144,-518,142,-522,142,-524,147,-534,150,-550,158,-566,163,-573,168,-580,177,-588,184,-598,189,-602,198,-607,209,-610,237,-616,258,-617,276,-621,284,-620,295,-614,304,-610,310,-607,319,-604,325,-600,333,-592,340,-586,344,-583,347,-578,351,-568,357,-560,359,-555,362,-540,363,-530,364,-520,363,-516,359,-510,349,-502,345,-500,341,-499,335,-499,332,-501,328,-504,326,-508,321,-530,318,-535,310,-548,302,-556,295,-560,285,-563,256,-565,248,-564,232,-559,217,-549,212,-542,202,-531,201,-527,200,-509,199,-506,198,-504,193,-499,190,-498,181,-498]],1],["#cd8b49",[[-377,-200,-381,-202,-384,-203,-402,-204,-409,-208,-417,-209,-421,-210,-428,-215,-437,-218,-443,-223,-450,-226,-453,-228,-457,-235,-464,-239,-466,-241,-467,-245,-465,-247,-460,-248,-451,-248,-441,-245,-429,-243,-416,-238,-409,-237,-394,-237,-379,-235,-347,-236,-336,-239,-324,-240,-314,-243,-300,-245,-288,-250,-273,-255,-252,-266,-243,-269,-224,-276,-207,-278,-198,-283,-186,-285,-178,-288,-172,-290,-156,-293,-139,-294,-134,-293,-128,-290,-121,-287,-116,-283,-110,-276,-103,-262,-98,-246,-98,-242,-99,-239,-109,-232,-113,-232,-119,-233,-131,-234,-142,-236,-169,-235,-178,-233,-187,-232,-209,-226,-222,-225,-231,-223,-237,-223,-249,-218,-269,-215,-293,-208,-319,-206,-322,-205,-327,-201,-329,-200,-370,-199],[103,-288,100,-291,98,-297,97,-304,98,-311,102,-319,105,-328,106,-330,112,-335,117,-342,123,-343,133,-344,150,-343,164,-344,169,-344,179,-342,189,-339,203,-338,224,-333,255,-330,258,-329,265,-324,272,-322,287,-321,299,-318,314,-316,326,-314,351,-313,359,-313,376,-317,390,-319,398,-322,406,-324,415,-331,427,-335,434,-338,439,-340,444,-341,454,-341,462,-339,467,-335,467,-332,466,-329,463,-326,456,-322,454,-319,451,-313,448,-311,440,-307,422,-301,407,-293,395,-290,388,-286,383,-285,367,-284,354,-280,333,-280,319,-283,300,-284,285,-287,249,-292,206,-294,136,-294,117,-291,110,-287,105,-287]]],["#c98a4e",[[415,-628,413,-630,413,-634,414,-642,416,-645,425,-646,436,-645,441,-644,443,-641,441,-637,436,-632,432,-629,426,-628,418,-627],[-439,-631,-444,-631,-448,-632,-450,-634,-451,-637,-451,-641,-448,-647,-445,-649,-441,-649,-437,-649,-432,-646,-427,-643,-424,-638,-425,-636,-427,-634],[339,-655,333,-658,330,-660,329,-663,329,-672,331,-677,334,-681,340,-685,344,-686,350,-687,356,-685,363,-681,366,-679,367,-676,368,-670,367,-663,366,-660,362,-656,357,-654,347,-654],[-353,-656,-360,-657,-370,-660,-372,-664,-373,-668,-371,-679,-369,-682,-365,-684,-354,-685,-345,-684,-341,-682,-339,-675,-339,-666,-336,-661,-337,-660,-340,-659,-348,-656],[224,-680,222,-682,221,-684,222,-690,223,-694,226,-696,232,-698,236,-698,239,-697,241,-695,242,-691,241,-685,239,-681,236,-680,233,-679,227,-679],[-249,-681,-253,-683,-254,-686,-254,-690,-253,-694,-250,-697,-245,-699,-240,-700,-237,-699,-235,-698,-234,-694,-234,-686,-235,-682,-237,-681,-240,-680],[-140,-684,-143,-685,-146,-688,-147,-691,-148,-694,-147,-696,-144,-699,-141,-701,-139,-702,-136,-701,-133,-698,-132,-696,-132,-691,-133,-688,-135,-686,-137,-685],[126,-687,124,-689,124,-691,124,-694,126,-696,130,-697,133,-697,136,-696,138,-694,139,-692,139,-689,137,-687,132,-686],[407,-692,402,-694,396,-699,396,-700,396,-703,399,-707,408,-710,415,-712,422,-712,430,-712,436,-711,441,-709,442,-707,443,-706,442,-703,440,-699,438,-696,432,-693,425,-691,417,-691],[-430,-695,-434,-696,-439,-699,-440,-704,-440,-706,-439,-707,-435,-711,-428,-713,-423,-714,-415,-713,-411,-712,-408,-710,-406,-706,-407,-703,-408,-702,-415,-697,-418,-695,-425,-695],[177,-714,170,-724,169,-726,170,-730,173,-734,175,-736,178,-736,181,-735,184,-732,185,-728,186,-720,186,-717,184,-715,181,-714],[-200,-716,-202,-718,-202,-719,-201,-724,-201,-731,-199,-737,-195,-740,-192,-741,-187,-742,-183,-740,-181,-738,-179,-735,-179,-727,-180,-723,-185,-718,-187,-717,-197,-716],[-298,-719,-300,-721,-302,-725,-308,-732,-309,-736,-308,-741,-304,-749,-301,-752,-298,-752,-289,-751,-282,-750,-278,-748,-277,-739,-278,-733,-281,-729,-290,-721,-294,-719],[269,-724,265,-727,264,-730,266,-739,265,-746,267,-749,271,-751,278,-752,284,-751,293,-748,300,-743,302,-739,302,-733,300,-730,298,-727,294,-724,288,-722,277,-723]]],["#f57e6e",[[-146,-820,-148,-822,-150,-825,-151,-827,-151,-830,-149,-848,-142,-866,-140,-875,-139,-877,-133,-883,-127,-897,-121,-905,-116,-914,-111,-920,-105,-925,-98,-932,-92,-936,-51,-955,-43,-956,-20,-957,-7,-959,14,-958,25,-958,30,-957,58,-950,62,-948,74,-939,88,-932,104,-916,117,-904,120,-901,126,-890,132,-883,138,-878,139,-875,140,-868,143,-859,144,-855,143,-847,141,-845,138,-844,88,-843,85,-842,75,-838,62,-837,41,-832,18,-832,5,-835,-5,-835,-13,-833,-22,-827,-30,-825,-37,-822,-42,-821,-47,-822,-53,-825,-61,-826,-68,-825,-78,-823,-86,-822,-95,-823,-107,-825,-121,-825,-126,-824,-135,-820,-141,-819],[-92,-861,-87,-862,-77,-866,-65,-868,-50,-873,-34,-874,-10,-880,0,-880,74,-879,81,-880,83,-881,83,-882,83,-884,80,-888,77,-892,67,-899,56,-907,44,-914,29,-917,12,-921,-8,-921,-28,-916,-44,-914,-49,-912,-57,-907,-70,-900,-77,-893,-93,-875,-98,-868,-98,-865,-98,-864,-96,-862]]]]},nervous:{file:"traced from a photo of the real print",eyes:{x:2.86,y:-4.16,w:3.34,h:1.92},inks:[["#2a2729",[[-346,-272,-352,-275,-369,-284,-376,-287,-389,-291,-402,-293,-417,-294,-437,-295,-457,-298,-466,-301,-476,-304,-502,-315,-539,-325,-547,-328,-555,-332,-562,-336,-568,-342,-580,-353,-584,-360,-587,-366,-590,-372,-591,-378,-593,-389,-592,-401,-591,-406,-589,-411,-585,-415,-570,-428,-565,-432,-562,-437,-560,-442,-556,-453,-554,-458,-551,-462,-547,-466,-541,-470,-528,-476,-521,-478,-513,-480,-506,-481,-498,-481,-491,-479,-487,-475,-484,-471,-485,-466,-491,-450,-492,-445,-493,-439,-493,-428,-492,-422,-490,-416,-487,-410,-483,-403,-473,-391,-461,-380,-447,-370,-433,-360,-406,-344,-381,-332,-369,-326,-362,-324,-349,-321,-286,-314,-265,-313,-251,-314,-244,-315,-238,-317,-225,-322,-208,-332,-187,-344,-178,-351,-174,-354,-172,-359,-163,-384,-154,-402,-144,-419,-143,-422,-141,-423,-140,-422,-138,-414,-139,-404,-144,-390,-150,-369,-159,-351,-168,-337,-182,-321,-192,-308,-195,-304,-199,-301,-204,-298,-210,-297,-230,-295,-257,-290,-284,-287,-290,-286,-294,-283,-309,-275,-320,-271,-333,-270,-340,-271],[204,-299,176,-307,165,-311,150,-320,137,-330,129,-339,116,-358,107,-372,102,-382,99,-391,99,-395,100,-398,101,-400,104,-400,107,-398,122,-375,129,-367,143,-357,157,-348,178,-338,194,-333,205,-330,226,-329,246,-327,253,-327,261,-328,289,-336,323,-342,330,-344,342,-349,359,-358,369,-366,383,-378,394,-392,401,-403,409,-419,413,-429,414,-435,414,-440,411,-451,401,-470,400,-474,401,-477,403,-478,407,-478,411,-477,426,-468,447,-458,454,-454,459,-450,463,-446,466,-441,475,-425,476,-420,476,-415,474,-409,467,-399,465,-395,465,-390,467,-386,473,-378,475,-373,474,-369,471,-365,466,-361,459,-357,414,-340,397,-331,384,-326,351,-314,337,-310,316,-307,232,-299,218,-299],[-280,-388,-286,-390,-296,-398,-306,-406,-313,-416,-318,-426,-320,-432,-320,-438,-320,-443,-318,-448,-315,-452,-311,-456,-301,-463,-290,-469,-284,-470,-272,-472,-258,-470,-251,-469,-245,-467,-233,-461,-217,-448,-213,-443,-210,-438,-207,-433,-207,-428,-208,-424,-211,-420,-216,-417,-232,-410,-237,-407,-242,-404,-253,-391,-257,-388,-262,-386,-268,-385,-274,-386],[207,-384,202,-385,193,-392,186,-400,183,-405,182,-410,181,-416,181,-421,182,-432,184,-437,187,-442,190,-446,194,-449,199,-452,204,-454,217,-457,230,-458,237,-458,244,-458,250,-456,255,-454,259,-451,263,-447,265,-443,267,-439,267,-434,265,-429,263,-425,258,-421,242,-412,231,-404,216,-387,211,-385],[250,-712,245,-713,240,-715,229,-722,220,-730,215,-734,212,-738,211,-742,212,-747,215,-751,219,-755,225,-759,231,-761,237,-762,243,-761,249,-759,253,-755,256,-750,259,-739,260,-723,259,-718,257,-715,254,-713],[107,-759,91,-764,85,-765,73,-766,54,-765,39,-761,33,-759,27,-759,16,-762,2,-768,-8,-772,-32,-776,-46,-779,-71,-780,-84,-779,-95,-777,-111,-771,-117,-771,-142,-772,-167,-770,-180,-771,-193,-775,-220,-786,-226,-789,-230,-793,-235,-798,-238,-803,-240,-809,-241,-814,-241,-820,-239,-825,-237,-830,-230,-839,-211,-855,-196,-866,-172,-878,-150,-891,-145,-894,-138,-896,-132,-896,-118,-896,-97,-895,-84,-894,-43,-895,-3,-894,31,-895,44,-894,56,-892,73,-885,96,-880,113,-874,119,-873,144,-870,149,-868,153,-865,156,-863,156,-860,154,-858,150,-858,129,-862,104,-865,82,-871,70,-873,-2,-870,-42,-872,-54,-874,-78,-883,-84,-884,-90,-885,-96,-885,-102,-884,-118,-878,-136,-872,-142,-870,-147,-867,-152,-863,-159,-854,-178,-824,-180,-819,-180,-815,-180,-811,-177,-808,-173,-805,-167,-803,-150,-798,-128,-791,-116,-789,-91,-786,-71,-785,-40,-785,-8,-781,10,-782,35,-786,53,-785,65,-783,81,-778,86,-777,105,-775,116,-773,144,-763,145,-762,144,-761,130,-758,118,-758]]],["#e4dde4",[[-362,-324,-369,-327,-381,-332,-406,-344,-433,-359,-454,-374,-467,-385,-478,-397,-487,-410,-490,-416,-492,-422,-493,-433,-492,-444,-491,-450,-489,-455,-487,-460,-483,-464,-479,-468,-474,-471,-468,-474,-461,-477,-429,-486,-423,-489,-414,-496,-404,-502,-392,-505,-379,-507,-360,-507,-354,-506,-349,-504,-347,-501,-345,-497,-346,-493,-347,-488,-357,-469,-359,-458,-360,-447,-360,-435,-358,-418,-356,-413,-354,-407,-351,-402,-342,-393,-323,-375,-313,-368,-301,-363,-274,-354,-260,-351,-246,-351,-225,-354,-213,-357,-207,-360,-202,-362,-194,-370,-187,-378,-183,-382,-178,-391,-174,-400,-171,-410,-171,-415,-172,-427,-174,-445,-176,-456,-180,-466,-190,-481,-196,-492,-197,-497,-198,-501,-197,-505,-194,-507,-190,-508,-180,-506,-168,-502,-158,-498,-153,-495,-149,-492,-146,-488,-143,-483,-142,-478,-143,-473,-147,-450,-148,-426,-151,-415,-155,-405,-166,-385,-174,-359,-176,-354,-180,-350,-188,-344,-208,-332,-219,-326,-231,-320,-238,-318,-251,-315,-265,-314,-279,-315,-342,-321,-356,-323],[246,-327,200,-332,189,-334,168,-343,147,-353,135,-363,127,-371,124,-375,119,-385,107,-419,101,-442,98,-454,97,-466,98,-477,99,-489,101,-494,104,-499,108,-504,112,-508,117,-511,122,-514,128,-516,140,-516,158,-514,169,-513,174,-511,178,-509,180,-506,180,-502,178,-497,176,-492,164,-478,159,-467,145,-432,144,-426,143,-414,145,-403,147,-397,150,-391,156,-381,163,-373,168,-369,177,-362,188,-357,200,-354,206,-354,220,-355,241,-357,254,-360,266,-365,276,-372,285,-380,294,-391,302,-402,307,-414,311,-425,312,-437,314,-455,314,-471,314,-476,317,-481,320,-484,325,-486,332,-487,338,-487,344,-487,369,-479,380,-475,391,-470,400,-463,408,-455,411,-451,413,-446,414,-440,414,-435,413,-429,411,-424,396,-397,386,-382,378,-373,368,-365,357,-357,345,-350,331,-345,317,-341,289,-336,261,-328,253,-327],[-236,-385,-240,-388,-242,-392,-243,-397,-242,-401,-240,-405,-236,-407,-232,-409,-226,-409,-221,-408,-217,-405,-213,-402,-210,-398,-209,-393,-210,-389,-212,-385,-216,-383,-221,-381,-226,-381,-231,-382],[236,-385,232,-388,229,-391,228,-395,229,-400,232,-404,237,-408,243,-410,248,-411,254,-411,258,-409,262,-407,263,-403,262,-399,260,-395,257,-391,252,-388,247,-385,242,-385],[207,-756,201,-755,187,-755,175,-758,150,-766,118,-774,86,-779,67,-784,54,-786,35,-786,10,-783,-2,-783,-14,-783,-40,-787,-116,-790,-129,-792,-135,-794,-173,-805,-177,-808,-180,-811,-180,-815,-179,-819,-177,-824,-165,-844,-155,-858,-146,-866,-135,-872,-109,-879,-96,-881,-89,-882,-76,-880,-49,-873,-35,-871,-2,-870,50,-871,70,-871,84,-868,103,-863,136,-858,141,-857,152,-852,162,-847,171,-840,194,-820,209,-802,221,-791,224,-787,226,-782,226,-777,225,-772,223,-767,219,-763,213,-759]]],["#543324",[[-267,-352,-301,-363,-308,-366,-319,-373,-329,-381,-337,-390,-344,-400,-346,-405,-347,-410,-347,-415,-345,-419,-335,-430,-333,-434,-331,-439,-331,-450,-332,-468,-332,-479,-331,-484,-329,-488,-326,-492,-322,-496,-312,-502,-307,-505,-301,-507,-288,-508,-260,-507,-246,-505,-239,-503,-226,-498,-215,-490,-205,-482,-201,-477,-198,-473,-195,-468,-194,-462,-194,-457,-197,-434,-196,-428,-195,-423,-192,-418,-183,-406,-181,-402,-181,-397,-181,-392,-183,-387,-188,-378,-199,-366,-203,-363,-207,-360,-219,-357,-246,-352,-253,-351,-260,-351],[194,-357,188,-358,177,-363,168,-369,164,-373,157,-381,152,-392,151,-397,150,-403,151,-414,159,-456,163,-467,168,-479,175,-488,184,-495,189,-498,194,-500,205,-501,219,-501,254,-497,267,-496,280,-494,285,-491,290,-489,294,-485,297,-481,298,-476,299,-471,300,-442,303,-419,303,-413,302,-407,300,-402,294,-391,285,-381,271,-369,260,-363,247,-359,227,-357,206,-355],[-267,-383,-254,-381,-240,-380,-227,-380,-221,-381,-216,-383,-212,-386,-209,-389,-206,-399,-204,-411,-204,-422,-205,-428,-207,-433,-209,-438,-217,-448,-227,-457,-239,-464,-245,-467,-251,-470,-258,-471,-272,-472,-285,-471,-290,-469,-301,-463,-311,-456,-315,-452,-318,-448,-320,-443,-321,-438,-320,-432,-319,-426,-313,-415,-309,-410,-305,-405,-296,-397,-286,-390,-280,-387],[221,-379,234,-380,241,-382,247,-384,253,-387,258,-391,262,-395,265,-400,267,-405,269,-416,270,-428,269,-433,268,-438,266,-443,264,-448,260,-451,255,-454,250,-456,244,-457,230,-458,217,-457,210,-456,199,-452,194,-449,190,-446,187,-442,182,-432,180,-427,180,-416,181,-410,182,-405,188,-396,195,-389,204,-382,209,-380,214,-379]],1],["#342a2a",[[-125,-135,-144,-148,-154,-152,-165,-153,-205,-155,-266,-162,-280,-165,-308,-175,-350,-184,-385,-195,-423,-201,-443,-206,-464,-212,-505,-225,-514,-228,-532,-237,-563,-258,-577,-269,-582,-274,-585,-279,-586,-285,-585,-289,-581,-293,-576,-296,-569,-297,-526,-304,-517,-305,-508,-304,-478,-299,-457,-296,-437,-294,-403,-293,-397,-292,-391,-290,-381,-286,-378,-284,-377,-281,-379,-279,-399,-263,-403,-260,-408,-259,-415,-260,-424,-263,-459,-279,-468,-282,-477,-285,-485,-285,-491,-285,-495,-282,-497,-279,-496,-274,-493,-269,-488,-265,-481,-260,-464,-252,-454,-249,-445,-246,-435,-244,-408,-242,-402,-241,-379,-232,-366,-229,-207,-213,-160,-210,-148,-208,-142,-206,-137,-203,-126,-197,-121,-194,-114,-186,-105,-173,-100,-163,-99,-158,-97,-147,-98,-142,-99,-138,-102,-134,-105,-132,-109,-131,-114,-131],[41,-141,38,-143,35,-147,34,-151,33,-162,34,-174,36,-179,40,-191,47,-201,50,-206,58,-214,68,-221,73,-224,85,-230,121,-241,132,-244,209,-248,328,-260,348,-262,368,-267,412,-283,430,-289,448,-292,457,-292,463,-292,468,-289,469,-286,468,-282,464,-278,457,-274,433,-260,417,-251,410,-246,385,-225,374,-218,350,-205,331,-197,324,-195,318,-194,311,-194,299,-196,275,-203,262,-205,255,-205,228,-200,215,-200,190,-201,178,-201,167,-200,155,-197,120,-185,108,-180,92,-171,82,-166,74,-159,63,-148,55,-142,50,-141,45,-140]]]]},cheery:{file:"traced from a photo of the real print",eyes:{x:2.81,y:-4.68,w:3.22,h:1.74},inks:[["#2a2729",[[-327,-342,-340,-347,-365,-359,-377,-363,-438,-374,-458,-378,-467,-381,-475,-384,-482,-388,-488,-393,-497,-403,-508,-421,-515,-434,-517,-439,-516,-445,-514,-450,-510,-456,-500,-465,-494,-469,-488,-472,-481,-474,-474,-474,-467,-473,-460,-469,-454,-464,-442,-453,-419,-425,-411,-416,-407,-412,-402,-408,-391,-401,-379,-396,-373,-394,-368,-395,-364,-397,-362,-400,-358,-407,-355,-409,-351,-409,-346,-407,-316,-391,-302,-386,-288,-382,-267,-380,-253,-380,-239,-383,-226,-387,-215,-392,-209,-395,-205,-398,-201,-402,-194,-410,-188,-418,-181,-432,-177,-442,-174,-455,-172,-456,-171,-455,-165,-445,-162,-442,-158,-441,-154,-442,-151,-444,-148,-448,-139,-468,-133,-477,-130,-479,-127,-479,-124,-477,-122,-474,-119,-463,-119,-451,-119,-445,-121,-433,-128,-411,-132,-400,-138,-392,-145,-384,-154,-378,-173,-364,-189,-348,-194,-344,-199,-342,-204,-340,-224,-338,-244,-335,-258,-333,-272,-334,-300,-337,-314,-339],[237,-333,224,-336,206,-341,191,-349,178,-359,148,-386,141,-395,138,-400,130,-421,118,-440,116,-445,115,-450,116,-455,117,-459,120,-461,124,-461,128,-459,139,-449,143,-447,148,-446,152,-447,156,-449,159,-453,165,-465,166,-467,167,-465,173,-448,178,-438,186,-424,192,-415,205,-403,209,-399,219,-392,235,-385,247,-381,253,-380,266,-380,280,-383,300,-390,320,-397,338,-405,342,-406,346,-406,349,-404,355,-395,359,-393,363,-393,368,-395,374,-398,397,-413,407,-422,411,-427,418,-437,430,-460,433,-465,437,-469,443,-472,449,-473,455,-471,460,-468,464,-464,466,-460,466,-454,466,-449,461,-425,460,-414,460,-408,457,-403,453,-398,448,-393,434,-384,387,-361,368,-354,340,-347,313,-339,299,-338,278,-337,250,-333],[-262,-429,-297,-438,-309,-443,-315,-446,-319,-449,-322,-454,-324,-459,-325,-464,-326,-475,-325,-486,-323,-491,-320,-495,-317,-499,-312,-502,-307,-504,-301,-505,-294,-506,-273,-504,-260,-501,-253,-499,-248,-496,-243,-492,-239,-488,-236,-483,-233,-478,-232,-473,-231,-461,-231,-450,-232,-445,-233,-440,-236,-436,-240,-433,-244,-430,-249,-428,-255,-428],[281,-429,275,-430,263,-433,245,-440,234,-445,230,-448,227,-452,224,-456,223,-461,223,-466,223,-472,225,-477,227,-482,231,-487,235,-492,240,-495,245,-498,251,-500,258,-502,272,-504,286,-504,292,-504,298,-502,304,-500,314,-495,322,-487,326,-483,328,-479,330,-474,330,-469,329,-464,326,-459,323,-453,314,-444,304,-436,299,-433,294,-431,288,-430],[-176,-781,-180,-784,-182,-788,-183,-792,-184,-797,-184,-808,-183,-814,-179,-823,-170,-837,-163,-844,-143,-854,-139,-858,-135,-862,-128,-878,-125,-883,-121,-887,-117,-890,-111,-891,-106,-891,-100,-889,-82,-882,-76,-881,-56,-880,-49,-879,-29,-875,-16,-873,-3,-872,36,-875,48,-875,55,-874,77,-869,95,-869,101,-869,107,-868,112,-866,123,-861,133,-855,136,-851,139,-847,141,-842,140,-838,139,-834,136,-832,132,-831,127,-832,112,-839,88,-845,73,-851,61,-853,29,-853,17,-854,6,-857,-5,-862,-10,-863,-16,-864,-22,-864,-28,-862,-44,-856,-49,-854,-62,-853,-81,-852,-94,-850,-101,-848,-113,-843,-123,-836,-131,-829,-134,-824,-135,-820,-135,-817,-132,-815,-128,-814,-123,-814,-105,-817,-79,-819,-73,-820,-54,-824,-41,-826,-28,-827,-3,-826,15,-824,47,-816,78,-813,104,-805,127,-802,131,-801,133,-799,133,-797,131,-795,127,-795,122,-795,91,-798,70,-803,65,-803,60,-802,39,-795,33,-793,21,-793,3,-796,-9,-800,-15,-801,-28,-802,-40,-800,-59,-795,-84,-791,-110,-786,-142,-783,-167,-779,-172,-779]]],["#e4dde4",[[-373,-395,-379,-396,-391,-401,-403,-408,-407,-412,-412,-416,-449,-460,-453,-466,-455,-472,-456,-477,-455,-483,-448,-499,-443,-515,-440,-520,-437,-524,-424,-535,-414,-541,-395,-548,-375,-554,-368,-555,-361,-555,-356,-554,-351,-552,-349,-549,-348,-546,-350,-542,-354,-539,-368,-529,-375,-522,-379,-513,-382,-503,-382,-492,-382,-475,-381,-457,-380,-446,-377,-434,-367,-410,-366,-405,-365,-400,-366,-397,-369,-395],[363,-393,359,-393,356,-395,355,-399,354,-403,355,-408,359,-420,367,-438,371,-450,372,-461,372,-478,370,-483,367,-493,341,-536,340,-540,339,-544,339,-547,342,-549,347,-550,352,-550,365,-548,384,-543,395,-538,405,-531,418,-519,422,-515,424,-510,426,-505,428,-495,428,-483,427,-466,425,-455,424,-449,419,-438,413,-428,406,-419,401,-415,391,-407,374,-397,368,-395],[-301,-410,-306,-414,-309,-418,-310,-422,-310,-427,-306,-430,-302,-433,-296,-434,-290,-435,-283,-433,-278,-431,-273,-427,-269,-423,-268,-419,-269,-414,-272,-411,-277,-408,-282,-407,-289,-406,-295,-408],[229,-404,225,-406,223,-410,221,-415,221,-420,222,-425,224,-430,227,-434,231,-437,236,-438,241,-438,247,-438,258,-433,263,-431,267,-427,269,-423,270,-418,269,-414,266,-409,262,-406,257,-403,251,-402,245,-401,239,-401,234,-402],[-158,-443,-161,-445,-163,-448,-165,-453,-170,-476,-171,-481,-173,-487,-179,-498,-190,-513,-212,-537,-215,-541,-217,-546,-217,-549,-215,-552,-210,-554,-199,-554,-187,-552,-171,-546,-144,-533,-135,-526,-131,-522,-128,-518,-126,-514,-125,-509,-125,-504,-126,-499,-138,-474,-145,-453,-147,-448,-151,-445,-154,-443],[142,-447,138,-449,135,-453,128,-461,122,-471,117,-481,116,-486,115,-497,117,-508,118,-513,121,-517,124,-522,128,-525,164,-549,175,-553,181,-554,193,-555,211,-553,215,-552,217,-550,217,-548,213,-545,194,-530,186,-521,177,-507,166,-486,162,-475,158,-458,156,-454,153,-450,150,-447,146,-447],[-128,-814,-132,-815,-135,-817,-135,-820,-134,-824,-131,-828,-123,-836,-118,-840,-107,-846,-101,-848,-88,-851,-55,-854,-23,-860,-16,-861,-10,-860,9,-855,22,-853,54,-851,67,-850,106,-840,117,-835,121,-832,125,-828,128,-823,129,-819,128,-815,126,-812,121,-810,116,-809,110,-808,104,-809,72,-816,40,-818,15,-824,9,-825,-22,-827,-41,-827,-54,-824,-73,-820,-105,-817]]],["#91501c",[[-301,-386,-307,-388,-319,-393,-330,-399,-340,-406,-350,-414,-359,-423,-367,-434,-371,-439,-377,-451,-379,-457,-382,-469,-383,-492,-382,-503,-380,-508,-376,-518,-372,-523,-368,-527,-364,-530,-358,-532,-345,-533,-317,-535,-296,-538,-289,-538,-282,-538,-275,-537,-253,-531,-239,-528,-218,-527,-211,-526,-205,-524,-199,-521,-195,-517,-186,-508,-180,-498,-178,-493,-176,-487,-175,-482,-176,-470,-179,-447,-183,-431,-189,-417,-195,-409,-202,-401,-205,-397,-210,-394,-220,-388,-226,-386,-239,-382,-253,-380,-267,-381,-281,-382,-294,-384],[254,-381,248,-383,239,-387,236,-389,236,-391,237,-393,241,-395,258,-402,264,-405,283,-421,306,-437,320,-450,324,-454,327,-459,329,-464,329,-469,329,-474,327,-479,325,-484,321,-488,317,-492,309,-498,298,-502,292,-503,279,-504,265,-503,251,-500,239,-494,234,-491,230,-487,227,-482,225,-477,223,-466,219,-431,217,-420,215,-415,213,-411,209,-408,205,-408,201,-409,197,-412,189,-420,182,-430,177,-441,174,-452,173,-458,173,-470,174,-487,176,-498,180,-508,185,-517,189,-520,193,-523,214,-528,218,-530,222,-532,227,-538,230,-540,235,-542,240,-543,247,-543,274,-540,309,-541,322,-540,328,-539,333,-537,338,-535,342,-531,349,-523,361,-504,366,-494,370,-484,371,-473,371,-461,368,-450,363,-440,353,-425,345,-416,331,-404,320,-398,307,-393,280,-383,266,-381,260,-381],[-288,-406,-282,-406,-276,-407,-270,-409,-264,-412,-253,-419,-243,-427,-236,-435,-233,-440,-231,-445,-229,-450,-229,-461,-231,-473,-236,-484,-239,-488,-243,-493,-248,-496,-253,-499,-260,-502,-273,-504,-287,-506,-294,-506,-307,-504,-312,-502,-317,-499,-321,-495,-324,-491,-325,-486,-327,-481,-327,-470,-325,-458,-315,-424,-313,-419,-309,-415,-305,-412,-300,-409,-294,-407]],1],["#3f2f2a",[[-199,-148,-220,-161,-232,-166,-245,-169,-294,-176,-308,-180,-329,-187,-356,-194,-367,-200,-372,-204,-376,-208,-380,-213,-382,-218,-386,-229,-386,-234,-386,-239,-385,-243,-382,-246,-377,-248,-372,-249,-359,-249,-255,-240,-227,-238,-214,-238,-207,-238,-184,-243,-178,-244,-166,-244,-149,-242,-137,-238,-131,-236,-121,-230,-112,-223,-108,-219,-102,-210,-95,-195,-92,-185,-92,-180,-93,-175,-95,-171,-98,-167,-102,-164,-107,-162,-113,-160,-135,-159,-139,-158,-144,-156,-156,-148,-161,-146,-166,-145,-172,-144,-183,-145,-194,-147],[446,-177,437,-177,430,-179,423,-181,405,-190,400,-191,394,-191,388,-191,368,-185,354,-182,340,-183,313,-186,292,-185,204,-177,187,-176,176,-174,153,-167,147,-167,136,-167,131,-169,122,-173,118,-176,114,-179,112,-183,110,-187,110,-192,110,-197,112,-202,114,-206,118,-210,121,-214,126,-216,131,-218,142,-220,194,-222,212,-221,239,-218,253,-217,273,-218,342,-224,356,-227,370,-230,403,-243,433,-255,441,-257,448,-258,454,-257,460,-255,465,-252,469,-248,473,-243,475,-239,475,-233,474,-227,467,-210,466,-204,467,-200,471,-192,470,-188,467,-184,461,-181,454,-178],[194,-147,183,-145,172,-144,166,-145,161,-146,156,-148,144,-156,139,-158,135,-159,113,-160,107,-162,102,-164,98,-167,95,-171,93,-175,92,-180,92,-185,95,-195,102,-210,108,-219,112,-223,121,-230,131,-236,137,-238,149,-242,166,-244,178,-244,184,-243,207,-238,214,-238,227,-238,255,-240,359,-249,372,-249,377,-248,382,-246,385,-243,386,-239,386,-234,386,-229,382,-218,380,-213,376,-208,372,-204,367,-200,356,-194,329,-187,308,-180,294,-176,245,-169,232,-166,220,-161,199,-148],[-454,-178,-461,-181,-467,-184,-470,-188,-471,-192,-467,-200,-466,-204,-467,-210,-474,-227,-475,-233,-475,-239,-473,-243,-469,-248,-465,-252,-460,-255,-454,-257,-448,-258,-441,-257,-433,-255,-403,-243,-370,-230,-356,-227,-342,-224,-273,-218,-253,-217,-239,-218,-212,-221,-194,-222,-142,-220,-131,-218,-126,-216,-121,-214,-118,-210,-114,-206,-112,-202,-110,-197,-110,-192,-110,-187,-112,-183,-114,-179,-118,-176,-122,-173,-131,-169,-136,-167,-147,-167,-153,-167,-176,-174,-187,-176,-204,-177,-292,-185,-313,-186,-340,-183,-354,-182,-368,-185,-388,-191,-394,-191,-400,-191,-405,-190,-423,-181,-430,-179,-437,-177,-446,-177]]],["#7a4651",[[-147,-855,-151,-856,-155,-859,-157,-862,-157,-866,-155,-870,-152,-874,-149,-877,-144,-878,-140,-878,-137,-876,-135,-872,-134,-867,-136,-863,-139,-859,-143,-856],[75,-870,55,-874,42,-875,3,-875,-16,-876,-50,-880,-76,-882,-82,-883,-88,-886,-93,-889,-98,-893,-103,-898,-106,-903,-107,-908,-106,-913,-103,-917,-98,-920,-92,-923,-86,-924,-72,-925,-52,-925,-31,-923,-4,-919,3,-919,30,-923,44,-924,51,-923,64,-921,78,-917,90,-911,95,-907,105,-899,114,-890,122,-881,125,-877,127,-873,126,-870,124,-868,120,-868,102,-869,82,-869]]]]},happy:{file:"92198p22.dat",eyes:{x:2.44,y:-5.53,w:2.7,h:1.45},inks:[["#1b2a34",[[183,-800,178,-800,183,-802],[174,-779,164,-777,183,-800,185,-784],[194,-791,183,-800,203,-798],[437,-421,418,-405,419,-422,445,-435],[-273,-509,-270,-499,-312,-486,-321,-497],[-201,-569,-227,-516,-239,-523,-216,-575],[66,-850,74,-823,0,-833,0,-856],[-238,-379,-206,-382,-205,-340,-275,-333],[235,-575,284,-545,287,-527,219,-572],[331,-529,327,-511,327,-532,330,-543],[390,-545,413,-515,378,-524,373,-558],[183,-800,194,-791,187,-786,185,-784],[175,-519,182,-525,193,-507,148,-490],[223,-450,219,-491,230,-497,255,-444],[230,-390,265,-346,206,-351,206,-393],[161,-792,141,-801,178,-800],[-83,-419,-77,-416,-77,-410,-96,-417],[-424,-473,-446,-476,-439,-491,-428,-504],[-499,-446,-439,-421,-473,-419,-497,-438],[-158,-355,-206,-382,-161,-392,-129,-368],[-317,-379,-238,-379,-275,-333,-321,-337],[-441,-397,-439,-421,-418,-412,-417,-386],[203,-810,205,-800,203,-798,183,-802],[77,-417,77,-430,94,-427,85,-411],[424,-467,426,-484,427,-482,428,-466],[437,-421,445,-435,443,-426],[172,-360,164,-403,206,-393,206,-351],[295,-388,338,-392,334,-353,313,-347],[-59,-833,-87,-852,-39,-857,0,-833],[-393,-483,-416,-479,-428,-504,-420,-520],[-216,-575,-293,-519,-287,-526,-233,-576],[-168,-520,-155,-526,-135,-523,-151,-478],[-229,-496,-224,-505,-205,-451,-226,-447],[-226,-447,-264,-445,-242,-491,-229,-496],[-311,-481,-264,-445,-314,-451,-334,-488],[-314,-451,-362,-466,-334,-488],[-264,-445,-311,-481,-258,-491,-242,-491],[-311,-481,-312,-486,-270,-499,-258,-491],[-321,-497,-268,-518,-273,-509],[-268,-518,-321,-497,-216,-575,-256,-524],[-201,-569,-205,-451,-224,-505,-227,-516],[-256,-524,-216,-575,-239,-523],[74,-823,66,-850,100,-841,126,-806],[126,-806,100,-841,143,-825,141,-801],[143,-825,178,-800,141,-801],[293,-518,219,-572,287,-527],[284,-545,235,-575,257,-572,275,-561],[320,-498,293,-518,301,-517,327,-511],[301,-517,327,-532,327,-511],[366,-464,335,-487,345,-491],[366,-464,345,-491,362,-502,389,-481],[366,-464,389,-481,393,-453],[389,-481,362,-502,374,-514,413,-515],[426,-484,424,-467,389,-481,413,-515],[374,-514,378,-524,413,-515],[204,-493,205,-455,194,-459,170,-473],[170,-473,148,-490,193,-507,197,-497],[163,-525,148,-490,129,-510,145,-530],[136,-531,129,-510,114,-533,116,-557],[116,-557,114,-533,110,-551,111,-555],[136,-531,140,-529,129,-510],[204,-493,170,-473,197,-497],[140,-529,145,-530,129,-510],[151,-538,145,-530,149,-545],[163,-525,169,-520,148,-490],[196,-559,201,-563,203,-521,188,-543],[203,-521,197,-517,182,-525,188,-543],[163,-525,145,-530,151,-538],[193,-507,182,-525,197,-517],[169,-520,175,-519,148,-490],[201,-563,206,-523,203,-521],[201,-563,213,-571,219,-572,219,-523],[206,-523,201,-563,219,-523],[219,-572,320,-498,230,-517,219,-523],[320,-498,313,-485,234,-508,230,-517],[289,-444,313,-485,316,-481,322,-451],[322,-451,322,-482,335,-487,358,-464],[358,-464,335,-487,366,-464],[322,-451,316,-481,322,-482],[230,-497,234,-508,313,-485,255,-444],[255,-444,313,-485,289,-444],[219,-491,223,-450,205,-455,206,-492],[206,-492,205,-455,204,-493],[178,-800,183,-800,164,-777,161,-792],[161,-792,164,-777,155,-775,141,-778],[141,-778,137,-783,161,-792],[-96,-417,-77,-410,-108,-413],[-424,-473,-446,-465,-446,-476],[-108,-413,-77,-410,-81,-403,-104,-384],[-108,-413,-104,-384,-129,-368,-161,-392],[-205,-340,-206,-382,-158,-355],[-317,-379,-321,-337,-348,-343,-356,-385],[-356,-385,-348,-343,-400,-373,-395,-399],[-395,-399,-400,-373,-417,-386,-418,-412],[-473,-419,-439,-421,-441,-397],[183,-802,203,-798,183,-800],[203,-810,208,-807,205,-800],[131,-415,85,-411,94,-427],[77,-430,77,-417,74,-425],[164,-403,172,-360,145,-372,131,-415],[131,-415,145,-372,100,-399,85,-411],[230,-390,249,-388,265,-346],[265,-346,249,-388,295,-388,289,-344],[313,-347,289,-344,295,-388],[360,-398,388,-383,334,-353,338,-392],[419,-422,418,-405,388,-383,360,-398],[0,-856,0,-833,-39,-857],[-87,-852,-59,-833,-115,-825,-120,-845],[-144,-834,-115,-825,-142,-823,-149,-826],[-120,-845,-115,-825,-144,-834],[-344,-491,-334,-488,-362,-466,-366,-468],[-400,-465,-372,-467,-390,-456,-400,-454],[-366,-468,-372,-467,-393,-483,-377,-513],[-377,-513,-344,-491,-366,-468],[-400,-465,-393,-483,-372,-467],[-388,-555,-381,-557,-378,-555,-381,-523],[-420,-520,-381,-523,-377,-513,-393,-483],[-381,-523,-420,-520,-388,-555],[-428,-504,-416,-479,-424,-473],[-306,-519,-321,-497,-332,-517,-322,-533],[-333,-538,-322,-533,-332,-517],[-216,-575,-321,-497,-293,-519],[-249,-574,-233,-576,-287,-526,-277,-555],[-262,-569,-249,-574,-277,-555],[-321,-497,-306,-519,-299,-518],[-321,-497,-299,-518,-293,-519],[-175,-525,-205,-451,-201,-569,-185,-553],[-178,-462,-205,-451,-172,-521,-151,-478],[-115,-510,-151,-478,-135,-523,-125,-530],[-109,-549,-97,-552,-101,-533,-125,-530],[-125,-530,-101,-533,-115,-510],[-105,-555,-99,-555,-97,-552,-109,-549],[-172,-521,-205,-451,-175,-525],[-168,-520,-151,-478,-172,-521],[-139,-542,-135,-523,-155,-526]]],["#f4f4f4",[[-242,-491,-256,-524,-239,-523,-229,-496],[-334,-488,-321,-497,-312,-486,-311,-481],[306,-589,288,-602,316,-612,342,-601],[193,-507,197,-517,203,-521,204,-493],[149,-545,136,-531,116,-557,152,-561],[219,-523,219,-491,204,-493,203,-521],[322,-482,313,-485,320,-498,335,-487],[-185,-624,-177,-601,-198,-610,-197,-625],[171,-615,199,-607,176,-594,148,-604],[-337,-604,-312,-584,-325,-568,-361,-587],[-104,-563,-109,-549,-141,-556,-114,-584],[-227,-516,-224,-505,-229,-496,-239,-523],[-256,-524,-242,-491,-258,-491,-270,-499],[-270,-499,-273,-509,-268,-518,-256,-524],[335,-487,320,-498,327,-511,345,-491],[327,-511,331,-529,362,-502,345,-491],[331,-529,378,-524,374,-514,362,-502],[329,-554,361,-582,373,-558,330,-543],[330,-543,373,-558,378,-524,331,-529],[342,-601,361,-582,319,-572,306,-589],[266,-611,257,-625,287,-620,288,-602],[287,-620,316,-612,288,-602],[197,-623,226,-626,216,-612,199,-607],[226,-626,257,-625,241,-614,216,-612],[257,-625,266,-611,241,-614],[329,-554,319,-572,361,-582],[193,-507,204,-493,197,-497],[162,-579,126,-585,168,-585],[136,-531,149,-545,145,-530,140,-529],[126,-585,162,-579,152,-561,115,-566],[115,-566,152,-561,116,-557],[219,-523,203,-521,206,-523],[230,-497,219,-523,230,-517,234,-508],[230,-497,219,-491,219,-523],[219,-491,206,-492,204,-493],[313,-485,322,-482,316,-481],[-177,-601,-185,-624,-159,-617,-159,-587],[-159,-587,-159,-617,-135,-604,-158,-585],[-158,-585,-135,-604,-115,-586,-114,-584],[168,-585,126,-585,128,-587,148,-604],[199,-607,171,-615,196,-623,197,-623],[148,-604,176,-594,168,-585],[-321,-497,-334,-488,-344,-491,-332,-517],[-332,-517,-344,-491,-377,-513,-333,-538],[-333,-538,-377,-513,-381,-523,-378,-555],[-378,-555,-376,-566,-332,-549,-333,-538],[-332,-549,-376,-566,-361,-587,-325,-568],[-312,-584,-337,-604,-310,-615,-296,-597],[-296,-597,-310,-615,-279,-622,-276,-607],[-249,-614,-279,-622,-247,-625,-222,-614],[-222,-614,-247,-625,-215,-626,-198,-610],[-197,-625,-198,-610,-215,-626],[-276,-607,-279,-622,-249,-614],[-114,-584,-147,-570,-158,-585],[-147,-570,-114,-584,-141,-556],[-104,-563,-105,-555,-109,-549],[-139,-542,-109,-549,-125,-530,-135,-523],[-141,-556,-109,-549,-139,-542]]],["#ff6d77",[[33,-803,90,-802,67,-799,46,-800],[123,-859,143,-825,100,-841,104,-879],[33,-803,0,-808,0,-833,74,-823],[-39,-806,-59,-833,0,-833,0,-808],[-71,-891,-43,-904,-39,-857,-87,-852],[0,-856,0,-912,19,-912,50,-905],[50,-905,79,-895,66,-850,0,-856],[66,-850,79,-895,104,-879,100,-841],[74,-823,126,-806,90,-802,33,-803],[-59,-833,-39,-806,-77,-812,-115,-825],[0,-912,0,-856,-39,-857,-43,-904],[-87,-852,-120,-845,-95,-875],[-95,-875,-71,-891,-87,-852]]],["#5f3109",[[288,-602,275,-561,257,-572,266,-611],[213,-571,201,-563,200,-586],[-216,-575,-200,-586,-201,-569],[188,-543,151,-538,149,-545,152,-561],[-159,-587,-158,-585,-200,-586,-177,-601],[-249,-574,-262,-569,-276,-607,-249,-614],[216,-612,219,-572,200,-586,199,-607],[216,-612,241,-614,235,-575,219,-572],[241,-614,266,-611,257,-572,235,-575],[275,-561,288,-602,306,-589,319,-572],[284,-545,319,-572,329,-554,330,-543],[284,-545,330,-543,327,-532,287,-527],[287,-527,327,-532,301,-517,293,-518],[284,-545,275,-561,319,-572],[219,-572,213,-571,200,-586],[200,-586,201,-563,196,-559,168,-585],[163,-525,188,-543,182,-525,169,-520],[169,-520,182,-525,175,-519],[196,-559,188,-543,152,-561,162,-579],[168,-585,196,-559,162,-579],[163,-525,151,-538,188,-543],[-198,-610,-177,-601,-200,-586],[200,-586,168,-585,176,-594,199,-607],[-222,-614,-200,-586,-216,-575,-233,-576],[-198,-610,-200,-586,-222,-614],[-249,-614,-222,-614,-233,-576,-249,-574],[-277,-555,-312,-584,-296,-597,-262,-569],[-296,-597,-276,-607,-262,-569],[-332,-549,-325,-568,-322,-533,-333,-538],[-325,-568,-312,-584,-277,-555,-322,-533],[-287,-526,-299,-518,-306,-519,-322,-533],[-287,-526,-293,-519,-299,-518],[-277,-555,-287,-526,-322,-533],[-201,-569,-200,-586,-158,-585,-185,-553],[-185,-553,-158,-585,-147,-570,-141,-556],[-141,-556,-139,-542,-155,-526,-185,-553],[-155,-526,-168,-520,-175,-525,-185,-553],[-168,-520,-172,-521,-175,-525]],1]]},grin:{file:"92198p28.dat",eyes:{x:2.31,y:-5.34,w:2.72,h:1.66},inks:[["#1b2a34",[[190,-434,156,-447,144,-457,122,-482],[289,-417,258,-421,388,-422,339,-415],[415,-341,416,-345,420,-345],[-270,-553,-258,-561,-283,-525,-279,-542],[-101,-505,-192,-432,-150,-481,-136,-492],[-293,-453,-311,-474,-269,-481,-263,-476],[-274,-494,-296,-505,-292,-506,-272,-501],[288,-543,257,-562,270,-559,281,-552],[155,-493,152,-508,175,-505,161,-480],[388,-422,258,-421,304,-451,352,-453],[259,-331,277,-331,263,-285,230,-285],[116,-493,190,-434,122,-482],[167,-341,171,-295,145,-306,121,-320],[125,-350,167,-341,121,-320,98,-337],[83,-361,125,-350,98,-337,79,-356],[83,-361,79,-356,76,-361],[205,-335,205,-288,171,-295,167,-341],[309,-330,330,-294,309,-290,277,-331],[359,-335,388,-320,361,-304,330,-294],[406,-344,416,-345,415,-341,413,-337],[406,-344,413,-337,388,-320,359,-335],[339,-415,388,-422,362,-416],[-187,-279,-205,-326,-167,-328,-160,-286],[-123,-333,-89,-329,-111,-311,-134,-297],[-80,-341,-81,-338,-89,-329,-123,-333],[-167,-328,-123,-333,-134,-297,-160,-286],[-382,-483,-362,-479,-361,-467,-383,-450],[-361,-505,-362,-479,-382,-483,-369,-521],[-356,-535,-362,-533,-356,-537],[-355,-534,-361,-505,-369,-521,-362,-533],[-324,-505,-316,-521,-306,-508,-322,-497],[-316,-521,-324,-505,-326,-527],[-244,-565,-230,-564,-283,-525,-258,-561],[-177,-503,-150,-481,-192,-432,-206,-428],[-187,-531,-182,-510,-201,-555,-192,-543],[-91,-560,-89,-564,-86,-560,-87,-553],[-111,-523,-91,-560,-87,-553,-94,-521],[-111,-523,-94,-521,-101,-505,-123,-505],[-144,-498,-150,-481,-168,-504,-160,-509],[-154,-515,-143,-519,-144,-498,-160,-509],[-101,-505,-136,-492,-123,-505],[-229,-495,-201,-555,-206,-428,-229,-488],[-370,-422,-383,-425,-383,-450,-357,-456],[-383,-450,-361,-467,-360,-462],[-311,-452,-255,-421,-370,-422,-357,-456],[-360,-462,-357,-456,-383,-450],[-206,-428,-233,-482,-229,-488],[-206,-428,-211,-427,-238,-477,-233,-482],[-274,-494,-273,-487,-311,-474,-319,-487],[-211,-427,-255,-421,-246,-474,-238,-477],[-254,-474,-255,-421,-293,-453,-263,-476],[-230,-564,-213,-561,-244,-511,-252,-512],[-236,-507,-213,-561,-201,-555,-231,-502],[-231,-502,-201,-555,-229,-495],[-283,-525,-261,-511,-268,-507,-286,-514],[-283,-525,-230,-564,-252,-512,-261,-511],[-286,-514,-268,-507,-272,-501,-292,-506],[-306,-508,-296,-505,-319,-487,-322,-497],[293,-532,234,-561,243,-563,257,-562],[335,-506,330,-490,311,-504,327,-517],[335,-506,327,-517,336,-522],[391,-489,394,-464,370,-460,372,-494],[381,-518,391,-489,372,-494,365,-532],[365,-532,368,-534,373,-533,381,-518],[128,-511,116,-493,108,-508,99,-538],[101,-562,98,-556,98,-560],[98,-556,101,-562,107,-549,99,-538],[161,-480,190,-434,116,-493,150,-487],[190,-434,161,-480,204,-482,206,-429],[161,-480,203,-483,204,-482],[202,-491,182,-503,189,-505,203,-498],[203,-498,193,-512,200,-537,202,-541],[203,-483,161,-480,182,-503,202,-491],[209,-505,203,-498,202,-541],[227,-510,217,-509,202,-541,206,-547],[202,-541,217,-509,209,-505],[216,-555,229,-560,227,-510,206,-547],[234,-561,236,-508,227,-510,229,-560],[297,-515,243,-503,236,-508,234,-561],[298,-508,247,-488,247,-496,297,-515],[243,-503,297,-515,247,-496],[305,-504,311,-504,320,-471,305,-454],[298,-508,305,-504,305,-454,247,-488],[243,-481,305,-454,304,-451,258,-421],[226,-473,258,-421,206,-429,217,-474],[208,-477,206,-429,204,-482],[217,-474,206,-429,208,-477],[395,-440,394,-426,388,-422,369,-455],[369,-455,388,-422,352,-453],[369,-455,370,-460,395,-440],[277,-331,309,-290,297,-288,263,-285],[205,-335,259,-331,230,-285,205,-288],[-248,-278,-278,-330,-205,-326,-205,-277],[-281,-283,-309,-290,-278,-330,-248,-278],[-163,-441,-101,-505,-104,-496,-115,-477],[-135,-455,-146,-447,-163,-441,-115,-477],[-309,-290,-343,-302,-312,-334,-278,-330],[-343,-302,-370,-318,-362,-346,-312,-334],[-394,-337,-408,-362,-362,-346,-370,-318],[-409,-353,-413,-362,-408,-362,-394,-337],[-370,-422,-255,-421,-301,-416,-330,-416],[-330,-416,-361,-419,-370,-422],[-356,-537,-355,-534,-356,-535],[368,-534,367,-535,370,-535,373,-533],[-269,-481,-311,-474,-273,-487],[-296,-505,-274,-494,-319,-487],[154,-523,175,-505,152,-508],[309,-330,359,-335,330,-294],[-205,-277,-205,-326,-187,-279],[-201,-555,-182,-510,-206,-428],[-206,-428,-182,-510,-177,-503],[-168,-504,-150,-481,-177,-503],[-311,-452,-293,-453,-255,-421],[-255,-421,-254,-474,-246,-474],[-244,-511,-213,-561,-236,-507],[293,-532,297,-515,234,-561],[257,-562,288,-543,293,-532],[370,-460,394,-464,395,-440],[368,-534,365,-532,366,-535,367,-535],[150,-487,116,-493,128,-511],[98,-556,101,-562,101,-562],[107,-549,128,-511,99,-538],[203,-498,189,-505,193,-512],[161,-480,175,-505,182,-503],[311,-504,330,-490,320,-471],[305,-454,243,-481,247,-488],[243,-481,258,-421,235,-475],[258,-421,226,-473,235,-475],[-163,-441,-192,-432,-101,-505],[-355,-534,-362,-533,-356,-535]]],["#f4f4f4",[[0,-836,-73,-832,-38,-874,0,-881],[-254,-474,-263,-476,-269,-481,-273,-487],[0,-836,0,-881,36,-881,56,-835],[204,-482,202,-491,203,-498],[-73,-832,-137,-832,-107,-849,-74,-863],[-268,-507,-273,-487,-274,-494,-272,-501],[-261,-511,-254,-474,-273,-487,-268,-507],[-254,-474,-252,-512,-244,-511,-246,-474],[-238,-477,-246,-474,-244,-511,-236,-507],[-236,-507,-229,-488,-233,-482,-238,-477],[-236,-507,-231,-502,-229,-495,-229,-488],[56,-835,36,-881,73,-874,108,-861],[140,-846,162,-826,56,-835,108,-861],[170,-830,172,-826,162,-826,140,-846],[202,-491,204,-482,203,-483],[217,-474,208,-477,204,-482,203,-498],[217,-474,209,-505,217,-509,226,-473],[227,-510,235,-475,226,-473,217,-509],[243,-481,235,-475,236,-508,247,-488],[243,-503,247,-496,247,-488,236,-508],[-361,-467,-319,-487,-311,-474,-357,-456],[155,-493,161,-480,150,-487],[152,-508,155,-493,150,-487,128,-511],[107,-549,163,-552,157,-537,128,-511],[128,-511,154,-523,152,-508],[128,-511,157,-537,154,-523],[-179,-586,-105,-585,-105,-584,-170,-578],[-361,-505,-324,-505,-322,-497,-362,-479],[-361,-505,-355,-534,-326,-527,-324,-505],[-278,-595,-295,-586,-300,-598,-272,-610],[-361,-467,-362,-479,-322,-497],[-159,-565,-170,-578,-105,-584],[-111,-523,-143,-519,-145,-535,-91,-560],[-136,-492,-150,-481,-144,-498,-123,-505],[-123,-505,-144,-498,-143,-519,-111,-523],[-361,-467,-322,-497,-319,-487],[-311,-452,-357,-456,-311,-474,-293,-453],[365,-532,372,-494,335,-506,336,-522],[372,-494,370,-460,330,-490,335,-506],[332,-539,366,-535,365,-532,336,-522],[191,-586,175,-571,118,-584],[370,-460,369,-455,352,-453,330,-490],[330,-490,352,-453,320,-471],[352,-453,304,-451,305,-454,320,-471],[285,-610,285,-595,260,-600,254,-616],[191,-615,200,-591,192,-587,165,-611],[-73,-832,-74,-863,-38,-874],[-149,-822,-137,-832,-73,-832],[-252,-512,-254,-474,-261,-511],[203,-498,209,-505,217,-474],[235,-475,227,-510,236,-508],[-180,-616,-183,-589,-199,-597,-198,-617],[-183,-589,-180,-616,-153,-611,-179,-586],[-179,-586,-153,-611,-127,-601,-105,-585],[-356,-537,-320,-543,-326,-527,-355,-534],[-320,-543,-356,-537,-342,-559,-314,-559],[-314,-559,-342,-559,-324,-580,-307,-573],[-307,-573,-324,-580,-300,-598,-295,-586],[-272,-610,-241,-616,-259,-601,-278,-595],[-218,-601,-241,-616,-209,-617,-199,-597],[-198,-617,-199,-597,-209,-617],[-218,-601,-238,-602,-241,-616],[-241,-616,-238,-602,-259,-601],[-91,-560,-145,-535,-151,-551,-105,-584],[-105,-584,-89,-564,-91,-560],[-159,-565,-105,-584,-151,-551],[118,-584,175,-571,163,-552,107,-549],[107,-549,101,-562,118,-584],[210,-596,200,-591,198,-616,222,-617],[232,-601,222,-617,254,-616,260,-600],[285,-595,285,-610,313,-598,302,-586],[313,-598,336,-580,316,-573,302,-586],[326,-556,336,-580,354,-559,332,-539],[367,-535,366,-535,354,-559],[366,-535,332,-539,354,-559],[222,-617,232,-601,210,-596],[336,-580,326,-556,316,-573],[191,-586,118,-584,140,-601,165,-611],[200,-591,191,-615,198,-616],[165,-611,192,-587,191,-586]]],["#5f3109",[[216,-555,206,-547,200,-586],[-230,-564,-200,-586,-213,-561],[-179,-586,-200,-586,-183,-589],[200,-586,191,-586,192,-587],[200,-586,200,-591,210,-596,234,-561],[243,-563,232,-601,260,-600,257,-562],[285,-595,302,-586,270,-559,257,-562],[281,-552,302,-586,316,-573,288,-543],[327,-517,311,-504,297,-515,293,-532],[326,-556,332,-539,293,-532,288,-543],[332,-539,336,-522,327,-517,293,-532],[200,-586,234,-561,229,-560],[200,-586,229,-560,216,-555],[206,-547,202,-541,200,-586],[-283,-525,-306,-508,-316,-521,-320,-543],[-320,-543,-316,-521,-326,-527],[-320,-543,-314,-559,-279,-542,-283,-525],[-270,-553,-279,-542,-307,-573,-295,-586],[-244,-565,-258,-561,-259,-601,-238,-602],[-218,-601,-199,-597,-200,-586,-230,-564],[-238,-602,-218,-601,-230,-564,-244,-565],[-258,-561,-295,-586,-278,-595,-259,-601],[-179,-586,-170,-578,-201,-555,-200,-586],[-170,-578,-159,-565,-192,-543,-201,-555],[-151,-551,-187,-531,-192,-543,-159,-565],[-154,-515,-187,-531,-145,-535,-143,-519],[-187,-531,-154,-515,-160,-509,-182,-510],[-182,-510,-160,-509,-168,-504,-177,-503],[-201,-555,-213,-561,-200,-586],[-306,-508,-283,-525,-286,-514,-296,-505],[175,-571,191,-586,200,-586,202,-541],[163,-552,202,-541,200,-537,157,-537],[157,-537,193,-512,175,-505,154,-523],[193,-512,189,-505,182,-503,175,-505],[297,-515,311,-504,305,-504,298,-508],[-183,-589,-200,-586,-199,-597],[200,-591,200,-586,192,-587],[234,-561,210,-596,232,-601,243,-563],[257,-562,260,-600,285,-595],[270,-559,302,-586,281,-552],[326,-556,288,-543,316,-573],[-314,-559,-307,-573,-279,-542],[-270,-553,-295,-586,-258,-561],[-187,-531,-151,-551,-145,-535],[-292,-506,-296,-505,-286,-514],[163,-552,175,-571,202,-541],[157,-537,200,-537,193,-512]],1],["#bb805a",[[133,-879,177,-857,140,-846,108,-861],[183,-800,184,-797,181,-797],[183,-800,242,-792,231,-790,188,-796],[-137,-832,-163,-852,-126,-872,-107,-849],[-183,-800,-170,-791,-165,-778],[-206,-781,-183,-800,-185,-777],[160,-801,183,-800,181,-797],[184,-797,183,-800,188,-796],[242,-814,249,-808,250,-802,242,-792],[172,-826,183,-800,160,-801,162,-826],[144,-803,162,-826,160,-801],[172,-826,177,-857,183,-800],[91,-894,108,-861,73,-874,47,-903],[36,-881,0,-881,0,-906,47,-903],[34,-810,0,-808,0,-836,56,-835],[162,-826,144,-803,75,-809,56,-835],[75,-809,34,-810,56,-835],[170,-830,177,-857,172,-826],[-249,-791,-239,-803,-232,-805,-183,-800],[-198,-830,-179,-842,-183,-800,-232,-805],[-268,-803,-239,-803,-249,-791,-267,-796],[-268,-803,-267,-796,-273,-799],[-268,-803,-273,-799,-275,-801],[-149,-822,-183,-800,-179,-842,-163,-852],[-85,-887,-74,-863,-107,-849,-126,-872],[-42,-899,0,-906,0,-881,-38,-874],[-104,-802,-183,-800,-149,-822,-73,-832],[-73,-832,0,-836,-60,-806,-104,-802],[-85,-887,-42,-899,-38,-874,-74,-863],[-150,-780,-165,-778,-148,-785,-144,-782],[-104,-802,-170,-791,-183,-800],[-185,-777,-183,-800,-165,-778],[-183,-800,-206,-781,-226,-784,-249,-791],[183,-800,177,-857,208,-840,242,-814],[242,-792,183,-800,242,-814],[140,-846,177,-857,170,-830],[133,-879,108,-861,91,-894],[73,-874,36,-881,47,-903],[-60,-806,0,-836,0,-808],[-163,-852,-137,-832,-149,-822],[-165,-778,-170,-791,-148,-785]]]]},sweet:{file:"92198p03.dat",eyes:{x:2.5,y:-5.41,w:2.87,h:1.46},inks:[["#1b2a34",[[0,-872,0,-878,26,-878,18,-872],[21,-900,0,-900,0,-920,34,-914],[47,-892,21,-900,34,-914,62,-902],[73,-880,47,-892,62,-902,90,-884],[91,-866,73,-880,90,-884,104,-874],[142,-830,147,-850,153,-842,150,-834],[142,-830,131,-830,135,-852,147,-850],[125,-838,123,-844,128,-850,131,-830],[18,-872,26,-878,56,-874,51,-870],[84,-862,51,-870,56,-874,91,-866],[91,-866,107,-854,84,-862],[107,-854,91,-866,104,-874,128,-850],[128,-850,123,-844,107,-854],[135,-852,131,-830,128,-850],[219,-572,234,-580,257,-580,279,-574],[219,-572,279,-574,299,-560,305,-542],[305,-542,305,-528,219,-572],[219,-572,305,-528,317,-518,340,-483],[348,-500,340,-483,317,-518,332,-518],[332,-518,345,-528,354,-520,348,-500],[345,-528,350,-540,355,-538,354,-520],[430,-522,391,-524,393,-534,409,-540],[405,-478,372,-486,385,-504,413,-490],[415,-450,416,-432,407,-440,411,-468],[411,-468,407,-440,391,-444,405,-478],[372,-486,405,-478,391,-444,349,-476],[385,-504,391,-524,430,-522,413,-490],[426,-486,413,-490,430,-522],[393,-534,392,-542,409,-540],[204,-488,206,-434,183,-440,197,-498],[197,-498,183,-440,152,-488,146,-502],[195,-510,197,-498,146,-502,140,-518],[195,-510,140,-518,164,-524,181,-522],[140,-518,138,-534,158,-530,164,-524],[145,-540,151,-540,158,-530,138,-534],[203,-518,195,-510,181,-522,189,-526],[203,-518,189,-526,196,-534],[196,-550,201,-560,203,-518,196,-534],[152,-488,183,-440,109,-499,129,-506],[109,-499,101,-522,114,-528,129,-506],[114,-528,101,-522,97,-546,106,-550],[97,-546,99,-562,108,-568,106,-550],[183,-440,151,-454,126,-474,109,-499],[349,-476,364,-442,336,-434,291,-426],[364,-442,349,-476,391,-444],[291,-426,326,-468,349,-476],[206,-434,204,-488,217,-484,251,-426],[234,-484,251,-426,217,-484],[251,-426,234,-484,244,-488,291,-426],[326,-468,291,-426,244,-488,250,-496],[340,-483,326,-468,250,-496,248,-508],[340,-483,248,-508,236,-518,219,-572],[201,-560,219,-572,236,-518,219,-520],[219,-520,203,-518,201,-560],[445,-476,426,-486,442,-508,447,-490],[442,-508,426,-486,430,-522],[97,-384,106,-404,123,-396,114,-372],[114,-372,123,-396,161,-386,161,-360],[161,-360,161,-386,206,-378,206,-352],[93,-394,97,-402,106,-404,97,-384],[264,-347,243,-373,321,-372,350,-352],[321,-372,365,-376,389,-368,350,-352],[417,-392,389,-368,365,-376],[206,-352,206,-378,243,-373,264,-347],[-26,-878,0,-878,0,-872,-18,-872],[0,-920,0,-900,-21,-900,-34,-914],[-34,-914,-21,-900,-47,-892,-62,-902],[-62,-902,-47,-892,-73,-880,-90,-884],[-90,-884,-73,-880,-91,-866,-104,-874],[-153,-842,-147,-850,-142,-830,-150,-834],[-135,-852,-131,-830,-142,-830,-147,-850],[-128,-850,-123,-844,-125,-838,-131,-830],[-56,-874,-26,-878,-18,-872,-51,-870],[-56,-874,-51,-870,-84,-862,-91,-866],[-107,-854,-91,-866,-84,-862],[-104,-874,-91,-866,-107,-854,-128,-850],[-123,-844,-128,-850,-107,-854],[-131,-830,-135,-852,-128,-850],[-257,-580,-234,-580,-219,-572,-279,-574],[-299,-560,-279,-574,-219,-572,-305,-542],[-305,-528,-305,-542,-219,-572],[-317,-518,-305,-528,-219,-572,-340,-483],[-317,-518,-340,-483,-348,-500,-332,-518],[-354,-520,-345,-528,-332,-518,-348,-500],[-355,-538,-350,-540,-345,-528,-354,-520],[-393,-534,-391,-524,-430,-522,-409,-540],[-385,-504,-372,-486,-405,-478,-413,-490],[-407,-440,-416,-432,-415,-450,-411,-468],[-391,-444,-407,-440,-411,-468,-405,-478],[-391,-444,-405,-478,-372,-486,-349,-476],[-430,-522,-391,-524,-385,-504,-413,-490],[-430,-522,-413,-490,-426,-486],[-409,-540,-392,-542,-393,-534],[-183,-440,-206,-434,-205,-454],[-205,-459,-183,-440,-205,-454],[-205,-459,-204,-488,-152,-488,-183,-440],[-204,-488,-204,-493,-146,-502,-152,-488],[-203,-499,-146,-502,-204,-493],[-203,-504,-203,-509,-164,-524,-140,-518],[-158,-530,-138,-534,-140,-518,-164,-524],[-158,-530,-151,-540,-145,-540,-138,-534],[-203,-509,-203,-511,-181,-522,-164,-524],[-203,-516,-181,-522,-203,-511],[-203,-516,-203,-521,-189,-526,-181,-522],[-203,-521,-202,-530,-196,-534,-189,-526],[-202,-544,-201,-560,-196,-550],[-202,-530,-202,-544,-196,-550,-196,-534],[-109,-499,-183,-440,-152,-488,-129,-506],[-114,-528,-101,-522,-109,-499,-129,-506],[-97,-546,-101,-522,-114,-528,-106,-550],[-108,-568,-99,-562,-97,-546,-106,-550],[-203,-499,-203,-504,-140,-518,-146,-502],[-126,-474,-151,-454,-183,-440,-109,-499],[-336,-434,-364,-442,-349,-476,-291,-426],[-391,-444,-349,-476,-364,-442],[-349,-476,-326,-468,-291,-426],[-271,-521,-219,-572,-201,-560,-254,-516],[-241,-508,-254,-516,-201,-560,-202,-544],[-260,-483,-205,-454,-206,-434,-251,-426],[-205,-459,-205,-454,-260,-483,-247,-488],[-204,-488,-205,-459,-247,-488],[-204,-493,-204,-488,-247,-488],[-203,-499,-204,-493,-247,-488,-237,-497],[-203,-509,-203,-504,-237,-497],[-203,-511,-203,-509,-237,-497],[-203,-516,-203,-511,-237,-497,-241,-508],[-203,-521,-203,-516,-241,-508],[-202,-530,-203,-521,-241,-508],[-241,-508,-202,-544,-202,-530],[-237,-497,-203,-504,-203,-499],[-275,-485,-260,-483,-251,-426,-291,-426],[-275,-485,-291,-426,-326,-468,-290,-492],[-290,-492,-326,-468,-340,-483,-297,-499],[-340,-483,-297,-508,-297,-499],[-340,-483,-288,-517,-297,-508],[-340,-483,-219,-572,-288,-517],[-288,-517,-219,-572,-271,-521],[-441,-508,-426,-486,-445,-476,-446,-490],[-426,-486,-441,-508,-430,-522],[-123,-396,-106,-404,-97,-384,-114,-372],[-161,-386,-123,-396,-114,-372,-161,-360],[-206,-378,-161,-386,-161,-360,-206,-352],[-106,-404,-97,-402,-93,-394,-97,-384],[-321,-372,-243,-373,-264,-347,-350,-352],[-389,-368,-365,-376,-321,-372,-350,-352],[-389,-368,-417,-392,-365,-376],[-243,-373,-206,-378,-206,-352,-264,-347]]],["#f4f4f4",[[0,-878,0,-900,21,-900,26,-878],[26,-878,21,-900,47,-892,56,-874],[56,-874,47,-892,73,-880,91,-866],[159,-585,120,-584,153,-602,179,-602],[179,-610,198,-612,179,-602,153,-602],[349,-476,340,-483,348,-500,372,-486],[348,-500,354,-520,385,-504,372,-486],[354,-520,355,-538,391,-524,385,-504],[392,-542,355,-538,356,-554,384,-562],[356,-554,350,-572,363,-578,384,-562],[363,-578,350,-572,338,-590],[393,-534,391,-524,355,-538,392,-542],[197,-498,195,-510,203,-518,204,-488],[146,-502,152,-488,129,-506],[129,-506,114,-528,140,-518,146,-502],[138,-534,140,-518,114,-528],[114,-528,106,-550,141,-544,138,-534],[106,-550,108,-568,148,-568,141,-544],[148,-568,108,-568,120,-584,159,-585],[349,-476,326,-468,340,-483],[236,-518,248,-508,234,-484,217,-484],[219,-520,236,-518,217,-484,204,-488],[204,-488,203,-518,219,-520],[234,-484,248,-508,250,-496,244,-488],[-21,-900,0,-900,0,-878,-26,-878],[-47,-892,-21,-900,-26,-878,-56,-874],[-73,-880,-47,-892,-56,-874,-91,-866],[-153,-602,-120,-584,-159,-585,-179,-602],[-179,-602,-198,-612,-179,-610,-153,-602],[-348,-500,-340,-483,-349,-476,-372,-486],[-385,-504,-354,-520,-348,-500,-372,-486],[-391,-524,-355,-538,-354,-520,-385,-504],[-356,-554,-355,-538,-392,-542,-384,-562],[-363,-578,-350,-572,-356,-554,-384,-562],[-350,-572,-363,-578,-338,-590],[-355,-538,-391,-524,-393,-534,-392,-542],[-152,-488,-146,-502,-129,-506],[-140,-518,-114,-528,-129,-506,-146,-502],[-140,-518,-138,-534,-114,-528],[-141,-544,-106,-550,-114,-528,-138,-534],[-148,-568,-108,-568,-106,-550,-141,-544],[-120,-584,-108,-568,-148,-568,-159,-585],[-326,-468,-349,-476,-340,-483],[-290,-492,-288,-517,-271,-521,-275,-485],[-275,-485,-271,-521,-254,-516,-260,-483],[-260,-483,-254,-516,-241,-508,-247,-488],[-241,-508,-237,-497,-247,-488],[-297,-508,-288,-517,-290,-492,-297,-499]]],["#ff9ecd",[[0,-924,0,-946,35,-940,63,-924],[0,-848,0,-872,18,-872,34,-848],[62,-902,34,-914,63,-924,82,-908],[90,-884,62,-902,82,-908,98,-892],[90,-884,98,-892,104,-874],[74,-846,84,-862,107,-854,109,-844],[74,-846,34,-848,51,-870,84,-862],[18,-872,51,-870,34,-848],[0,-920,0,-924,63,-924,34,-914],[109,-844,107,-854,123,-844],[104,-874,98,-892,128,-850],[-35,-940,0,-946,0,-924,-63,-924],[-18,-872,0,-872,0,-848,-34,-848],[-63,-924,-34,-914,-62,-902,-82,-908],[-82,-908,-62,-902,-90,-884,-98,-892],[-90,-884,-104,-874,-98,-892],[-107,-854,-84,-862,-74,-846,-109,-844],[-51,-870,-34,-848,-74,-846,-84,-862],[-18,-872,-34,-848,-51,-870],[-63,-924,0,-924,0,-920,-34,-914],[-109,-844,-123,-844,-107,-854],[-104,-874,-128,-850,-98,-892]]],["#543324",[[200,-586,159,-585,179,-602,198,-612],[219,-572,200,-586,198,-612,235,-614],[234,-580,219,-572,235,-614],[257,-580,234,-580,235,-614,278,-610],[279,-574,257,-580,278,-610,314,-602],[299,-560,279,-574,314,-602,338,-590],[317,-518,350,-540,345,-528,332,-518],[299,-560,338,-590,350,-572,305,-542],[305,-542,350,-572,356,-554,305,-528],[350,-540,317,-518,305,-528,356,-554],[356,-554,355,-538,350,-540],[145,-540,138,-534,141,-544,148,-568],[148,-568,151,-540,145,-540],[148,-568,159,-585,200,-586,201,-560],[181,-522,196,-550,196,-534,189,-526],[164,-524,158,-530,151,-540,181,-522],[196,-550,181,-522,148,-568,201,-560],[148,-568,181,-522,151,-540],[219,-572,201,-560,200,-586],[-179,-602,-159,-585,-200,-586,-198,-612],[-198,-612,-200,-586,-219,-572,-235,-614],[-219,-572,-234,-580,-235,-614],[-235,-614,-234,-580,-257,-580,-278,-610],[-278,-610,-257,-580,-279,-574,-314,-602],[-314,-602,-279,-574,-299,-560,-338,-590],[-345,-528,-350,-540,-317,-518,-332,-518],[-350,-572,-338,-590,-299,-560,-305,-542],[-356,-554,-350,-572,-305,-542,-305,-528],[-305,-528,-317,-518,-350,-540,-356,-554],[-355,-538,-356,-554,-350,-540],[-141,-544,-138,-534,-145,-540,-148,-568],[-151,-540,-148,-568,-145,-540],[-200,-586,-159,-585,-148,-568,-201,-560],[-196,-534,-196,-550,-181,-522,-189,-526],[-151,-540,-158,-530,-164,-524,-181,-522],[-148,-568,-181,-522,-196,-550,-201,-560],[-181,-522,-148,-568,-151,-540],[-201,-560,-219,-572,-200,-586]],1]]},wink:{file:"92198p36.dat",eyes:{x:2.53,y:-5.5,w:2.6,h:1.48},inks:[["#1b2a34",[[-180,-515,-165,-531,-158,-534,-153,-524],[-148,-528,-121,-552,-132,-513],[-123,-562,-121,-552,-148,-528,-131,-558],[-153,-524,-148,-528,-132,-513],[-193,-516,-180,-515,-143,-488,-161,-465],[-132,-513,-143,-488,-180,-515,-153,-524],[-305,-434,-273,-480,-239,-428,-278,-429],[-291,-495,-327,-477,-332,-489,-312,-504],[-327,-477,-291,-495,-285,-485],[-290,-508,-291,-495,-312,-504],[-281,-518,-290,-508,-312,-504],[-273,-480,-305,-434,-327,-477,-285,-485],[-202,-533,-249,-507,-256,-518],[-401,-490,-405,-547,-384,-551,-366,-513],[-404,-464,-406,-471,-400,-484,-395,-463],[-427,-498,-430,-527,-420,-538,-420,-497],[-420,-497,-420,-538,-405,-547,-401,-490],[-374,-457,-395,-463,-400,-484,-366,-513],[-366,-513,-400,-484,-401,-490],[-322,-515,-339,-507,-342,-533,-336,-530],[-332,-489,-339,-507,-322,-515,-312,-504],[-312,-504,-322,-515,-310,-514],[-441,-499,-444,-505,-436,-520,-427,-498],[123,-570,144,-529,126,-523,120,-551],[136,-499,126,-523,144,-529,152,-518],[152,-531,162,-531,179,-515,152,-518],[136,-499,152,-518,179,-515,158,-469],[202,-541,217,-520,209,-509],[312,-504,330,-490,322,-475],[231,-522,204,-550,213,-562],[245,-488,242,-429,234,-481],[217,-520,202,-541,204,-550,231,-522],[322,-475,245,-488,249,-501,312,-504],[322,-475,290,-430,242,-429,245,-488],[342,-521,334,-531,341,-532],[334,-531,342,-521,338,-505,318,-514],[338,-505,330,-490,312,-504],[223,-569,301,-524,308,-514,312,-504],[338,-505,312,-504,308,-514,318,-514],[398,-489,404,-546,420,-537,414,-496],[427,-497,414,-496,420,-537,430,-526],[406,-470,404,-464,375,-456,398,-483],[404,-546,398,-489,357,-503,383,-550],[398,-483,357,-503,398,-489],[442,-498,440,-514,445,-503],[430,-526,440,-514,442,-498,427,-497],[-427,-498,-436,-520,-430,-527],[-161,-465,-205,-437,-200,-523,-193,-516],[-205,-437,-202,-533,-200,-523],[-202,-533,-251,-494,-249,-507],[-305,-434,-374,-457,-340,-483,-327,-477],[-202,-533,-256,-518,-214,-560,-205,-545],[-224,-568,-281,-518,-312,-504],[-224,-568,-268,-522,-281,-518],[-273,-480,-260,-484,-205,-437,-239,-428],[-214,-560,-256,-518,-268,-522,-224,-568],[-260,-484,-251,-494,-202,-533,-205,-437],[-252,-575,-298,-550,-289,-564,-273,-573],[-230,-572,-224,-568,-252,-575],[-298,-550,-252,-575,-224,-568,-303,-524],[-310,-514,-303,-524,-224,-568,-312,-504],[-374,-457,-366,-513,-340,-483],[198,-522,202,-541,206,-433],[183,-445,190,-515,198,-522,206,-433],[183,-445,158,-469,179,-515,190,-515],[243,-515,231,-522,213,-562,223,-569],[249,-501,243,-515,223,-569,312,-504],[339,-484,375,-456,290,-430,322,-475],[206,-433,202,-541,209,-509,211,-495],[220,-484,206,-433,211,-495],[242,-429,206,-433,220,-484,234,-481],[290,-560,297,-545,252,-577,271,-574],[301,-524,223,-569,252,-577,297,-545],[339,-484,357,-503,398,-483,375,-456]]],["#d3359d",[[45,-803,86,-802,72,-800],[72,-800,46,-800,20,-803,45,-803],[-32,-799,-44,-800,-14,-803],[45,-803,0,-835,120,-824,86,-802],[86,-802,120,-824,168,-812,134,-807],[-33,-829,-72,-802,-132,-808,-127,-818],[-56,-800,-72,-802,-14,-803,-44,-800],[0,-807,-14,-803,-72,-802,-33,-829],[0,-807,-33,-829,0,-835],[33,-914,0,-920,0,-924],[140,-870,131,-902,178,-844],[87,-896,131,-902,140,-870],[33,-914,106,-924,131,-902,87,-896],[-143,-857,-160,-839,-180,-830,-179,-839],[-96,-924,-85,-892,-103,-880,-127,-896],[-96,-924,0,-924,0,-920,-43,-912],[-179,-839,-180,-830,-190,-825],[134,-807,168,-812,183,-800],[-127,-818,-132,-808,-183,-800,-165,-809],[-103,-880,-143,-857,-179,-839,-127,-896],[106,-924,33,-914,0,-924],[0,-960,46,-952,106,-924,0,-924],[-85,-892,-96,-924,-43,-912],[0,-960,0,-924,-96,-924,-36,-952],[45,-803,20,-803,0,-807,0,-835]]],["#f4f4f4",[[243,-515,209,-509,217,-520,231,-522],[249,-501,245,-488,234,-481,220,-484],[209,-509,243,-515,249,-501,211,-495],[211,-495,249,-501,220,-484],[-256,-518,-249,-507,-281,-518,-268,-522],[-290,-508,-281,-518,-249,-507,-251,-494],[-291,-495,-260,-484,-273,-480,-285,-485],[-251,-494,-260,-484,-291,-495,-290,-508],[330,-490,339,-484,322,-475],[357,-503,339,-484,330,-490,338,-505],[327,-579,371,-576,383,-550,337,-560],[338,-505,342,-521,383,-550,357,-503],[337,-560,383,-550,341,-532],[341,-532,383,-550,342,-521],[371,-576,327,-579,355,-594,370,-579],[318,-597,342,-598,355,-594,327,-579],[-340,-483,-332,-489,-327,-477],[-338,-560,-357,-595,-328,-583],[-384,-551,-367,-582,-357,-595,-338,-560],[-131,-558,-148,-528,-153,-524,-158,-534],[-131,-558,-134,-585,-123,-562],[-163,-559,-131,-558,-158,-534],[-197,-625,-166,-613,-180,-586,-199,-602],[123,-570,164,-567,152,-531],[152,-518,144,-529,123,-570,152,-531],[199,-601,198,-622,222,-613],[103,-849,55,-855,31,-888,83,-870],[-82,-866,-60,-850,-116,-842,-107,-851],[-82,-866,-75,-870,-44,-884,-60,-850],[0,-893,-17,-857,-60,-850,-44,-884],[-328,-583,-357,-595,-312,-601],[-332,-489,-340,-483,-366,-513,-339,-507],[-197,-625,-199,-602,-234,-617],[177,-586,181,-619,198,-622,199,-601],[-342,-545,-366,-513,-384,-551,-338,-560],[-342,-533,-366,-513,-342,-545],[-339,-507,-366,-513,-342,-533],[-180,-586,-134,-585,-131,-558,-163,-559],[-134,-585,-180,-586,-166,-613,-136,-590],[123,-570,131,-585,177,-586,164,-567],[83,-870,134,-843,103,-849],[55,-855,0,-859,0,-893,31,-888],[0,-893,0,-859,-17,-857],[181,-619,177,-586,131,-585,144,-598]]],["#9dc3f7",[[-165,-531,-163,-559,-158,-534],[-193,-516,-200,-523,-202,-533,-180,-515],[-214,-560,-224,-568,-200,-586],[-310,-514,-322,-515,-336,-530,-303,-524],[-298,-550,-336,-530,-342,-533,-342,-545],[-328,-583,-312,-601,-289,-564,-338,-560],[-199,-602,-200,-586,-224,-568,-230,-572],[-303,-524,-336,-530,-298,-550],[-252,-575,-234,-617,-199,-602,-230,-572],[-273,-573,-234,-617,-252,-575],[-342,-545,-338,-560,-289,-564,-298,-550],[-234,-617,-273,-573,-289,-564,-312,-601],[-180,-586,-200,-586,-199,-602],[202,-541,162,-531,152,-531,164,-567],[179,-515,198,-522,190,-515],[202,-541,198,-522,179,-515,162,-531],[200,-586,177,-586,199,-601],[200,-586,223,-569,213,-562],[200,-586,213,-562,204,-550],[334,-531,318,-514,308,-514,301,-524],[334,-531,337,-560,341,-532],[252,-577,223,-569,200,-586],[337,-560,334,-531,301,-524,297,-545],[222,-613,200,-586,199,-601],[-180,-515,-202,-533,-163,-559,-165,-531],[-180,-586,-163,-559,-202,-533,-200,-586],[-205,-545,-200,-586,-202,-533],[-214,-560,-200,-586,-205,-545],[202,-541,164,-567,177,-586,200,-586],[204,-550,202,-541,200,-586],[222,-613,327,-579,252,-577,200,-586],[290,-560,327,-579,337,-560,297,-545],[271,-574,252,-577,327,-579],[271,-574,327,-579,290,-560],[327,-579,222,-613,318,-597]],1],["#91501c",[[-66,-327,-65,-323,-72,-315,-76,-315],[-133,-307,-89,-357,-72,-343,-76,-315],[-66,-327,-76,-315,-72,-343,-66,-333],[-205,-303,-206,-351,-89,-357,-133,-307],[-300,-302,-262,-349,-206,-351,-273,-298],[-273,-298,-206,-351,-205,-303],[-378,-344,-394,-369,-336,-355],[-378,-344,-336,-355,-340,-313,-361,-327],[-340,-313,-336,-355,-262,-349,-300,-302],[301,-301,205,-305,206,-354,261,-351],[376,-333,361,-357,404,-367,394,-353],[354,-314,332,-305,301,-301,304,-350],[301,-301,261,-351,304,-350],[376,-333,354,-314,304,-350,361,-357],[88,-332,93,-347,109,-359,100,-317],[88,-332,100,-317,89,-322],[205,-305,160,-308,125,-361,206,-354],[109,-359,125,-361,160,-308,100,-317],[-316,-655,-311,-661,-303,-662,-297,-657],[-316,-647,-316,-655,-297,-657,-296,-649],[-296,-649,-301,-643,-309,-642,-316,-647],[241,-659,233,-652,226,-656,227,-665],[242,-668,241,-659,227,-665,235,-671],[-224,-673,-215,-672,-212,-664],[-230,-666,-218,-658,-227,-658],[-212,-664,-218,-658,-230,-666,-224,-673],[333,-656,315,-667,323,-674,328,-673],[328,-673,337,-665,333,-656],[315,-667,333,-656,323,-652,315,-657],[-180,-691,-180,-700,-165,-695,-172,-688],[-165,-704,-165,-695,-180,-700,-172,-706],[-251,-696,-260,-693,-249,-705,-251,-697],[-256,-712,-270,-697,-273,-706,-266,-712],[-249,-705,-260,-693,-270,-697,-256,-712],[277,-697,284,-703,290,-701,290,-693],[277,-689,277,-697,290,-693,283,-687],[340,-709,345,-702,339,-696],[339,-696,330,-699,330,-708,340,-709],[-327,-716,-319,-712,-319,-705,-334,-711],[-334,-703,-334,-711,-319,-705,-326,-700],[-237,-739,-229,-741,-225,-736],[-240,-732,-231,-727,-236,-726],[-240,-732,-237,-739,-225,-736,-231,-727],[-227,-728,-231,-727,-225,-736],[258,-731,255,-723,241,-734,251,-736],[238,-726,241,-734,255,-723,245,-720],[183,-800,185,-782,177,-782,176,-788],[211,-819,228,-822,226,-808],[226,-829,228,-822,211,-819,217,-832],[206,-820,211,-819,226,-808,220,-795],[0,-893,0,-920,31,-888],[31,-888,0,-920,83,-870],[168,-812,120,-824,103,-849,134,-843],[0,-859,55,-855,120,-824,0,-835],[103,-849,120,-824,55,-855],[87,-896,83,-870,0,-920,33,-914],[168,-812,134,-843,140,-870,178,-844],[134,-843,83,-870,87,-896,140,-870],[-183,-800,-185,-784,-200,-786],[-169,-783,-174,-782,-185,-784,-183,-800],[-82,-866,-107,-851,-143,-857,-103,-880],[-116,-842,-60,-850,-33,-829,-127,-818],[-107,-851,-116,-842,-160,-839,-143,-857],[-165,-809,-160,-839,-116,-842,-127,-818],[-85,-892,-75,-870,-82,-866,-103,-880],[-44,-884,-43,-912,0,-920,0,-893],[-43,-912,-44,-884,-75,-870,-85,-892],[-60,-850,-17,-857,0,-835,-33,-829],[-218,-813,-216,-824,-209,-827,-198,-822],[-190,-825,-180,-830,-183,-800],[-198,-822,-190,-825,-183,-800],[-218,-813,-198,-822,-183,-800,-213,-796],[185,-782,183,-800,201,-785],[220,-795,201,-785,183,-800],[220,-795,183,-800,178,-844,206,-820],[178,-844,183,-800,168,-812],[-200,-786,-213,-796,-183,-800],[-183,-800,-166,-791,-169,-783],[-160,-839,-165,-809,-183,-800,-180,-830],[0,-859,0,-835,-17,-857],[182,-708,191,-709,192,-691],[182,-708,192,-691,182,-690,177,-699],[191,-709,201,-701,192,-691]]]]},freckles:{file:"92198p18.dat",eyes:{x:2.73,y:-5.39,w:3.11,h:1.99},inks:[["#1b2a34",[[206,-420,323,-397,295,-390,262,-388],[206,-397,206,-420,229,-391],[-371,-459,-419,-422,-390,-470],[-160,-500,-166,-517,-161,-519,-159,-508],[-287,-505,-299,-496,-320,-498,-238,-558],[-477,-504,-428,-505,-467,-473,-521,-499],[108,-495,107,-500,206,-420,116,-471],[-352,-490,-351,-518,-334,-500,-345,-479],[-238,-558,-311,-507,-275,-559,-257,-562],[-352,-490,-359,-508,-358,-520,-351,-518],[-206,-420,-252,-478,-250,-486,-202,-523],[155,-487,174,-497,182,-496,200,-476],[154,-517,158,-515,174,-497,151,-506],[-145,-446,-174,-418,-206,-420,-135,-463],[-364,-407,-389,-422,-206,-420,-322,-393],[-174,-418,-206,-401,-206,-420],[451,-509,439,-503,431,-530,449,-534],[-521,-499,-537,-486,-535,-496],[-525,-518,-530,-526,-520,-531,-505,-513],[285,-546,296,-530,297,-515,237,-559],[410,-442,416,-429,414,-426,363,-466],[345,-515,344,-498,338,-485],[370,-422,309,-440,320,-444,334,-448],[206,-420,262,-388,229,-391],[206,-420,370,-422,348,-407,323,-397],[-428,-505,-390,-470,-419,-422],[-202,-523,-201,-511,-206,-420],[-201,-511,-194,-500,-206,-420],[-155,-498,-120,-504,-127,-485,-206,-420],[-119,-540,-120,-504,-129,-545,-125,-546],[-155,-498,-129,-545,-120,-504],[-206,-420,-194,-500,-187,-498],[-177,-501,-166,-517,-160,-500],[-155,-498,-206,-420,-187,-498,-160,-500],[-160,-500,-187,-498,-177,-501],[-389,-422,-319,-439,-206,-420],[-389,-422,-393,-424,-371,-459,-361,-453],[-319,-439,-389,-422,-341,-446],[-393,-424,-419,-422,-371,-459],[-361,-453,-341,-446,-389,-422],[-316,-446,-284,-466,-274,-464,-319,-439],[-206,-420,-319,-439,-274,-464,-262,-467],[-298,-478,-284,-466,-316,-446,-337,-468],[-337,-468,-345,-479,-320,-498,-298,-478],[-320,-498,-299,-496,-298,-478],[-266,-505,-287,-505,-238,-558,-225,-553],[-436,-446,-428,-505,-419,-422,-436,-423],[-436,-423,-444,-432,-436,-446],[-467,-473,-436,-446,-510,-436,-503,-461],[-510,-436,-519,-437,-520,-446,-503,-461],[-521,-499,-467,-473,-520,-478,-537,-486],[-477,-504,-505,-513,-481,-534,-448,-527],[-448,-527,-440,-524,-428,-505,-477,-504],[-467,-473,-428,-505,-436,-446],[206,-420,163,-417,141,-433,116,-471],[-345,-479,-334,-500,-320,-498],[-311,-507,-238,-558,-320,-498],[-275,-559,-311,-507,-306,-536,-294,-550],[-210,-540,-252,-494,-266,-505,-225,-553],[-252,-494,-210,-540,-202,-523,-250,-486],[-252,-478,-206,-420,-262,-467],[152,-484,206,-420,107,-500],[107,-500,103,-524,137,-502,152,-484],[103,-524,109,-549,117,-542,137,-502],[200,-476,204,-472,206,-420,152,-484],[202,-538,203,-495,195,-517],[203,-495,200,-491,189,-501,195,-517],[182,-496,189,-501,200,-491,200,-476],[174,-497,155,-487,151,-506],[152,-484,155,-487,200,-476],[-135,-463,-206,-420,-127,-485],[-206,-420,-224,-397,-260,-391,-322,-393],[434,-471,421,-440,431,-530,439,-503],[451,-509,449,-534,471,-531,477,-514],[471,-531,482,-524,477,-514],[473,-452,481,-443,477,-434,421,-440],[434,-471,473,-452,421,-440],[488,-495,497,-485,487,-478,439,-503],[439,-503,487,-478,434,-471],[-505,-513,-520,-531,-481,-534],[285,-546,237,-559,264,-557],[382,-480,410,-442,363,-466],[410,-442,382,-480,416,-519,421,-440],[416,-519,431,-530,421,-440],[210,-501,203,-495,202,-538],[202,-538,212,-549,224,-504,210,-501],[224,-504,212,-549,229,-557,237,-559],[237,-500,237,-559,297,-515,245,-491],[245,-491,297,-515,298,-506,246,-479],[328,-468,307,-496,319,-498,338,-485],[246,-479,298,-506,307,-496,309,-450],[237,-500,224,-504,237,-559],[307,-496,328,-468,317,-456,309,-450],[246,-479,309,-450,307,-446,239,-469],[239,-469,307,-446,305,-442,206,-420],[206,-420,305,-442,309,-440],[206,-420,227,-464,239,-469],[206,-420,211,-465,227,-464],[211,-465,206,-420,204,-472],[363,-466,414,-426,370,-422,334,-448],[206,-420,309,-440,370,-422],[-206,-401,-208,-400,-224,-397,-206,-420],[206,-397,178,-406,163,-417,206,-420],[319,-498,341,-519,345,-515,338,-485]]],["#f4f4f4",[[-155,-498,-160,-500,-159,-508,-129,-545],[197,-632,200,-591,192,-586,149,-610],[-317,-586,-343,-562,-379,-605,-349,-624],[137,-502,151,-506,155,-487,152,-484],[-125,-563,-129,-545,-174,-555,-136,-585],[311,-579,293,-591,321,-624,347,-610],[416,-519,382,-480,363,-466,344,-498],[203,-495,224,-504,227,-464,204,-472],[328,-468,338,-485,363,-466,320,-444],[309,-440,308,-442,320,-444],[305,-442,308,-442,309,-440],[308,-442,305,-442,307,-446,320,-444],[334,-448,320,-444,363,-466],[307,-446,309,-450,317,-456,320,-444],[192,-586,124,-584,149,-610],[-371,-459,-428,-505,-359,-508,-352,-490],[-358,-520,-428,-505,-432,-543,-421,-561],[-353,-542,-421,-561,-379,-605,-343,-562],[-317,-586,-349,-624,-308,-637,-293,-598],[-293,-598,-308,-637,-274,-640,-274,-601],[-256,-601,-274,-640,-242,-639,-239,-600],[-242,-639,-197,-630,-223,-597,-239,-600],[-223,-597,-197,-630,-200,-586],[-421,-561,-353,-542,-358,-520],[-352,-490,-345,-479,-371,-459],[-428,-505,-358,-520,-359,-508],[-274,-640,-256,-601,-274,-601],[-390,-470,-428,-505,-371,-459],[-371,-459,-345,-479,-337,-468,-341,-446],[-341,-446,-337,-468,-316,-446,-319,-439],[192,-586,177,-573,124,-584],[117,-542,109,-549,124,-584,163,-556],[137,-502,117,-542,154,-517,151,-506],[163,-556,124,-584,177,-573],[117,-542,155,-534,154,-517],[117,-542,163,-556,155,-534],[-200,-586,-197,-630,-188,-628,-168,-616],[-200,-586,-168,-616,-151,-602,-136,-585],[-136,-585,-174,-555,-200,-586],[-125,-563,-125,-546,-129,-545],[-129,-545,-159,-508,-161,-519],[-129,-545,-161,-519,-174,-555],[344,-498,363,-466,338,-485],[345,-515,341,-519,342,-530,402,-554],[416,-519,344,-498,345,-515,415,-529],[335,-551,370,-591,402,-554,342,-530],[402,-554,415,-529,345,-515],[311,-579,347,-610,370,-591,335,-551],[275,-597,254,-637,294,-633,293,-591],[293,-591,294,-633,321,-624],[197,-632,216,-595,200,-591],[197,-632,254,-637,237,-600,216,-595],[237,-600,254,-637,275,-597],[224,-504,203,-495,210,-501],[239,-469,224,-504,237,-500,246,-479],[245,-491,246,-479,237,-500],[239,-469,227,-464,224,-504],[227,-464,211,-465,204,-472],[320,-444,317,-456,328,-468],[-428,-505,-440,-524,-432,-543],[-371,-459,-341,-446,-361,-453],[204,-472,200,-476,200,-491,203,-495],[-78,-866,-113,-876,-70,-897,0,-863],[-262,-467,-274,-464,-284,-466,-266,-505],[-252,-494,-252,-478,-262,-467,-266,-505],[46,-904,75,-853,0,-863,10,-911],[-113,-876,-78,-866,-127,-862],[-23,-910,0,-911,0,-863,-70,-897],[-287,-505,-284,-466,-298,-478,-299,-496],[-284,-466,-287,-505,-266,-505],[-250,-486,-252,-478,-252,-494],[0,-911,10,-911,0,-863],[75,-853,46,-904,78,-890,102,-869],[119,-840,75,-853,102,-869]]],["#bb805a",[[330,-668,330,-672,341,-662],[254,-735,252,-741,265,-729],[-319,-692,-302,-696,-325,-679],[-304,-740,-304,-752,-293,-759,-293,-731],[-360,-732,-375,-729,-386,-737,-387,-750],[-380,-698,-391,-691,-402,-696,-377,-708],[-422,-617,-427,-607,-423,-620],[-387,-659,-382,-631,-393,-630,-405,-637],[-356,-684,-355,-665,-371,-660,-368,-689],[-328,-720,-329,-705,-352,-715,-337,-725],[135,-697,150,-706,160,-693,137,-688],[177,-678,184,-685,192,-687,179,-668],[173,-716,178,-726,189,-729,191,-700],[-56,-836,0,-833,0,-804,-68,-802],[-208,-660,-215,-685,-203,-689,-194,-665],[-215,-704,-215,-726,-202,-730,-201,-699],[-286,-689,-287,-663,-319,-665,-302,-696],[-243,-713,-235,-689,-247,-688,-256,-696],[65,-792,42,-792,0,-804,104,-799],[-185,-714,-191,-703,-189,-725],[-189,-673,-194,-665,-193,-683],[-161,-707,-147,-696,-172,-694,-170,-703],[52,-933,0,-943,0,-974,69,-962],[446,-736,450,-727,448,-724,431,-741],[-49,-797,-68,-802,0,-804],[426,-715,417,-738,426,-740,441,-718],[-35,-938,-85,-952,-37,-970,0,-943],[-477,-737,-458,-741,-462,-714,-479,-720],[271,-760,283,-734,265,-729,252,-741],[338,-688,341,-662,330,-672,330,-679],[383,-657,389,-647,385,-637,374,-632],[404,-624,416,-630,421,-627,425,-612],[333,-744,337,-756,366,-736,351,-729],[389,-716,382,-695,364,-721,379,-724],[329,-703,308,-714,324,-724,335,-711],[-458,-613,-452,-629,-431,-626,-444,-604],[-500,-666,-499,-677,-480,-681,-492,-656],[140,-906,155,-857,120,-897,123,-924],[78,-823,113,-802,0,-804,12,-833],[358,-634,353,-644,355,-649,374,-632],[206,-712,199,-702,191,-700,203,-724],[207,-672,201,-663,194,-662,205,-682],[233,-711,241,-705,241,-696,233,-689],[292,-696,309,-674,299,-662,275,-692],[-277,-760,-266,-751,-266,-740,-276,-732],[-276,-732,-293,-731,-293,-759,-277,-760],[-387,-750,-381,-759,-366,-761,-360,-732],[-360,-732,-366,-761,-353,-753,-352,-741],[-377,-708,-402,-696,-395,-723,-381,-719],[-405,-637,-408,-648,-401,-658,-387,-659],[-387,-659,-376,-651,-374,-640,-382,-631],[-368,-689,-382,-667,-384,-677,-380,-686],[-382,-667,-368,-689,-371,-660],[-356,-684,-351,-674,-355,-665],[-329,-705,-328,-720,-325,-712],[-329,-705,-341,-701,-350,-707,-352,-715],[-352,-715,-347,-723,-337,-725],[155,-685,144,-682,137,-688,160,-693],[140,-704,150,-706,135,-697],[158,-702,160,-693,150,-706],[179,-668,192,-687,194,-662,186,-660],[191,-700,185,-698,175,-705,173,-716],[-56,-836,-68,-802,-93,-809,-119,-837],[-143,-835,-119,-837,-93,-809],[-193,-683,-194,-665,-203,-689],[-215,-685,-208,-660,-218,-666,-221,-677],[-202,-730,-189,-725,-191,-703,-201,-699],[-215,-704,-221,-715,-215,-726],[-325,-679,-302,-696,-319,-665],[-287,-663,-286,-689,-280,-676],[-319,-665,-287,-663,-303,-657],[-255,-707,-243,-713,-256,-696],[-235,-689,-243,-713,-231,-708,-228,-698],[104,-799,0,-804,113,-802],[-150,-687,-158,-682,-168,-686,-172,-694],[-151,-705,-147,-696,-161,-707],[-150,-687,-172,-694,-147,-696],[69,-962,110,-938,77,-924,52,-933],[123,-924,77,-924,110,-938],[426,-740,431,-741,448,-724],[419,-672,427,-677,418,-659],[437,-652,426,-652,418,-659,427,-677],[437,-652,427,-677,441,-678,453,-660],[453,-660,441,-678,457,-671],[448,-724,441,-718,426,-740],[417,-738,426,-715,412,-720,409,-729],[0,-943,-37,-970,0,-974],[-85,-952,-71,-929,-83,-924,-122,-924],[-71,-929,-85,-952,-35,-938],[-442,-735,-439,-731,-462,-714,-458,-741],[-484,-729,-477,-737,-479,-720],[252,-741,250,-746,256,-757,271,-760],[283,-734,271,-760,285,-756,289,-745],[354,-664,338,-688,352,-689,363,-672],[352,-689,363,-683,363,-672],[338,-688,354,-664,341,-662],[370,-660,374,-632,355,-649,358,-654],[370,-660,383,-657,374,-632],[403,-613,425,-612,420,-605,409,-604],[425,-612,403,-613,404,-624],[366,-736,351,-762,364,-758,371,-748],[337,-756,351,-762,366,-736],[333,-744,351,-729,337,-733],[391,-704,382,-695,389,-716],[382,-695,367,-692,357,-700,364,-721],[357,-700,355,-712,364,-721],[335,-711,324,-724,333,-719],[329,-703,318,-700,310,-706,308,-714],[324,-724,308,-714,313,-722],[-431,-626,-423,-620,-427,-607,-444,-604],[-452,-629,-458,-613,-463,-623],[-471,-649,-480,-681,-457,-674,-448,-654],[-445,-665,-448,-654,-457,-674],[-471,-649,-492,-656,-480,-681],[92,-918,77,-924,123,-924],[123,-924,120,-897,92,-918],[0,-833,12,-833,0,-804],[113,-802,78,-823,112,-814,132,-808],[374,-632,370,-630,358,-634],[191,-700,189,-729,203,-724],[205,-682,194,-662,192,-687],[214,-704,233,-689,221,-688,214,-695],[233,-689,214,-704,221,-711,233,-711],[299,-662,282,-657,268,-666,265,-680],[265,-680,275,-692,299,-662],[309,-674,292,-696,307,-688],[-122,-924,-117,-910,-155,-886],[-117,-910,-122,-924,-83,-924],[-402,-696,-416,-707,-413,-717,-395,-723],[-439,-731,-435,-726,-442,-718,-462,-714]]],["#ad6140",[[132,-808,112,-814,119,-840,173,-833],[0,-924,-71,-929,-35,-938,0,-943],[252,-362,273,-284,205,-291,206,-373],[-427,-330,-425,-369,-417,-370,-415,-324],[-56,-836,-119,-837,-78,-866,0,-863],[-263,-261,-267,-343,-205,-344,-205,-259],[155,-786,144,-791,143,-801,171,-791],[-343,-282,-358,-351,-313,-342,-320,-276],[129,-321,170,-379,188,-293,149,-292],[-104,-262,-113,-261,-117,-266,-99,-269],[-139,-269,-175,-252,-176,-344,-131,-281],[184,-839,190,-839,198,-828,179,-837],[173,-833,179,-837,183,-800,143,-803],[183,-800,143,-801,143,-803],[102,-869,120,-897,155,-857,119,-840],[173,-833,119,-840,155,-857],[143,-803,132,-808,173,-833],[92,-918,120,-897,78,-890,77,-924],[0,-924,77,-924,46,-904,10,-911],[46,-904,77,-924,78,-890],[10,-911,0,-911,0,-924],[12,-833,0,-833,0,-863,75,-853],[75,-853,119,-840,78,-823,12,-833],[102,-869,78,-890,120,-897],[112,-814,78,-823,119,-840],[-71,-929,0,-924,-83,-924],[312,-287,273,-284,252,-362],[-425,-369,-427,-330,-440,-345,-437,-362],[312,-287,252,-362,299,-351,327,-288],[387,-311,336,-353,388,-366,415,-332],[327,-288,299,-351,336,-353,360,-298],[360,-298,336,-353,387,-311],[415,-332,388,-366,416,-361],[-167,-831,-180,-834,-175,-871,-143,-835],[-175,-871,-155,-886,-127,-862,-143,-835],[-113,-876,-155,-886,-117,-910,-70,-897],[-70,-897,-117,-910,-83,-924,-23,-910],[-23,-910,-83,-924,0,-924,0,-911],[-113,-876,-127,-862,-155,-886],[-119,-837,-143,-835,-127,-862,-78,-866],[0,-863,0,-833,-56,-836],[-267,-343,-263,-261,-320,-276],[143,-801,183,-800,171,-791],[-320,-276,-313,-342,-267,-343],[-358,-351,-343,-282,-377,-298,-415,-324],[-417,-370,-358,-351,-415,-324],[206,-373,205,-291,188,-293,170,-379],[129,-321,149,-292,134,-304],[90,-313,129,-321,110,-295,93,-300],[100,-291,93,-300,110,-295],[129,-321,131,-371,156,-378,170,-379],[129,-321,98,-339,112,-358,131,-371],[98,-339,129,-321,90,-313],[-99,-287,-99,-269,-117,-266],[-99,-287,-117,-266,-131,-281,-107,-308],[-157,-255,-175,-252,-139,-269],[-176,-344,-175,-252,-205,-259,-205,-344],[-131,-281,-176,-344,-156,-342,-137,-335],[-131,-281,-137,-335,-121,-324,-107,-308],[194,-814,183,-800,179,-837,198,-828],[-180,-834,-195,-847,-193,-860,-175,-871],[0,-943,52,-933,77,-924,0,-924],[416,-361,424,-355,425,-340,415,-332]]],["#58ab41",[[237,-600,264,-557,237,-559,216,-595],[212,-549,200,-586,229,-557],[200,-586,192,-586,200,-591],[-275,-559,-294,-550,-317,-586,-293,-598],[-210,-540,-202,-531,-202,-523],[-225,-553,-200,-586,-210,-540],[155,-534,163,-556,202,-538,195,-517],[-174,-555,-166,-517,-202,-531,-200,-586],[-177,-501,-187,-498,-194,-500,-201,-511],[216,-595,237,-559,200,-586,200,-591],[264,-557,237,-600,275,-597,293,-591],[285,-546,293,-591,311,-579,335,-551],[296,-530,335,-551,342,-530,341,-519],[341,-519,319,-498,297,-515,296,-530],[293,-591,285,-546,264,-557],[335,-551,296,-530,285,-546],[229,-557,200,-586,237,-559],[200,-586,212,-549,202,-538],[-223,-597,-200,-586,-238,-558,-257,-562],[-239,-600,-223,-597,-257,-562,-275,-559],[-239,-600,-275,-559,-293,-598],[-353,-542,-343,-562,-306,-536,-351,-518],[-343,-562,-317,-586,-294,-550,-306,-536],[-353,-542,-351,-518,-358,-520],[-311,-507,-320,-498,-334,-500,-351,-518],[-306,-536,-311,-507,-351,-518],[-200,-586,-202,-531,-210,-540],[-225,-553,-238,-558,-200,-586],[192,-586,200,-586,202,-538,177,-573],[195,-517,189,-501,174,-497,158,-515],[182,-496,174,-497,189,-501],[158,-515,154,-517,155,-534,195,-517],[202,-538,163,-556,177,-573],[-161,-519,-166,-517,-174,-555],[-166,-517,-177,-501,-201,-511,-202,-523],[-202,-531,-166,-517,-202,-523],[-293,-598,-274,-601,-256,-601,-239,-600],[319,-498,307,-496,298,-506,297,-515]],1]]},o:{file:"92198p12.dat",eyes:{x:2.5,y:-5.41,w:2.87,h:1.46},inks:[["#1b2a34",[[0,-872,0,-878,26,-878,18,-872],[21,-900,0,-900,0,-920,34,-914],[47,-892,21,-900,34,-914,62,-902],[73,-880,47,-892,62,-902,90,-884],[91,-866,73,-880,90,-884,104,-874],[142,-830,147,-850,153,-842,150,-834],[142,-830,131,-830,135,-852,147,-850],[125,-838,123,-844,128,-850,131,-830],[18,-872,26,-878,56,-874,51,-870],[84,-862,51,-870,56,-874,91,-866],[91,-866,107,-854,84,-862],[107,-854,91,-866,104,-874,128,-850],[128,-850,123,-844,107,-854],[135,-852,131,-830,128,-850],[219,-572,234,-580,257,-580,279,-574],[219,-572,279,-574,299,-560,305,-542],[305,-542,305,-528,219,-572],[219,-572,305,-528,317,-518,340,-483],[348,-500,340,-483,317,-518,332,-518],[332,-518,345,-528,354,-520,348,-500],[345,-528,350,-540,355,-538,354,-520],[430,-522,391,-524,393,-534,409,-540],[405,-478,372,-486,385,-504,413,-490],[415,-450,416,-432,407,-440,411,-468],[411,-468,407,-440,391,-444,405,-478],[372,-486,405,-478,391,-444,349,-476],[385,-504,391,-524,430,-522,413,-490],[426,-486,413,-490,430,-522],[393,-534,392,-542,409,-540],[204,-488,206,-434,183,-440,197,-498],[197,-498,183,-440,152,-488,146,-502],[195,-510,197,-498,146,-502,140,-518],[195,-510,140,-518,164,-524,181,-522],[140,-518,138,-534,158,-530,164,-524],[145,-540,151,-540,158,-530,138,-534],[203,-518,195,-510,181,-522,189,-526],[203,-518,189,-526,196,-534],[196,-550,201,-560,203,-518,196,-534],[152,-488,183,-440,109,-499,129,-506],[109,-499,101,-522,114,-528,129,-506],[114,-528,101,-522,97,-546,106,-550],[97,-546,99,-562,108,-568,106,-550],[183,-440,151,-454,126,-474,109,-499],[349,-476,364,-442,336,-434,291,-426],[364,-442,349,-476,391,-444],[291,-426,326,-468,349,-476],[206,-434,204,-488,217,-484,251,-426],[234,-484,251,-426,217,-484],[251,-426,234,-484,244,-488,291,-426],[326,-468,291,-426,244,-488,250,-496],[340,-483,326,-468,250,-496,248,-508],[340,-483,248,-508,236,-518,219,-572],[201,-560,219,-572,236,-518,219,-520],[219,-520,203,-518,201,-560],[445,-476,426,-486,442,-508,447,-490],[442,-508,426,-486,430,-522],[97,-384,106,-404,123,-396,114,-372],[114,-372,123,-396,161,-386,161,-360],[161,-360,161,-386,206,-378,206,-352],[93,-394,97,-402,106,-404,97,-384],[264,-347,243,-373,321,-372,350,-352],[321,-372,365,-376,389,-368,350,-352],[417,-392,389,-368,365,-376],[206,-352,206,-378,243,-373,264,-347],[-26,-878,0,-878,0,-872,-18,-872],[0,-920,0,-900,-21,-900,-34,-914],[-34,-914,-21,-900,-47,-892,-62,-902],[-62,-902,-47,-892,-73,-880,-90,-884],[-90,-884,-73,-880,-91,-866,-104,-874],[-153,-842,-147,-850,-142,-830,-150,-834],[-135,-852,-131,-830,-142,-830,-147,-850],[-128,-850,-123,-844,-125,-838,-131,-830],[-56,-874,-26,-878,-18,-872,-51,-870],[-56,-874,-51,-870,-84,-862,-91,-866],[-107,-854,-91,-866,-84,-862],[-104,-874,-91,-866,-107,-854,-128,-850],[-123,-844,-128,-850,-107,-854],[-131,-830,-135,-852,-128,-850],[-257,-580,-234,-580,-219,-572,-279,-574],[-299,-560,-279,-574,-219,-572,-305,-542],[-305,-528,-305,-542,-219,-572],[-317,-518,-305,-528,-219,-572,-340,-483],[-317,-518,-340,-483,-348,-500,-332,-518],[-354,-520,-345,-528,-332,-518,-348,-500],[-355,-538,-350,-540,-345,-528,-354,-520],[-393,-534,-391,-524,-430,-522,-409,-540],[-385,-504,-372,-486,-405,-478,-413,-490],[-407,-440,-416,-432,-415,-450,-411,-468],[-391,-444,-407,-440,-411,-468,-405,-478],[-391,-444,-405,-478,-372,-486,-349,-476],[-430,-522,-391,-524,-385,-504,-413,-490],[-430,-522,-413,-490,-426,-486],[-409,-540,-392,-542,-393,-534],[-183,-440,-206,-434,-205,-454],[-205,-459,-183,-440,-205,-454],[-205,-459,-204,-488,-152,-488,-183,-440],[-204,-488,-204,-493,-146,-502,-152,-488],[-203,-499,-146,-502,-204,-493],[-203,-504,-203,-509,-164,-524,-140,-518],[-158,-530,-138,-534,-140,-518,-164,-524],[-158,-530,-151,-540,-145,-540,-138,-534],[-203,-509,-203,-511,-181,-522,-164,-524],[-203,-516,-181,-522,-203,-511],[-203,-516,-203,-521,-189,-526,-181,-522],[-203,-521,-202,-530,-196,-534,-189,-526],[-202,-544,-201,-560,-196,-550],[-202,-530,-202,-544,-196,-550,-196,-534],[-109,-499,-183,-440,-152,-488,-129,-506],[-114,-528,-101,-522,-109,-499,-129,-506],[-97,-546,-101,-522,-114,-528,-106,-550],[-108,-568,-99,-562,-97,-546,-106,-550],[-203,-499,-203,-504,-140,-518,-146,-502],[-126,-474,-151,-454,-183,-440,-109,-499],[-336,-434,-364,-442,-349,-476,-291,-426],[-391,-444,-349,-476,-364,-442],[-349,-476,-326,-468,-291,-426],[-271,-521,-219,-572,-201,-560,-254,-516],[-241,-508,-254,-516,-201,-560,-202,-544],[-260,-483,-205,-454,-206,-434,-251,-426],[-205,-459,-205,-454,-260,-483,-247,-488],[-204,-488,-205,-459,-247,-488],[-204,-493,-204,-488,-247,-488],[-203,-499,-204,-493,-247,-488,-237,-497],[-203,-509,-203,-504,-237,-497],[-203,-511,-203,-509,-237,-497],[-203,-516,-203,-511,-237,-497,-241,-508],[-203,-521,-203,-516,-241,-508],[-202,-530,-203,-521,-241,-508],[-241,-508,-202,-544,-202,-530],[-237,-497,-203,-504,-203,-499],[-275,-485,-260,-483,-251,-426,-291,-426],[-275,-485,-291,-426,-326,-468,-290,-492],[-290,-492,-326,-468,-340,-483,-297,-499],[-340,-483,-297,-508,-297,-499],[-340,-483,-288,-517,-297,-508],[-340,-483,-219,-572,-288,-517],[-288,-517,-219,-572,-271,-521],[-441,-508,-426,-486,-445,-476,-446,-490],[-426,-486,-441,-508,-430,-522],[-123,-396,-106,-404,-97,-384,-114,-372],[-161,-386,-123,-396,-114,-372,-161,-360],[-206,-378,-161,-386,-161,-360,-206,-352],[-106,-404,-97,-402,-93,-394,-97,-384],[-321,-372,-243,-373,-264,-347,-350,-352],[-389,-368,-365,-376,-321,-372,-350,-352],[-389,-368,-417,-392,-365,-376],[-243,-373,-206,-378,-206,-352,-264,-347]]],["#f4f4f4",[[0,-878,0,-900,21,-900,26,-878],[26,-878,21,-900,47,-892,56,-874],[56,-874,47,-892,73,-880,91,-866],[159,-585,120,-584,153,-602,179,-602],[179,-610,198,-612,179,-602,153,-602],[349,-476,340,-483,348,-500,372,-486],[348,-500,354,-520,385,-504,372,-486],[354,-520,355,-538,391,-524,385,-504],[392,-542,355,-538,356,-554,384,-562],[356,-554,350,-572,363,-578,384,-562],[363,-578,350,-572,338,-590],[393,-534,391,-524,355,-538,392,-542],[197,-498,195,-510,203,-518,204,-488],[146,-502,152,-488,129,-506],[129,-506,114,-528,140,-518,146,-502],[138,-534,140,-518,114,-528],[114,-528,106,-550,141,-544,138,-534],[106,-550,108,-568,148,-568,141,-544],[148,-568,108,-568,120,-584,159,-585],[349,-476,326,-468,340,-483],[236,-518,248,-508,234,-484,217,-484],[219,-520,236,-518,217,-484,204,-488],[204,-488,203,-518,219,-520],[234,-484,248,-508,250,-496,244,-488],[-21,-900,0,-900,0,-878,-26,-878],[-47,-892,-21,-900,-26,-878,-56,-874],[-73,-880,-47,-892,-56,-874,-91,-866],[-153,-602,-120,-584,-159,-585,-179,-602],[-179,-602,-198,-612,-179,-610,-153,-602],[-348,-500,-340,-483,-349,-476,-372,-486],[-385,-504,-354,-520,-348,-500,-372,-486],[-391,-524,-355,-538,-354,-520,-385,-504],[-356,-554,-355,-538,-392,-542,-384,-562],[-363,-578,-350,-572,-356,-554,-384,-562],[-350,-572,-363,-578,-338,-590],[-355,-538,-391,-524,-393,-534,-392,-542],[-152,-488,-146,-502,-129,-506],[-140,-518,-114,-528,-129,-506,-146,-502],[-140,-518,-138,-534,-114,-528],[-141,-544,-106,-550,-114,-528,-138,-534],[-148,-568,-108,-568,-106,-550,-141,-544],[-120,-584,-108,-568,-148,-568,-159,-585],[-326,-468,-349,-476,-340,-483],[-290,-492,-288,-517,-271,-521,-275,-485],[-275,-485,-271,-521,-254,-516,-260,-483],[-260,-483,-254,-516,-241,-508,-247,-488],[-241,-508,-237,-497,-247,-488],[-297,-508,-288,-517,-290,-492,-297,-499]]],["#d3359d",[[0,-924,0,-946,35,-940,63,-924],[0,-848,0,-872,18,-872,34,-848],[62,-902,34,-914,63,-924,82,-908],[90,-884,62,-902,82,-908,98,-892],[90,-884,98,-892,104,-874],[74,-846,84,-862,107,-854,109,-844],[74,-846,34,-848,51,-870,84,-862],[18,-872,51,-870,34,-848],[0,-920,0,-924,63,-924,34,-914],[109,-844,107,-854,123,-844],[104,-874,98,-892,128,-850],[-35,-940,0,-946,0,-924,-63,-924],[-18,-872,0,-872,0,-848,-34,-848],[-63,-924,-34,-914,-62,-902,-82,-908],[-82,-908,-62,-902,-90,-884,-98,-892],[-90,-884,-104,-874,-98,-892],[-107,-854,-84,-862,-74,-846,-109,-844],[-51,-870,-34,-848,-74,-846,-84,-862],[-18,-872,-34,-848,-51,-870],[-63,-924,0,-924,0,-920,-34,-914],[-109,-844,-123,-844,-107,-854],[-104,-874,-128,-850,-98,-892]]],["#77c9d8",[[200,-586,159,-585,179,-602,198,-612],[219,-572,200,-586,198,-612,235,-614],[234,-580,219,-572,235,-614],[257,-580,234,-580,235,-614,278,-610],[279,-574,257,-580,278,-610,314,-602],[299,-560,279,-574,314,-602,338,-590],[317,-518,350,-540,345,-528,332,-518],[299,-560,338,-590,350,-572,305,-542],[305,-542,350,-572,356,-554,305,-528],[350,-540,317,-518,305,-528,356,-554],[356,-554,355,-538,350,-540],[145,-540,138,-534,141,-544,148,-568],[148,-568,151,-540,145,-540],[148,-568,159,-585,200,-586,201,-560],[181,-522,196,-550,196,-534,189,-526],[164,-524,158,-530,151,-540,181,-522],[196,-550,181,-522,148,-568,201,-560],[148,-568,181,-522,151,-540],[219,-572,201,-560,200,-586],[-179,-602,-159,-585,-200,-586,-198,-612],[-198,-612,-200,-586,-219,-572,-235,-614],[-219,-572,-234,-580,-235,-614],[-235,-614,-234,-580,-257,-580,-278,-610],[-278,-610,-257,-580,-279,-574,-314,-602],[-314,-602,-279,-574,-299,-560,-338,-590],[-345,-528,-350,-540,-317,-518,-332,-518],[-350,-572,-338,-590,-299,-560,-305,-542],[-356,-554,-350,-572,-305,-542,-305,-528],[-305,-528,-317,-518,-350,-540,-356,-554],[-355,-538,-356,-554,-350,-540],[-141,-544,-138,-534,-145,-540,-148,-568],[-151,-540,-148,-568,-145,-540],[-200,-586,-159,-585,-148,-568,-201,-560],[-196,-534,-196,-550,-181,-522,-189,-526],[-151,-540,-158,-530,-164,-524,-181,-522],[-148,-568,-181,-522,-196,-550,-201,-560],[-181,-522,-148,-568,-151,-540],[-201,-560,-219,-572,-200,-586]],1]]},glasses:{file:"92198p32.dat",eyes:{x:2.64,y:-5.28,w:3.06,h:1.92},inks:[["#1b2a34",[[418,-409,406,-403,335,-389,419,-422],[206,-420,231,-388,206,-391],[419,-422,425,-412,418,-409],[-428,-508,-417,-482,-414,-468],[-308,-485,-300,-495,-272,-491,-284,-479],[-188,-393,-206,-391,-206,-420],[270,-545,293,-518,251,-549],[316,-432,419,-422,206,-420],[-426,-412,-419,-422,-418,-409],[168,-447,165,-455,206,-420],[-340,-467,-282,-465,-268,-454,-317,-432],[-206,-391,-231,-388,-206,-420],[103,-519,111,-519,116,-515,99,-511],[192,-494,194,-513,204,-479],[419,-422,335,-389,231,-388,206,-420],[419,-422,436,-421,425,-412],[-419,-422,-428,-508,-414,-468],[-423,-527,-413,-519,-417,-482,-428,-508],[-423,-527,-416,-528,-413,-519],[-405,-454,-391,-444,-419,-422],[-414,-468,-405,-454,-419,-422],[-206,-420,-202,-532,-195,-513,-193,-494],[-184,-485,-176,-486,-154,-478,-165,-454],[-193,-494,-184,-485,-165,-454,-206,-420],[-151,-504,-154,-478,-176,-486,-160,-503],[-206,-420,-238,-465,-240,-480,-202,-532],[-223,-543,-202,-532,-240,-480,-254,-491],[-293,-518,-251,-549,-254,-491],[-254,-491,-272,-491,-300,-495,-293,-518],[-246,-550,-223,-543,-254,-491,-251,-549],[-327,-493,-320,-487,-340,-467,-342,-481],[-320,-487,-308,-485,-284,-479,-340,-467],[-443,-426,-438,-486,-428,-508,-419,-422],[-419,-422,-437,-421,-443,-426],[206,-420,206,-391,188,-393],[127,-414,206,-420,188,-393,154,-398],[-101,-505,-131,-482,-116,-515],[-101,-505,-116,-515,-111,-519,-100,-511],[-111,-519,-103,-519,-100,-511],[-188,-393,-206,-420,-127,-414,-154,-398],[419,-422,428,-507,438,-486],[436,-421,419,-422,438,-486,443,-426],[270,-545,288,-533,293,-518],[326,-493,335,-502,346,-505,342,-481],[419,-422,390,-444,405,-454],[419,-422,405,-454,414,-468],[417,-482,412,-519,423,-527,428,-507],[428,-507,419,-422,414,-468],[417,-482,428,-507,414,-468],[412,-519,416,-528,423,-527],[204,-479,202,-532,216,-491],[222,-543,234,-491,216,-491,202,-532],[234,-491,293,-518,300,-495,247,-480],[308,-485,247,-465,247,-480,300,-495],[293,-518,234,-491,222,-543,251,-549],[339,-467,319,-487,326,-493,342,-481],[247,-465,308,-485,316,-432],[319,-487,339,-467,316,-432,308,-485],[216,-454,234,-454,206,-420],[247,-465,316,-432,206,-420,234,-454],[206,-420,205,-464,216,-454],[359,-435,390,-444,419,-422],[316,-432,359,-435,419,-422],[-426,-412,-437,-421,-419,-422],[206,-420,127,-414,168,-447],[168,-447,127,-414,112,-446,149,-458],[101,-505,130,-482,149,-458,112,-446],[-327,-493,-342,-481,-347,-505,-336,-502],[-251,-549,-293,-518,-288,-533,-270,-545],[-419,-422,-391,-444,-388,-443],[-419,-422,-388,-443,-359,-435],[-250,-454,-238,-465,-206,-420],[-206,-420,-419,-422,-317,-432],[-419,-422,-359,-435,-317,-432],[-340,-467,-284,-479,-282,-465],[-250,-454,-206,-420,-317,-432,-268,-454],[130,-482,101,-505,99,-511,116,-515],[184,-485,165,-455,154,-478,176,-486],[206,-420,165,-455,204,-465,205,-464],[176,-486,154,-478,151,-504,160,-503],[204,-465,165,-455,184,-485],[202,-532,204,-479,194,-513],[204,-465,184,-485,192,-494,204,-479],[-131,-482,-101,-505,-112,-446],[-133,-477,-112,-446,-125,-416,-149,-458],[-206,-420,-165,-454,-168,-447],[-206,-420,-168,-447,-127,-414],[-125,-416,-127,-414,-168,-447,-149,-458],[-133,-477,-131,-482,-112,-446],[-206,-420,-231,-388,-239,-387],[-419,-422,-206,-420,-239,-387,-335,-389],[-418,-409,-419,-422,-335,-389,-406,-403]]],["#069d9f",[[-280,-587,-270,-545,-288,-533,-308,-574],[-200,-580,-187,-574,-168,-554,-202,-532],[-168,-554,-156,-530,-202,-532],[-156,-530,-151,-504,-160,-503],[-176,-486,-184,-485,-193,-494],[-176,-486,-193,-494,-195,-513,-160,-503],[-160,-503,-195,-513,-202,-532,-156,-530],[251,-549,205,-583,214,-586],[214,-586,246,-591,251,-549],[246,-591,279,-587,270,-545,251,-549],[279,-587,307,-574,270,-545],[270,-545,307,-574,328,-555,288,-533],[340,-531,346,-505,335,-502],[326,-493,293,-518,340,-531,335,-502],[328,-555,340,-531,293,-518,288,-533],[202,-532,200,-581,222,-543],[251,-549,222,-543,200,-581,205,-583],[293,-518,326,-493,300,-495],[308,-485,300,-495,326,-493,319,-487],[-336,-502,-347,-505,-341,-531],[-329,-555,-308,-574,-288,-533],[-247,-591,-251,-549,-270,-545,-280,-587],[-247,-591,-214,-586,-205,-582,-251,-549],[-329,-555,-288,-533,-293,-518,-341,-531],[-327,-493,-336,-502,-341,-531,-293,-518],[-200,-580,-202,-532,-223,-543],[-246,-550,-251,-549,-205,-582],[-246,-550,-205,-582,-200,-580,-223,-543],[-327,-493,-293,-518,-300,-495],[-327,-493,-300,-495,-308,-485,-320,-487],[167,-554,187,-574,200,-581,202,-532],[160,-503,155,-530,202,-532,194,-513],[194,-513,192,-494,160,-503],[184,-485,176,-486,160,-503,192,-494],[160,-503,151,-504,155,-530],[155,-530,167,-554,202,-532]],1],["#f4f4f4",[[158,-803,80,-824,112,-842,140,-826],[-23,-899,0,-899,-38,-875,-38,-880],[-268,-454,-254,-491,-240,-480,-250,-454],[205,-464,204,-465,204,-479],[63,-862,0,-837,0,-899,20,-899],[73,-864,63,-862,20,-899,60,-887],[116,-855,73,-864,60,-887,105,-867],[156,-811,158,-803,140,-826],[80,-824,0,-837,63,-862,66,-859],[66,-859,112,-842,80,-824],[205,-464,204,-479,216,-491,216,-454],[216,-454,216,-491,234,-491,234,-454],[234,-491,247,-480,247,-465,234,-454],[0,-899,0,-837,-72,-839,-38,-875],[-72,-839,-148,-834,-142,-842],[-86,-868,-72,-839,-142,-842,-116,-859],[-86,-868,-38,-875,-72,-839],[-73,-889,-23,-899,-38,-880],[-81,-885,-73,-889,-38,-880,-76,-883],[-238,-465,-250,-454,-240,-480],[-268,-454,-282,-465,-284,-479,-272,-491],[-272,-491,-254,-491,-268,-454],[200,-586,205,-583,200,-581],[359,-435,339,-467,342,-481,390,-444],[175,-611,198,-619,200,-586],[130,-482,165,-455,149,-458],[-365,-612,-332,-623,-280,-587,-308,-574],[-200,-580,-205,-582,-200,-586],[-317,-432,-359,-435,-388,-443,-340,-467],[155,-530,151,-504,116,-515],[-176,-611,-153,-600,-134,-585,-200,-586],[-133,-477,-149,-458,-168,-447,-165,-454],[205,-583,200,-586,198,-619,214,-586],[246,-591,214,-586,198,-619,228,-624],[406,-568,328,-555,364,-612,389,-592],[328,-555,406,-568,416,-541,340,-531],[416,-528,412,-519,340,-531,416,-541],[340,-531,412,-519,417,-482,346,-505],[414,-468,342,-481,346,-505,417,-482],[331,-623,307,-574,279,-587],[331,-623,364,-612,328,-555,307,-574],[414,-468,405,-454,390,-444,342,-481],[331,-623,279,-587,246,-591,228,-624],[-131,-482,-165,-454,-154,-478],[-131,-482,-154,-478,-151,-504],[-156,-530,-112,-541,-111,-519,-116,-515],[-131,-482,-151,-504,-156,-530,-116,-515],[-168,-554,-120,-564,-112,-541,-156,-530],[-120,-564,-168,-554,-187,-574,-134,-585],[-134,-585,-187,-574,-200,-580,-200,-586],[359,-435,316,-432,339,-467],[133,-585,152,-600,175,-611,200,-586],[165,-455,168,-447,149,-458],[-342,-481,-391,-444,-405,-454],[-405,-454,-414,-468,-342,-481],[-347,-505,-342,-481,-414,-468,-417,-482],[-341,-531,-413,-519,-416,-528,-416,-541],[-341,-531,-347,-505,-417,-482,-413,-519],[-416,-541,-406,-568,-341,-531],[-341,-531,-406,-568,-390,-592,-329,-555],[-308,-574,-329,-555,-390,-592,-365,-612],[-247,-591,-280,-587,-332,-623,-229,-624],[-200,-586,-214,-586,-229,-624,-200,-619],[-247,-591,-229,-624,-214,-586],[-200,-619,-198,-619,-200,-586],[-200,-586,-205,-582,-214,-586],[-340,-467,-388,-443,-391,-444,-342,-481],[165,-455,130,-482,154,-478],[116,-515,151,-504,154,-478,130,-482],[155,-530,116,-515,111,-519,112,-541],[167,-554,155,-530,112,-541,120,-564],[133,-585,200,-586,200,-581,187,-574],[120,-564,133,-585,187,-574,167,-554],[-200,-586,-198,-619,-176,-611],[-165,-454,-131,-482,-133,-477]]],["#671f81",[[76,-377,109,-387,134,-373,95,-359],[0,-404,13,-388,0,-388],[-41,-520,-41,-437,-71,-457,-68,-499],[-71,-528,-82,-565,-61,-583,-47,-546],[0,-388,-13,-388,0,-404],[541,-421,486,-485,470,-532,516,-504],[318,-683,287,-659,216,-653,235,-680],[-439,-349,-477,-365,-462,-395,-439,-378],[76,-610,114,-643,137,-625,101,-597],[41,-520,68,-499,71,-457,41,-437],[417,-372,416,-342,380,-332,396,-362],[13,-388,0,-404,56,-400,35,-389],[56,-400,89,-406,109,-387,76,-377],[95,-359,134,-373,161,-362,176,-331],[176,-331,189,-355,206,-353,205,-326],[161,-362,189,-355,176,-331],[0,-404,86,-411,89,-406,56,-400],[0,-414,0,-404,-26,-421],[0,-404,-86,-411,-76,-430,-26,-421],[-26,-421,-76,-430,-71,-457,-41,-437],[-68,-499,-71,-528,-47,-546,-41,-520],[-82,-565,-94,-584,-61,-583],[471,-611,428,-600,414,-655,449,-637],[485,-573,445,-573,428,-600,471,-611],[516,-504,455,-556,445,-573,485,-573],[-56,-400,0,-404,-13,-388,-35,-389],[-86,-411,-56,-400,-77,-377,-89,-406],[-86,-411,0,-404,-56,-400],[-96,-359,-110,-387,-89,-406,-77,-377],[-135,-373,-176,-331,-162,-362],[-162,-362,-176,-331,-205,-326,-189,-355],[-205,-326,-206,-353,-189,-355],[-176,-331,-135,-373,-110,-387,-96,-359],[318,-683,344,-679,380,-671,353,-651],[353,-651,380,-671,414,-655,391,-636],[414,-655,428,-600,416,-617],[414,-655,416,-617,391,-636],[540,-414,486,-437,486,-485,541,-421],[470,-532,455,-556,516,-504],[416,-342,417,-372,438,-378,439,-349],[462,-395,476,-365,439,-349,438,-378],[537,-403,490,-367,479,-418],[479,-418,490,-367,476,-365,462,-395],[486,-437,540,-414,537,-403,479,-418],[-414,-656,-428,-601,-472,-611,-449,-637],[-486,-573,-472,-611,-428,-601,-446,-573],[-456,-555,-517,-503,-513,-523],[-446,-573,-456,-555,-513,-523,-486,-573],[318,-683,353,-651,324,-658],[324,-658,287,-659,318,-683],[195,-648,194,-672,235,-680,216,-653],[230,-322,205,-326,206,-353,233,-350],[233,-350,261,-350,283,-323,230,-322],[-318,-683,-353,-651,-345,-679],[-345,-679,-353,-651,-391,-636,-381,-671],[-416,-617,-414,-656,-381,-671,-391,-636],[-416,-617,-428,-601,-414,-656],[-517,-503,-456,-555,-471,-532],[-517,-503,-471,-532,-487,-485],[-487,-485,-487,-437,-540,-414,-517,-503],[-487,-437,-479,-418,-540,-414],[-416,-342,-439,-349,-439,-378,-417,-371],[-477,-365,-490,-367,-479,-418,-462,-395],[-490,-367,-538,-403,-540,-414,-479,-418],[161,-665,194,-672,195,-648,177,-643],[61,-583,76,-610,101,-597,93,-584],[114,-643,161,-665,177,-643,137,-625],[0,-414,25,-421,86,-411,0,-404],[47,-546,71,-528,68,-499,41,-520],[86,-411,25,-421,41,-437,76,-430],[71,-457,76,-430,41,-437],[261,-350,313,-351,330,-325,283,-323],[396,-362,380,-332,330,-325,313,-351],[-195,-648,-217,-653,-235,-680,-194,-672],[-217,-653,-287,-659,-235,-680],[-324,-658,-318,-683,-235,-680,-287,-659],[-353,-651,-318,-683,-324,-658],[-206,-353,-205,-326,-230,-322,-233,-350],[-233,-350,-230,-322,-283,-323,-261,-350],[71,-528,47,-546,71,-534],[52,-567,81,-565,71,-534,47,-546],[93,-584,81,-565,52,-567,61,-583],[-195,-648,-194,-672,-162,-665,-177,-643],[-177,-643,-162,-665,-115,-643,-138,-625],[-76,-610,-102,-597,-138,-625,-115,-643],[-102,-597,-76,-610,-61,-583,-94,-584],[-330,-325,-314,-351,-261,-350,-283,-323],[-417,-371,-397,-362,-380,-332,-416,-342],[-330,-325,-380,-332,-397,-362,-314,-351]]],["#5f3109",[[183,-800,188,-750,182,-762],[196,-794,200,-793,215,-784,211,-776],[107,-278,176,-331,179,-262,134,-269],[-167,-785,-168,-781,-183,-800,-176,-797],[-85,-291,-90,-283,-107,-278,-85,-303],[-107,-278,-176,-331,-86,-345,-85,-303],[182,-815,192,-799,183,-800],[-194,-792,-183,-800,-193,-792],[387,-289,380,-332,416,-342,414,-302],[-131,-887,-116,-859,-142,-842,-161,-863],[-185,-787,-193,-792,-183,-800],[134,-782,83,-796,183,-800],[183,-800,47,-803,158,-803],[158,-803,47,-803,80,-824],[80,-824,47,-803,0,-809,0,-837],[140,-826,164,-847,182,-815,156,-811],[156,-811,182,-815,183,-800,158,-803],[116,-855,105,-867,108,-897,139,-874],[139,-874,164,-847,116,-855],[0,-899,0,-924,21,-924,20,-899],[21,-924,69,-913,60,-887,20,-899],[69,-913,108,-897,105,-867,60,-887],[63,-862,73,-864,66,-859],[116,-855,112,-842,66,-859,73,-864],[112,-842,116,-855,164,-847,140,-826],[182,-762,159,-772,183,-800],[173,-744,170,-748,182,-762,188,-750],[183,-800,192,-799,196,-794],[211,-776,183,-800,196,-794],[202,-798,214,-796,215,-784,200,-793],[-178,-845,-183,-800,-196,-828],[-183,-800,-198,-798,-206,-807],[-183,-800,-206,-807,-214,-826,-196,-828],[-196,-828,-214,-826,-214,-841,-206,-843],[107,-278,85,-304,176,-331],[95,-359,176,-331,85,-304,86,-345],[86,-345,89,-354,95,-359],[176,-331,205,-326,205,-261,179,-262],[-183,-800,-162,-801,-176,-797],[-107,-278,-134,-269,-180,-262,-176,-331],[-205,-261,-205,-326,-176,-331,-180,-262],[-176,-331,-96,-359,-90,-354,-86,-345],[202,-798,206,-806,214,-809,214,-796],[414,-302,416,-342,442,-312],[470,-327,442,-312,416,-342,439,-349],[476,-365,490,-367,486,-343],[439,-349,476,-365,486,-343,470,-327],[188,-750,183,-800,211,-776,205,-762],[205,-762,194,-752,188,-750],[228,-261,205,-261,205,-326,230,-322],[283,-323,323,-272,282,-266],[283,-323,282,-266,228,-261,230,-322],[-194,-792,-198,-798,-183,-800],[-439,-349,-416,-342,-414,-302,-443,-312],[-443,-312,-470,-327,-439,-349],[-486,-343,-477,-365,-439,-349,-470,-327],[-486,-343,-490,-367,-477,-365],[323,-272,283,-323,330,-325],[323,-272,330,-325,380,-332,387,-289],[-183,-800,-178,-845,-148,-834,-162,-801],[-58,-921,-73,-889,-81,-885,-98,-908],[-33,-924,0,-924,0,-899,-23,-899],[-98,-908,-81,-885,-86,-868,-131,-887],[-161,-863,-142,-842,-148,-834,-178,-845],[-33,-924,-23,-899,-73,-889,-58,-921],[0,-837,0,-809,-20,-812],[0,-837,-20,-812,-72,-813,-72,-839],[-148,-834,-72,-839,-72,-813,-127,-811],[-131,-887,-86,-868,-116,-859],[-81,-885,-76,-883,-86,-868],[-148,-834,-127,-811,-162,-801],[-38,-880,-38,-875,-86,-868,-76,-883],[-205,-326,-205,-261,-228,-261,-230,-322],[-283,-323,-230,-322,-228,-261,-283,-266],[-283,-266,-323,-272,-283,-323],[183,-800,159,-772,134,-782],[83,-796,47,-803,183,-800],[107,-278,90,-283,85,-291,85,-304],[-168,-781,-174,-781,-185,-787,-183,-800],[-283,-323,-323,-272,-330,-325],[-416,-342,-380,-332,-388,-289,-414,-302],[-323,-272,-388,-289,-380,-332,-330,-325]]]]},shadow:{file:"92198p06.dat",eyes:{x:2.3,y:-5.44,w:2.7,h:1.4},inks:[["#1b2a34",[[28,-872,0,-876,0,-884,28,-880],[28,-872,28,-880,61,-872,60,-864],[84,-856,60,-864,61,-872,84,-864],[115,-840,84,-856,84,-864,125,-844],[123,-824,115,-840,125,-844,132,-824],[142,-828,132,-824,125,-844,147,-834],[143,-842,147,-834,125,-844,135,-846],[116,-825,112,-833,115,-840,123,-824],[187,-575,200,-586,202,-534,181,-558],[182,-545,181,-558,202,-534,191,-532],[176,-535,182,-545,191,-532,184,-522],[163,-535,176,-535,184,-522,144,-510],[144,-510,184,-522,186,-511,149,-474],[149,-474,186,-511,192,-502,181,-458],[181,-458,192,-502,203,-499,205,-450],[228,-449,205,-450,203,-499,220,-499],[265,-450,228,-449,220,-499,233,-509],[316,-457,265,-450,233,-509,232,-522],[366,-454,316,-457,232,-522,308,-491],[232,-522,215,-533,200,-586,310,-496],[215,-533,202,-534,200,-586],[329,-491,387,-447,366,-454,316,-489],[366,-454,308,-491,316,-489],[308,-491,232,-522,310,-496],[310,-496,200,-586,319,-499],[319,-499,200,-586,285,-534],[319,-499,285,-534,295,-531,328,-514],[328,-514,295,-531,310,-534,332,-534],[332,-534,310,-534,319,-548,332,-547],[332,-547,319,-548,326,-551],[281,-543,285,-534,200,-586,229,-589],[281,-562,281,-543,229,-589,252,-584],[281,-562,252,-584,270,-576],[377,-469,386,-459,387,-447,329,-491],[377,-469,329,-491,373,-476],[373,-476,329,-491,350,-502,380,-480],[391,-502,380,-480,350,-502,361,-519],[396,-507,391,-502,361,-519,365,-547],[396,-507,365,-547,371,-549,390,-542],[396,-507,390,-542,406,-527,408,-501],[408,-501,406,-527,417,-509,416,-491],[380,-480,391,-502,396,-497,396,-470],[396,-470,396,-497,405,-487,410,-471],[407,-458,396,-470,410,-471],[154,-539,163,-535,144,-510,137,-526],[154,-539,137,-526,135,-542,139,-553],[154,-539,139,-553,145,-554,152,-549],[149,-474,141,-506,144,-510],[141,-506,149,-474,119,-500,119,-530],[119,-530,119,-500,99,-532,109,-556],[109,-556,99,-532,93,-562,108,-574],[108,-574,93,-562,93,-575,101,-580],[82,-411,83,-424,88,-427,122,-414],[88,-397,82,-411,122,-414,100,-386],[144,-374,100,-386,122,-414,167,-402],[206,-365,144,-374,167,-402,206,-395],[206,-365,206,-395,229,-392,251,-363],[251,-363,229,-392,270,-389,308,-365],[308,-365,270,-389,312,-390,339,-369],[339,-369,312,-390,343,-395,372,-385],[372,-385,343,-395,383,-409,394,-401],[394,-401,383,-409,406,-418],[0,-884,0,-876,-28,-872,-28,-880],[-61,-872,-28,-880,-28,-872,-60,-864],[-61,-872,-60,-864,-84,-856,-84,-864],[-84,-864,-84,-856,-115,-840,-125,-844],[-125,-844,-115,-840,-123,-824,-132,-824],[-125,-844,-132,-824,-142,-828,-147,-834],[-125,-844,-147,-834,-143,-842,-135,-846],[-115,-840,-112,-833,-116,-825,-123,-824],[-261,-496,-205,-450,-228,-449,-265,-450],[-238,-525,-251,-529,-200,-586],[-387,-447,-329,-491,-366,-454],[-319,-499,-285,-534,-200,-586],[-295,-531,-285,-534,-319,-499,-328,-514],[-310,-534,-295,-531,-328,-514,-332,-534],[-319,-548,-310,-534,-332,-534,-332,-547],[-332,-547,-326,-551,-319,-548],[-200,-586,-285,-534,-281,-543,-229,-589],[-229,-589,-281,-543,-281,-562,-252,-584],[-281,-562,-270,-576,-252,-584],[-387,-447,-386,-459,-377,-469,-329,-491],[-329,-491,-377,-469,-373,-476,-350,-502],[-350,-502,-373,-476,-380,-480,-391,-502],[-350,-502,-391,-502,-361,-519],[-361,-519,-391,-502,-396,-507,-365,-547],[-371,-549,-365,-547,-396,-507,-390,-542],[-406,-527,-390,-542,-396,-507,-408,-501],[-417,-509,-406,-527,-408,-501,-416,-491],[-380,-480,-396,-497,-391,-502],[-396,-497,-380,-480,-396,-470,-405,-487],[-410,-471,-405,-487,-396,-470,-407,-458],[-144,-510,-163,-535,-154,-539,-137,-526],[-135,-542,-137,-526,-154,-539,-139,-553],[-145,-554,-139,-553,-154,-539,-152,-549],[-149,-474,-144,-510,-141,-506],[-119,-500,-149,-474,-141,-506,-119,-530],[-99,-532,-119,-500,-119,-530,-109,-556],[-93,-562,-99,-532,-109,-556,-108,-574],[-93,-575,-93,-562,-108,-574,-101,-580],[-88,-427,-83,-424,-82,-411,-122,-414],[-122,-414,-82,-411,-88,-397,-100,-386],[-122,-414,-100,-386,-144,-374,-167,-402],[-167,-402,-144,-374,-206,-365,-206,-395],[-229,-392,-206,-395,-206,-365,-251,-363],[-270,-389,-229,-392,-251,-363,-308,-365],[-312,-390,-270,-389,-308,-365,-339,-369],[-343,-395,-312,-390,-339,-369,-372,-385],[-383,-409,-343,-395,-372,-385,-394,-401],[-394,-401,-406,-418,-383,-409],[-276,-503,-261,-496,-265,-450,-308,-491],[-308,-491,-265,-450,-316,-457,-316,-489],[-329,-491,-316,-489,-316,-457,-366,-454],[-276,-503,-308,-491,-310,-496,-282,-516],[-282,-516,-310,-496,-319,-499,-272,-526],[-319,-499,-200,-586,-272,-526],[-272,-526,-200,-586,-251,-529],[-205,-450,-261,-496,-247,-493],[-205,-450,-247,-493,-235,-497],[-205,-450,-235,-497,-225,-506],[-200,-586,-205,-450,-225,-506,-228,-518],[-228,-518,-238,-525,-200,-586],[-176,-535,-181,-458,-205,-450,-182,-545],[-182,-545,-205,-450,-200,-586,-187,-575],[-182,-545,-187,-575,-181,-558],[-181,-458,-176,-535,-163,-535,-149,-474],[-149,-474,-163,-535,-144,-510]]],["#b40000",[[116,-825,97,-831,112,-833],[115,-840,112,-833,97,-831,84,-856],[84,-856,97,-831,64,-830,60,-864],[60,-864,64,-830,36,-829,16,-833],[28,-872,60,-864,16,-833,7,-842],[0,-876,28,-872,7,-842,0,-844],[28,-880,0,-884,0,-915,30,-914],[28,-880,30,-914,62,-903,61,-872],[61,-872,62,-903,90,-888,84,-864],[84,-864,90,-888,114,-869,125,-844],[125,-844,114,-869,135,-846],[-116,-825,-112,-833,-97,-831],[-97,-831,-112,-833,-115,-840,-84,-856],[-64,-830,-97,-831,-84,-856,-60,-864],[-36,-829,-64,-830,-60,-864,-16,-833],[-16,-833,-60,-864,-28,-872,-7,-842],[-7,-842,-28,-872,0,-876,0,-844],[0,-915,0,-884,-28,-880,-30,-914],[-62,-903,-30,-914,-28,-880,-61,-872],[-90,-888,-62,-903,-61,-872,-84,-864],[-114,-869,-90,-888,-84,-864,-125,-844],[-125,-844,-135,-846,-114,-869]]],["#97cbd9",[[292,-414,252,-412,206,-420,322,-421],[387,-447,322,-421,206,-420,366,-454],[316,-457,366,-454,206,-420,265,-450],[206,-420,228,-449,265,-450],[206,-420,205,-450,228,-449],[206,-420,181,-458,205,-450],[206,-420,95,-510,149,-474],[206,-420,149,-474,181,-458],[206,-420,162,-438,125,-464,102,-490],[206,-420,102,-490,95,-510],[-206,-420,-252,-412,-292,-414,-322,-421],[-206,-420,-322,-421,-387,-447,-366,-454],[-206,-420,-366,-454,-316,-457,-265,-450],[-206,-420,-265,-450,-228,-449],[-206,-420,-228,-449,-205,-450],[-206,-420,-205,-450,-181,-458],[-206,-420,-149,-474,-95,-510],[-206,-420,-181,-458,-149,-474],[-125,-464,-162,-438,-206,-420,-102,-490],[-206,-420,-95,-510,-102,-490]]],["#97cbd9",[[149,-474,95,-510,119,-500],[119,-500,95,-510,99,-532],[145,-554,139,-553,145,-570,157,-585],[152,-549,145,-554,157,-585,181,-558],[181,-558,157,-585,187,-575],[187,-575,157,-585,200,-586],[200,-586,157,-585,171,-600,198,-614],[200,-586,198,-614,229,-614,229,-589],[229,-589,229,-614,257,-607,252,-584],[252,-584,257,-607,289,-596,270,-576],[270,-576,289,-596,315,-582,281,-562],[281,-562,315,-582,330,-562,326,-551],[281,-562,326,-551,319,-548,281,-543],[281,-543,319,-548,310,-534,285,-534],[295,-531,285,-534,310,-534],[152,-549,181,-558,182,-545,154,-539],[163,-535,154,-539,182,-545,176,-535],[-149,-474,-119,-500,-95,-510],[-119,-500,-99,-532,-95,-510],[-145,-570,-139,-553,-145,-554,-157,-585],[-157,-585,-145,-554,-152,-549,-181,-558],[-181,-558,-187,-575,-157,-585],[-187,-575,-200,-586,-157,-585],[-171,-600,-157,-585,-200,-586,-198,-614],[-229,-614,-198,-614,-200,-586,-229,-589],[-257,-607,-229,-614,-229,-589,-252,-584],[-289,-596,-257,-607,-252,-584,-270,-576],[-315,-582,-289,-596,-270,-576,-281,-562],[-330,-562,-315,-582,-281,-562,-326,-551],[-319,-548,-326,-551,-281,-562,-281,-543],[-310,-534,-319,-548,-281,-543,-285,-534],[-295,-531,-310,-534,-285,-534],[-182,-545,-181,-558,-152,-549,-154,-539],[-182,-545,-154,-539,-163,-535,-176,-535]],1],["#f4f4f4",[[108,-574,101,-580,109,-584,145,-570],[145,-570,109,-584,157,-585],[157,-585,109,-584,135,-601,164,-612],[157,-585,164,-612,171,-600],[171,-600,164,-612,198,-614],[330,-562,315,-582,341,-569,365,-547],[330,-562,365,-547,332,-547,326,-551],[332,-534,332,-547,365,-547,361,-519],[328,-514,332,-534,361,-519,350,-502],[319,-499,328,-514,350,-502,329,-491],[310,-496,319,-499,329,-491,316,-489],[316,-489,308,-491,310,-496],[109,-556,108,-574,145,-570,139,-553],[109,-556,139,-553,135,-542,119,-530],[137,-526,119,-530,135,-542],[141,-506,119,-530,137,-526,144,-510],[232,-522,233,-509,220,-499,215,-533],[215,-533,220,-499,203,-499,202,-534],[191,-532,202,-534,203,-499,192,-502],[191,-532,192,-502,186,-511,184,-522],[-109,-584,-101,-580,-108,-574,-145,-570],[-145,-570,-157,-585,-109,-584],[-135,-601,-109,-584,-157,-585,-164,-612],[-157,-585,-171,-600,-164,-612],[-171,-600,-198,-614,-164,-612],[-341,-569,-315,-582,-330,-562,-365,-547],[-332,-547,-365,-547,-330,-562,-326,-551],[-365,-547,-332,-547,-332,-534,-361,-519],[-361,-519,-332,-534,-328,-514,-350,-502],[-350,-502,-328,-514,-319,-499,-329,-491],[-329,-491,-319,-499,-310,-496,-316,-489],[-316,-489,-310,-496,-308,-491],[-145,-570,-108,-574,-109,-556,-139,-553],[-135,-542,-139,-553,-109,-556,-119,-530],[-137,-526,-135,-542,-119,-530],[-137,-526,-119,-530,-141,-506,-144,-510],[-276,-503,-282,-516,-272,-526,-251,-529],[-261,-496,-276,-503,-251,-529,-238,-525],[-261,-496,-238,-525,-228,-518,-247,-493],[-235,-497,-247,-493,-228,-518,-225,-506]]]]},smirk:{file:"92198p25.dat",eyes:{x:2.41,y:-5.42,w:2.58,h:1.66},inks:[["#1b2a34",[[206,-420,284,-394,254,-395,222,-400],[206,-404,206,-420,222,-400],[-175,-492,-166,-491,-146,-470,-206,-420],[-309,-461,-261,-469,-249,-463,-341,-421],[-157,-417,-206,-420,-148,-465,-153,-418],[-94,-308,-72,-336,-66,-326,-87,-301],[-206,-420,-157,-417,-180,-405,-206,-398],[-372,-302,-379,-379,-308,-360,-346,-288],[-323,-411,-341,-421,-206,-420,-304,-403],[115,-475,109,-490,107,-501,125,-460],[140,-304,155,-356,178,-358,153,-288],[352,-359,367,-363,399,-293,378,-282],[450,-343,438,-324,417,-381,425,-383],[-31,-841,-21,-810,-49,-803,-57,-836],[-122,-772,-127,-753,-136,-753,-147,-756],[-358,-527,-359,-516,-393,-526,-374,-556],[-324,-510,-319,-517,-311,-505,-324,-502],[-103,-521,-92,-517,-90,-513,-114,-517],[-202,-544,-222,-482,-228,-492,-214,-549],[22,-849,49,-817,13,-815,0,-846],[-61,-299,-76,-289,-87,-301,-61,-312],[-217,-261,-234,-355,-206,-357,-205,-261],[-206,-398,-225,-396,-206,-420],[341,-497,337,-485,322,-496,342,-507],[391,-560,374,-539,364,-556,385,-568],[172,-495,182,-490,155,-476,149,-494],[251,-488,243,-499,292,-503,295,-496],[206,-420,209,-474,220,-466],[259,-354,255,-258,205,-262,206,-356],[206,-420,367,-422,344,-408,313,-397],[313,-397,344,-408,326,-401],[284,-394,206,-420,313,-397],[-185,-508,-206,-420,-202,-544,-187,-527],[-202,-544,-193,-537,-187,-527],[-137,-489,-146,-470,-162,-492,-152,-499],[-134,-510,-135,-499,-143,-512,-135,-517],[-135,-499,-137,-489,-152,-499,-143,-512],[-185,-508,-182,-499,-206,-420],[-182,-499,-175,-492,-206,-420],[-146,-470,-166,-491,-162,-492],[-206,-420,-341,-421,-249,-463,-235,-464],[-341,-421,-351,-427,-322,-468,-315,-463],[-390,-445,-362,-431,-382,-435,-387,-438],[-322,-468,-351,-427,-362,-431,-341,-482],[-222,-482,-206,-420,-225,-471],[-225,-471,-206,-420,-235,-464],[-309,-461,-341,-421,-315,-463],[-390,-445,-341,-482,-362,-431],[-267,-480,-261,-469,-309,-461,-290,-491],[-133,-480,-90,-513,-91,-497,-94,-483],[-91,-497,-90,-513,-89,-512],[-100,-470,-133,-480,-94,-483],[-133,-480,-100,-470,-107,-458,-140,-471],[-140,-471,-107,-458,-117,-447,-148,-465],[-148,-465,-117,-447,-128,-436,-153,-418],[-146,-470,-148,-465,-206,-420],[-122,-363,-94,-308,-106,-294,-137,-363],[-137,-363,-106,-294,-120,-282,-132,-276],[-137,-363,-132,-276,-147,-270,-206,-357],[-206,-357,-147,-270,-166,-265,-189,-262],[-205,-261,-206,-357,-189,-262],[-94,-308,-122,-363,-108,-360,-93,-354],[-94,-308,-93,-354,-81,-346,-72,-336],[-319,-277,-346,-288,-308,-360,-286,-356],[-258,-355,-319,-277,-286,-356],[-379,-379,-372,-302,-392,-320,-406,-341],[-379,-379,-406,-341,-410,-355,-391,-380],[-391,-380,-410,-355,-411,-365,-400,-379],[-400,-379,-411,-365,-407,-375],[-206,-420,-225,-396,-263,-395,-278,-397],[-206,-420,-278,-397,-304,-403],[206,-420,174,-418,149,-435,136,-447],[206,-420,136,-447,125,-460,107,-501],[206,-356,205,-262,181,-268,168,-275],[206,-356,168,-275,153,-288,178,-358],[106,-306,140,-304,127,-287,106,-298],[109,-284,127,-287,122,-282,115,-280],[109,-284,106,-298,127,-287],[140,-304,106,-306,114,-325,125,-339],[140,-304,125,-339,139,-350,155,-356],[206,-404,196,-407,206,-420],[174,-418,206,-420,196,-407],[328,-266,259,-354,323,-354,356,-273],[352,-359,378,-282,356,-273,323,-354],[367,-363,417,-381,414,-305,399,-293],[418,-307,414,-305,417,-381,438,-324],[454,-363,425,-383,441,-380,451,-372],[450,-343,425,-383,454,-363],[-49,-803,-132,-801,-127,-806,-106,-819],[-49,-803,-106,-819,-82,-829,-57,-836],[-21,-810,-31,-841,0,-846,0,-813],[-132,-801,-49,-803,-88,-790],[-122,-772,-146,-789,-132,-801,-88,-790],[-168,-782,-168,-787,-160,-793,-151,-789],[-147,-756,-151,-789,-146,-789,-122,-772],[-122,-772,-114,-763,-118,-756,-127,-753],[-168,-782,-151,-789,-147,-756],[-341,-482,-390,-445,-384,-462,-350,-494],[-409,-475,-384,-462,-402,-465,-406,-468],[-384,-462,-409,-475,-409,-486,-403,-505],[-357,-508,-403,-505,-393,-526,-359,-516],[-374,-556,-366,-566,-354,-537,-358,-527],[-366,-566,-359,-572,-341,-561,-354,-537],[-359,-572,-351,-573,-345,-569,-341,-561],[-345,-569,-343,-567,-341,-561],[-350,-494,-384,-462,-403,-505,-357,-508],[-323,-496,-324,-502,-311,-505],[-324,-510,-322,-519,-319,-517],[-90,-513,-133,-480,-129,-485],[-122,-496,-114,-517,-90,-513],[-122,-496,-90,-513,-129,-485],[-282,-492,-264,-490,-267,-480,-290,-491],[-295,-492,-309,-461,-321,-488,-304,-496],[-304,-496,-321,-488,-323,-496,-311,-505],[-275,-500,-254,-498,-264,-490,-282,-492],[-290,-491,-309,-461,-295,-492],[-254,-498,-275,-500,-269,-525,-240,-498],[-240,-498,-269,-525,-264,-535,-254,-543],[-240,-498,-254,-543,-242,-548,-228,-550],[-240,-498,-228,-550,-214,-549,-228,-492],[-222,-482,-202,-544,-206,-420],[13,-815,0,-813,0,-846],[49,-817,22,-849,49,-850,77,-849],[85,-816,77,-849,104,-846,121,-815],[121,-815,104,-846,130,-841,156,-833],[157,-816,156,-833,162,-830,164,-819],[162,-830,166,-825,164,-819],[156,-833,157,-816,121,-815],[85,-816,49,-817,77,-849],[-63,-320,-87,-301,-66,-326],[-87,-301,-63,-320,-61,-312],[-63,-294,-76,-289,-61,-299],[-76,-289,-63,-294,-68,-287,-71,-286],[-234,-355,-217,-261,-249,-263,-258,-355],[-249,-263,-283,-268,-258,-355],[-258,-355,-283,-268,-319,-277],[289,-521,250,-550,261,-548,273,-543],[273,-543,283,-536,289,-521],[322,-496,335,-514,342,-507],[335,-514,340,-518,342,-507],[401,-436,353,-473,356,-475,407,-457],[356,-475,369,-488,406,-461,407,-457],[411,-446,410,-441,408,-438,401,-436],[407,-457,411,-446,401,-436],[423,-470,419,-464,406,-461,424,-481],[406,-461,369,-488,377,-502,422,-494],[377,-502,380,-516,412,-524,422,-494],[422,-494,424,-481,406,-461],[412,-524,380,-516,379,-523],[374,-539,391,-560,412,-524,379,-523],[364,-556,368,-570,378,-572,385,-568],[363,-563,368,-570,364,-556],[155,-476,206,-420,107,-501,150,-481],[107,-501,105,-508,132,-516,141,-494],[105,-508,105,-514,107,-517,120,-522],[120,-522,127,-521,132,-516,105,-508],[202,-522,206,-420,200,-506],[200,-506,206,-420,195,-496],[150,-481,107,-501,141,-494],[149,-494,148,-512,161,-504,172,-495],[206,-420,189,-491,195,-496],[150,-524,161,-504,148,-512],[189,-491,206,-420,155,-476,182,-490],[214,-498,206,-486,202,-522],[228,-502,214,-498,202,-522,211,-536],[228,-502,211,-536,221,-544,234,-548],[243,-499,234,-548,250,-550,289,-521],[292,-503,243,-499,289,-521],[243,-499,228,-502,234,-548],[248,-475,251,-488,295,-496,301,-491],[325,-457,236,-467,248,-475,301,-491],[301,-491,308,-490,325,-457],[318,-493,322,-496,337,-485,325,-457],[318,-493,325,-457,308,-490],[376,-427,335,-461,353,-473,401,-436],[367,-422,325,-457,335,-461,376,-427],[325,-457,367,-422,206,-420,236,-467],[206,-420,220,-466,236,-467],[202,-522,206,-486,206,-420],[206,-486,209,-474,206,-420],[259,-354,328,-266,297,-261,255,-258],[-168,-782,-147,-756,-158,-763,-164,-770]]],["#f4f4f4",[[-328,-593,-297,-574,-308,-562,-341,-579],[-140,-539,-146,-553,-113,-557,-106,-540],[-249,-463,-254,-498,-240,-498,-235,-464],[-321,-488,-322,-468,-341,-482,-323,-496],[279,-594,259,-597,273,-625,294,-623],[132,-516,150,-524,148,-512,141,-494],[214,-498,220,-466,209,-474,206,-486],[337,-485,353,-473,335,-461,325,-457],[200,-586,152,-585,162,-594,176,-604],[176,-604,198,-615,200,-586],[-323,-496,-341,-482,-350,-494,-324,-502],[-324,-502,-350,-494,-357,-508,-324,-510],[-324,-510,-357,-508,-359,-516,-322,-519],[-322,-519,-359,-516,-358,-527,-354,-537],[-354,-537,-341,-561,-320,-534,-322,-519],[-343,-567,-345,-569,-341,-579,-308,-562],[-341,-561,-343,-567,-308,-562,-315,-548],[-320,-534,-341,-561,-315,-548],[-297,-574,-328,-593,-313,-606,-283,-584],[-283,-584,-313,-606,-294,-616,-267,-591],[-267,-591,-294,-616,-272,-622,-249,-596],[-249,-596,-272,-622,-249,-625,-230,-598],[-230,-598,-249,-625,-226,-626,-211,-596],[-211,-596,-226,-626,-204,-624,-197,-622],[-200,-594,-211,-596,-197,-622],[-133,-480,-146,-470,-137,-489,-129,-485],[-137,-489,-135,-499,-122,-496,-129,-485],[-106,-540,-103,-521,-114,-517,-136,-524],[-134,-510,-114,-517,-122,-496,-135,-499],[-140,-539,-106,-540,-136,-524],[-155,-566,-134,-585,-123,-573,-146,-553],[-146,-553,-123,-573,-113,-557],[-180,-586,-134,-585,-167,-576],[-167,-576,-134,-585,-155,-566],[-134,-510,-135,-517,-114,-517],[-135,-517,-136,-524,-114,-517],[-228,-492,-222,-482,-225,-471,-235,-464],[-235,-464,-240,-498,-228,-492],[-254,-498,-249,-463,-261,-469,-264,-490],[-261,-469,-267,-480,-264,-490],[-321,-488,-309,-461,-315,-463,-322,-468],[356,-475,353,-473,337,-485,341,-497],[380,-516,342,-507,340,-518,379,-523],[340,-518,338,-533,374,-539,379,-523],[341,-497,342,-507,369,-488,356,-475],[342,-507,380,-516,377,-502,369,-488],[364,-556,374,-539,338,-533,332,-549],[359,-584,368,-570,363,-563,323,-563],[363,-563,364,-556,332,-549,323,-563],[346,-597,359,-584,323,-563,311,-575],[296,-586,313,-617,331,-608,311,-575],[311,-575,331,-608,346,-597],[294,-623,313,-617,296,-586,279,-594],[230,-624,251,-625,238,-597,218,-593],[251,-625,273,-625,259,-597,238,-597],[218,-593,198,-615,210,-620,230,-624],[218,-593,200,-586,198,-615],[152,-585,200,-586,185,-578],[152,-585,185,-578,172,-567],[161,-555,137,-569,152,-585,172,-567],[153,-540,122,-538,128,-554,161,-555],[128,-554,137,-569,161,-555],[127,-521,120,-522,122,-538,150,-524],[149,-494,150,-481,141,-494,148,-512],[127,-521,150,-524,132,-516],[155,-476,150,-481,149,-494],[122,-538,153,-540,150,-524],[220,-466,214,-498,228,-502,236,-467],[236,-467,228,-502,243,-499,248,-475],[248,-475,243,-499,251,-488],[-200,-594,-197,-622,-184,-618,-167,-610],[-167,-610,-150,-599,-180,-586,-200,-594],[-180,-586,-150,-599,-134,-585]]],["#5f3109",[[332,-549,289,-521,283,-536,323,-563],[200,-586,221,-544,211,-536],[-211,-596,-200,-594,-200,-586,-230,-598],[-167,-576,-193,-537,-202,-544,-180,-586],[-264,-535,-311,-505,-254,-543],[318,-493,295,-496,292,-503,322,-496],[250,-550,200,-586,218,-593,238,-597],[250,-550,238,-597,259,-597,261,-548],[261,-548,259,-597,279,-594,296,-586],[273,-543,296,-586,311,-575,283,-536],[311,-575,323,-563,283,-536],[289,-521,332,-549,338,-533,335,-514],[338,-533,340,-518,335,-514],[335,-514,322,-496,289,-521],[261,-548,296,-586,273,-543],[250,-550,234,-548,200,-586],[202,-522,200,-586,211,-536],[234,-548,221,-544,200,-586],[-267,-591,-200,-586,-311,-505,-283,-584],[-311,-505,-319,-517,-320,-534,-315,-548],[-320,-534,-319,-517,-322,-519],[-311,-505,-315,-548,-308,-562,-297,-574],[-311,-505,-297,-574,-283,-584],[-200,-586,-267,-591,-249,-596,-230,-598],[-180,-586,-202,-544,-200,-586],[-193,-537,-167,-576,-155,-566,-146,-553],[-187,-527,-193,-537,-146,-553,-140,-539],[-140,-539,-136,-524,-143,-512,-187,-527],[-135,-517,-143,-512,-136,-524],[-185,-508,-143,-512,-152,-499,-162,-492],[-182,-499,-162,-492,-166,-491,-175,-492],[-182,-499,-185,-508,-162,-492],[-185,-508,-187,-527,-143,-512],[-214,-549,-200,-586,-202,-544],[-228,-550,-200,-586,-214,-549],[-275,-500,-295,-492,-304,-496,-311,-505],[-275,-500,-282,-492,-290,-491,-295,-492],[-275,-500,-311,-505,-269,-525],[-228,-550,-242,-548,-200,-586],[-242,-548,-254,-543,-200,-586],[-269,-525,-311,-505,-264,-535],[-200,-586,-254,-543,-311,-505],[185,-578,200,-586,202,-522,172,-567],[161,-504,202,-522,200,-506,172,-495],[172,-495,200,-506,195,-496,182,-490],[195,-496,189,-491,182,-490],[202,-522,161,-504,150,-524,153,-540],[202,-522,153,-540,161,-555,172,-567],[289,-521,322,-496,292,-503],[295,-496,318,-493,308,-490,301,-491],[-200,-594,-180,-586,-200,-586]],1]]}};var d4=i=>{let t=parseInt(i.slice(1),16);return .3*(t>>16)+.59*(t>>8&255)+.11*(t&255)},f4=i=>i.map(t=>{let e=[];for(let n=0;n<t.length;n+=2)e.push([t[n]/100,t[n+1]/100]);return e}),Qo=i=>{let t={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};for(let[e,n]of i)t.x0=Math.min(t.x0,e),t.x1=Math.max(t.x1,e),t.y0=Math.min(t.y0,n),t.y1=Math.max(t.y1,n);return t},ju=(i,[t,e])=>Math.hypot(Math.max(i.x0-t,0,t-i.x1),Math.max(i.y0-e,0,e-i.y1)),Ju=(i,t,e)=>t.some(n=>ju(i,n)<=e);function Ku(i,t){let e=[],n=[];for(let s=0;s<i.length;s++){let r=i[Math.max(0,s-1)],a=i[Math.min(i.length-1,s+1)],o=a[0]-r[0],c=a[1]-r[1],l=Math.hypot(o,c)||1;o/=l,c/=l,e.push([i[s][0]-c*t[s]/2,i[s][1]+o*t[s]/2]),n.push([i[s][0]+c*t[s]/2,i[s][1]-o*t[s]/2])}return[...e,...n.reverse()]}var Dc=(i,t,e,n)=>[(1-n)*(1-n)*i[0]+2*n*(1-n)*t[0]+n*n*e[0],(1-n)*(1-n)*i[1]+2*n*(1-n)*t[1]+n*n*e[1]],Nc=new Map;function Qu(i){if(Nc.has(i))return Nc.get(i);let e=(Zs[i]||Zs.happy).inks.map(([u,d,f])=>({hex:u,kind:f,loops:f4(d),lum:d4(u)})),n=e.filter(u=>u.kind!==1),s=n.reduce((u,d)=>d.lum>u.lum?d:u),r=n.reduce((u,d)=>d.lum<u.lum?d:u),a=[],o=[];for(let u of[-1,1]){let d=Tt=>Math.sign(Tt.reduce(($,lt)=>$+lt[0],0))===u,f=e.filter(Tt=>Tt.kind===1).flatMap(Tt=>Tt.loops).filter(d);if(!f.length)continue;let g=Qo(f.flat()),x=s.loops.filter(Tt=>d(Tt)&&Ju(g,Tt,1.1)),p=Qo([...f,...x].flat()),m=r.loops.filter(d),b=m.map(Tt=>Ju(p,Tt,.12));for(let Tt=!0;Tt;){Tt=!1;for(let $=0;$<m.length;$++)if(!b[$]){let lt=Qo(m[$]);for(let nt=0;nt<m.length&&!b[$];nt++)b[nt]&&m[nt].some(ht=>ju(lt,ht)<.015)&&m[$].some(ht=>m[nt].some(tt=>Math.hypot(tt[0]-ht[0],tt[1]-ht[1])<.015))&&(b[$]=Tt=!0)}}let R=m.filter((Tt,$)=>b[$]);a.push(...f,...x,...R);let E=p.y1-p.y0,C=p.x1-p.x0,S=.06+.08*E,_=u>0?p.x0:p.x1,T=u>0?p.x1:p.x0,N=[_+u*.06*C,p.y0+.5*E],L=[T-u*.02*C,p.y0+.52*E],U=[(N[0]+L[0])/2+u*.06*C,(N[1]+L[1])/2-.34*E],O=30,k=[],P=[];for(let Tt=0;Tt<=O;Tt++){let $=Tt/O;k.push(Dc(N,U,L,$)),P.push(S*(.3+.7*Math.sin(Math.min(1,$/.8)*Math.PI/2)))}let H=L[0]-U[0],V=L[1]-U[1],Y=Math.hypot(H,V),J=H/Y,q=V/Y,et=.2*C,ot=[L[0]+J*et-u*q*et*0,L[1]+q*et+et*.25],Ct=[L[0]+J*et*.55,L[1]+q*et*.55];for(let Tt=1;Tt<=10;Tt++)k.push(Dc(L,Ct,ot,Tt/10)),P.push(S*(1-Tt/10)+.008);o.push(Ku(k,P));for(let[Tt,$]of[[.7,.2],[.86,.24]]){let lt=Math.round(Tt*O),nt=k[lt-1],ht=k[lt+1],tt=k[lt],St=ht[1]-nt[1],Lt=-(ht[0]-nt[0]),_t=Math.hypot(St,Lt);St/=_t,Lt/=_t,u<0&&(St=-St,Lt=-Lt);let Yt=Math.atan2(Lt,St)+u*.6,ie=$*E,Gt=[Math.cos(Yt),Math.sin(Yt)],Me=[tt[0]+Gt[0]*P[lt]*.3,tt[1]+Gt[1]*P[lt]*.3],we=[Me[0]+Gt[0]*ie,Me[1]+Gt[1]*ie],Ge=[Me[0]+Gt[0]*ie*.5-u*Gt[1]*ie*.15,Me[1]+Gt[1]*ie*.5+u*Gt[0]*ie*.15],fe=[],Te=[];for(let xe=0;xe<=8;xe++)fe.push(Dc(Me,Ge,we,xe/8)),Te.push(P[lt]*.75*(1-xe/8)+.006);o.push(Ku(fe,Te))}}let c=[...a,...o].flat(),l=Qo(c),h={box:{x0:l.x0-.15,x1:l.x1+.15,y0:l.y0-.15,y1:l.y1+.15},gone:a,lids:o,lid:r.hex};return Nc.set(i,h),h}var Fi={head:{cx:0,cz:1.15,y0:-10.6,y1:1.6,r:5.25,W:2048,H:1024},torso:{cx:0,cz:-.8,y0:-8.2,y1:12.5,r:3.6,W:1024,H:1024,handX:7.2,handY:-3.72},hips:{cx:0,cz:-.8,y0:0,y1:27,r:4.2,W:1024,H:1024,legX:2.25,legZ:-2.2,legR:1.9},skirt:{cx:0,cz:0,y0:0,y1:32.4,r:9,W:2048,H:1024}},td=i=>new Bt(i);function ls(i,t,e){return"#"+td(i).lerp(td(t),e).getHexString()}var Pt=(i,t)=>ls(i,"#0b0716",t),ne=(i,t)=>ls(i,"#ffffff",t);function nd(i){let t=i>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}function id(i){let t=document.createElement("canvas");return t.width=i.W,t.height=i.H,t}var il=(i,t)=>t.width===i.W?i:{...i,W:t.width,H:t.height};function Ne(i,t,e=t.r){let n=t.W/(2*Math.PI*e),s=t.H/(t.y1-t.y0);return i.setTransform(n,0,0,-s,t.W/2,t.y1*s),{sx:n,sy:s,px:r=>t.W/2+r*n,py:r=>(t.y1-r)*s}}var He=(i,t,e,n,s)=>{i.save(),i.setTransform(1,0,0,1,0,0),i.fillStyle=s;let r=t.H/(t.y1-t.y0);i.fillRect(0,(t.y1-n)*r,t.W,(n-e)*r),i.restore()},nl=(i,t,e)=>{let n=i.H/(i.y1-i.y0);return[0,Math.round((i.y1-e)*n),i.W,Math.round((e-t)*n)]};function sd(i,[t,e,n,s],r,a=3,o=7){let c=nd(a);i.save(),i.setTransform(1,0,0,1,0,0),i.beginPath(),i.rect(t,e,n,s),i.clip(),i.fillStyle=Pt(r,.08),i.fillRect(t,e,n,s);let l=ne(r,.17),h=r,u=Pt(r,.22);for(let d=0,f=e;f<e+s;d++,f+=o)for(let g=0,x=t;x<t+n;g++,x+=o){let p=(g+d)%2===0,m=c();i.globalAlpha=.45+m*.3,i.fillStyle=m<.5?h:m<.88?l:u,p?i.fillRect(x+.5,f+o*.22,o-1,o*.56):i.fillRect(x+o*.22,f+.5,o*.56,o-1)}for(let d=0,f=n*s/900;d<f;d++)i.globalAlpha=.2+c()*.2,i.fillStyle=c()<.5?ls(r,"#f4c6ea",.5):c()<.5?"#2a1838":ls(r,"#b8d4ff",.4),i.fillRect(t+c()*n,e+c()*s,2.5,2.5);i.globalAlpha=1,i.restore()}function p4(i,[t,e,n,s],r,a,o=120){i.save(),i.setTransform(1,0,0,1,0,0),i.beginPath(),i.rect(t,e,n,s),i.clip(),i.fillStyle=r,i.fillRect(t,e,n,s);for(let[c,l,h,u]of a){i.globalAlpha=u,i.fillStyle=h;for(let d=t+c;d<t+n+o;d+=o)i.fillRect(d,e,l,s);for(let d=e+c;d<e+s+o;d+=o)i.fillRect(t,d,n,l)}i.globalAlpha=.08,i.strokeStyle="#fff",i.lineWidth=1;for(let c=-s;c<n;c+=5)i.beginPath(),i.moveTo(t+c,e+s),i.lineTo(t+c+s,e),i.stroke();i.restore()}function m4(i,[t,e,n,s],r,a=26){i.save(),i.setTransform(1,0,0,1,0,0),i.fillStyle=r,i.fillRect(t,e,n,s);let o=n/a;for(let c=0;c<a;c++){let l=i.createLinearGradient(t+c*o,0,t+(c+1)*o,0);l.addColorStop(0,Pt(r,.28)),l.addColorStop(.5,ne(r,.1)),l.addColorStop(1,Pt(r,.28)),i.fillStyle=l,i.globalAlpha=.55,i.fillRect(t+c*o,e,o,s)}i.restore()}function si(i,t,[e,n,s,r],a,o,c){let l=nd(c);for(let h=0;h<o;h++)a(e+l()*(n-e),s+l()*(r-s),l)}function Dn(i,t,e,n,s,r){i.save(),i.translate(t,e),i.strokeStyle=s,i.lineWidth=r,i.lineCap="round";for(let a=0;a<6;a++)i.rotate(Math.PI/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,n),i.moveTo(0,n*.55),i.lineTo(n*.28,n*.8),i.moveTo(0,n*.55),i.lineTo(-n*.28,n*.8),i.stroke();i.restore()}function rd(i,t,e,n,s="#b22222"){i.save(),i.translate(t,e),i.fillStyle="#2f6b2a";for(let r of[-1,1])i.beginPath(),i.ellipse(r*n*.95,-n*.55,n*.62,n*.3,r*-.5,0,7),i.fill();i.fillStyle=Pt(s,.25),i.beginPath(),i.arc(0,0,n,0,7),i.fill(),i.fillStyle=s;for(let r=0;r<5;r++){let a=r*1.2566;i.beginPath(),i.arc(Math.cos(a)*n*.38,Math.sin(a)*n*.38,n*.55,0,7),i.fill()}i.strokeStyle=Pt(s,.45),i.lineWidth=n*.12,i.lineCap="round",i.beginPath(),i.arc(0,0,n*.52,.3,4.6),i.stroke(),i.beginPath(),i.arc(n*.06,n*.04,n*.25,2.2,7.2),i.stroke(),i.fillStyle=ne(s,.35),i.beginPath(),i.arc(-n*.3,n*.35,n*.14,0,7),i.fill(),i.restore()}function Xn(i,t,e,n,s,r,a=5,o=0){i.fillStyle=s;for(let c=0;c<a;c++){let l=o+c*2*Math.PI/a;i.beginPath(),i.ellipse(t+Math.cos(l)*n*.52,e+Math.sin(l)*n*.52,n*.5,n*.34,l,0,7),i.fill()}i.fillStyle=r,i.beginPath(),i.arc(t,e,n*.3,0,7),i.fill()}function ad(i,t,e,n,s,r){i.save(),i.translate(t,e),i.rotate(s),i.fillStyle=r,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(n*.5,n*.34,n,0),i.quadraticCurveTo(n*.5,-n*.34,0,0),i.fill(),i.restore()}function sl(i,t,e,n,s,r=0){i.save(),i.translate(t,e),i.rotate(r),i.fillStyle=s,i.beginPath();for(let a=0;a<10;a++){let o=a*Math.PI/5,c=a%2?n*.45:n;i.lineTo(Math.sin(o)*c,Math.cos(o)*c)}i.closePath(),i.fill(),i.restore()}var ed=i=>{let t=parseInt(i.slice(1),16);return .3*(t>>16)+.59*(t>>8&255)+.11*(t&255)},Uc=new Map,g4=i=>(Uc.has(i)||Uc.set(i,[...(Zs[i]||Zs.happy).inks].sort((t,e)=>(e[2]===2)-(t[2]===2)||ed(e[0])-ed(t[0]))),Uc.get(i)),Fc=new Map,od=new ji(new Uint8Array(4),1,1);od.needsUpdate=!0;function ld(i){if(Fc.has(i))return Fc.get(i);let t=Fi.head,e=Qu(i),n=e.box,s=72,r=document.createElement("canvas");r.width=Math.ceil((n.x1-n.x0)*s),r.height=Math.ceil((n.y1-n.y0)*s);let a=r.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,r.width,r.height),a.setTransform(s,0,0,-s,-n.x0*s,n.y1*s),a.globalCompositeOperation="lighter",a.lineJoin="round";let o=d=>{a.beginPath(),a.moveTo(d[0][0],d[0][1]);for(let f=1;f<d.length;f++)a.lineTo(d[f][0],d[f][1]);a.closePath()};a.fillStyle=a.strokeStyle="#ff0000",a.lineWidth=.12;for(let d of e.gone)o(d),a.fill(),a.stroke();a.fillStyle="#00ff00";for(let d of e.lids)o(d),a.fill();let c=new Qn(r);c.anisotropy=4;let l=2*Math.PI*t.r,h=t.y1-t.y0,u={tex:c,box:new de(n.x0/l+.5,(n.y0-t.y0)/h,(n.x1-n.x0)/l,(n.y1-n.y0)/h),lid:new Bt(e.lid)};return Fc.set(i,u),u}function cd(i,{skin:t,face:e="happy",eyes:n=null}){let s=il(Fi.head,i),r=i.getContext("2d");r.setTransform(1,0,0,1,0,0),r.fillStyle=t,r.fillRect(0,0,s.W,s.H);let a=Ne(r,s);r.lineJoin="round",r.lineWidth=1/a.sx;for(let[o,c,l]of g4(e)){r.beginPath();for(let h of c){r.moveTo(h[0]/100,h[1]/100);for(let u=2;u<h.length;u+=2)r.lineTo(h[u]/100,h[u+1]/100);r.closePath()}r.fillStyle=r.strokeStyle=l===1&&n?n:o,r.fill(),r.stroke()}}var hd=new Set(["icegown","folk","lilac"]);function _4(i,t,e){He(i,t,7.15,t.y1,e)}function Oc(i,t){let e=il(Fi.torso,i),n=i.getContext("2d"),s=Ne(n,e),r=t.color,a=t.skin;n.setTransform(1,0,0,1,0,0);let o=[0,0,e.W,e.H],c=(l,h)=>{n.fillStyle=a,n.beginPath(),n.moveTo(-l,7.6),n.quadraticCurveTo(-l*.8,h,0,h),n.quadraticCurveTo(l*.8,h,l,7.6),n.closePath(),n.fill()};switch(t.kind){case"jacket":{sd(n,o,r,11),Ne(n,e),n.fillStyle=t.inner||"#1b1b1b",n.beginPath(),n.moveTo(-2.15,7.4),n.lineTo(2.15,7.4),n.lineTo(0,.9),n.closePath(),n.fill(),c(1.55,6.15);for(let l of[-1,1])n.fillStyle="rgba(40,10,60,.16)",n.beginPath(),n.moveTo(2.15*l,7.4),n.lineTo(3.05*l,6.9),n.lineTo(1.95*l,4.3),n.lineTo(2.55*l,3.9),n.lineTo(.08*l,.85),n.closePath(),n.fill(),n.strokeStyle=Pt(r,.62),n.lineWidth=.16,n.stroke(),n.strokeStyle=Pt(r,.45),n.lineWidth=.14,n.beginPath(),n.moveTo(2.6*l,-.7),n.lineTo(4.1*l,-.55),n.stroke();for(let l of[.35,-1.55])n.fillStyle=Pt(r,.62),n.beginPath(),n.arc(.42,l,.3,0,7),n.fill(),n.fillStyle=ne(r,.2),n.beginPath(),n.arc(.37,l+.08,.1,0,7),n.fill();n.strokeStyle=Pt(r,.5),n.lineWidth=.12,n.beginPath(),n.moveTo(.06,.85),n.lineTo(.06,-3.05),n.stroke(),He(n,e,-3.75,-3.05,Pt(r,.25));break}case"blouse":{n.fillStyle=r,n.fillRect(...o),Ne(n,e),n.strokeStyle="rgba(120,120,140,.28)",n.lineWidth=.1;for(let h of[-1,1])for(let u of[0,1,2])n.beginPath(),n.moveTo((2.6+u*.9)*h,4.6-u),n.quadraticCurveTo((3+u)*h,1.8,(2.4+u*.8)*h,-1.6),n.stroke();c(1.2,6.55);for(let h of[-1,1])n.fillStyle=ne(r,.2),n.beginPath(),n.moveTo(.15*h,6.55),n.lineTo(1.9*h,7.35),n.lineTo(1.35*h,4.85),n.closePath(),n.fill(),n.strokeStyle="rgba(90,90,110,.55)",n.lineWidth=.12,n.stroke();let l=t.accent||"#8e1f2f";for(let[h,u,d]of[[-.2,.2,3.6],[.22,-.16,3.1]]){n.save(),n.translate(h,5.55),n.rotate(u),n.fillStyle=l,n.beginPath(),n.moveTo(-.48,0),n.lineTo(.48,0),n.lineTo(.58,-d),n.lineTo(-.58,-d),n.closePath(),n.fill(),n.strokeStyle=Pt(l,.4),n.lineWidth=.08,n.stroke(),n.strokeStyle=l,n.lineWidth=.07;for(let f=-.44;f<=.45;f+=.14)n.beginPath(),n.moveTo(f,-d),n.lineTo(f*1.05,-d-.38),n.stroke();n.restore()}n.fillStyle=l,n.beginPath(),n.ellipse(0,5.95,.62,.52,0,0,7),n.fill(),n.strokeStyle=Pt(l,.45),n.lineWidth=.1,n.stroke(),n.strokeStyle=ne(l,.2),n.lineWidth=.07,n.beginPath(),n.moveTo(-.3,6.2),n.quadraticCurveTo(0,5.8,.3,6.15),n.stroke(),He(n,e,-3.75,-3.2,Pt(r,.08)),t.bracelet&&(n.fillStyle="#b9bec5",n.fillRect(-12,-3.05,11.2,.42),n.fillStyle="#eef1f4",n.fillRect(-12,-2.8,11.2,.1));break}case"snow":{let l=n.createLinearGradient(0,0,0,e.H);l.addColorStop(0,ne(r,.45)),l.addColorStop(.55,r),l.addColorStop(1,Pt(r,.18)),n.fillStyle=l,n.fillRect(...o),Ne(n,e),n.fillStyle=a,n.beginPath(),n.moveTo(-3.4,7.6),n.lineTo(-3.1,5.2),n.quadraticCurveTo(-1.6,3.4,0,4.6),n.quadraticCurveTo(1.6,3.4,3.1,5.2),n.lineTo(3.4,7.6),n.closePath(),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=.22,n.beginPath(),n.moveTo(-3.1,5.2),n.quadraticCurveTo(-1.6,3.4,0,4.6),n.quadraticCurveTo(1.6,3.4,3.1,5.2),n.stroke(),Dn(n,0,2.1,.9,"#ffffff",.16),si(n,e,[-12,12,-8,3.5],(h,u,d)=>{Math.abs(h)<1.2&&u>1||Dn(n,h,u,.25+d()*.3,"rgba(255,255,255,.85)",.07)},46,5),si(n,e,[-12,12,-8,5],(h,u)=>{n.fillStyle="#fff",n.beginPath(),n.arc(h,u,.07,0,7),n.fill()},120,6);break}case"icegown":{let l=ls(a,"#bfe0f4",.45),h=ls(r,"#ffffff",.2),u=g=>si(n,e,[-12,12,-8,7],(x,p,m)=>{n.fillStyle=`rgba(255,255,255,${.45+m()*.5})`,n.beginPath(),n.arc(x,p,.05+m()*.07,0,7),n.fill()},g,31);if(t.arms){n.fillStyle=h,n.fillRect(...o),Ne(n,e),u(240),He(n,e,-3.75,-3.3,ne(r,.5));break}n.fillStyle=Pt(r,.1),n.fillRect(...o),Ne(n,e),u(120),n.fillStyle=r,n.fillRect(-3.6,-2.6,7.2,2.4),n.fillStyle=h,n.fillRect(-12,4.6,8.7,3.2),n.fillRect(3.3,4.6,8.7,3.2),n.fillStyle=l,n.fillRect(-3,4,6,3.7);let d=()=>{n.beginPath(),n.moveTo(-3.35,5.25),n.quadraticCurveTo(-1.7,5.75,-.05,4.4),n.quadraticCurveTo(1.7,5.75,3.35,5.25),n.lineTo(3.35,-.3),n.lineTo(0,-1.25),n.lineTo(-3.35,-.3),n.closePath()},f=n.createLinearGradient(0,5.5,0,-1.3);f.addColorStop(0,ne(r,.08)),f.addColorStop(1,Pt(r,.14)),n.fillStyle=f,d(),n.fill(),n.save(),d(),n.clip(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=.05;for(let g=-8;g<=8;g++)n.beginPath(),n.moveTo(g*.8-4,-1.5),n.lineTo(g*.8+4,6),n.stroke(),n.beginPath(),n.moveTo(g*.8+4,-1.5),n.lineTo(g*.8-4,6),n.stroke();for(let g=0;g<9;g++)for(let x=-6;x<=6;x++){let p=x*.8+g%2*.4,m=-1.2+g*.74;Math.hypot(p,m-2)<1.4||(n.fillStyle="rgba(255,255,255,.9)",n.beginPath(),n.moveTo(p,m-.2),n.lineTo(p+.13,m),n.lineTo(p,m+.2),n.lineTo(p-.13,m),n.closePath(),n.fill())}Dn(n,0,2,1.05,"#ffffff",.14),Dn(n,0,2,.45,"#ffffff",.08),n.restore(),n.strokeStyle=Pt(r,.35),n.lineWidth=.1,d(),n.stroke(),n.strokeStyle="#ffffff",n.lineWidth=.13,n.beginPath(),n.moveTo(-3.35,5.25),n.quadraticCurveTo(-1.7,5.75,-.05,4.4),n.quadraticCurveTo(1.7,5.75,3.35,5.25),n.stroke();break}case"golden":{let l=t.accent||"#f5d36c";n.fillStyle=l,n.fillRect(...o),Ne(n,e),n.strokeStyle=Pt(l,.12),n.lineWidth=.08;for(let h of[-1,1])for(let u of[-1.2,-2.4])n.beginPath(),n.moveTo(h*4.4,u),n.quadraticCurveTo(h*5.65,u-.25,h*6.9,u),n.stroke();n.fillStyle=a,n.fillRect(-4.3,5,8.6,3),n.fillRect(-12,6.1,24,2);for(let h of[-1,1])n.fillStyle=ne(r,.12),n.beginPath(),n.moveTo(h*1.2,5.25),n.quadraticCurveTo(h*3.6,5.85,h*6.9,5.6),n.lineTo(h*7,4.2),n.quadraticCurveTo(h*3.8,4.4,h*1.1,4.1),n.closePath(),n.fill(),n.strokeStyle=Pt(r,.28),n.lineWidth=.09,n.stroke(),n.strokeStyle=Pt(r,.18),n.lineWidth=.07,n.beginPath(),n.moveTo(h*2.2,4.9),n.quadraticCurveTo(h*4.2,5.1,h*6.4,4.95),n.stroke();n.fillStyle=r,n.beginPath(),n.moveTo(-3.4,4.6),n.quadraticCurveTo(0,4,3.4,4.6),n.lineTo(3.4,-.2),n.lineTo(0,-1.2),n.lineTo(-3.4,-.2),n.closePath(),n.fill(),n.strokeStyle=Pt(r,.22),n.lineWidth=.08;for(let h of[-1.5,1.5])n.beginPath(),n.moveTo(h,4.3),n.quadraticCurveTo(h*.8,1.8,h*.5,-.7),n.stroke();n.strokeStyle=ne(r,.35),n.lineWidth=.1,n.globalAlpha=.7,n.beginPath(),n.moveTo(-2.4,3.6),n.quadraticCurveTo(-2.6,1.6,-2,.1),n.stroke(),n.globalAlpha=1,rd(n,0,4.25,.62);break}case"folk":{let l=t.accent||"#a9dcd9";if(t.arms){n.fillStyle=l,n.fillRect(...o),Ne(n,e),n.strokeStyle=Pt(l,.16),n.lineWidth=.07;for(let x=-11.5;x<=11.5;x+=1.15)n.beginPath(),n.moveTo(x,6.5),n.quadraticCurveTo(x+.45,1.5,x-.25,-2.9),n.stroke();He(n,e,-3.75,-3.12,ne(l,.3)),n.strokeStyle=Pt(l,.22),n.lineWidth=.05;for(let x=-12;x<=12;x+=.28)n.beginPath(),n.moveTo(x,-3.75),n.lineTo(x,-3.12),n.stroke();break}n.fillStyle=l,n.fillRect(...o),Ne(n,e),n.fillStyle=r,n.beginPath(),n.moveTo(-12,4.25),n.lineTo(-3.5,4.25),n.quadraticCurveTo(-1.8,4.85,0,4.05),n.quadraticCurveTo(1.8,4.85,3.5,4.25),n.lineTo(12,4.25),n.lineTo(12,-8.2),n.lineTo(-12,-8.2),n.closePath(),n.fill(),n.strokeStyle=Pt(l,.2),n.lineWidth=.055;for(let x=-3.3;x<=3.3;x+=.42)n.beginPath(),n.moveTo(x,4.55+.25*Math.cos(x*1.3)),n.lineTo(x*1.04,5.7),n.stroke();c(1.3,6.45),n.strokeStyle=ne(l,.5),n.lineWidth=.13,n.beginPath(),n.moveTo(-1.3,7.6),n.quadraticCurveTo(-1.04,6.45,0,6.45),n.quadraticCurveTo(1.04,6.45,1.3,7.6),n.stroke();let h="#e8559a",u="#f08a24",d="#f2c318",f="#3fb6c6",g="#5da83c";n.strokeStyle=g,n.lineWidth=.09,n.beginPath(),n.moveTo(0,3.8),n.bezierCurveTo(.35,2.2,-.35,.8,0,-2.3),n.stroke();for(let x of[-1,1])n.beginPath(),n.moveTo(0,1.6),n.quadraticCurveTo(x*1.4,2.4,x*2.3,3.3),n.moveTo(0,-.2),n.quadraticCurveTo(x*1.5,.2,x*2.6,-.5),n.stroke();for(let[x,p,m,b]of[[.1,3.1,.7,.5],[-.1,1,.7,2.6],[.1,-1.2,.65,.4],[-1.2,2.5,.6,2.2],[1.2,2.5,.6,.9],[-1.3,.25,.55,3.6],[1.3,.25,.55,-.4]])ad(n,x,p,m,b,g);Xn(n,0,2.25,.95,h,d),Xn(n,0,.45,.7,u,h,6),Xn(n,0,-1.65,.55,d,u);for(let x of[-1,1])Xn(n,x*2.35,3.25,.62,f,"#ffffff"),Xn(n,x*2.7,-.55,.55,h,d),Xn(n,x*2.2,1.35,.38,d,h,5,.6);si(n,e,[-3.3,3.3,-2.4,3.9],(x,p)=>{n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.arc(x,p,.06,0,7),n.fill()},40,41),He(n,e,-2.75,-2.35,Pt(r,.4));break}case"lilac":{let l=t.accent||"#b48fd2",h="#f4b6d2";if(t.arms){n.fillStyle=l,n.fillRect(...o),Ne(n,e),n.fillStyle=h,n.fillRect(-12,3.35,24,9.2),n.fillStyle=ls(h,l,.55);for(let f=-12;f<=12;f+=.85)n.fillRect(f,3.35,.3,9.2);He(n,e,2.95,3.35,Pt(l,.32)),n.strokeStyle=Pt(l,.16),n.lineWidth=.06;for(let f=-11.5;f<=11.5;f+=1.3)n.beginPath(),n.moveTo(f,2.8),n.quadraticCurveTo(f+.4,.2,f-.2,-2.9),n.stroke();He(n,e,-3.75,-3.15,h);break}n.fillStyle=l,n.fillRect(...o),Ne(n,e);let u=()=>{n.beginPath(),n.moveTo(-12,4.4),n.lineTo(-3.4,4.4),n.quadraticCurveTo(0,3.85,3.4,4.4),n.lineTo(12,4.4),n.lineTo(12,-.35),n.lineTo(3.4,-.35),n.lineTo(0,-1.55),n.lineTo(-3.4,-.35),n.lineTo(-12,-.35),n.closePath()},d=n.createLinearGradient(0,4.4,0,-1.6);d.addColorStop(0,ne(r,.1)),d.addColorStop(1,Pt(r,.12)),n.fillStyle=d,u(),n.fill(),n.strokeStyle=Pt(r,.4),n.lineWidth=.08,u(),n.stroke(),n.strokeStyle=h,n.lineWidth=.12,n.lineCap="round";for(let f=3.6;f>-.6;f-=.6)n.beginPath(),n.moveTo(-.48,f),n.lineTo(.48,f-.6),n.moveTo(.48,f),n.lineTo(-.48,f-.6),n.stroke();n.fillStyle=ne(r,.45);for(let f=3.6;f>-1.1;f-=.6)for(let g of[-.55,.55])n.beginPath(),n.arc(g,f,.07,0,7),n.fill();n.fillStyle=h;for(let f of[-1,1])n.beginPath(),n.ellipse(f*.38,3.95,.38,.2,f*.3,0,7),n.fill();n.beginPath(),n.arc(0,3.95,.14,0,7),n.fill(),n.fillStyle=a,n.beginPath(),n.moveTo(-3.35,7.6),n.lineTo(-3.15,5.15),n.quadraticCurveTo(0,4.55,3.15,5.15),n.lineTo(3.35,7.6),n.closePath(),n.fill(),n.fillStyle=h;for(let f=0;f<=16;f++){let g=f/16,x=-3.15+6.3*g,p=5.15-1.2*g*(1-g)*2;n.beginPath(),n.arc(x,p,.26,0,7),n.fill()}n.strokeStyle=Pt(h,.25),n.lineWidth=.05;for(let f=0;f<=16;f++){let g=f/16,x=-3.15+6.3*g,p=5.15-1.2*g*(1-g)*2;n.beginPath(),n.arc(x,p-.02,.2,3.6,5.8),n.stroke()}break}case"shells":{n.fillStyle=a,n.fillRect(...o),Ne(n,e),n.fillStyle=Pt(r,.12),n.fillRect(-12,2.5,24,.42);for(let l of[-1,1]){let h=l*1.62,u=2.45,d=1.24;n.strokeStyle=Pt(r,.12),n.lineWidth=.22,n.lineCap="round",n.beginPath(),n.moveTo(h+l*.1,u+2.2),n.quadraticCurveTo(l*1.2,5.8,l*1.15,7.6),n.stroke();let f=()=>{n.beginPath(),n.moveTo(h,u-.35*d),n.quadraticCurveTo(h-1.55*d,u+.05*d,h-1.18*d,u+1.25*d),n.quadraticCurveTo(h-.7*d,u+2.05*d,h,u+2*d),n.quadraticCurveTo(h+.7*d,u+2.05*d,h+1.18*d,u+1.25*d),n.quadraticCurveTo(h+1.55*d,u+.05*d,h,u-.35*d),n.closePath()},g=n.createRadialGradient(h,u+1.5,.1,h,u+.75,2);g.addColorStop(0,ne(r,.3)),g.addColorStop(1,Pt(r,.08)),n.fillStyle=g,f(),n.fill(),n.save(),f(),n.clip(),n.strokeStyle=Pt(r,.3),n.lineWidth=.07;for(let x=-3;x<=3;x++){let p=Math.PI/2+x*.34;n.beginPath(),n.moveTo(h,u-.35),n.lineTo(h+Math.cos(p)*3.2,u-.35+Math.sin(p)*3.2),n.stroke()}n.restore(),n.strokeStyle=Pt(r,.38),n.lineWidth=.08,f(),n.stroke(),n.fillStyle=Pt(r,.2),n.beginPath(),n.ellipse(h,u-.38,.38,.24,0,0,7),n.fill()}break}case"stars":{let l=n.createLinearGradient(0,0,0,e.H);l.addColorStop(0,ne(r,.12)),l.addColorStop(1,Pt(r,.3)),n.fillStyle=l,n.fillRect(...o),Ne(n,e),c(1.4,6),n.strokeStyle=t.accent||"#ffc93f",n.lineWidth=.2,n.beginPath(),n.moveTo(-1.4,7.6),n.quadraticCurveTo(-1.12,6,0,6),n.quadraticCurveTo(1.12,6,1.4,7.6),n.stroke(),n.fillStyle=t.accent||"#ffc93f",n.beginPath(),n.arc(-.2,2.6,1.15,0,7),n.fill(),n.fillStyle=l,n.beginPath(),n.arc(.25,2.85,.98,0,7),n.fill(),si(n,e,[-12,12,-8,5.2],(h,u,d)=>{Math.hypot(h,u-2.6)<1.6||sl(n,h,u,.18+d()*.25,d()<.7?t.accent||"#ffc93f":"#fff4c8",d()*3)},40,4),He(n,e,-3.75,-3.1,t.accent||"#ffc93f");break}case"stripes":{n.fillStyle=ne(r,.9),n.fillRect(...o);let[,l,,h]=nl(e,-8.2,7.2);for(let u=l;u<l+h;u+=34)n.fillStyle=r,n.fillRect(0,u,e.W,17);Ne(n,e),c(1.3,6.3),n.strokeStyle=r,n.lineWidth=.3,n.beginPath(),n.moveTo(-1.3,7.6),n.quadraticCurveTo(-1.04,6.3,0,6.3),n.quadraticCurveTo(1.04,6.3,1.3,7.6),n.stroke(),n.fillStyle=t.accent||"#e8456b",n.beginPath(),n.moveTo(0,1.2),n.bezierCurveTo(-1.9,2.4,-1.1,4.1,0,3.2),n.bezierCurveTo(1.1,4.1,1.9,2.4,0,1.2),n.fill();break}case"hoodie":{n.fillStyle=r,n.fillRect(...o),Ne(n,e),c(1.25,6.4),n.strokeStyle=Pt(r,.25),n.lineWidth=.35,n.beginPath(),n.moveTo(-1.25,7.6),n.quadraticCurveTo(-1,6.4,0,6.4),n.quadraticCurveTo(1,6.4,1.25,7.6),n.stroke(),Dn(n,0,2.3,1.5,t.accent||"#ffffff",.3),n.strokeStyle=Pt(r,.2),n.lineWidth=.14;for(let l of[-1.3,-1.7])n.beginPath(),n.moveTo(-12,l),n.lineTo(12,l),n.stroke();He(n,e,-3.75,-3,Pt(r,.2));break}}_4(n,e,a)}function ud(i,t,e){let n=il(Fi.hips,i),s=i.getContext("2d");s.setTransform(1,0,0,1,0,0);let r=t.color,a=nl(n,e-.05,n.y1),o=nl(n,0,e);switch(t.kind){case"tweed":sd(s,a,r,21);break;case"plaid":p4(s,a,r,[[0,30,Pt(r,.45),.55],[44,8,"#e9c46a",.5],[80,4,"#111",.45]],110);break;case"snow":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,r),u.addColorStop(1,ne(r,.55)),s.fillStyle=u,s.fillRect(...a);break}case"stars":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,Pt(r,.25)),u.addColorStop(1,r),s.fillStyle=u,s.fillRect(...a);break}case"ice":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,Pt(r,.1)),u.addColorStop(.55,r),u.addColorStop(1,ne(r,.16)),s.fillStyle=u,s.fillRect(...a);break}case"folk":case"meadow":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,Pt(r,.14)),u.addColorStop(.6,r),u.addColorStop(1,ne(r,.08)),s.fillStyle=u,s.fillRect(...a);break}case"scales":{let u=s.createLinearGradient(0,a[1],0,a[1]+a[3]);u.addColorStop(0,Pt(r,.22)),u.addColorStop(.7,r),u.addColorStop(1,ne(r,.12)),s.fillStyle=u,s.fillRect(...a);break}default:s.fillStyle=r,s.fillRect(...a)}if(t.kind==="scales"){Ne(s,n);let u=2*Math.PI*n.r;for(let d=0,f=21.2;f>.4;d++,f-=.58)for(let g=-u/2-1+d%2*.46;g<u/2+1;g+=.92)s.fillStyle=d%4===1?"rgba(255,255,255,.1)":"rgba(255,255,255,.04)",s.beginPath(),s.arc(g,f,.46,Math.PI,2*Math.PI),s.fill(),s.strokeStyle=Pt(r,.3),s.lineWidth=.055,s.beginPath(),s.arc(g,f,.46,Math.PI,2*Math.PI),s.stroke(),s.strokeStyle="rgba(255,255,255,.22)",s.lineWidth=.05,s.beginPath(),s.arc(g,f-.05,.3,Math.PI*1.15,Math.PI*1.45),s.stroke();He(s,n,21.5,n.y1,Pt(r,.12));return}let c={...n,r:n.legR};t.legs==="ribbed"?m4(s,o,t.legsC,30):(s.fillStyle=t.legsC,s.fillRect(...o));let l=nl(n,0,t.shoeTop);s.fillStyle=t.shoes,s.fillRect(...l);let h=s.createLinearGradient(0,l[1],0,l[1]+l[3]);if(h.addColorStop(0,"rgba(255,255,255,.14)"),h.addColorStop(.3,"rgba(255,255,255,0)"),s.fillStyle=h,s.fillRect(...l),He(s,n,0,.55,Pt(t.shoes,.45)),Ne(s,c),t.boots){He(s,n,t.shoeTop-.45,t.shoeTop,ne(t.shoes,.18)),s.strokeStyle=ne(t.shoes,.55),s.lineWidth=.13,s.lineCap="round";for(let u=t.shoeTop-.8;u>3.6;u-=.62)s.beginPath(),s.moveTo(-.55,u),s.lineTo(.55,u-.45),s.moveTo(.55,u),s.lineTo(-.55,u-.45),s.stroke();s.fillStyle=ne(t.shoes,.65);for(let u=t.shoeTop-.8;u>3.6;u-=.62)for(let d of[-1,1])s.beginPath(),s.arc(.62*d,u,.1,0,7),s.fill()}else if(t.bow){s.fillStyle=t.bow;for(let u of[-1,1])s.beginPath(),s.ellipse(.35*u,3.25,.4,.25,0,0,7),s.fill();s.beginPath(),s.arc(0,3.25,.18,0,7),s.fill()}if(Ne(s,n),t.kind==="tweed"&&t.panel&&(s.strokeStyle=Pt(r,.45),s.lineWidth=.14,s.beginPath(),s.moveTo(-4.3,21.1),s.lineTo(4.3,21.1),s.moveTo(-1.05,21.1),s.lineTo(-1.05,e),s.moveTo(1.05,21.1),s.lineTo(1.05,e),s.stroke(),s.setLineDash([.2,.18]),s.strokeStyle=ne(r,.4),s.lineWidth=.07,s.beginPath(),s.moveTo(-4.3,21.35),s.lineTo(4.3,21.35),s.moveTo(-.8,21.1),s.lineTo(-.8,e+.1),s.moveTo(.8,21.1),s.lineTo(.8,e+.1),s.stroke(),s.setLineDash([])),t.kind==="snow"&&si(s,n,[-14,14,e,e+3.5],(u,d,f)=>Dn(s,u,d,.3+f()*.35,"#ffffff",.08),30,8),t.kind==="ice"){let u=()=>{s.beginPath(),s.moveTo(-1.1,23.4),s.quadraticCurveTo(-1.6,14,-2.8,e),s.lineTo(2.8,e),s.quadraticCurveTo(1.6,14,1.1,23.4),s.closePath()};s.fillStyle=ne(r,.22),u(),s.fill(),s.strokeStyle=Pt(r,.3),s.lineWidth=.1,u(),s.stroke(),si(s,n,[-14,14,e,20],(d,f,g)=>{g()>1.15-(20-f)/14||Dn(s,d,f,.3+g()*.6*(1-(f-e)/16),"#ffffff",.085)},80,9),si(s,n,[-14,14,e,24],(d,f,g)=>{s.fillStyle=`rgba(255,255,255,${.5+g()*.5})`,s.beginPath(),s.arc(d,f,.05+g()*.05,0,7),s.fill()},180,10),He(s,n,23.4,n.y1,Pt(r,.12))}if(t.kind==="stars"&&si(s,n,[-14,14,e,22],(u,d,f)=>sl(s,u,d,.2+f()*.25,f()<.75?"#ffc93f":"#fff4c8",f()*3),34,12),t.kind==="folk"){let u=2*Math.PI*n.r,d=e+.45,f=e+3.1;He(s,n,e,e+.3,Pt(r,.45));for(let p of[d,f])s.strokeStyle="#f2c318",s.lineWidth=.1,s.beginPath(),s.moveTo(-u,p),s.lineTo(u,p),s.stroke();let g=9,x=u/g;for(let p=0;p<=g;p++){let m=-u/2+p*x,b=(d+f)/2;s.strokeStyle="#5da83c",s.lineWidth=.08,s.beginPath(),s.moveTo(m-x*.45,b-.3),s.quadraticCurveTo(m,b+.6,m+x*.45,b-.3),s.stroke();for(let R of[-1,1])ad(s,m+R*.75,b+.1,.55,R<0?2.9:.25,"#5da83c");Xn(s,m,b,.78,p%2?"#e8559a":"#ffffff","#f2c318",6),Xn(s,m+x/2,b-.25,.45,p%2?"#f08a24":"#e8559a","#ffffff")}}if(t.kind==="meadow"){let u=2*Math.PI*n.r;He(s,n,e,e+.45,Pt(r,.38)),s.strokeStyle=ne(r,.45),s.lineWidth=.08,s.beginPath(),s.moveTo(-u,e+.7),s.lineTo(u,e+.7),s.stroke(),si(s,n,[-14,14,e+.9,21],(d,f,g)=>{g()>1.25-(f-e)/11||Xn(s,d,f,.22+g()*.22,g()<.6?"#f4b6d2":"#ffffff","#f2c318")},150,14);for(let d=0;d<8;d++){let f=-u/2+(d+.5)*u/8,g=e+1.9;s.fillStyle="#f2c318",s.beginPath(),s.arc(f,g,.32,0,7),s.fill(),s.strokeStyle="#f2c318",s.lineWidth=.09,s.lineCap="round";for(let x=0;x<12;x++){let p=x*Math.PI/6,m=.45,b=x%2?.72:.85;s.beginPath(),s.moveTo(f+Math.cos(p)*m,g+Math.sin(p)*m),s.lineTo(f+Math.cos(p)*b,g+Math.sin(p)*b),s.stroke()}}}t.belt&&(He(s,n,22.2,n.y1,t.belt),t.buckle&&(Ne(s,n),s.strokeStyle="#d9dde2",s.lineWidth=.2,s.strokeRect(-.62,22.35,1.24,.95),s.strokeStyle="#8b9096",s.lineWidth=.1,s.beginPath(),s.moveTo(-.1,22.8),s.lineTo(.5,22.8),s.stroke()))}function dd(i,t){let e=il(Fi.skirt,i),n=i.getContext("2d"),s=t.color;n.setTransform(1,0,0,1,0,0);let r=n.createLinearGradient(0,0,0,e.H);r.addColorStop(0,ne(s,.08)),r.addColorStop(.75,s),r.addColorStop(1,Pt(s,.06)),n.fillStyle=r,n.fillRect(0,0,e.W,e.H),Ne(n,e);let a=2*Math.PI*e.r,o=8,c=a/o,l=t.accent||ne(s,.25),h=Pt(s,.32);for(let u=0;u<o*2;u++){let d=-a/2+(u+.5)*c/2;n.fillStyle=u%2?"rgba(255,255,255,.08)":"rgba(120,70,0,.07)",n.beginPath(),n.moveTo(d-.15,28),n.lineTo(d+.15,28),n.lineTo(d+c*.22,0),n.lineTo(d-c*.22,0),n.closePath(),n.fill()}for(let u=0;u<=o;u++){let d=-a/2+u*c,f=d+c,g=19.2,x=13.2;n.fillStyle=l,n.beginPath(),n.moveTo(d,g),n.quadraticCurveTo((d+f)/2,g-1,f,g),n.lineTo(f,g-1.2),n.quadraticCurveTo((d+f)/2,x-2.2,d,g-1.2),n.closePath(),n.fill(),n.strokeStyle=h,n.lineWidth=.14,n.beginPath(),n.moveTo(f,g-1.2),n.quadraticCurveTo((d+f)/2,x-2.2,d,g-1.2),n.stroke(),n.strokeStyle=Pt(s,.2),n.lineWidth=.08;for(let m of[.35,.65])n.beginPath(),n.moveTo(d+.4,g-.6-m),n.quadraticCurveTo((d+f)/2,x-1.4+m*2.2,f-.4,g-.6-m),n.stroke();n.strokeStyle=ne(s,.45),n.lineWidth=.1,n.globalAlpha=.7,n.beginPath(),n.moveTo(d+.7,g-.45),n.quadraticCurveTo((d+f)/2,g-1.3,f-.7,g-.45),n.stroke(),n.globalAlpha=1,rd(n,d,g-.9,.62);let p=(d+f)/2;n.strokeStyle=Pt(s,.2),n.lineWidth=.16,n.lineCap="round";for(let m of[-1,1])n.beginPath(),n.moveTo(p,1.6),n.bezierCurveTo(p+m*.9,3.6,p+m*2.4,3.4,p+m*2.2,2.2),n.bezierCurveTo(p+m*2,1.3,p+m*1.2,1.6,p+m*1.4,2.3),n.stroke();n.beginPath(),n.moveTo(p,1.4),n.lineTo(p,4.4),n.stroke(),n.beginPath(),n.arc(p,4.75,.32,0,7),n.stroke()}He(n,e,0,.7,Pt(s,.15)),He(n,e,26.2,e.y1,s)}var tl=["#include <common>",`#include <common>
attribute float ao; varying float vAO;`,"#include <begin_vertex>",`#include <begin_vertex>
vAO = ao;`],el=["#include <common>",`#include <common>
varying float vAO;`,"#include <aomap_fragment>",`#include <aomap_fragment>
{ float o = mix(1., smoothstep(0., .95, vAO), .9);
  reflectedLight.indirectDiffuse *= o; reflectedLight.indirectSpecular *= o * o;
  reflectedLight.directDiffuse *= mix(.55, 1., o); reflectedLight.directSpecular *= o;
  #ifdef USE_CLEARCOAT
  clearcoatSpecularIndirect *= o * o; clearcoatSpecularDirect *= o;
  #endif
}`];function fd(i){i.vertexShader=i.vertexShader.replace(tl[0],tl[1]).replace(tl[2],tl[3]),i.fragmentShader=i.fragmentShader.replace(el[0],el[1]).replace(el[2],el[3])}function pd(i){return Jr(new pn({color:i,roughness:.52,specularIntensity:.8,ior:1.53}))}function md(i,t=.4){return new pn({color:i,roughness:t,clearcoat:.85,clearcoatRoughness:.08,ior:1.53})}function Jr(i){return i.onBeforeCompile=fd,i.customProgramCacheKey=()=>"ao",i}function gd(i,t,{hands:e=!1,legs:n=null,rough:s=.45,skin:r=!1}={}){let a=new pn(r?{color:"#ffffff",roughness:.24,ior:1.53}:{color:"#ffffff",roughness:s,clearcoat:.42,clearcoatRoughness:.22,ior:1.53}),o={tPrint:{value:t},uWrap:{value:new de(i.cx,i.cz,i.y0,i.y1)},uLegs:{value:new de(n?n.hem:-99,i.legX||0,i.legZ||0,n?1:0)},uHand:{value:new de(i.handX||99,i.handY||-99,e?1:0,0)},uSkin:{value:new Bt("#d6a284")},uBlink:{value:new de},tShut:{value:od},uShutBox:{value:new de},uLid:{value:new Bt}};return a.userData.u=o,a.onBeforeCompile=c=>{Object.assign(c.uniforms,o),fd(c),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
}`)},a.customProgramCacheKey=()=>"print",a}function Bc(i){let t=new Qn(i);return t.colorSpace=qe,t.anisotropy=8,t.wrapS=Rs,t.generateMipmaps=!0,t.minFilter=Hn,t}var kc=["#f3d2bd","#e8b996","#d6a284","#d19c7c","#a8724f","#7a4b31"],zc=["#2c211d","#3d2314","#5f3109","#5e1a33","#f0e7c6","#e8d29b","#f6d45a","#b5582c","#91501c","#c8281c","#141018","#8f6a3f","#b7a6e8","#f2f4ff"],$s=["#784b8e","#c0262f","#3d5fd9","#12917f","#e97b27","#ffffff","#1b1b1b","#f29bb8","#6cbde6","#2c201a","#244c32","#ffc93f"],Js={updo:{part:"hairTopBun",label:"\u05E4\u05E7\u05E2\u05EA \u05D5\u05E4\u05D5\u05E0\u05D9"},swept:{part:"hairBraidR",label:"\u05E6\u05DE\u05D4 \u05DE\u05D4\u05E6\u05D3"},icy:{part:"hairIceBraid",label:"\u05E6\u05DE\u05D4 \u05E2\u05DC \u05D4\u05DB\u05EA\u05E3"},rose:{part:"hairBelle",label:"\u05EA\u05DC\u05EA\u05DC\u05D9\u05DD \u05D5\u05E4\u05E7\u05E2\u05EA"},half:{part:"hairHalf",label:"\u05D2\u05DC\u05D9 \u05D7\u05E6\u05D9 \u05D0\u05E1\u05D5\u05E3"},braid:{part:"hairClip",label:"\u05D2\u05DC\u05D9 \u05E2\u05DD \u05E1\u05D9\u05DB\u05D4"},bun:{part:"hairBigBun",label:"\u05E4\u05E7\u05E2\u05EA \u05D2\u05D1\u05D5\u05D4\u05D4"},curls:{part:"hairCurls",label:"\u05D2\u05DC\u05D9 \u05E2\u05DD \u05E4\u05D5\u05E0\u05D9"},wavy:{part:"hairWavy",label:"\u05D2\u05DC\u05D9"},braids:{part:"hairBraid",label:"\u05E6\u05DE\u05D5\u05EA"},side:{part:"hairSide",label:"\u05E4\u05D5\u05E0\u05D9"},pony:{part:"hairPony",label:"\u05E7\u05D5\u05E7\u05D5"},straight:{part:"hairStraight",label:"\u05D7\u05DC\u05E7"},bob:{part:"hairBob",label:"\u05E7\u05E6\u05E8"},knot:{part:"hairKnot",label:"\u05E7\u05E9\u05E8"},longbraid:{part:"hairLongBraid",label:"\u05E6\u05DE\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4 \u05D5\u05E4\u05E8\u05D7\u05D9\u05DD"},pigtails:{part:"hairPigtails",label:"\u05E9\u05EA\u05D9 \u05E6\u05DE\u05D5\u05EA"}},rl={bright:{label:"\u05E2\u05D9\u05E0\u05D9 \u05EA\u05DB\u05DC\u05EA"},golden:{label:"\u05E8\u05D9\u05E1\u05D9\u05DD \u05D0\u05E8\u05D5\u05DB\u05D9\u05DD"},winter:{label:"\u05E0\u05DE\u05E9\u05D9\u05DD \u05D5\u05D7\u05D9\u05D5\u05DA"},sunny:{label:"\u05D2\u05D1\u05D4 \u05DE\u05D5\u05E8\u05DE\u05EA"},nervous:{label:"\u05D7\u05D9\u05D5\u05DA \u05E0\u05D1\u05D5\u05DA"},cheery:{label:"\u05D7\u05D9\u05D5\u05DA \u05E4\u05EA\u05D5\u05D7"},happy:{label:"\u05E6\u05D5\u05D7\u05E7\u05EA"},grin:{label:"\u05D7\u05D9\u05D5\u05DA \u05D2\u05D3\u05D5\u05DC"},sweet:{label:"\u05DE\u05D7\u05D9\u05D9\u05DB\u05EA"},wink:{label:"\u05E0\u05DE\u05E9\u05D9\u05DD \u05E7\u05D8\u05E0\u05D9\u05DD"},freckles:{label:"\u05E0\u05DE\u05E9\u05D9\u05DD"},o:{label:"\u05E9\u05E4\u05EA\u05D9\u05D9\u05DD \u05D5\u05E8\u05D5\u05D3\u05D5\u05EA"},glasses:{label:"\u05DE\u05E9\u05E7\u05E4\u05D9\u05D9\u05DD"},shadow:{label:"\u05E6\u05DC\u05DC\u05D9\u05EA"},smirk:{label:"\u05D2\u05D1\u05D5\u05EA \u05E2\u05D1\u05D5\u05EA"}},Hc=["#5f3109","#91501c","#543324","#a9916d","#58ab41","#62a7c7","#9dc3f7","#77c9d8","#1c8fa7"],Oi={jacket:{body:"torsoWoman",label:"\u05D6\u05F3\u05E7\u05D8",color:"#7d4f96",inner:"#343641"},blouse:{body:"torsoGirl",label:"\u05D7\u05D5\u05DC\u05E6\u05D4 \u05D5\u05E6\u05E2\u05D9\u05E3",color:"#f7f5f0",accent:"#8e1f2f",bracelet:!0},icegown:{body:"torsoWoman",label:"\u05E9\u05DE\u05DC\u05EA \u05E7\u05E8\u05D7",color:"#5eb3e0"},golden:{body:"torsoWoman",label:"\u05E9\u05DE\u05DC\u05D4 \u05D6\u05D4\u05D5\u05D1\u05D4",color:"#f7c81e",accent:"#f5d36c"},snow:{body:"torsoGirl",label:"\u05E4\u05EA\u05D9\u05EA\u05D9 \u05E9\u05DC\u05D2",color:"#7cc4ef"},stars:{body:"torsoGirl",label:"\u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",color:"#3b2466",accent:"#ffc93f"},stripes:{body:"torsoGirl",label:"\u05E4\u05E1\u05D9\u05DD",color:"#3d5fd9",accent:"#e8456b"},hoodie:{body:"torsoGirl",label:"\u05E1\u05D5\u05D5\u05D3\u05E8",color:"#12917f",accent:"#ffffff"},folk:{body:"torsoWoman",label:"\u05D5\u05E1\u05D8 \u05E4\u05E8\u05D7\u05D5\u05E0\u05D9",color:"#1d1b20",accent:"#a9dcd9"},lilac:{body:"torsoWoman",label:"\u05E9\u05DE\u05DC\u05EA \u05DC\u05D9\u05DC\u05DA",color:"#5e3a8c",accent:"#b48fd2"},shells:{body:"torsoGirl",label:"\u05E6\u05D3\u05E4\u05D9\u05DD",color:"#9b6ad6"}},Bi={pencil:{part:"legsWrap",hem:11.25,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E6\u05E8\u05D4",kind:"tweed",panel:!0,color:"#7d4f96",legs:"plain",legsC:"#6e5550",shoes:"#0f0f0f",shoeTop:3.5},pleated:{part:"legsPleated",hem:14.25,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E7\u05E4\u05DC\u05D9\u05DD",kind:"plain",color:"#221a19",belt:"#16110f",buckle:!0,legs:"ribbed",legsC:"#1d4434",shoes:"#4d1a25",shoeTop:7.6,boots:!0},short:{part:"legsShort",hips:"hipsThin",hem:13.75,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E7\u05E6\u05E8\u05D4",kind:"plaid",color:"#c0262f",legs:"plain",legsC:"#f3d2bd",shoes:"#3d5fd9",shoeTop:3.6,bow:"#ffffff"},icegown:{part:"legsGown",hem:.9,label:"\u05E9\u05DE\u05DC\u05EA \u05E7\u05E8\u05D7 \u05D0\u05E8\u05D5\u05DB\u05D4",kind:"ice",color:"#5eb3e0",legs:"plain",legsC:"#a9d9f2",shoes:"#a9d9f2",shoeTop:.6},ballgown:{part:"legsAnkle",over:"skirtBall",hem:6.85,label:"\u05E9\u05DE\u05DC\u05EA \u05E0\u05E9\u05E3",kind:"plain",color:"#f7c81e",accent:"#f5d36c",legs:"plain",legsC:"#f3d2bd",shoes:"#f7c81e",shoeTop:4.2},long:{part:"legsAnkle",hem:6.85,label:"\u05E9\u05DE\u05DC\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4",kind:"snow",color:"#7cc4ef",legs:"plain",legsC:"#f3d2bd",shoes:"#dff3ff",shoeTop:4.2,bow:"#9fd8f5"},starry:{part:"legsAnkle",hem:6.85,label:"\u05E9\u05DE\u05DC\u05EA \u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",kind:"stars",color:"#3b2466",legs:"plain",legsC:"#1b1b1b",shoes:"#1b1b1b",shoeTop:4.2},folk:{part:"legsAnkle",hem:6.85,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05E4\u05E8\u05D7\u05D9\u05DD",kind:"folk",color:"#2c5fb5",belt:"#1d1b20",legs:"plain",legsC:"#1b1b1b",shoes:"#3a2418",shoeTop:4.2},meadow:{part:"legsAnkle",hem:6.85,label:"\u05D7\u05E6\u05D0\u05D9\u05EA \u05DC\u05D9\u05DC\u05DA",kind:"meadow",color:"#b48fd2",legs:"plain",legsC:"#f3d2bd",shoes:"#f4b6d2",shoeTop:4.2},tail:{part:"legsTail",hem:0,label:"\u05D6\u05E0\u05D1 \u05D1\u05EA \u05D9\u05DD",kind:"scales",color:"#58ab41",legs:"plain",legsC:"#58ab41",shoes:"#58ab41",shoeTop:0}},Si={none:{label:"\u05D1\u05DC\u05D9"},shawl:{label:"\u05E6\u05E2\u05D9\u05E3 \u05D0\u05D3\u05D5\u05DD",color:"#7c1828",kind:"wool",fringe:!0},cape:{label:"\u05D2\u05DC\u05D9\u05DE\u05D4",color:"#3b2466",kind:"stars"},snowcape:{label:"\u05D2\u05DC\u05D9\u05DE\u05EA \u05E9\u05DC\u05D2",color:"#bfe6ff",kind:"snow"},frost:{label:"\u05D2\u05DC\u05D9\u05DE\u05D4 \u05E9\u05E7\u05D5\u05E4\u05D4",color:"#7fc2ea",kind:"frost"},folk:{label:"\u05D2\u05DC\u05D9\u05DE\u05D4 \u05D5\u05E8\u05D5\u05D3\u05D4",color:"#9c186f",kind:"folk"}},cs=[{id:"mom",label:"\u05D0\u05DE\u05D0 \u05D1\u05E1\u05D2\u05D5\u05DC",hair:"updo",hairC:"#2c211d",skin:"#d6a284",face:"nervous",eyes:"#543324",top:"jacket",topC:"#7d4f96",bottom:"pencil",bottomC:"#7d4f96",cape:"none"},{id:"teen",label:"\u05E0\u05E2\u05E8\u05D4 \u05E2\u05DD \u05E6\u05DE\u05D4",hair:"swept",hairC:"#5e1a33",skin:"#d19c7c",face:"cheery",eyes:"#91501c",top:"blouse",topC:"#f7f5f0",bottom:"pleated",bottomC:"#221a19",cape:"shawl",capeC:"#7c1828"},{id:"ice",label:"\u05E0\u05E1\u05D9\u05DB\u05EA \u05D4\u05E7\u05E8\u05D7",hair:"icy",hairC:"#f0e7c6",skin:"#f2d3c0",face:"bright",eyes:"#62a7c7",top:"icegown",topC:"#5eb3e0",bottom:"icegown",bottomC:"#5eb3e0",cape:"frost",capeC:"#7fc2ea"},{id:"rose",label:"\u05E0\u05E1\u05D9\u05DB\u05D4 \u05D1\u05E9\u05DE\u05DC\u05D4 \u05D6\u05D4\u05D5\u05D1\u05D4",hair:"rose",hairC:"#5f3109",skin:"#f2d3c0",face:"golden",eyes:"#a9916d",top:"golden",topC:"#f7c81e",bottom:"ballgown",bottomC:"#f7c81e",cape:"none"},{id:"winter",label:"\u05D0\u05D7\u05D5\u05EA \u05E0\u05E1\u05D9\u05DB\u05EA \u05D4\u05E7\u05E8\u05D7",hair:"pigtails",hairC:"#91501c",skin:"#f2d3c0",face:"winter",eyes:"#1c8fa7",top:"folk",topC:"#1d1b20",bottom:"folk",bottomC:"#2c5fb5",cape:"folk",capeC:"#9c186f"},{id:"braid",label:"\u05E0\u05E1\u05D9\u05DB\u05D4 \u05E2\u05DD \u05E6\u05DE\u05D4 \u05D0\u05E8\u05D5\u05DB\u05D4",hair:"longbraid",hairC:"#f6d45a",skin:"#f2d3c0",face:"sunny",eyes:"#58ab41",top:"lilac",topC:"#5e3a8c",bottom:"meadow",bottomC:"#b48fd2",cape:"none"},{id:"mermaid",label:"\u05D1\u05EA \u05D4\u05D9\u05DD",hair:"curls",hairC:"#c8281c",skin:"#f2d3c0",face:"o",eyes:"#77c9d8",top:"shells",topC:"#9b6ad6",bottom:"tail",bottomC:"#58ab41",cape:"none"},{id:"star",label:"\u05DE\u05DB\u05E9\u05E4\u05EA \u05D4\u05DB\u05D5\u05DB\u05D1\u05D9\u05DD",hair:"side",hairC:"#b7a6e8",skin:"#e8b996",face:"wink",eyes:"#9dc3f7",top:"stars",topC:"#3b2466",bottom:"starry",bottomC:"#3b2466",cape:"cape",capeC:"#3b2466"}];var wn={torso:25.3,head:25.3+18.36},x4={15:"#f4f2ec",0:"#1b1b1b",80:"#c9ccd1",9:"#a9d9f0",14:"#f2c318",29:"#ff9ecd",120:"#deea92"},y4={};var xd={legs:"bottom",skirt:"bottom",hips:"bottom",torso:"top",armR:"top",armL:"top",cape:"cape",head:"head",hair:"hair"},Ks={x:4.4,y:4.72,z:-1.48};function v4(i,t){let a=new Float32Array(4032),o=new z;for(let{geo:l,mat:h,skip:u}of i){let d=l.attributes.position;for(let f=0;f<d.count;f++){if(o.fromBufferAttribute(d,f).applyMatrix4(h),u&&u(o))continue;let g=Math.floor((o.y- -20)/28*56);if(g<0||g>=56)continue;let x=Math.atan2(o.x,-(o.z-t)),p=Math.hypot(o.x,o.z-t),m=(Math.round(x/(2*Math.PI)*72)%72+72)%72;p>a[g*72+m]&&(a[g*72+m]=p)}}let c=new Float32Array(4032);for(let l=0;l<56;l++)for(let h=0;h<72;h++){let u=0;for(let d=-1;d<=2;d++)for(let f=-4;f<=4;f++){let g=l+d;g<0||g>=56||(u=Math.max(u,a[g*72+(h+f+72)%72]))}c[l*72+h]=u}return{at(l,h){let u=ae.clamp((h- -20)/28*56,0,54.999),d=(l/(2*Math.PI)*72%72+72)%72,f=Math.floor(u),g=Math.floor(d),x=u-f,p=d-g,m=(g+1)%72,b=Math.min(f+1,55);return ae.lerp(ae.lerp(c[f*72+g],c[f*72+m],p),ae.lerp(c[b*72+g],c[b*72+m],p),x)}}}function _d(i,t){let e=document.createElement("canvas");e.width=1024,e.height=1024;let n=e.getContext("2d");if(n.fillStyle=t,n.fillRect(0,0,1024,940),i==="wool"){for(let[r,a,o,c]of[[0,3,ne(t,.18),.3],[12,3,Pt(t,.45),.45],[86,2,ne(t,.15),.22],[96,3,Pt(t,.45),.4]]){n.globalAlpha=c,n.fillStyle=o;for(let l=r;l<1194;l+=170)n.fillRect(l,0,a,940),n.fillRect(0,l,1024,a)}n.globalAlpha=.06,n.strokeStyle="#fff";for(let r=-1024;r<1024;r+=5)n.beginPath(),n.moveTo(r,940),n.lineTo(r+940,0),n.stroke();n.globalAlpha=1}else if(i==="plaid"){for(let[r,a,o,c]of[[0,46,Pt(t,.5),.6],[70,12,"#e9c46a",.55],[100,6,"#141018",.5],[128,20,ne(t,.25),.35]]){n.globalAlpha=c,n.fillStyle=o;for(let l=r;l<1194;l+=170)n.fillRect(l,0,a,940),n.fillRect(0,l,1024,a)}n.globalAlpha=.1,n.strokeStyle="#fff";for(let r=-1024;r<1024;r+=6)n.beginPath(),n.moveTo(r,940),n.lineTo(r+940,0),n.stroke();n.globalAlpha=1}else if(i==="stars"){let r=n.createLinearGradient(0,0,0,940);r.addColorStop(0,t),r.addColorStop(1,Pt(t,.35)),n.fillStyle=r,n.fillRect(0,0,1024,940);let a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<60;c++)sl(n,o()*1024,60+o()*860,8+o()*14,o()<.7?"#ffc93f":"#fff4c8",o()*3)}else if(i==="folk"){let r=n.createLinearGradient(0,0,1024,0);for(let a=0;a<=8;a++)r.addColorStop(a/8,a%2?Pt(t,.1):t);n.fillStyle=r,n.fillRect(0,0,1024,940),n.fillStyle=Pt(t,.3),n.fillRect(0,820,1024,120),n.fillStyle="#f2c318",n.fillRect(0,816,1024,6),n.fillRect(0,930,1024,6);for(let a=0;a<16;a++){let o=(a+.5)*64,c=876;n.fillStyle="#5da83c";for(let l of[-1,1])n.beginPath(),n.ellipse(o+l*20,c+6,13,5,l*.5,0,7),n.fill();Xn(n,o,c,22,a%2?"#f2c318":"#f6a6cf",a%2?"#e8559a":"#f2c318",6)}}else if(i==="frost"){n.fillStyle=t,n.fillRect(0,0,1024,940);let r=23,a=()=>(r=r*16807%2147483647)/2147483647;for(let o=0;o<110;o++){let c=940*Math.sqrt(a());Dn(n,a()*1024,30+c*.95,6+22*(c/940)**1.5*a()+4,`rgba(255,255,255,${.55+.45*c/940})`,2+2.5*c/940)}for(let[o,c,l]of[[.5,.5,88],[.36,.66,56],[.64,.64,60],[.44,.86,48],[.57,.87,52],[.5,.26,46],[.29,.88,40],[.71,.88,42],[.38,.36,32],[.62,.37,34]])Dn(n,o*1024,c*940,l,"rgba(255,255,255,.95)",l*.09),Dn(n,o*1024,c*940,l*.42,"rgba(255,255,255,.95)",l*.06);for(let o=0;o<900;o++)n.fillStyle=`rgba(255,255,255,${.4+a()*.6})`,n.beginPath(),n.arc(a()*1024,a()*940,1+a()*2,0,7),n.fill()}else{let r=n.createLinearGradient(0,0,0,940);r.addColorStop(0,ne(t,.5)),r.addColorStop(1,t),n.fillStyle=r,n.fillRect(0,0,1024,940);let a=11,o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<50;c++)Dn(n,o()*1024,60+o()*860,10+o()*16,"rgba(255,255,255,.9)",3)}if(n.clearRect(0,940,1024,84),i==="plaid"||i==="wool"){n.strokeStyle=Pt(t,.15),n.lineWidth=5,n.lineCap="round";for(let r=4;r<1024;r+=11)n.beginPath(),n.moveTo(r,936),n.quadraticCurveTo(r+3,975,r-1,1020),n.stroke()}else i==="stars"?(n.fillStyle="#ffc93f",n.fillRect(0,940,1024,84),n.fillStyle="#c4830c",n.fillRect(0,1004,1024,20)):i==="frost"?(n.fillStyle="#ffffff",n.fillRect(0,940,1024,30)):i==="folk"?(n.fillStyle=Pt(t,.45),n.fillRect(0,940,1024,84)):(n.fillStyle="#ffffff",n.fillRect(0,940,1024,84));let s=Bc(e);return s.wrapS=Cn,s}function M4(i,t){let e=Si[i.cape];if(!e||!e.kind)return null;let n=-1.4,s=v4(t,n),r=e.kind==="wool",a=e.kind==="plaid"||r?2.55:e.kind==="frost"?2.3:2.75,o=e.kind==="frost",c=e.kind==="plaid"?-16.8:r?-17.6:o?-24.6:-20.5,l=O=>{let k=Math.abs(O)/a;if(o){let V=ae.smoothstep(k,.68,.97);return ae.lerp(c,6.4,V)}if(r){let V=ae.smoothstep(k,.5,.8);return k>.82?ae.lerp(3.2,1.7,(k-.82)/.18):ae.lerp(c,3.2,V)}let P=ae.smoothstep(k,0,.62),H=ae.lerp(c,3.2,Math.pow(P,.9));return k>.62?ae.lerp(3.2,e.kind==="plaid"?1.4:2.6,(k-.62)/.38):H},h=90,u=46,d=3,f=7.45,g=.32,x=e.fringe?1.3:o?.35:.7,p=[],m=[],b=[],R=[],E=(O,k)=>{let P=0;for(let H=f;H>=k-.01;H-=.5)P=Math.max(P,s.at(O,H));return Math.max(P,s.at(O,k))+g+(f-k)*(o?.07:.03)},C=f-c,S=a*2*5.4/C,_=(O,k)=>{let P=p.length/3;for(let H=0;H<=O;H++)for(let V=0;V<=h;V++){let Y=V/h*2-1,J=Y*a,[q,et]=k(H/O,J),ot=E(J,q);p.push(Math.sin(J)*ot,q,n-Math.cos(J)*ot),m.push(.5+Y*.5*Math.min(1,S),et)}for(let H=0;H<O;H++)for(let V=0;V<h;V++){let Y=P+H*(h+1)+V,J=Y+1,q=Y+h+1,et=q+1;b.push(Y,q,J,J,q,et)}},T=940/1024;_(u,(O,k)=>{let P=ae.lerp(f,l(k),O);return[P,1-(f-P)/C*T]}),_(d,(O,k)=>[l(k)-O*x+.001,(1-T)*(1-O)*.98]);let N=new Je;N.setAttribute("position",new Ae(p,3)),N.setAttribute("uv",new Ae(m,2)),N.setIndex(b),N.computeVertexNormals();let L=new pn(o?{map:_d(e.kind,i.capeC||e.color),roughness:.3,transparent:!0,opacity:.6,depthWrite:!1,side:mn,sheen:.25,sheenColor:new Bt("#d8f0ff"),sheenRoughness:.3,clearcoat:.4}:{map:_d(e.kind,i.capeC||e.color),roughness:e.kind==="plaid"||r?.85:.55,sheen:r?.35:1,sheenRoughness:.6,sheenColor:new Bt(ne(i.capeC||e.color,r?.15:.4)),side:mn,alphaTest:.5}),U=new _e(N,L);return U.castShadow=!0,U.receiveShadow=!0,U.userData.own=[N,L,L.map],U}var al=new Map,js=class{constructor(t,{res:e=1}={}){this.parts=t,this.res=e,this.root=new ve,this.slot={},this.spec={}}print(t,e,n,s){let r=s&&`${t}|${this.res}|${s}`,a=r&&al.get(r);if(a)return a.n++,a.m;let o=Fi[t],c=id({W:o.W*this.res,H:o.H*this.res});e(c);let l=Bc(c),h=gd(Fi[t],l,n);return h.userData.own=[l,h],r&&(h.userData.key=r,al.set(r,{m:h,n:1})),h}piece(t,e){return e.userData.piece=t,e.userData.home={p:e.position.clone(),q:e.quaternion.clone()},e.traverse(n=>{n.isMesh&&(n.userData.piece=t)}),e}slotOf(t,e,n){let s=new ve;return s.userData.cat=e.userData.cat,s.position.y=n,s.add(this.piece(t,e)),s}mesh(t,e,n){let s=new ve;for(let r of this.parts[t]){let a=x4[r.code],o=new _e(r.geo,a?y4[r.code]||=Jr(md(a,.3)):e);o.castShadow=!0,o.receiveShadow=!0,o.userData.cat=n,s.add(o)}return s.userData.cat=n,s}diff(t){let e=this.spec,n=new Set;return(e.bottom!==t.bottom||e.bottomC!==t.bottomC)&&n.add("bottom"),(e.top!==t.top||e.topC!==t.topC||e.skin!==t.skin)&&n.add("top"),(e.face!==t.face||e.skin!==t.skin||e.eyes!==t.eyes)&&n.add("head"),(e.hair!==t.hair||e.hairC!==t.hairC)&&n.add("hair"),(e.cape!==t.cape||e.capeC!==t.capeC||n.has("top")||n.has("bottom"))&&n.add("cape"),n}build(t,e){let n={},s=t.skin;if(e.has("bottom")){let r=Bi[t.bottom],a=t.bottomC||r.color,o=this.print("hips",l=>ud(l,{...r,color:a},r.hem),{legs:{hem:r.hem}},`${t.bottom}|${a}`),c=n.bottom=new ve;if(c.userData.cat="bottom",c.userData.own=o.userData.own,c.add(this.piece("legs",this.mesh(r.part,o,"bottom")),this.piece("hips",this.mesh(r.hips||"hips",o,"bottom"))),r.over){let l=this.print("skirt",u=>dd(u,{...r,color:a}),{},`${t.bottom}|${a}`),h=this.mesh(r.over,l,"bottom");for(let u of h.children)u.scale.set(.93,.86,.93);c.add(this.piece("skirt",h)),c.userData.own=[...o.userData.own,...l.userData.own]}}if(e.has("top")){let r=Oi[t.top],a={...r,kind:t.top,color:t.topC||r.color,skin:s},o=`${t.top}|${a.color}|${s}`,c=this.print("torso",u=>Oc(u,a),{hands:!0},o),l=hd.has(t.top)?this.print("torso",u=>Oc(u,{...a,arms:!0}),{hands:!0},o+"|arms"):c;for(let u of new Set([c,l]))u.userData.u.uSkin.value.set(s);let h=n.top=new ve;h.userData.cat="top",h.position.y=wn.torso,h.userData.own=l===c?c.userData.own:[...c.userData.own,...l.userData.own],h.add(this.piece("torso",this.mesh(r.body,c,"top")));for(let[u,d]of[["armR",-1],["armL",1]]){let f=new ve,g=this.mesh(u,l,"top");f.position.set(d*Ks.x,Ks.y,Ks.z),g.position.set(-d*Ks.x,-Ks.y,-Ks.z),f.add(g),h.add(this.piece(u,f))}}if(e.has("head")){let r=this.print("head",c=>cd(c,{skin:s,face:t.face,eyes:t.eyes}),{skin:!0},`${s}|${t.face}|${t.eyes}`);r.userData.u.uSkin.value.set(s);let a=ld(t.face),o=r.userData.u;o.tShut.value=a.tex,o.uShutBox.value.copy(a.box),o.uLid.value.copy(a.lid),n.head=this.slotOf("head",this.mesh("head",r,"head"),wn.head),n.head.userData.own=r.userData.own}if(e.has("hair")){let r=pd(t.hairC),a=this.mesh(Js[t.hair].part,r,"hair");a.userData.own=[r],n.hair=this.slotOf("hair",a,wn.head),n.hair.userData.own=[r]}if(e.has("cape")){let r=n.top||this.slot.top,a=n.bottom||this.slot.bottom,o=[];for(let[h,u]of[[r,wn.torso],[a,0]])h&&h.traverse(d=>{d.isMesh&&o.push({geo:d.geometry,mat:new re().makeTranslation(0,u-wn.torso,0),skip:h===r?f=>Math.abs(f.x)>6.3&&f.y<3.4||f.y>7.6:null})});let c=M4(t,o),l=new ve;l.userData.cat="cape",c&&(c.userData.cat="cape",l.add(c)),n.cape=this.slotOf("cape",l,wn.torso)}return n}place(t,e=!1){let n=[];for(let s in t)this.slot[s]&&(n.push(this.slot[s]),e||this.drop(this.slot[s])),this.slot[s]=t[s],this.root.add(t[s]);return n}drop(t){t.removeFromParent();let e=new Set,n=new Set;t.traverse(s=>{if(s.isMesh){s.geometry.userData.shared||e.add(s.geometry);for(let r of[].concat(s.material))n.add(r)}});for(let s of n){let r=s.userData.key&&al.get(s.userData.key);r&&--r.n>0||(r&&al.delete(s.userData.key),e.add(s),s.map&&e.add(s.map),s.userData.u&&e.add(s.userData.u.tPrint.value))}for(let s of e)s.dispose()}set(t){let e=this.diff(t),n=this.build(t,e);return this.place(n),this.spec={...t},e}};var qn=8,Kr=3.2,oe=16,ol=60,S4=400,yd=6,Vc=["brick2x4","brick2x2","brick1x4","brick1x2","brick1x1","plate2x4","plate2x2","plate1x2","tile2x2","slope2x2","slope1x2","arch1x4","round2x2","round1x1","cone1x1","flower1x1","tree"],ki="#aee9ef",cl=["#c91a09","#fe8a18","#f2cd37","#bbe90b","#237841","#36aebf","#0055bf","#8346c2","#e4adc8","#f4f4f4","#a0a5a9","#1b2a34","#582a12","#e4cd9e",ki],jr=["#7cc4ef","#4f9e45","#e9f1ff","#e4cd9e","#4f86d6","#a0a5a9"],Gc={fx:2,fz:2,occ:14},ll=class{constructor(t,e){this.fx=e,this.group=new ve,this.bricks=[],this.undoes=[],this.mats=new Map,this.top=new Int16Array(oe*oe),this.info={};for(let a of Vc){let o=t[a];if(!o)continue;let c=new $e;o.forEach(f=>c.union(f.geo.boundingBox));let l=(c.min.x+c.max.x)/2,h=(c.min.z+c.max.z)/2,u=o.map(f=>{let g=f.geo.clone();return g.translate(-l,0,-h),g.computeBoundingBox(),g.computeBoundingSphere(),g.userData.shared=!0,g}),d=Math.round(-c.min.y/Kr);this.info[a]={geos:u,fx:Math.max(1,Math.round((c.max.x-c.min.x)/qn)),fz:Math.max(1,Math.round((c.max.z-c.min.z)/qn)),below:d,occ:d+Math.floor(c.max.y/Kr+.1)}}this.plateMat=new pn({color:jr[0],roughness:.4,clearcoat:.55,clearcoatRoughness:.12,ior:1.53});let n=new _e(new ti(oe*qn,Kr,oe*qn),this.plateMat);n.position.y=-Kr/2;let s=new Tr(new Qi(2.4,2.4,1.7,22),this.plateMat,oe*oe),r=new re;for(let a=0;a<oe;a++)for(let o=0;o<oe;o++)s.setMatrixAt(a*oe+o,r.makeTranslation((a+.5-oe/2)*qn,.85,(o+.5-oe/2)*qn));for(let a of[n,s])a.receiveShadow=!0,a.castShadow=!0,a.userData.plate=!0,this.group.add(a);this.plate=[n,s]}mat(t){return this.mats.has(t)||this.mats.set(t,Jr(t===ki?new pn({color:t,roughness:.06,transparent:!0,opacity:.55,clearcoat:1}):new pn({color:t,roughness:.38,clearcoat:.6,clearcoatRoughness:.1,ior:1.53}))),this.mats.get(t)}setPlate(t){this.plateColor=t,this.plateMat.color.set(t)}size(t,e){if(t==="doll")return[Gc.fx,Gc.fz];let n=this.info[t];return e&1?[n.fz,n.fx]:[n.fx,n.fz]}occ(t){return t==="doll"?Gc.occ:this.info[t].occ}get dolls(){return this.bricks.filter(t=>t.kind==="doll")}fit(t,e,n,s,r){let[a,o]=this.size(t,e),c=ae.clamp(n-(a-1>>1),0,oe-a),l=ae.clamp(s-(o-1>>1),0,oe-o),h=r?this.heights(r):this.top,u=0;for(let d=c;d<c+a;d++)for(let f=l;f<l+o;f++)u=Math.max(u,h[d*oe+f]);return{i0:c,j0:l,lvl:u}}heights(t){let e=new Int16Array(oe*oe),n=(s,r,a,o,c)=>{for(let l=s;l<s+a;l++)for(let h=r;h<r+o;h++)e[l*oe+h]=Math.max(e[l*oe+h],c)};for(let s of this.bricks)if(s!==t&&!s.carry){let[r,a]=this.size(s.kind,s.r);n(s.i0,s.j0,r,a,s.lvl+this.occ(s.kind))}return e}refresh(){this.top=this.heights(null)}settle(t=!0){let e=new Int16Array(oe*oe),n=[];for(let s of[...this.bricks].filter(r=>!r.carry).sort((r,a)=>r.lvl-a.lvl)){let[r,a]=this.size(s.kind,s.r),o=0;for(let c=s.i0;c<s.i0+r;c++)for(let l=s.j0;l<s.j0+a;l++)o=Math.max(o,e[c*oe+l]);o<s.lvl&&(n.push([s,s.lvl]),s.lvl=o);for(let c=s.i0;c<s.i0+r;c++)for(let l=s.j0;l<s.j0+a;l++)e[c*oe+l]=Math.max(e[c*oe+l],s.lvl+this.occ(s.kind))}this.refresh();for(let[s]of n)s.obj&&this.move(s,t,!0);return t&&n.length&&this.undoes.length&&(this.undoes[this.undoes.length-1].fell=n),n}pos(t,e,n,s,r){let[a,o]=this.size(t,e);return new z((n+a/2-oe/2)*qn,(r+(t==="doll"?0:this.info[t].below))*Kr,(s+o/2-oe/2)*qn)}cellOf(t){let e=this.group.worldToLocal(t.point.clone()),n=t.face?t.face.normal.clone().transformDirection(t.object.matrixWorld):new z(0,1,0),s=new rn;this.group.getWorldQuaternion(s),n.applyQuaternion(s.invert()),n.y<.5&&!t.object.userData.plate&&e.addScaledVector(n.setY(0).normalize(),qn*.55);let r=Math.floor(e.x/qn+oe/2),a=Math.floor(e.z/qn+oe/2);return r>=0&&a>=0&&r<oe&&a<oe?[r,a]:null}mesh(t){let e;if(t.kind==="doll")e=this.fx.doll(t),e.traverse(n=>{n.isMesh&&(n.userData.brick=t)});else{e=new ve;for(let n of this.info[t.kind].geos){let s=new _e(n,this.mat(t.color));s.castShadow=t.color!==ki,s.receiveShadow=!0,s.userData.brick=t,e.add(s)}}return e.rotation.y=t.r*Math.PI/2,e.position.copy(this.pos(t.kind,t.r,t.i0,t.j0,t.lvl)),e}remake(t){if(!t.obj)return;let e=t.obj;t.obj=this.mesh(t),t.obj.position.copy(e.position),t.obj.rotation.y=e.rotation.y,this.group.add(t.obj),e.removeFromParent(),this.fx.free(e)}ghostOf(t){let e=new ve;if(e.userData.kind=t,t==="doll"){let n=new _e(new Qi(7.4,7.4,1.2,40),this.ghMat);n.position.y=.6,e.add(n);let s=new _e(new Qi(3.4,4.6,40,24,1,!0),this.ghMat);s.position.y=20,e.add(s)}else for(let n of this.info[t].geos)e.add(new _e(n,this.ghMat));return e}preview(t,e,n,s){if(!s||!(this.info[t]||t==="doll"))return this.gh&&(this.gh.visible=!1),!1;let r=this.fit(t,n,s[0],s[1]),a=this.room(t)&&r.lvl+this.occ(t)<=ol;(!this.gh||this.gh.userData.kind!==t)&&(this.gh&&this.gh.removeFromParent(),this.ghMat=this.ghMat||new Os({transparent:!0,opacity:.5,depthWrite:!1,roughness:.5}),this.gh=this.ghostOf(t),this.group.add(this.gh));let o=new Bt(a?t==="doll"?"#d9c2ff":e:"#ff3355");return this.ghMat.color.copy(o),this.ghMat.emissive.copy(o).multiplyScalar(.35),this.gh.rotation.y=n*Math.PI/2,this.gh.position.copy(this.pos(t,n,r.i0,r.j0,r.lvl)),this.gh.visible=!0,a}nope(){let t=this.gh;if(!t||!t.visible)return;let e=t.position.x;this.fx.tween(300,n=>{t.position.x=e+Math.sin(n*Math.PI*6)*(1-n)*1.6},()=>{t.position.x=e})}room(t){return t==="doll"?this.dolls.length<yd:this.bricks.length-this.dolls.length<S4}place(t,e,n,s,r=!0){if(!this.room(t))return null;let a=this.fit(t,n,s[0],s[1]);if(a.lvl+this.occ(t)>ol)return null;let o={kind:t,color:e,r:n,...a};return this.put(o,r),this.undoes.push({op:"add",rec:o}),o}put(t,e){t.obj=this.mesh(t),this.group.add(t.obj),this.bricks.push(t),this.refresh(),e&&this.drop(t.obj)}take(t,e){this.bricks.splice(this.bricks.indexOf(t),1),this.refresh();let n=t.obj;t.obj=null;let s=()=>{n.removeFromParent(),t.kind==="doll"&&this.fx.free(n)};if(!e){s();return}let r=n.position.y;this.fx.tween(240,a=>{let o=a*a;n.scale.setScalar(1-o*.9),n.position.y=r+o*6,n.rotation.y+=.08},s)}remove(t){this.take(t,!0),this.undoes.push({op:"del",rec:t}),this.settle()}riders(t){let e=[],n=[t],s=(r,a)=>{let[o,c]=this.size(r.kind,r.r),[l,h]=this.size(a.kind,a.r);return r.i0<a.i0+l&&a.i0<r.i0+o&&r.j0<a.j0+h&&a.j0<r.j0+c};for(;n.length;){let r=n.pop(),a=r.lvl+this.occ(r.kind);for(let o of this.bricks)o!==t&&!e.includes(o)&&o.lvl===a&&s(r,o)&&(e.push(o),n.push(o))}return e}lift(t){t.group=[t,...this.riders(t)];for(let n of t.group)n.carry={i0:n.i0,j0:n.j0,lvl:n.lvl,r:n.r};t.to=null,this.refresh();let e=t.group.map(n=>n.obj);this.fx.tween(140,n=>{for(let s of e)s.scale.setScalar(1+.06*this.fx.ease(n))})}fitGroup(t,e){let n=t.carry,[s,r]=this.size(t.kind,t.r),a=e[0]-(s-1>>1)-n.i0,o=e[1]-(r-1>>1)-n.j0;for(let h of t.group){let[u,d]=this.size(h.kind,h.r);a=ae.clamp(a,-h.carry.i0,oe-u-h.carry.i0),o=ae.clamp(o,-h.carry.j0,oe-d-h.carry.j0)}let c=0,l=0;for(let h of t.group){let[u,d]=this.size(h.kind,h.r),f=h.carry.i0+a,g=h.carry.j0+o,x=h.carry.lvl-n.lvl;for(let p=f;p<f+u;p++)for(let m=g;m<g+d;m++)c=Math.max(c,this.top[p*oe+m]-x);l=Math.max(l,x+this.occ(h.kind))}return{di:a,dj:o,lvl:c,ok:c+l<=ol}}placeGroup(t,e,n){for(let s of t.group){let r=this.pos(s.kind,s.r,s.carry.i0+e.di,s.carry.j0+e.dj,e.lvl+s.carry.lvl-t.carry.lvl);s.obj.position.copy(r),s.obj.position.y+=n}}hover(t,e,n){if(e){let s=this.fitGroup(t,e);if(t.to=s.ok?s:null,this.placeGroup(t,s,5),!s.ok){this.preview(t.kind,t.color,t.r,e);return}}else if(t.to="away",n){let s=t.obj.position.clone();t.obj.position.set(n.x,Math.max(n.y,0)+5,n.z);let r=t.obj.position.clone().sub(s);for(let a of t.group)a!==t&&a.obj.position.add(r)}this.preview(null)}land(t){let e=t.group,n=t.to,s=e.map(r=>r.carry);delete t.to,delete t.group,this.preview(null);for(let r of e)r.obj.scale.setScalar(1);if(n==="away"){for(let r of e)delete r.carry;this.refresh();for(let r of e)this.take(r,!0);return this.undoes.push({op:"clear",recs:e}),this.settle(),"away"}e.forEach((r,a)=>{let o=s[a];Object.assign(r,n?{i0:o.i0+n.di,j0:o.j0+n.dj,lvl:n.lvl+o.lvl-s[0].lvl}:o),delete r.carry}),this.refresh();for(let r of e)this.move(r,!0,r===t);return n&&(n.di||n.dj||n.lvl!==s[0].lvl)?(this.undoes.push({op:"move",recs:e,prev:s}),this.settle(),"moved"):"back"}paint(t,e){return t.kind==="doll"||t.color===e?!1:(this.undoes.push({op:"paint",rec:t,prev:t.color}),this.recolor(t,e),!0)}recolor(t,e){t.color=e;let n=this.mat(e);t.obj.traverse(r=>{r.isMesh&&(r.material=n,r.castShadow=e!==ki)});let s=t.obj;this.fx.tween(220,r=>{let a=Math.sin(r*Math.PI);s.scale.set(1+a*.06,1+a*.1,1+a*.06)},()=>s.scale.setScalar(1))}turn(t){let e={r:t.r,i0:t.i0,j0:t.j0,lvl:t.lvl},[n,s]=this.size(t.kind,t.r),r=t.i0+(n-1>>1),a=t.j0+(s-1>>1),o=(t.r+1)%4,c=this.fit(t.kind,o,r,a,t);Object.assign(t,{r:o,...c}),this.refresh(),this.move(t,!0),this.undoes.push({op:"turn",rec:t,prev:e}),this.settle()}move(t,e,n=!1){let s=t.obj,r=s.position.clone(),a=s.rotation.y,o=this.pos(t.kind,t.r,t.i0,t.j0,t.lvl),c=t.r*Math.PI/2;for(;c<a-.01;)c+=Math.PI*2;if(!e){s.position.copy(o),s.rotation.y=c;return}this.fx.tween(n?200:300,l=>{let h=this.fx.ease(l);s.position.lerpVectors(r,o,h),n||(s.position.y+=Math.sin(l*Math.PI)*4),s.rotation.y=a+(c-a)*h},n?()=>{this.fx.land&&this.fx.land(s),this.fx.tween(170,l=>{let h=Math.sin(l*Math.PI);s.scale.set(1+h*.035,1-h*.07,1+h*.035)},()=>s.scale.setScalar(1))}:null)}clear(){if(!this.bricks.length)return!1;let t=[...this.bricks];return t.forEach((e,n)=>setTimeout(()=>e.obj&&this.take(e,!0),Math.min(600,n*12))),this.undoes.push({op:"clear",recs:t}),!0}undo(){let t=this.undoes.pop();if(!t)return!1;if(t.fell)for(let[e,n]of t.fell)e.lvl=n;if(t.op==="add")this.take(t.rec,!0);else if(t.op==="del")this.put(t.rec,!0);else if(t.op==="turn")Object.assign(t.rec,t.prev),this.refresh(),this.move(t.rec,!0);else if(t.op==="move"){t.recs.forEach((e,n)=>Object.assign(e,t.prev[n])),this.refresh();for(let e of t.recs)e.obj&&this.move(e,!0)}else t.op==="paint"?this.recolor(t.rec,t.prev):t.op==="clear"&&t.recs.forEach(e=>this.put(e,!0));if(t.fell){this.refresh();for(let[e]of t.fell)e.obj&&this.bricks.includes(e)&&this.move(e,!0)}return!0}drop(t){let e=t.position.y;t.position.y=e+14,t.scale.setScalar(.6),this.fx.tween(260,n=>{let s=n*n;t.position.y=e+14*(1-s),t.scale.setScalar(.6+.4*Math.min(1,n*1.4))},()=>{t.position.y=e,this.fx.land&&this.fx.land(t),this.fx.tween(170,n=>{let s=Math.sin(n*Math.PI);t.scale.set(1+s*.035,1-s*.07,1+s*.035)},()=>t.scale.setScalar(1))})}save(){return{v:2,plate:this.plateColor,b:this.bricks.map(t=>{let e=t.carry||t;return[t.kind,t.color,e.i0,e.j0,e.lvl,e.r]})}}load(t){for(let n of[...this.bricks])this.take(n,!1);this.undoes=[],this.setPlate(t&&jr.includes(t.plate)?t.plate:jr[0]);let e=(n,s)=>ae.clamp(n|0,0,oe-s);for(let n of t&&Array.isArray(t.b)&&t.b||[]){let[s,r,a,o,c,l]=n;if(s==="doll"?!this.fx.dollOK(r)||this.dolls.length>=yd:!this.info[s]||!cl.includes(r))continue;let[h,u]=this.size(s,l&3);this.put({kind:s,color:r,i0:e(a,h),j0:e(o,u),lvl:ae.clamp(c|0,0,ol),r:l&3},!1)}if(this.settle(!1),t&&t.v!==2&&Array.isArray(t.d)&&!this.dolls.length){let n=this.fit("doll",0,ae.clamp(t.d[0]|0,0,oe-1),ae.clamp(t.d[1]|0,0,oe-1));this.put({kind:"doll",color:"me",r:0,...n},!1)}return!!t}};var vd="kesem-dolls-v1",Md="kesem-build-v1",Qs=matchMedia("(prefers-reduced-motion: reduce)").matches,Qr=i=>1-Math.pow(1-i,4),b4=i=>i*i*i,T4={doll:'<circle cx="12" cy="5.6" r="3.1"/><path d="M7.2 21l1.9-8.6h5.8l1.9 8.6z"/><path d="M9.1 12.4L6 15.6M14.9 12.4l3.1 3.2"/>',hair:'<path d="M5.5 19.5V12a6.5 6.5 0 0 1 13 0v7.5"/><path d="M8.6 9.6c2.4 1.9 4.6 1.9 7 0M5.5 19.5c1.4-.4 2.2-1.5 2.4-3M18.5 19.5c-1.4-.4-2.2-1.5-2.4-3"/>',face:'<circle cx="12" cy="12" r="8.6"/><path d="M8.4 14.2c1.9 2.4 5.3 2.4 7.2 0"/><path d="M9.2 9.4v1.2M14.8 9.4v1.2"/>',top:'<path d="M8.3 4.2L3.4 7.8l2.4 3.4 2.3-1.4V20h7.8V9.8l2.3 1.4 2.4-3.4-4.9-3.6c-.6 1.5-2 2.4-3.7 2.4s-3.1-.9-3.7-2.4z"/>',bottom:'<path d="M8.2 4.5h7.6L20 19.5H4z"/><path d="M8.2 7.6h7.6M10 7.6L8.8 19.5M14 7.6l1.2 11.9"/>',cape:'<path d="M9 4h6l5.2 15.6c-2.8 1.3-5.2-.6-8.2-.6s-5.4 1.9-8.2.6z"/><path d="M9.6 4.2c.6 2.2 4.2 2.2 4.8 0"/>',mix:'<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="8.5" cy="8.5" r="1.4" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',apart:'<path d="M12 2.8v6.4M9 5.8l3-3 3 3M12 21.2v-6.4M9 18.2l3 3 3-3M4.5 12h15"/>',spin:'<path d="M19.6 12.6A7.7 7.7 0 1 1 17 6.2"/><path d="M19.6 3.6v4.3h-4.3"/>',home:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',skin:'<path d="M7 20v-8.5a1.6 1.6 0 0 1 3.2 0V10a1.6 1.6 0 0 1 3.2 0v1a1.6 1.6 0 0 1 3.2 0v1.2a1.6 1.6 0 0 1 3.2 0V16a6 6 0 0 1-6 6h-1.6A5.2 5.2 0 0 1 7 20z"/>',eye:'<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',none:'<circle cx="12" cy="12" r="8"/><path d="M6.4 17.6L17.6 6.4"/>',brick:'<path d="M3 10.5h18v9H3z"/><path d="M5.5 10.5V8.2h4v2.3M14.5 10.5V8.2h4v2.3"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',turn:'<path d="M4.4 11.4A7.7 7.7 0 0 1 17.8 6.6"/><path d="M18.2 2.6v4.3h-4.3"/><path d="M8 13h8v7H8z"/>',erase:'<path d="M20 20H9.5L4.2 14.7a1.6 1.6 0 0 1 0-2.3l8.2-8.2a1.6 1.6 0 0 1 2.3 0l5.1 5.1a1.6 1.6 0 0 1 0 2.3L12 19.5"/><path d="M8.4 8.6l7 7"/>',trash:'<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',paint:'<path d="M20.4 3.6l-8.3 8.3"/><path d="M12.1 11.9c-1.7-1.6-4.6-1-5.5 1.3-.7 1.7-.3 3.5-2.6 5.2 3.4 1 7.4.2 8.8-2.3.8-1.4.7-3-.7-4.2z"/>',plate:'<path d="M2.5 15l9.5 4.5 9.5-4.5L12 10.5z"/><path d="M8 13.5v-1.3M12 11.8v-1.3M16 13.5v-1.3M12 15.6v-1.3"/>'},on=i=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${T4[i]}</svg>`,Sd=[{id:"doll",label:"\u05D1\u05D5\u05D1\u05D5\u05EA",tint:"#8346c2",edge:"#552a8a"},{id:"hair",label:"\u05E9\u05D9\u05E2\u05E8",tint:"#d94b76",edge:"#962d4f"},{id:"face",label:"\u05E4\u05E0\u05D9\u05DD",tint:"#e97b27",edge:"#a4500d"},{id:"top",label:"\u05D7\u05D5\u05DC\u05E6\u05D4",tint:"#3d5fd9",edge:"#26399a"},{id:"bottom",label:"\u05D7\u05E6\u05D0\u05D9\u05EA",tint:"#12917f",edge:"#0a5d52"},{id:"cape",label:"\u05D2\u05DC\u05D9\u05DE\u05D4",tint:"#b8455d",edge:"#7d2639"}],E4={hair:Js,face:rl,top:Oi,bottom:Bi,cape:Si},w4={hair:["hair"],face:["head"],top:["top","cape"],bottom:["bottom","cape"],cape:["cape"]},A4=`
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
`;function bd(){let i=new Ki;i.add(new _e(new ti(10,10,10),new xi({color:"#2b2433",side:je})));let t=(e,n,s,r,a)=>{let o=new _e(new Pi(e,n),new xi({color:new Bt(s).multiplyScalar(r),side:mn}));o.position.set(...a),o.lookAt(0,0,0),i.add(o)};return t(6,6,"#ffeedd",8,[1.4,4.4,2]),t(8,3,"#ffd9b8",2.2,[0,-3.6,3.2]),t(1.6,6,"#e2ecff",3.5,[-4.6,.6,2.2]),t(6,.7,"#fff6ee",5,[0,1.6,-4.6]),i}async function M8(i,t){if(!document.getElementById("dz-css")){let v=document.createElement("style");v.id="dz-css",v.textContent=A4,document.head.appendChild(v)}i.innerHTML=`<div class="dz" data-m="dress">
    <div class="dz-panel"><div class="dz-mode"><button class="dz-m" data-mode="dress" aria-pressed="true">${on("doll")}\u05D1\u05D5\u05D1\u05D4</button><button class="dz-m" data-mode="build" aria-pressed="false">${on("brick")}\u05D1\u05E0\u05D9\u05D9\u05D4</button></div><div class="dz-tabs" role="tablist"></div><div class="dz-opts"></div><div class="dz-sw"></div></div>
    <div class="dz-stage"><canvas aria-label="\u05D4\u05D1\u05D5\u05D1\u05D4. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E1\u05D5\u05D1\u05D1 \u05D0\u05D5\u05EA\u05D4 \u05E2\u05DD \u05D4\u05D0\u05E6\u05D1\u05E2"></canvas>
      <div class="dz-tools">
        <button class="dz-t" data-for="dress" data-act="mix" aria-label="\u05E2\u05E8\u05D1\u05D5\u05D1">${on("mix")}</button>
        <button class="dz-t" data-for="dress" data-act="apart" aria-label="\u05DC\u05E4\u05E8\u05E7 \u05D5\u05DC\u05D7\u05D1\u05E8" aria-pressed="false">${on("apart")}</button>
        <button class="dz-t" data-for="dress" data-act="spin" aria-label="\u05E1\u05D9\u05D1\u05D5\u05D1" aria-pressed="false">${on("spin")}</button>
        <button class="dz-t" data-for="build" data-act="undo" aria-label="\u05D1\u05D9\u05D8\u05D5\u05DC">${on("undo")}</button>
        <button class="dz-t" data-for="build" data-act="turn" aria-label="\u05DC\u05E1\u05D5\u05D1\u05D1 \u05D0\u05EA \u05D4\u05DC\u05D1\u05E0\u05D4">${on("turn")}</button>
        <button class="dz-t" data-for="build" data-act="paint" aria-label="\u05DC\u05E6\u05D1\u05D5\u05E2 \u05DC\u05D1\u05E0\u05D4" aria-pressed="false">${on("paint")}</button>
        <button class="dz-t" data-for="build" data-act="erase" aria-label="\u05DE\u05D7\u05E7" aria-pressed="false">${on("erase")}</button>
        <button class="dz-t" data-for="build" data-act="trash" aria-label="\u05DC\u05E4\u05E0\u05D5\u05EA \u05D4\u05DB\u05D5\u05DC">${on("trash")}</button>
      </div>
      <div class="dz-load"><svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M0-10V10M-8.7-5L8.7 5M-8.7 5L8.7-5M0-6l-2.4-2.4M0-6l2.4-2.4M0 6l-2.4 2.4M0 6l2.4 2.4"/></svg></div>
    </div>
    <button class="ib dz-home" aria-label="\u05DC\u05DE\u05E1\u05DA \u05D4\u05E4\u05EA\u05D9\u05D7\u05D4">${on("home")}</button>
  </div>`;let e=v=>i.querySelector(v),n=e(".dz"),s=e(".dz-stage"),r=e("canvas");e(".dz-home").addEventListener("click",()=>{t.sfx.tap(),t.home()});let a=new Yr({canvas:r,antialias:!0,alpha:!0});a.setPixelRatio(Math.min(devicePixelRatio||1,2)),a.toneMapping=Gs,a.toneMappingExposure=1,a.shadowMap.enabled=!0,a.shadowMap.type=es;let o=new Ki,l=new os(a).fromScene(bd(),.02).texture;o.environment=l,o.environmentIntensity=1;let h=new sn(26,1,5,1e3);o.add(new Bs("#fff1e4","#6b4a3c",.4));let u=new ts("#fff0dc",2.15);u.position.set(40,90,70),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-30,right:30,top:60,bottom:-10,near:20,far:200}),u.shadow.bias=-6e-4,u.shadow.normalBias=.09,u.shadow.radius=5,o.add(u);let d=new ts("#d4e2ff",1.05);d.position.set(-50,45,-95),o.add(d);let f=new ve;o.add(f);let g=[[0,-5],[15.2,-5],[16.6,-4.2],[17,-2.6],[16.6,-1],[15.6,-.1],[14,.15],[0,.2]].map(([v,w])=>new $t(v,w)),x=new _e(new Pr(g,96),new pn({color:"#f4f8ff",roughness:.55,sheen:1,sheenColor:new Bt("#bfe6ff"),sheenRoughness:.4}));x.receiveShadow=!0,f.add(x);let p=(()=>{let v=document.createElement("canvas");v.width=v.height=512;let w=v.getContext("2d");for(let rt=0;rt<260;rt++){let wt=Math.random()*6.283,Kt=Math.sqrt(Math.random())*250;w.fillStyle=`rgba(255,255,255,${.5+Math.random()*.5})`,w.beginPath(),w.arc(256+Math.cos(wt)*Kt,256+Math.sin(wt)*Kt,Math.random()*1.8+.4,0,7),w.fill()}let F=new Qn(v);F.colorSpace=qe;let K=new _e(new Cr(14,64),new xi({map:F,transparent:!0,depthWrite:!1,opacity:.7}));return K.rotation.x=-Math.PI/2,K.position.y=.22,K})();f.add(p);let m=(()=>{let v=document.createElement("canvas");v.width=v.height=128;let w=v.getContext("2d"),F=w.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"rgba(10,14,50,.42)"),F.addColorStop(1,"rgba(10,14,50,0)"),w.fillStyle=F,w.fillRect(0,0,128,128);let K=new _e(new Pi(22,18),new xi({map:new Qn(v),transparent:!0,depthWrite:!1}));return K.rotation.x=-Math.PI/2,K.position.y=.25,K})();f.add(m);let b=await $u(t.parts),R=new js(b);f.add(R.root);let E=v=>v==="me"?R.spec:cs.find(w=>w.id===v),C=.5,S=new ll(b,{tween:(...v)=>ht(...v),ease:Qr,sfx:t.sfx,dollOK:v=>v==="me"||cs.some(w=>w.id===v),doll:v=>{let w=new ve;if(_!=="build")return w.userData.pending=!0,w;let F=new js(b,{res:C});return F.set({...E(v.color)}),v.look=JSON.stringify(F.spec),F.root.userData.doll=F,F.root},free:v=>{let w=v.userData.doll;if(w)for(let F in w.slot)w.drop(w.slot[F])},land:v=>{let w=new $e().setFromObject(v),F=w.getCenter(new z);F.y=w.max.y;let K=f.worldToLocal(F.clone()),rt=Math.max(w.max.x-w.min.x,w.max.z-w.min.z)*.5;Nt(K,{n:16,ring:rt,speed:10,life:380,size:2.6,fall:4,col:"#ffffff"}),t.sfx.click(Math.min(1.6,1+Math.max(0,K.y)/120))}});S.group.visible=!1,f.add(S.group);let _="dress",T="brick2x4",N="me",L=cl[0],U=0,O=!1,k=!1,P=null,H=null,V=null,Y={dress:{yaw:-.35,pitch:.12,zoom:1,vy:0,lo:-.12,hi:.55,zmax:2.8},build:{yaw:-.55,pitch:.62,zoom:1,vy:0,lo:.12,hi:1.25,zmax:2.6}},J=Y.dress,q=1,et=1;function ot(){let v=J.zoom,w=_==="build",F=new z(0,w?4+(v-1)*6:ae.lerp(ae.lerp(24,37,ae.clamp((v-1)/1.6,0,1)),33,Yn),0),K=(w?132:66+6*Yn)/v,rt=(w?196:52+24*Yn)/v,wt=Math.tan(ae.degToRad(h.fov/2)),Kt=Math.max(K/2/wt,rt/2/wt/h.aspect)+14;h.position.set(0,F.y+Math.sin(J.pitch)*Kt,Math.cos(J.pitch)*Kt),h.lookAt(F)}function Ct(){let v=s.getBoundingClientRect();q=Math.max(1,v.width),et=Math.max(1,v.height),a.setSize(q,et,!1),h.aspect=q/et,h.updateProjectionMatrix(),ot(),tt()}new ResizeObserver(Ct).observe(s);let Tt=new Set,$=0,lt=!1,nt=!0;function ht(v,w,F){let K={t0:performance.now(),ms:Qs?1:v,step:w,done:F};return Tt.add(K),tt(),K}function tt(){!$&&nt&&($=requestAnimationFrame(St))}function St(v){$=0;for(let K of[...Tt]){let rt=Math.min(1,(v-K.t0)/K.ms);K.step(rt),rt>=1&&(Tt.delete(K),K.done&&K.done())}!xe&&Math.abs(J.vy)>4e-4&&(J.yaw+=J.vy,J.vy*=.93),lt&&(J.yaw+=.012),f.rotation.y=J.yaw,ot(),S.gh&&S.gh.visible&&(_!=="build"||O||k)&&S.preview(null);let w=ie(),F=Gt();if(w){let K=v/1e3;R.root.rotation.z=Math.sin(K*1.1)*.012;for(let rt of["head","hair"])R.slot[rt]&&(R.slot[rt].rotation.y=Math.sin(K*.5)*.13+Math.sin(K*1.27)*.035);for(let[rt,wt]of[["armL",0],["armR",2.4]]){let Kt=zi(rt);Kt&&!Kt.userData.busy&&Kt.quaternion.setFromAxisAngle(Me,Math.sin(K*.8+wt)*.06)}}if(F){let K=v/1e3;for(let rt of Un())if(rt.userData.off&&!rt.userData.busy&&rt.userData.at){let wt=(tr[rt.userData.piece]||1)*4.1;rt.position.copy(rt.userData.at),rt.position.y+=Math.sin(K*1.5+wt)*.45,rt.quaternion.copy(rt.userData.atQ).multiply(Ge.setFromAxisAngle(we,Math.sin(K*.9+wt)*.12))}}nr.uniforms.uA.value=Yn,a.render(o,h),Tt.size||lt||!xe&&Math.abs(J.vy)>4e-4?tt():(w||F)&&(clearTimeout(_t),_t=setTimeout(tt,33))}let Lt=performance.now(),_t=0,Yt=!1,ie=()=>nt&&_==="dress"&&!Qs&&!I&&!Yt&&performance.now()-Lt<2e4,Gt=()=>nt&&_==="dress"&&!Qs&&I&&!Yt&&performance.now()-Lt<2e4,Me=new z(1,0,0),we=new z(0,1,0),Ge=new rn,fe=()=>{Lt=performance.now(),tt()};(function v(){setTimeout(()=>{let w=zi("head")?.children[0]?.material,F=w&&w.userData.u;F&&nt&&_==="dress"&&!Qs&&!Yt&&(F.uBlink.value.x=1,tt(),setTimeout(()=>{F.uBlink.value.x=0,tt(),Math.random()<.2&&setTimeout(()=>{F.uBlink.value.x=1,tt(),setTimeout(()=>{F.uBlink.value.x=0,tt()},110)},160)},120)),v()},2400+Math.random()*3600)})();let Te=new Map,xe=!1,Se=null,ln=0,cn=1;r.addEventListener("pointerdown",v=>{fe();try{r.setPointerCapture(v.pointerId)}catch{}if(Te.set(v.pointerId,{x:v.clientX,y:v.clientY}),Te.size===1&&(xe=!0,Se={x:v.clientX,y:v.clientY,t:performance.now(),moved:0},J.vy=0,Ce(v),I&&_==="dress"&&ia(v),_==="build"&&!O&&!k)){ce(v);let w=xt();H=w&&w.object.userData.brick||null}if(Te.size===2){let[w,F]=[...Te.values()];ln=Math.hypot(w.x-F.x,w.y-F.y),cn=J.zoom,Se=null,Ie&&vt(!1),V&&ct(),H=null}}),r.addEventListener("pointerleave",v=>{v.pointerType!=="touch"&&!Te.size&&(S.preview(null),tt())}),r.addEventListener("pointermove",v=>{let w=Te.get(v.pointerId);if(!w){v.pointerType!=="touch"&&!Te.size&&Ce(v);return}let F=v.clientX-w.x,K=v.clientY-w.y;if(w.x=v.clientX,w.y=v.clientY,Te.size===2){let[rt,wt]=[...Te.values()];J.zoom=ae.clamp(cn*Math.hypot(rt.x-wt.x,rt.y-wt.y)/(ln||1),.85,J.zmax),tt();return}if(Se&&(Se.moved+=Math.abs(F)+Math.abs(K),Se.moved>=10&&!V&&S.preview(null)),Ie){(!Se||Se.moved>=6)&&X(v);return}if(H&&!V&&Se&&Se.moved>=8&&H.obj&&(V=H,S.lift(V),t.sfx.tap()),V){W(v);return}H||(J.yaw+=F*.011,J.vy=F*.011*.6,J.pitch=ae.clamp(J.pitch+K*.004,J.lo,J.hi),lt&&ft(!1),tt())});let B=v=>{if(Te.delete(v.pointerId)&&Te.size===0){xe=!1;let w=Se&&Se.moved<10&&performance.now()-Se.t<700;V?ct():Ie?vt(w):w?be(v):S.preview(null),Se=null,H=null,tt()}};r.addEventListener("pointerup",B),r.addEventListener("pointercancel",B),r.addEventListener("wheel",v=>{v.preventDefault(),J.zoom=ae.clamp(J.zoom*Math.exp(-v.deltaY*.0015),.85,J.zmax),tt()},{passive:!1});let Be=new Ur;function ce(v){let w=r.getBoundingClientRect();Be.setFromCamera(new $t((v.clientX-w.left)/w.width*2-1,-(v.clientY-w.top)/w.height*2+1),h)}function be(v){if(ce(v),_==="build")return Vt();let w=Be.intersectObject(R.root,!0)[0];if(!w)return;let F={head:"face",hair:"hair",top:"top",bottom:"bottom",cape:"cape"}[w.object.userData.cat],K=/^arm/.test(w.object.userData.piece)&&Hi(w.object);F&&(t.sfx.tap(),Qe(F),K?It(K):Zt([{head:"head"}[w.object.userData.cat]||w.object.userData.cat]))}function xt(v){let w=[...S.plate,...S.bricks.map(F=>F.obj).filter(F=>F&&F!==v)];return Be.intersectObjects(w,!0)[0]}function Ce(v){if(_!=="build"||O||k||V){V||S.preview(null);return}ce(v);let w=xt();S.preview(T,L,U,w?S.cellOf(w):null),tt()}function kt(v){let w=S.place(T,T==="doll"?N:L,U,v);if(!w)return S.preview(T,L,U,v),S.nope(),t.sfx.tap(),null;S.preview(null),P=w,j(),T==="doll"&&setTimeout(()=>t.sfx.chime(),280);let F=S.bricks.length;return[10,25,50,100,200].includes(F)&&setTimeout(()=>{ut(),t.sfx.chime()},300),w}function Vt(){let v=xt();if(!v)return;let w=v.object.userData.brick;if(O){w&&(S.remove(w),t.sfx.tap(),j());return}if(k){w&&S.paint(w,L)?(t.sfx.click(1.2),j()):t.sfx.tap();return}let F=S.cellOf(v);F&&kt(F)}let A=new vn,y=new z;function W(v){ce(v);let w=xt(V.obj),F=w?S.cellOf(w):null,K=null;F||(A.setFromNormalAndCoplanarPoint(we,S.group.getWorldPosition(y)),Be.ray.intersectPlane(A,y)&&(K=S.group.worldToLocal(y.clone()),K.clampLength(0,110))),S.hover(V,F,K),tt()}function ct(){let v=S.land(V),w=V;V=null,H=null,v==="away"?(t.sfx.tap(),P=null):P=w,j(),tt()}function at(v){let w=u.shadow.camera;Object.assign(w,v?{left:-95,right:95,top:110,bottom:-75}:{left:-30,right:30,top:60,bottom:-10}),w.updateProjectionMatrix(),u.shadow.mapSize.set(v?2048:1024,v?2048:1024),u.shadow.map&&(u.shadow.map.dispose(),u.shadow.map=null)}function pt(v){if(v===_)return;_=v,n.dataset.m=v,i.querySelectorAll(".dz-m").forEach(F=>F.setAttribute("aria-pressed",F.dataset.mode===v));let w=v==="build";w&&(I&&hl(),ft(!1));for(let F of[x,p,m,R.root])F.visible=!w;S.group.visible=w,w?mt():V&&ct(),at(w),J=Y[v],J.vy=0,un(),aa(),tt()}i.querySelector(".dz-mode").addEventListener("click",v=>{let w=v.target.closest(".dz-m");w&&(t.sfx.tap(),pt(w.dataset.mode))});let Mt=()=>{try{return JSON.parse(localStorage.getItem(Md)||"{}")}catch{return{}}};function j(){try{let v=Mt();v[bt]=S.save(),localStorage.setItem(Md,JSON.stringify(v))}catch{}}function it(){S.load(Mt()[bt])||S.put({kind:"doll",color:"me",r:0,...S.fit("doll",0,4,11)},!1)}function mt(){let v=JSON.stringify(R.spec);for(let w of S.dolls)w.obj&&(w.obj.userData.pending||w.color==="me"&&w.look!==v)&&S.remake(w)}let I=!1,st=v=>v==="top"||v==="cape"?wn.torso:v==="head"||v==="hair"?wn.head:0;function Q(v,w){w.position.y=st(v),w.position.z=0}let yt=(()=>{let v=document.createElement("canvas");v.width=v.height=64;let w=v.getContext("2d"),F=w.createRadialGradient(32,32,0,32,32,30);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.25,"rgba(255,255,255,.55)"),F.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=F,w.fillRect(0,0,64,64),w.fillStyle="#fff",w.beginPath();for(let rt=0;rt<8;rt++){let wt=rt*Math.PI/4,Kt=rt%2?5:30;w.lineTo(32+Math.sin(wt)*Kt,32+Math.cos(wt)*Kt)}w.closePath(),w.fill();let K=new Qn(v);return K.colorSpace=qe,K})(),dt={bottom:8,top:31,cape:31,head:47,hair:50};function gt(v,w){return{bottom:w.bottomC,top:w.topC,cape:w.capeC||"#bfe6ff",head:w.skin,hair:w.hairC}[v]||"#ffffff"}function Nt(v,{n:w=26,col:F="#ffffff",speed:K=15,up:rt=.9,life:wt=560,size:Kt=2.4,ring:Xt=0,fall:We=12,spread:De=0}={}){if(Qs)return;let tn=new Float32Array(w*3),xn=[],$n=[],Fn=new Bt(F).lerp(new Bt("#ffffff"),.35);for(let yn=0;yn<w;yn++){let An=Xt?yn/w*Math.PI*2:Math.random()*Math.PI*2,or=K*(Xt?1:.5+Math.random()),ul=Xt?.25:Math.random()*rt+.2;xn.push([Math.cos(An)*or,ul*or,Math.sin(An)*or]),$n.push(Xt?[Math.cos(An)*Xt,0,Math.sin(An)*Xt]:[(Math.random()-.5)*De,Math.random()*De*.3,(Math.random()-.5)*De])}let Jn=new Je;Jn.setAttribute("position",new Ye(tn,3));let Wi=new Fs({map:yt,color:Fn,size:Kt,transparent:!0,depthWrite:!1,blending:Fr}),Xi=new Er(Jn,Wi);Xi.position.copy(v),f.add(Xi),ht(wt,yn=>{for(let An=0;An<w;An++){let[or,ul,Ed]=xn[An],[wd,Ad,Rd]=$n[An];tn[An*3]=wd+or*yn*.5,tn[An*3+1]=Ad+ul*yn*.5-We*yn*yn,tn[An*3+2]=Rd+Ed*yn*.5}Jn.attributes.position.needsUpdate=!0,Wi.opacity=1-yn*yn,Wi.size=Kt*(1-yn*.5)},()=>{f.remove(Xi),Jn.dispose(),Wi.dispose()})}function jt(v,w){_==="dress"&&Nt(new z(0,dt[v]||30,0),{col:w})}function ut(){Nt(new z(0,70,0),{n:90,col:"#dff4ff",speed:6,up:.2,life:1800,size:3.2,fall:75,spread:120})}function Ft(v,{quiet:w=!1,stagger:F=0}={}){let K=R.diff(v);if(!K.size)return;let rt=R.build(v,K),wt=["bottom","top","cape","head","hair"].filter(Xt=>rt[Xt]),Kt=R.place(rt,!0);R.spec={...v},I&&(Un().some(Xt=>Xt.userData.off)?ir():ea()),Wt(),fe(),Qs||ht(170,Xt=>{let We=Math.sin(Xt*Math.PI);R.root.scale.set(1+We*.02,1-We*.045,1+We*.02)},()=>R.root.scale.setScalar(1)),Kt.forEach((Xt,We)=>{let De=Xt.position.x,tn=Xt.position.y,xn=Xt.scale.x,$n=We%2?1:-1;ht(300,Fn=>{let Jn=b4(Fn);Xt.position.x=De+$n*Jn*18,Xt.position.y=tn+Math.sin(Fn*Math.PI*.8)*9,Xt.rotation.z=-$n*Jn*2.2,Xt.scale.setScalar(xn*(1-Jn*.7))},()=>R.drop(Xt))}),wt.forEach((Xt,We)=>{let De=rt[Xt];Q(Xt,De);let tn=De.position.y,xn=140+We*(F||70);De.position.y=tn+22,De.scale.setScalar(.001);let $n=performance.now();ht(xn+420,()=>{let Fn=(performance.now()-$n-xn)/420;if(Fn<0)return;let Jn=Qr(Math.min(1,Fn));De.position.y=tn+22*(1-Jn);let Wi=Math.min(1,Fn*1.7),Xi=Wi<1?Wi*1.08:1.08-.08*Math.min(1,(Fn-1/1.7)/.3),yn=Fn>.72?1-Math.sin((Fn-.72)/.28*Math.PI)*.07:1;De.scale.set(Xi,Xi*yn,Xi)},()=>{De.position.y=tn,De.scale.setScalar(1),w||jt(Xt,gt(Xt,v))})}),w||setTimeout(()=>t.sfx.click(),140+(wt.length-1)*(F||70)+300)}function Zt(v){for(let w of v){let F=R.slot[w];if(!F)continue;let K=st(w);ht(320,rt=>{F.position.y=K+Math.sin(rt*Math.PI)*2.2},()=>{F.position.y=K})}}let Et={hair:[-21,51,0,0,.7,0],head:[21,50,2,0,-.45,0],armR:[-26,33,2,0,0,-.45],armL:[26,33,2,0,0,.45],torso:[-21,13,6,0,.45,0],skirt:[0,15,-24,0,0,0],hips:[20,7,8,0,-.5,0],cape:[0,21,-19,0,0,0]},he=Object.keys(Et),Re=7.5;function Nn(v){if(v.userData.mid)return v.userData.mid;let w=new $e,F=new $e,K=new re;v.updateMatrixWorld(!0);let rt=v.matrixWorld.clone().invert();return v.traverse(wt=>{wt.isMesh&&(wt.geometry.boundingBox||wt.geometry.computeBoundingBox(),w.union(F.copy(wt.geometry.boundingBox).applyMatrix4(K.multiplyMatrices(rt,wt.matrixWorld))))}),v.userData.mid=w.getCenter(new z)}let tr={hips:.82,skirt:.86,torso:.95,cape:1,armR:1.1,armL:1.16,head:1.26,hair:1.4};function Un(){let v=[];for(let w in R.slot)for(let F of R.slot[w].children)F.userData.home&&F.userData.piece!=="legs"&&v.push(F);return v.sort((w,F)=>he.indexOf(w.userData.piece)-he.indexOf(F.userData.piece))}function zi(v){for(let w in R.slot)for(let F of R.slot[w].children)if(F.userData.piece===v)return F;return null}let Hi=v=>{for(;v&&!v.userData.home;)v=v.parent;return v},Yn=0,Ie=null,er=0,nr=new In({transparent:!0,depthWrite:!1,uniforms:{uC:{value:new Bt("#cdeeff")},uA:{value:0}},vertexShader:"varying vec3 vN, vV; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uC; uniform float uA; varying vec3 vN, vV; void main() { float r = 1. - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uC, uA * (.06 + .62 * r * r * r)); }"}),ri=null;function Gi(v){let w=v.isMesh?new _e(v.geometry,nr):new ve;w.position.copy(v.position),w.quaternion.copy(v.quaternion),w.scale.copy(v.scale),v.isMesh&&(w.raycast=()=>{},w.renderOrder=2);for(let F of v.children)(F.isMesh||F.isGroup)&&w.add(Gi(F));return w}function ir(){Vi(),ri=new ve,R.root.add(ri);for(let v in R.slot){let w=new ve;w.position.y=st(v),ri.add(w);for(let F of R.slot[v].children)if(F.userData.home&&F.userData.piece!=="legs"){let K=Gi(F);K.position.copy(F.userData.home.p),K.quaternion.copy(F.userData.home.q),K.visible=!!F.userData.off,F.userData.ghost=K,w.add(K)}}}function Vi(){ri&&(ri.removeFromParent(),ri=null)}let ai=(v,w)=>{let F=Yn;ht(650,K=>{Yn=F+(v-F)*Qr(K)},w)};function ta(v,w,F,K,rt,wt){let Kt=v.position.clone(),Xt=v.quaternion.clone(),We=performance.now(),De=++er,tn=Math.min(6,Kt.distanceTo(w)*.35);v.userData.flight=De,v.userData.busy=!0,ht(K+rt,()=>{if(v.userData.flight!==De)return;let xn=Math.min(1,Math.max(0,(performance.now()-We-rt)/K)),$n=Qr(xn);v.position.lerpVectors(Kt,w,$n),v.position.y+=Math.sin(xn*Math.PI)*tn,v.quaternion.slerpQuaternions(Xt,F,$n)},()=>{v.userData.flight===De&&(v.position.copy(w),v.quaternion.copy(F),v.userData.busy=!1,wt&&wt())})}function sr(v,w=0){let F=Et[v.userData.piece]||[0,60,0],K=new rn().setFromEuler(new zn(F[3]||0,F[4]||0,F[5]||0)),rt=new z(F[0],F[1]-st(xd[v.userData.piece]),F[2]).sub(Nn(v).clone().applyQuaternion(K));v.userData.off=!0,v.userData.at=rt,v.userData.atQ=K,v.userData.ghost&&(v.userData.ghost.visible=!0),ta(v,rt,K,460,w),setTimeout(()=>t.sfx.tap(),w+40)}function hs(v,w=0,F=!1){let K=v.userData.home;v.userData.off=!1,ta(v,K.p,K.q,F?380:260,w,()=>{if(v.userData.ghost&&(v.userData.ghost.visible=!1),F)return;t.sfx.click(tr[v.userData.piece]||1);let rt=new $e().setFromObject(v),wt=f.worldToLocal(rt.getCenter(new z));Nt(wt,{n:14,ring:Math.min(5,(rt.max.x-rt.min.x)*.4),speed:8,life:380,size:2.2,fall:3,col:"#ffffff"});let Kt=v.scale.clone();ht(170,Xt=>{let We=Math.sin(Xt*Math.PI);v.scale.set(Kt.x*(1+We*.05),Kt.y*(1-We*.08),Kt.z*(1+We*.05))},()=>v.scale.copy(Kt)),I&&Un().every(Xt=>!Xt.userData.off)&&ea()})}function ea(){I=!1,e("[data-act=apart]").setAttribute("aria-pressed",!1),ai(0,()=>{I||Vi()}),setTimeout(()=>{t.sfx.chime(),Nt(new z(0,30,0),{n:44,col:"#dff4ff",speed:17,life:950,spread:8}),Zt(["bottom","top","cape","head","hair"])},260)}function na(v){if(Ie&&vt(!1),I=v,e("[data-act=apart]").setAttribute("aria-pressed",v),v){ft(!1),R.root.rotation.z=0;for(let w of["head","hair"])R.slot[w]&&(R.slot[w].rotation.y=0);ir(),Un().forEach((w,F)=>sr(w,60+F*70)),ai(1)}else Un().filter(w=>w.userData.off||w.userData.busy).forEach((w,F)=>hs(w,F*50,!0)),setTimeout(()=>t.sfx.click(),330),ai(0,()=>{I||Vi()})}function hl(){Ie=null,I=!1,Yn=0,e("[data-act=apart]").setAttribute("aria-pressed",!1);for(let v of Un())v.userData.flight=0,v.userData.busy=!1,v.userData.off=!1,v.position.copy(v.userData.home.p),v.quaternion.copy(v.userData.home.q);Vi()}function ia(v){ce(v);let w=Be.intersectObject(R.root,!0).filter(rt=>{let wt=Hi(rt.object);return wt&&wt.userData.piece!=="legs"}),F=w.find(rt=>Hi(rt.object).userData.off)||w[0],K=F&&Hi(F.object);K&&(K.userData.flight=0,K.userData.busy=!0,Ie={g:K,plane:new vn().setFromNormalAndCoplanarPoint(h.getWorldDirection(new z),F.point),grab:K.parent.worldToLocal(F.point.clone()).sub(K.position)})}let M=new z,D=new z,Z=new z;function G(v,w){return v.parent.localToWorld(M.copy(w)),v.parent.localToWorld(D.copy(v.userData.home.p)),h.getWorldDirection(Z),M.sub(D),M.addScaledVector(Z,-M.dot(Z)).length()}function X(v){ce(v);let w=new z;if(!Be.ray.intersectPlane(Ie.plane,w))return;let F=Ie.g,K=F.userData.home,rt=F.parent.worldToLocal(w).sub(Ie.grab),wt=G(F,rt);Ie.lifted||(Ie.lifted=!0,t.sfx.tap(),F.userData.off||(F.userData.off=!0,F.userData.ghost&&(F.userData.ghost.visible=!0))),wt<Re&&rt.lerp(K.p,.6*(1-wt/Re)),F.position.copy(rt),wt<Re*2&&F.quaternion.slerp(K.q,.25),fe()}function vt(v){let w=Ie.g;if(Ie=null,w.userData.busy=!1,v){w.userData.off?hs(w):sr(w);return}G(w,w.position)<Re?hs(w):(w.userData.off=!0,w.userData.at=w.position.clone(),w.userData.atQ=w.quaternion.clone(),w.userData.ghost&&(w.userData.ghost.visible=!0))}function It(v){if(v.userData.busy)return;v.userData.busy=!0;let w=v.userData.home.q.clone(),F=new rn;ht(1150,K=>{let rt=ae.smoothstep(K,0,.22)*(1-ae.smoothstep(K,.8,1));v.quaternion.copy(w).multiply(F.setFromAxisAngle(Me,-2.25*rt+Math.sin(K*Math.PI*8)*.2*rt))},()=>{v.quaternion.copy(w),v.userData.busy=!1})}function ft(v){lt=v,e("[data-act=spin]").setAttribute("aria-pressed",v),tt()}let bt=t.player,Ut=()=>{try{return JSON.parse(localStorage.getItem(vd)||"{}")}catch{return{}}};function Wt(){try{let v=Ut();v[bt]=R.spec,localStorage.setItem(vd,JSON.stringify(v))}catch{}}let te=v=>v&&Js[v.hair]&&rl[v.face]&&Oi[v.top]&&Bi[v.bottom]&&Si[v.cape],Dt=()=>{let v=Ut()[bt];return te(v)?v:{...cs[1]}},Jt=new Yr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Jt.setSize(240,240,!1),Jt.toneMapping=Gs,Jt.toneMappingExposure=.95;let ye=new Ki;{let v=new os(Jt);ye.environment=v.fromScene(bd(),.02).texture,v.dispose(),ye.environmentIntensity=1}ye.add(new Bs("#fff1e4","#6b4a3c",.75));let me=new ts("#fff3e2",2);me.position.set(40,80,90),ye.add(me);let ue=new sn(24,1,1,1e3),Ue=new js(b),Rt=new Map;function Ve(v,{focus:w,lift:F=.12,pad:K=1.04}={}){ye.add(v),v.updateMatrixWorld(!0);let rt=new $e().setFromObject(v);w==="face"&&(rt.min.y=wn.head-11,rt.max.y=wn.head+2,rt.min.x=-6,rt.max.x=6),w==="hair"&&rt.set(new z(-9,wn.head-15,-8),new z(9,wn.head+10,8));let wt=rt.getCenter(new z),Kt=rt.getSize(new z),Xt=Math.max(Kt.y,Kt.x,Kt.z*.8)/2*K,We=Xt/Math.tan(ae.degToRad(12));ue.position.set(wt.x,wt.y+We*F,wt.z+We),ue.lookAt(wt);let De=[];v.traverse(tn=>{let xn=tn.material?.userData?.u;xn?.uBlink?.value.x&&(De.push(xn),xn.uBlink.value.x=0)}),Jt.render(ye,ue);for(let tn of De)tn.uBlink.value.x=1;return ye.remove(v),Jt.domElement.toDataURL("image/png")}function le(v,w,F){let K=w.join(",")+"|"+JSON.stringify(v);if(Rt.has(K))return Rt.get(K);Ue.spec={};let rt=Ue.build(v,new Set(w)),wt=new ve;for(let Xt of w)rt[Xt]&&wt.add(rt[Xt]);wt.rotation.y=-.42;let Kt=Ve(wt,{focus:F});for(let Xt of w)rt[Xt]&&Ue.drop(rt[Xt]);return Rt.set(K,Kt),Kt}function oi(v,w){let F="b|"+v+"|"+w;if(Rt.has(F))return Rt.get(F);let K=new ve;for(let wt of S.info[v].geos)K.add(new _e(wt,S.mat(w)));K.rotation.set(0,-.62,0);let rt=Ve(K,{lift:.7,pad:v==="tree"?1:1.25});return Rt.set(F,rt),rt}let Fe=e(".dz-tabs"),hn=e(".dz-opts"),gn=e(".dz-sw"),Zn=e(".dz-panel");Fe.innerHTML=Sd.map(v=>`<button class="dz-tab" role="tab" data-cat="${v.id}" style="--t:${v.tint};--e:${v.edge}" aria-selected="false">${on(v.id)}<span>${v.label}</span></button>`).join(""),Fe.addEventListener("click",v=>{let w=v.target.closest(".dz-tab");w&&(t.sfx.tap(),Qe(w.dataset.cat))});let Ot="doll",Pe=0;function Qe(v){Ot=v;let w=Sd.find(F=>F.id===v);Zn.style.setProperty("--t",w.tint),Zn.style.setProperty("--e",w.edge),Fe.querySelectorAll(".dz-tab").forEach(F=>F.setAttribute("aria-selected",F.dataset.cat===v)),un(),aa()}let ge=()=>R.spec;function Le(){if(Ot==="doll")return cs.map(w=>({id:w.id,label:w.label,on:!1,spec:w,slots:["bottom","top","cape","head","hair"]}));let v=ge();return Object.entries(E4[Ot]).map(([w,F])=>{let K,rt;return Ot==="hair"?(K={...v,hair:w},rt=["head","hair"]):Ot==="face"?(K={...v,face:w},rt=["head"]):Ot==="top"?(K={...v,top:w,topC:F.color},rt=["top"]):Ot==="bottom"?(K={...v,bottom:w,bottomC:F.color},rt=["bottom"]):(K={...v,cape:w,capeC:F.color||v.capeC},rt=w==="none"?[]:["top","bottom","cape"]),{id:w,label:F.label,on:v[Ot]===w,spec:K,slots:rt,focus:Ot==="face"||Ot==="hair"?Ot:null}})}function un(){if(_==="build")return Td();let v=Le(),w=++Pe;hn.innerHTML=v.map(rt=>`<button class="dz-o" data-id="${rt.id}" aria-label="${rt.label}" aria-pressed="${rt.on}">${rt.slots.length?'<img alt="">':on("none")}</button>`).join(""),hn.scrollTop=0,hn.scrollLeft=0;let F=0,K=()=>{if(w!==Pe||F>=v.length)return;let rt=v[F],wt=hn.children[F]?.querySelector("img");F++,wt&&(wt.src=le(rt.spec,rt.slots,rt.focus),wt.onload=()=>wt.classList.add("in")),setTimeout(K,0)};requestAnimationFrame(K)}let sa=["me",...cs.map(v=>v.id)],Wc=v=>v.startsWith("doll:")?T==="doll"&&N===v.slice(5):v===T;function Td(){let v=++Pe,w=[...sa.map(wt=>"doll:"+wt),...Vc.filter(wt=>S.info[wt])],F=wt=>wt==="doll:me"?"\u05D4\u05D1\u05D5\u05D1\u05D4 \u05E9\u05DC\u05D9":wt.startsWith("doll:")?cs.find(Kt=>Kt.id===wt.slice(5)).label:"\u05DC\u05D1\u05E0\u05D4";hn.innerHTML=w.map(wt=>`<button class="dz-o${wt.startsWith("doll:")?" dl":""}" data-id="${wt}" aria-label="${F(wt)}" aria-pressed="${Wc(wt)}"><img alt="" draggable="false"></button>`).join("");let K=0,rt=()=>{if(v!==Pe||K>=w.length)return;let wt=w[K],Kt=hn.children[K]?.querySelector("img");K++,Kt&&(Kt.src=wt.startsWith("doll:")?le(E(wt.slice(5)),["bottom","top","cape","head","hair"]):oi(wt,L),Kt.onload=()=>Kt.classList.add("in")),setTimeout(rt,0)};requestAnimationFrame(rt)}function Xc(v){v.startsWith("doll:")?(T="doll",N=v.slice(5)):T=v,ra(null),hn.querySelectorAll(".dz-o").forEach(w=>w.setAttribute("aria-pressed",Wc(w.dataset.id)))}function qc(){let v=new Bt(L===ki?"#bfeff5":L),w=.2126*v.r+.7152*v.g+.0722*v.b,F=e("[data-act=paint]");F.style.setProperty("--pc",L===ki?"#bfeff5":L),F.style.setProperty("--pf",w>.35?"#1b1030":"#ffffff")}function ra(v){O=v==="erase",k=v==="paint",e("[data-act=erase]").setAttribute("aria-pressed",O),e("[data-act=paint]").setAttribute("aria-pressed",k),v&&S.preview(null)}let _n=null,li=null,Yc=0;hn.addEventListener("pointerdown",v=>{let w=_==="build"&&v.isPrimary&&v.target.closest(".dz-o");_n=w?{id:w.dataset.id,el:w,pid:v.pointerId,x:v.clientX,y:v.clientY,on:!1}:null});let Zc=v=>{let w=r.getBoundingClientRect();return v.clientX>=w.left&&v.clientX<=w.right&&v.clientY>=w.top&&v.clientY<=w.bottom};addEventListener("pointermove",v=>{if(!_n||v.pointerId!==_n.pid)return;let w=v.clientX-_n.x,F=v.clientY-_n.y;if(!_n.on){if(!(innerHeight>innerWidth?F<-14&&-F>Math.abs(w)*1.2:Math.abs(w)>14&&Math.abs(w)>Math.abs(F)*1.2)){Math.hypot(w,F)>14&&(_n=null);return}_n.on=!0,Xc(_n.id),t.sfx.tap(),li=document.createElement("div"),li.className="dz-chip",li.style.setProperty("--t",T==="doll"?"#8346c2":L),li.innerHTML=`<img alt="" src="${_n.el.querySelector("img")?.src||""}">`,document.body.appendChild(li)}li.style.transform=`translate(${v.clientX}px,${v.clientY}px)`;let K=Zc(v);if(li.style.opacity=K?0:1,K){ce(v);let rt=xt();S.preview(T,L,U,rt?S.cellOf(rt):null)}else S.preview(null);tt()});let $c=v=>{if(!_n||v.pointerId!==_n.pid)return;let w=_n;if(_n=null,!!w.on){if(li?.remove(),li=null,Yc=performance.now(),v.type==="pointerup"&&Zc(v)){ce(v);let F=xt(),K=F&&S.cellOf(F);if(K){kt(K),tt();return}}S.preview(null),tt()}};addEventListener("pointerup",$c),addEventListener("pointercancel",$c),hn.addEventListener("click",v=>{let w=v.target.closest(".dz-o");if(!w)return;if(_==="build"){performance.now()-Yc>400&&(Xc(w.dataset.id),t.sfx.tap());return}let F=Le().find(K=>K.id===w.dataset.id);if(F){if(Ot==="doll")Ft({...F.spec},{stagger:90});else{let K=ge(),rt={...K,[Ot]:F.id};if(Ot==="top"&&K.top!==F.id&&(rt.topC=Oi[F.id].color),Ot==="bottom"&&K.bottom!==F.id&&(rt.bottomC=Bi[F.id].color),Ot==="cape"&&Si[F.id].color&&K.cape!==F.id&&(rt.capeC=Si[F.id].color),K[Ot]===F.id){Zt(w4[Ot]),t.sfx.tap();return}Ft(rt)}hn.querySelectorAll(".dz-o").forEach(K=>K.setAttribute("aria-pressed",Ot!=="doll"&&K===w)),Ot!=="face"&&Ot!=="doll"&&aa()}});function us(v,w,F){let K=ge()[F];return`<div class="dz-row" data-key="${F}">${on(v)}${w.map(rt=>`<button class="dz-c" style="--c:${rt}" data-c="${rt}" aria-label="\u05E6\u05D1\u05E2" aria-pressed="${K===rt}"></button>`).join("")}</div>`}function aa(){if(_==="build"){gn.innerHTML=`<div class="dz-row" data-key="brick">${on("brick")}${cl.map(w=>`<button class="dz-c" style="--c:${w===ki?"linear-gradient(135deg,#e8fbff,#9fdbe6)":w}" data-c="${w}" aria-label="\u05E6\u05D1\u05E2" aria-pressed="${w===L}"></button>`).join("")}</div><div class="dz-row" data-key="plate">${on("plate")}${jr.map(w=>`<button class="dz-c" style="--c:${w}" data-c="${w}" aria-label="\u05E6\u05D1\u05E2 \u05D4\u05DC\u05D5\u05D7" aria-pressed="${w===S.plateColor}"></button>`).join("")}</div>`;return}let v=ge();gn.innerHTML=Ot==="hair"?us("hair",zc,"hairC"):Ot==="face"?us("skin",kc,"skin")+us("eye",Hc,"eyes"):Ot==="top"?us("top",$s,"topC"):Ot==="bottom"?us("bottom",$s,"bottomC"):Ot==="cape"&&v.cape!=="none"?us("cape",$s,"capeC"):""}gn.addEventListener("click",v=>{let w=v.target.closest(".dz-c");if(!w)return;let F=w.closest(".dz-row").dataset.key,K=ge();if(F==="brick"||F==="plate"){t.sfx.tap(),F==="brick"?(L=w.dataset.c,qc(),O&&ra(null),un()):(S.setPlate(w.dataset.c),j(),tt()),w.closest(".dz-row").querySelectorAll(".dz-c").forEach(rt=>rt.setAttribute("aria-pressed",rt===w));return}K[F]!==w.dataset.c&&(Ft({...K,[F]:w.dataset.c},{stagger:40}),w.closest(".dz-row").querySelectorAll(".dz-c").forEach(rt=>rt.setAttribute("aria-pressed",rt===w)),clearTimeout(gn.t),gn.t=setTimeout(un,500))});let rr=v=>{let w=Object.keys(v);return w[Math.random()*w.length|0]},ar=v=>v[Math.random()*v.length|0];e(".dz-tools").addEventListener("click",v=>{let w=v.target.closest(".dz-t");if(!w)return;let F=w.dataset.act;if(F==="mix"){let K=rr(Oi),rt=rr(Bi),wt=Math.random()<.45?rr(Si):"none";if(Ft({hair:rr(Js),hairC:ar(zc),skin:ar(kc),face:rr(rl),eyes:ar(Hc),top:K,topC:Math.random()<.5?Oi[K].color:ar($s),bottom:rt,bottomC:Math.random()<.5?Bi[rt].color:ar($s),cape:wt,capeC:Si[wt].color||"#8b2635"},{stagger:110}),setTimeout(()=>t.sfx.chime(),900),!lt){let Kt=J.yaw;ht(1400,Xt=>{J.yaw=Kt+Qr(Xt)*Math.PI*2})}setTimeout(()=>{un(),aa()},700)}else F==="apart"?na(!I):F==="spin"?(t.sfx.tap(),ft(!lt)):F==="undo"?S.undo()&&(t.sfx.tap(),j()):F==="turn"?(U=(U+1)%4,t.sfx.tap(),P&&P.obj&&S.bricks.includes(P)&&(S.turn(P),j())):F==="erase"?(ra(O?null:"erase"),t.sfx.tap()):F==="paint"?(ra(k?null:"paint"),t.sfx.tap()):F==="trash"&&S.clear()&&(t.sfx.chime(),j())}),R.set(Dt());for(let v in R.slot)Q(v,R.slot[v]);return it(),qc(),Ct(),Qe("doll"),n.classList.add("ready"),{show(v){nt=!0,v!==void 0&&v!==bt&&(bt=v,Ft(Dt(),{quiet:!0}),it(),_==="build"&&mt()),Ct(),Qe(Ot),tt()},hide(){nt=!1,lt=!1,e("[data-act=spin]").setAttribute("aria-pressed",!1)},dev:{doll:R,kick:()=>tt(),set:v=>Ft({...R.spec,...v},{quiet:!0}),view:v=>{Object.assign(J,v),ot(),tt()},still:(v=!0)=>{if(Yt=v,v){R.root.rotation.z=0;for(let w of["head","hair"])R.slot[w]&&(R.slot[w].rotation.y=0);for(let w of["armL","armR"])zi(w)?.quaternion.identity()}tt()},apart:v=>na(v),pieces:()=>Un(),wave:v=>It(zi(v)),frame:()=>St(performance.now()),onScreen:v=>{let w=zi(v),F=r.getBoundingClientRect(),K=Xt=>(Xt.project(h),[F.left+(Xt.x+1)/2*F.width,F.top+(1-Xt.y)/2*F.height]),rt=Nn(w),wt=w.localToWorld(rt.clone()),Kt=w.parent.localToWorld(rt.clone().applyQuaternion(w.userData.home.q).add(w.userData.home.p));return{now:K(wt),home:K(Kt),off:!!w.userData.off}},cam:()=>h,scene:()=>o,renderer:()=>a,builder:()=>S,hires:v=>{C=v?1:.5},lights:v=>{for(let[w,F]of[[u,"key"],[d,"rim"]])F in v&&(w.visible=v[F]);o.traverse(w=>{w.isHemisphereLight&&"hemi"in v&&(w.visible=v.hemi)}),"env"in v&&(o.environmentIntensity=v.env)}}}}export{M8 as mount};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
