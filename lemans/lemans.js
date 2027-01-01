(()=>{var bh=0,zc=1,gh=2;var sa=1,xh=2,za=3,Fi=0,on=1,pt=2,yi=0,Va=1,Vc=2,Gc=3,Hc=4,oa=5;var ca=100,vh=101,yh=102,_h=103,Mh=104,la=200,Oi=201,Sh=202,wh=203,Cr=204,ki=205,Ah=206,Th=207,Eh=208,Rh=209,Ch=210,Ih=211,Nh=212,Ph=213,Dh=214,Ss=0,ws=1,As=2,Da=3,Ts=4,Es=5,Rs=6,Cs=7,Wc=0,Lh=1,Uh=2,Ln=0,jc=1,qc=2,Xc=3,Ir=4,Jc=5,Yc=6,Kc=7;var Zc=300,_i=301,Bi=302,Nr=303,Pr=304,Qi=1e3,ii=1001,Is=1002,Ut=1003,Qs=1004;var Qc=1005;var zt=1006,Fh=1007;var Un=1008;var _n=1009,$c=1010,el=1011,Ga=1012,$s=1013,En=1014,Rn=1015,Cn=1016,eo=1017,to=1018,ha=1020,tl=35902,nl=35899,il=1021,al=1022,Kn=1023,ai=1026,ci=1027,no=1028,io=1029,zi=1030,ao=1031;var ro=1033,Dr=33776,Lr=33777,Ur=33778,Fr=33779,so=35840,oo=35841,co=35842,lo=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,Or=37490,bo=37491,go=37808,xo=37809,vo=37810,yo=37811,_o=37812,Mo=37813,So=37814,wo=37815,Ao=37816,To=37817,Eo=37818,Ro=37819,Co=37820,Io=37821,No=36492,Po=36494,Do=36495,Lo=36283,Uo=36284,kr=36285,Fo=36286;var rr=2300,Ns=2301,_s=2302,Nc=2303,Pc=2400,Dc=2401,Lc=2402;var Oh=3200;var Oo=0,kh=1,Fn="",fn="srgb",sr="srgb-linear",or="linear",vt="srgb";var Ms=7680;var Bh=519,zh=512,Vh=513,Gh=514,rl=515,Hh=516,Wh=517,sl=518,ol=519,cl=35044;var ll="300 es",Nn=2e3,Ii=2001;function mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var bu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bu.Float16Array=Float16Array);function gu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=cr("canvas");return i.style.display="block",i}var kl={},La=null;function lr(...i){let e="THREE."+i.shift();La?La("log",e,...i):console.log(e,...i)}function qh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=qh(i);let e="THREE."+i.shift();if(La)La("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=qh(i);let e="THREE."+i.shift();if(La)La("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pn(...i){let e=i.join(" ");e in kl||(kl[e]=!0,$e(...i))}function Xh(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jh={[Ss]:Ss,[As]:Rs,[Ts]:Ts,[Da]:Es,[ws]:ws,[Rs]:As,[Cs]:Cs,[Es]:Da},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let a=n[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let a=n.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,Ps=180/Math.PI;function da(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function xu(i,e){return(i%e+e)%e}function cc(i,e,t){return(1-t)*i+t*e}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var We=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*a+e.x,this.y=r*a+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,s,o){let l=n[a+0],c=n[a+1],p=n[a+2],h=n[a+3],d=r[s+0],g=r[s+1],x=r[s+2],w=r[s+3];if(h!==w||l!==d||c!==g||p!==x){let f=l*d+c*g+p*x+h*w;f<0&&(d=-d,g=-g,x=-x,w=-w,f=-f);let u=1-o;if(f<.9995){let S=Math.acos(f),_=Math.sin(S);u=Math.sin(u*S)/_,o=Math.sin(o*S)/_,l=l*u+d*o,c=c*u+g*o,p=p*u+x*o,h=h*u+w*o}else{l=l*u+d*o,c=c*u+g*o,p=p*u+x*o,h=h*u+w*o;let S=1/Math.sqrt(l*l+c*c+p*p+h*h);l*=S,c*=S,p*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=p,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,a,r,s){let o=n[a],l=n[a+1],c=n[a+2],p=n[a+3],h=r[s],d=r[s+1],g=r[s+2],x=r[s+3];return e[t]=o*x+p*h+l*g-c*d,e[t+1]=l*x+p*d+c*h-o*g,e[t+2]=c*x+p*g+o*d-l*h,e[t+3]=p*x-o*h-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),p=o(a/2),h=o(r/2),d=l(n/2),g=l(a/2),x=l(r/2);switch(s){case"XYZ":this._x=d*p*h+c*g*x,this._y=c*g*h-d*p*x,this._z=c*p*x+d*g*h,this._w=c*p*h-d*g*x;break;case"YXZ":this._x=d*p*h+c*g*x,this._y=c*g*h-d*p*x,this._z=c*p*x-d*g*h,this._w=c*p*h+d*g*x;break;case"ZXY":this._x=d*p*h-c*g*x,this._y=c*g*h+d*p*x,this._z=c*p*x+d*g*h,this._w=c*p*h-d*g*x;break;case"ZYX":this._x=d*p*h-c*g*x,this._y=c*g*h+d*p*x,this._z=c*p*x-d*g*h,this._w=c*p*h+d*g*x;break;case"YZX":this._x=d*p*h+c*g*x,this._y=c*g*h+d*p*x,this._z=c*p*x-d*g*h,this._w=c*p*h-d*g*x;break;case"XZY":this._x=d*p*h-c*g*x,this._y=c*g*h-d*p*x,this._z=c*p*x+d*g*h,this._w=c*p*h+d*g*x;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],p=t[6],h=t[10],d=n+o+h;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(p-l)*g,this._y=(r-c)*g,this._z=(s-a)*g}else if(n>o&&n>h){let g=2*Math.sqrt(1+n-o-h);this._w=(p-l)/g,this._x=.25*g,this._y=(a+s)/g,this._z=(r+c)/g}else if(o>h){let g=2*Math.sqrt(1+o-n-h);this._w=(r-c)/g,this._x=(a+s)/g,this._y=.25*g,this._z=(l+p)/g}else{let g=2*Math.sqrt(1+h-n-o);this._w=(s-a)/g,this._x=(r+c)/g,this._y=(l+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,p=t._w;return this._x=n*p+s*o+a*c-r*l,this._y=a*p+s*l+r*o-n*c,this._z=r*p+s*c+n*l-a*o,this._w=s*p-n*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,a=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,a=-a,r=-r,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),p=Math.sin(c);l=Math.sin(l*c)/p,t=Math.sin(t*c)/p,this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+a*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*n),p=2*(o*t-r*a),h=2*(r*n-s*t);return this.x=t+l*c+s*h-o*p,this.y=n+l*p+o*c-r*h,this.z=a+l*h+r*p-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-n*l,this.z=n*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new j,Bl=new Dn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,a,r,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,c)}set(e,t,n,a,r,s,o,l,c){let p=this.elements;return p[0]=e,p[1]=a,p[2]=o,p[3]=t,p[4]=r,p[5]=l,p[6]=n,p[7]=s,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],p=n[4],h=n[7],d=n[2],g=n[5],x=n[8],w=a[0],f=a[3],u=a[6],S=a[1],_=a[4],b=a[7],M=a[2],y=a[5],m=a[8];return r[0]=s*w+o*S+l*M,r[3]=s*f+o*_+l*y,r[6]=s*u+o*b+l*m,r[1]=c*w+p*S+h*M,r[4]=c*f+p*_+h*y,r[7]=c*u+p*b+h*m,r[2]=d*w+g*S+x*M,r[5]=d*f+g*_+x*y,r[8]=d*u+g*b+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],p=e[8];return t*s*p-t*o*c-n*r*p+n*o*l+a*r*c-a*s*l}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],p=e[8],h=p*s-o*c,d=o*l-p*r,g=c*r-s*l,x=t*h+n*d+a*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return e[0]=h*w,e[1]=(a*c-p*n)*w,e[2]=(o*n-a*s)*w,e[3]=d*w,e[4]=(p*t-a*l)*w,e[5]=(a*r-o*t)*w,e[6]=g*w,e[7]=(n*l-c*t)*w,e[8]=(s*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hc=new it,zl=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===vt&&(a.r=gi(a.r),a.g=gi(a.g),a.b=gi(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===vt&&(a.r=Pa(a.r),a.g=Pa(a.g),a.b=Pa(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Fn?or:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:n,transfer:or,toXYZ:zl,fromXYZ:Vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:zl,fromXYZ:Vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var ft=vu();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xa,Ds=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xa===void 0&&(xa=cr("canvas")),xa.width=e.width,xa.height=e.height;let a=xa.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),n=xa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=gi(r[s]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yu=0,Ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=da(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(dc(a[s].image)):r.push(dc(a[s]))}else r=dc(a);n.url=r}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ds.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var _u=0,uc=new j,nn=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,a=ii,r=zt,s=Un,o=Kn,l=_n,c=i.DEFAULT_ANISOTROPY,p=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=da(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Zc;nn.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,a=1){this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*a+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r,l=e.elements,c=l[0],p=l[4],h=l[8],d=l[1],g=l[5],x=l[9],w=l[2],f=l[6],u=l[10];if(Math.abs(p-d)<.01&&Math.abs(h-w)<.01&&Math.abs(x-f)<.01){if(Math.abs(p+d)<.1&&Math.abs(h+w)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(g+1)/2,M=(u+1)/2,y=(p+d)/4,m=(h+w)/4,v=(x+f)/4;return _>b&&_>M?_<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(_),a=y/n,r=m/n):b>M?b<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(b),n=y/a,r=v/a):M<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(M),n=m/r,a=v/r),this.set(n,a,r,t),this}let S=Math.sqrt((f-x)*(f-x)+(h-w)*(h-w)+(d-p)*(d-p));return Math.abs(S)<.001&&(S=1),this.x=(f-x)/S,this.y=(h-w)/S,this.z=(d-p)/S,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ls=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let a=n.count;for(let r=0;r<a;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let a=this._depthTexture;this.textures.length===0&&a!==null&&a.renderTarget===this&&(a.image.width=e,a.image.height=t,a.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let a=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends Ls{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$i=class extends nn{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends nn{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,a,r,s,o,l,c,p,h,d,g,x,w,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,s,o,l,c,p,h,d,g,x,w,f)}set(e,t,n,a,r,s,o,l,c,p,h,d,g,x,w,f){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=a,u[1]=r,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=p,u[10]=h,u[14]=d,u[3]=g,u[7]=x,u[11]=w,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,a=1/va.setFromMatrixColumn(e,0).length(),r=1/va.setFromMatrixColumn(e,1).length(),s=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,a=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),p=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=s*p,g=s*h,x=o*p,w=o*h;t[0]=l*p,t[4]=-l*h,t[8]=c,t[1]=g+x*c,t[5]=d-w*c,t[9]=-o*l,t[2]=w-d*c,t[6]=x+g*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*p,g=l*h,x=c*p,w=c*h;t[0]=d+w*o,t[4]=x*o-g,t[8]=s*c,t[1]=s*h,t[5]=s*p,t[9]=-o,t[2]=g*o-x,t[6]=w+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*p,g=l*h,x=c*p,w=c*h;t[0]=d-w*o,t[4]=-s*h,t[8]=x+g*o,t[1]=g+x*o,t[5]=s*p,t[9]=w-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*p,g=s*h,x=o*p,w=o*h;t[0]=l*p,t[4]=x*c-g,t[8]=d*c+w,t[1]=l*h,t[5]=w*c+d,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,g=s*c,x=o*l,w=o*c;t[0]=l*p,t[4]=w-d*h,t[8]=x*h+g,t[1]=h,t[5]=s*p,t[9]=-o*p,t[2]=-c*p,t[6]=g*h+x,t[10]=d-w*h}else if(e.order==="XZY"){let d=s*l,g=s*c,x=o*l,w=o*c;t[0]=l*p,t[4]=-h,t[8]=c*p,t[1]=d*h+w,t[5]=s*p,t[9]=g*h-x,t[2]=x*h-g,t[6]=o*p,t[10]=w*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,Su)}lookAt(e,t,n){let a=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ti.crossVectors(n,Sn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ti.crossVectors(n,Sn)),Ti.normalize(),Xr.crossVectors(Sn,Ti),a[0]=Ti.x,a[4]=Xr.x,a[8]=Sn.x,a[1]=Ti.y,a[5]=Xr.y,a[9]=Sn.y,a[2]=Ti.z,a[6]=Xr.z,a[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,a=t.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],p=n[1],h=n[5],d=n[9],g=n[13],x=n[2],w=n[6],f=n[10],u=n[14],S=n[3],_=n[7],b=n[11],M=n[15],y=a[0],m=a[4],v=a[8],P=a[12],E=a[1],C=a[5],I=a[9],T=a[13],A=a[2],R=a[6],L=a[10],U=a[14],k=a[3],F=a[7],O=a[11],z=a[15];return r[0]=s*y+o*E+l*A+c*k,r[4]=s*m+o*C+l*R+c*F,r[8]=s*v+o*I+l*L+c*O,r[12]=s*P+o*T+l*U+c*z,r[1]=p*y+h*E+d*A+g*k,r[5]=p*m+h*C+d*R+g*F,r[9]=p*v+h*I+d*L+g*O,r[13]=p*P+h*T+d*U+g*z,r[2]=x*y+w*E+f*A+u*k,r[6]=x*m+w*C+f*R+u*F,r[10]=x*v+w*I+f*L+u*O,r[14]=x*P+w*T+f*U+u*z,r[3]=S*y+_*E+b*A+M*k,r[7]=S*m+_*C+b*R+M*F,r[11]=S*v+_*I+b*L+M*O,r[15]=S*P+_*T+b*U+M*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],p=e[2],h=e[6],d=e[10],g=e[14],x=e[3],w=e[7],f=e[11],u=e[15],S=l*g-c*d,_=o*g-c*h,b=o*d-l*h,M=s*g-c*p,y=s*d-l*p,m=s*h-o*p;return t*(w*S-f*_+u*b)-n*(x*S-f*M+u*y)+a*(x*_-w*M+u*m)-r*(x*b-w*y+f*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],a=e[8],r=e[1],s=e[5],o=e[9],l=e[2],c=e[6],p=e[10];return t*(s*p-o*c)-n*(r*p-o*l)+a*(r*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],p=e[8],h=e[9],d=e[10],g=e[11],x=e[12],w=e[13],f=e[14],u=e[15],S=t*o-n*s,_=t*l-a*s,b=t*c-r*s,M=n*l-a*o,y=n*c-r*o,m=a*c-r*l,v=p*w-h*x,P=p*f-d*x,E=p*u-g*x,C=h*f-d*w,I=h*u-g*w,T=d*u-g*f,A=S*T-_*I+b*C+M*E-y*P+m*v;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=(o*T-l*I+c*C)*R,e[1]=(a*I-n*T-r*C)*R,e[2]=(w*m-f*y+u*M)*R,e[3]=(d*y-h*m-g*M)*R,e[4]=(l*E-s*T-c*P)*R,e[5]=(t*T-a*E+r*P)*R,e[6]=(f*b-x*m-u*_)*R,e[7]=(p*m-d*b+g*_)*R,e[8]=(s*I-o*E+c*v)*R,e[9]=(n*E-t*I-r*v)*R,e[10]=(x*y-w*b+u*S)*R,e[11]=(h*b-p*y-g*S)*R,e[12]=(o*P-s*C-l*v)*R,e[13]=(t*C-n*P+a*v)*R,e[14]=(w*_-x*M-f*S)*R,e[15]=(p*M-h*_+d*S)*R,this}scale(e){let t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),a=Math.sin(t),r=1-n,s=e.x,o=e.y,l=e.z,c=r*s,p=r*o;return this.set(c*s+n,c*o-a*l,c*l+a*o,0,c*o+a*l,p*o+n,p*l-a*s,0,c*l-a*o,p*l+a*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,s){return this.set(1,n,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,p=s+s,h=o+o,d=r*c,g=r*p,x=r*h,w=s*p,f=s*h,u=o*h,S=l*c,_=l*p,b=l*h,M=n.x,y=n.y,m=n.z;return a[0]=(1-(w+u))*M,a[1]=(g+b)*M,a[2]=(x-_)*M,a[3]=0,a[4]=(g-b)*y,a[5]=(1-(d+u))*y,a[6]=(f+S)*y,a[7]=0,a[8]=(x+_)*m,a[9]=(f-S)*m,a[10]=(1-(d+w))*m,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let s=va.set(a[0],a[1],a[2]).length(),o=va.set(a[4],a[5],a[6]).length(),l=va.set(a[8],a[9],a[10]).length();r<0&&(s=-s),Vn.copy(this);let c=1/s,p=1/o,h=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=p,Vn.elements[5]*=p,Vn.elements[6]*=p,Vn.elements[8]*=h,Vn.elements[9]*=h,Vn.elements[10]*=h,t.setFromRotationMatrix(Vn),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,a,r,s,o=Nn,l=!1){let c=this.elements,p=2*r/(t-e),h=2*r/(n-a),d=(t+e)/(t-e),g=(n+a)/(n-a),x,w;if(l)x=r/(s-r),w=s*r/(s-r);else if(o===Nn)x=-(s+r)/(s-r),w=-2*s*r/(s-r);else if(o===Ii)x=-s/(s-r),w=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,a,r,s,o=Nn,l=!1){let c=this.elements,p=2/(t-e),h=2/(n-a),d=-(t+e)/(t-e),g=-(n+a)/(n-a),x,w;if(l)x=1/(s-r),w=s/(s-r);else if(o===Nn)x=-2/(s-r),w=-(s+r)/(s-r);else if(o===Ii)x=-1/(s-r),w=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},va=new j,Vn=new st,Mu=new j(0,0,0),Su=new j(1,1,1),Ti=new j,Xr=new j,Sn=new j,Gl=new st,Hl=new Dn,xi=class i{constructor(e=0,t=0,n=0,a=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],p=a[9],h=a[2],d=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wu=0,Wl=new j,ya=new Dn,ui=new st,Jr=new j,Qa=new j,Au=new j,Tu=new Dn,jl=new j(1,0,0),ql=new j(0,1,0),Xl=new j(0,0,1),Jl={type:"added"},Eu={type:"removed"},_a={type:"childadded",child:null},fc={type:"childremoved",child:null},pc=!0,mc=!0,An=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new xi,n=new Dn,a=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new st},normalMatrix:{value:new it}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=pc,this.matrixWorldAutoUpdate=mc,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Wl.copy(e).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);let a=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Qa,Jr,this.up):ui.lookAt(Jr,Qa,this.up),this.quaternion.setFromRotationMatrix(ui),a&&(ui.extractRotation(a.matrixWorld),ya.setFromRotationMatrix(ui),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jl),_a.child=e,this.dispatchEvent(_a),_a.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eu),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jl),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,Au),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,a=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*a,r[13]+=n-r[1]*t-r[5]*n-r[9]*a,r[14]+=a-r[2]*t-r[6]*n-r[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),p=s(e.images),h=s(e.shapes),d=s(e.skeletons),g=s(e.animations),x=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=a,n;function s(o){let l=[];for(let c in o){let p=o[c];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let a=e.children[n];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mc=e}};An.DEFAULT_UP=new j(0,1,0);var Mt=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ru={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let w of e.hand.values()){let f=t.getJointPose(w,n),u=this._getHandJoint(c,w);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let p=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=p.position.distanceTo(h.position),g=.02,x=.005;c.inputState.pinching&&d>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ru)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,a=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,a),this}setHSL(e,t,n,a=ft.workingColorSpace){if(e=xu(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=bc(s,r,e+1/3),this.g=bc(s,r,e),this.b=bc(s,r,e-1/3)}return ft.colorSpaceToWorking(this,a),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=Zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return ft.workingToColorSpace(un.copy(this),e),Math.round(dt(un.r*255,0,255))*65536+Math.round(dt(un.g*255,0,255))*256+Math.round(dt(un.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(un.copy(this),t);let n=un.r,a=un.g,r=un.b,s=Math.max(n,a,r),o=Math.min(n,a,r),l,c,p=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=p<=.5?h/(s+o):h/(2-s-o),s){case n:l=(a-r)/h+(a<r?6:0);break;case a:l=(r-n)/h+2;break;case r:l=(n-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=p,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=fn){ft.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,a=un.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Xi),Gn.s===0&&(Gn.h=Xi.h),Xi.s===0&&(Xi.h=Gn.h);let n=cc(Gn.h,Xi.h,t),a=cc(Gn.s,Xi.s,t),r=cc(Gn.l,Xi.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new je;je.NAMES=Zh;var qn=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new j,fi=new j,gc=new j,pi=new j,Ma=new j,Sa=new j,Yl=new j,xc=new j,vc=new j,yc=new j,_c=new ut,Mc=new ut,Sc=new ut,dr=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),Hn.subVectors(e,t),a.cross(Hn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){Hn.subVectors(a,t),fi.subVectors(n,t),gc.subVectors(e,t);let s=Hn.dot(Hn),o=Hn.dot(fi),l=Hn.dot(gc),c=fi.dot(fi),p=fi.dot(gc),h=s*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,g=(c*l-o*p)*d,x=(s*p-o*l)*d;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,a,r,s,o,l){return this.getBarycoord(e,t,n,a,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(s,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(e,t,n,a,r,s){return _c.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),_c.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(_c,r.x),s.addScaledVector(Mc,r.y),s.addScaledVector(Sc,r.z),s}static isFrontFacing(e,t,n,a){return Hn.subVectors(n,t),fi.subVectors(e,t),Hn.cross(fi).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Hn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,a=this.b,r=this.c,s,o;Ma.subVectors(a,n),Sa.subVectors(r,n),xc.subVectors(e,n);let l=Ma.dot(xc),c=Sa.dot(xc);if(l<=0&&c<=0)return t.copy(n);vc.subVectors(e,a);let p=Ma.dot(vc),h=Sa.dot(vc);if(p>=0&&h<=p)return t.copy(a);let d=l*h-p*c;if(d<=0&&l>=0&&p<=0&&l-p>0)return s=l/(l-p),t.copy(n).addScaledVector(Ma,s);yc.subVectors(e,r);let g=Ma.dot(yc),x=Sa.dot(yc);if(x>=0&&g<=x)return t.copy(r);let w=g*c-l*x;if(w<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Sa,o);let f=p*x-g*h;if(f<=0&&h-p>=0&&g-x>=0)return Yl.subVectors(r,a),o=(h-p)/(h-p+(g-x)),t.copy(a).addScaledVector(Yl,o);let u=1/(f+w+d);return s=w*u,o=d*u,t.copy(n).addScaledVector(Ma,s).addScaledVector(Sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Wn):Wn.fromBufferAttribute(r,s),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter($a),Kr.subVectors(this.max,$a),wa.subVectors(e.a,$a),Aa.subVectors(e.b,$a),Ta.subVectors(e.c,$a),!wc(Cu,wa,Aa,Ta,Kr)))return!1;Ei.subVectors(Aa,wa),Ri.subVectors(Ta,Aa),Ji.subVectors(wa,Ta);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return wc(t,wa,Aa,Ta,Kr)?(Zr.crossVectors(Ei,Ri),t=[Zr.x,Zr.y,Zr.z],wc(t,wa,Aa,Ta,Kr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new j,new j,new j,new j,new j,new j,new j,new j],Wn=new j,Yr=new vn,wa=new j,Aa=new j,Ta=new j,Ei=new j,Ri=new j,Ji=new j,$a=new j,Kr=new j,Zr=new j,Yi=new j,Cu=[1,0,0,0,1,0,0,0,1];function wc(i,e,t,n,a){for(let r=0,s=i.length-3;r<=s;r+=3){Yi.fromArray(i,r);let o=a.x*Math.abs(Yi.x)+a.y*Math.abs(Yi.y)+a.z*Math.abs(Yi.z),l=e.dot(Yi),c=t.dot(Yi),p=n.dot(Yi);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>o)return!1}return!0}var Xt=new j,Qr=new We,Iu=0,ot=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Bo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kh(e,this.array)}};var ur=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fr=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nu=new vn,er=new j,Ac=new j,Yt=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nu.setFromPoints(e).getCenter(n);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(er,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Ac)),this.expandByPoint(er.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pu=0,In=new st,Tc=new An,Ea=new j,wn=new vn,tr=new vn,ti=new j,$r=new j,es=new j,mt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?fr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let a=0,r=e.length;a<r;a++){let s=e[a];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let a=0;a<n;a++){let r=e[a];t.setXYZ(a,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?($r.addVectors(this.boundingBox.min,wn.min),es.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint($r),this.boundingBox.expandByPoint(es)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?($r.addVectors(wn.min,tr.min),es.addVectors(wn.max,tr.max),wn.expandByPoint($r),wn.expandByPoint(es)):(wn.expandByPoint(tr.min),wn.expandByPoint(tr.max))}wn.getCenter(n);let a=0;for(let r=0,s=e.count;r<s;r++)ti.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(ti));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)ti.fromBufferAttribute(o,c),l&&(Ea.fromBufferAttribute(e,c),ti.add(Ea)),a=Math.max(a,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,a=t.normal,r=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new j,l[P]=new j;let p=new j,h=new j,d=new j,g=new We,x=new We,w=new We,f=new j,u=new j;function S(P,E,C){c[P]=c[E]=c[C]=1,p.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,E),w.fromBufferAttribute(r,C),h.sub(p),d.sub(p),x.sub(g),w.sub(g);let I=1/(x.x*w.y-w.x*x.y);isFinite(I)&&(f.copy(h).multiplyScalar(w.y).addScaledVector(d,-x.y).multiplyScalar(I),u.copy(d).multiplyScalar(x.x).addScaledVector(h,-w.x).multiplyScalar(I),o[P].add(f),o[E].add(f),o[C].add(f),l[P].add(u),l[E].add(u),l[C].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,E=_.length;P<E;++P){let C=_[P],I=C.start,T=C.count;for(let A=I,R=Math.min(e.count,I+T);A<R;A+=3)S(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let b=new j,M=new j,y=new j,m=new j;function v(P){y.fromBufferAttribute(a,P),m.copy(y);let E=o[P];b.copy(E),b.sub(y.multiplyScalar(y.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),M.crossVectors(m,E);let I=M.dot(l[P])<0?-1:1;s.setXYZW(P,b.x,b.y,b.z,I)}for(let P=0,E=n.count;P<E;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let a=new j,r=new j,s=new j,o=new j,l=new j,c=new j,p=new j,h=new j;if(e)for(let d=0,g=e.count;d<g;d+=3){let x=e.getX(d+0),w=e.getX(d+1),f=e.getX(d+2);a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,w),s.fromBufferAttribute(t,f),p.subVectors(s,r),h.subVectors(a,r),p.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,f),o.add(p),l.add(p),c.add(p),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)a.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),p.subVectors(s,r),h.subVectors(a,r),p.cross(h),n.setXYZ(d+0,p.x,p.y,p.z),n.setXYZ(d+1,p.x,p.y,p.z),n.setXYZ(d+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(o,l){let c=o.array,p=o.itemSize,h=o.normalized,d=new c.constructor(l.length*p),g=0,x=0;for(let w=0,f=l.length;w<f;w++){o.isInterleavedBufferAttribute?g=l[w]*o.data.stride+o.offset:g=l[w]*p;for(let u=0;u<p;u++)d[x++]=c[g++]}return new ot(d,p,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let p=0,h=c.length;p<h;p++){let d=c[p],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let h=0,d=c.length;h<d;h++){let g=c[h];p.push(g.toJSON(e.data))}p.length>0&&(a[l]=p,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let a=e.attributes;for(let c in a){let p=a[c];this.setAttribute(c,p.clone(t))}let r=e.morphAttributes;for(let c in r){let p=[],h=r[c];for(let d=0,g=h.length;d<g;d++)p.push(h[d].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,p=s.length;c<p;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=da()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let a=0,r=this.stride;a<r;a++)this.array[e+a]=t.array[n+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kl(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kl(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=da()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new j,ta=class i{constructor(e,t,n,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=a,this._normalizationScale=e!==void 0?Bo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),a=this._normalize(a),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=a,this.data.array[e+3]=r,this}clone(e){if(e===void 0){lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let a=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kh(e,this.data.array)}},Ec=new j,Du=new j,Lu=new it,jn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let a=Ec.subVectors(n,t).cross(Du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let a=e.delta(Ec),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lu.getNormalMatrix(e),a=this.coplanarPoint(Ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Uu=0,Ni=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=da(),this.name="",this.type="Material",this.blending=Va,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=ki,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector2&&n&&n.isVector2||a&&a.isEuler&&n&&n.isEuler||a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bi=new j,Rc=new j,ts=new j,ns=new j,Fs=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Rc.copy(e).add(t).multiplyScalar(.5),ts.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,s=-this.direction.dot(ts),o=ns.dot(this.direction),l=-ns.dot(ts),c=ns.lengthSq(),p=Math.abs(1-s*s),h,d,g,x;if(p>0)if(h=s*l-o,d=s*o-l,x=r*p,h>=0)if(d>=-x)if(d<=x){let w=1/p;h*=w,d*=w,g=h*(h+s*d+2*o)+d*(s*h+d+2*l)+c}else d=r,h=Math.max(0,-(s*d+o)),g=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(s*d+o)),g=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-s*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),g=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(h=Math.max(0,-(s*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),g=-h*h+d*(d+2*l)+c);else d=s>0?-r:r,h=Math.max(0,-(s*d+o)),g=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Rc).addScaledVector(ts,d),g}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),a=bi.dot(bi)-n*n,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,s,o,l,c=1/this.direction.x,p=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),p>=0?(r=(e.min.y-d.y)*p,s=(e.max.y-d.y)*p):(r=(e.max.y-d.y)*p,s=(e.min.y-d.y)*p),n>s||r>a||((r>n||isNaN(n))&&(n=r),(s<a||isNaN(a))&&(a=s),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,a,r){let s=this.origin,o=this.direction,l=o.x,c=o.y,p=o.z,h=e.x-s.x,d=e.y-s.y,g=e.z-s.z,x=t.x-s.x,w=t.y-s.y,f=t.z-s.z,u=n.x-s.x,S=n.y-s.y,_=n.z-s.z,b=Math.abs(l),M=Math.abs(c),y=Math.abs(p),m,v,P,E,C,I,T,A,R,L,U,k;if(b>=M&&b>=y?(P=l,I=h,R=x,k=u,l>=0?(m=c,v=p,E=d,C=g,T=w,A=f,L=S,U=_):(m=p,v=c,E=g,C=d,T=f,A=w,L=_,U=S)):M>=y?(P=c,I=d,R=w,k=S,c>=0?(m=p,v=l,E=g,C=h,T=f,A=x,L=_,U=u):(m=l,v=p,E=h,C=g,T=x,A=f,L=u,U=_)):(P=p,I=g,R=f,k=_,p>=0?(m=l,v=c,E=h,C=d,T=x,A=w,L=u,U=S):(m=c,v=l,E=d,C=h,T=w,A=x,L=S,U=u)),P===0)return null;let F=m/P,O=v/P,z=1/P,H=E-F*I,X=C-O*I,V=T-F*R,J=A-O*R,ee=L-F*k,re=U-O*k,ie=ee*J-re*V,fe=H*re-X*ee,_e=V*X-J*H;if(a){if(ie<0||fe<0||_e<0)return null}else if((ie<0||fe<0||_e<0)&&(ie>0||fe>0||_e>0))return null;let me=ie+fe+_e;if(me===0)return null;let Be=z*(ie*I+fe*R+_e*k);return(me>0?Be<0:Be>0)?null:this.at(Be/me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zl=new st,Ki=new Fs,is=new Yt,Ql=new j,as=new j,rs=new j,ss=new j,$l=new j,eh=new j,th=new j,os=new We,cs=new We,ls=new We,Cc=new ut,hs=new ut,nh=new j,ds=new j,Ke=class extends An{constructor(e=new mt,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let a=this.geometry,r=a.attributes[e],s=a.morphAttributes[e],o=a.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(s&&l){hs.setScalar(0);for(let c=0,p=s.length;c<p;c++){let h=l[c];h!==0&&(Cc.fromBufferAttribute(s[c],t),o?hs.addScaledVector(Cc,h):hs.addScaledVector(Cc.sub(n),h))}n.add(hs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(is.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(is,Ql)===null||Ki.origin.distanceToSquared(Ql)>(e.far-e.near)**2))&&(Zl.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Zl),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,h=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,w=d.length;x<w;x++){let f=d[x],u=s[f.materialIndex],S=Math.max(f.start,g.start),_=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let b=S,M=_;b<M;b+=3){let y=o.getX(b),m=o.getX(b+1),v=o.getX(b+2);a=us(this,u,e,n,c,p,h,y,m,v),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=f.materialIndex,t.push(a))}}else{let x=Math.max(0,g.start),w=Math.min(o.count,g.start+g.count);for(let f=x,u=w;f<u;f+=3){let S=o.getX(f),_=o.getX(f+1),b=o.getX(f+2);a=us(this,s,e,n,c,p,h,S,_,b),a&&(a.faceIndex=Math.floor(f/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let x=0,w=d.length;x<w;x++){let f=d[x],u=s[f.materialIndex],S=Math.max(f.start,g.start),_=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let b=S,M=_;b<M;b+=3){let y=b,m=b+1,v=b+2;a=us(this,u,e,n,c,p,h,y,m,v),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=f.materialIndex,t.push(a))}}else{let x=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let f=x,u=w;f<u;f+=3){let S=f,_=f+1,b=f+2;a=us(this,s,e,n,c,p,h,S,_,b),a&&(a.faceIndex=Math.floor(f/3),t.push(a))}}}};function Fu(i,e,t,n,a,r,s,o){let l;if(e.side===on?l=n.intersectTriangle(s,r,a,!0,o):l=n.intersectTriangle(a,r,s,e.side===Fi,o),l===null)return null;ds.copy(o),ds.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ds);return c<t.near||c>t.far?null:{distance:c,point:ds.clone(),object:i}}function us(i,e,t,n,a,r,s,o,l,c){i.getVertexAttribute("position",o,as),i.getVertexAttribute("position",l,rs),i.getVertexAttribute("position",c,ss);let p=Fu(i,e,t,n,as,rs,ss,nh);if(p){let h=new j;dr.getBarycoord(nh,as,rs,ss,h),a&&(i.getVertexAttribute("uv",o,os),i.getVertexAttribute("uv",l,cs),i.getVertexAttribute("uv",c,ls),p.uv=new We().addScaledVector(os,h.x).addScaledVector(cs,h.y).addScaledVector(ls,h.z)),r&&(i.getVertexAttribute("uv1",o,os),i.getVertexAttribute("uv1",l,cs),i.getVertexAttribute("uv1",c,ls),p.uv1=new We().addScaledVector(os,h.x).addScaledVector(cs,h.y).addScaledVector(ls,h.z)),s&&(i.getVertexAttribute("normal",o,$l),i.getVertexAttribute("normal",l,eh),i.getVertexAttribute("normal",c,th),p.normal=new j().addScaledVector($l,h.x).addScaledVector(eh,h.y).addScaledVector(th,h.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new j,materialIndex:0};dr.getNormal(as,rs,ss,d.normal),p.face=d,p.barycoord=h}return p}var pr=class extends nn{constructor(e=null,t=1,n=1,a,r,s,o,l,c=Ut,p=Ut,h,d){super(null,s,o,l,c,p,a,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class extends ot{constructor(e,t,n,a=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ra=new st,ih=new st,fs=[],ah=new vn,Ou=new st,nr=new Ke,ir=new Yt,na=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Ou)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),ah.copy(e.boundingBox).applyMatrix4(Ra),this.boundingBox.union(ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ra),ir.copy(e.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,a=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=a[s+o]}raycast(e,t){let n=this.matrixWorld,a=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,Ra),ih.multiplyMatrices(n,Ra),nr.matrixWorld=ih,nr.raycast(e,fs);for(let s=0,o=fs.length;s<o;s++){let l=fs[s];l.instanceId=r,l.object=this,t.push(l)}fs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(a*this.count),a,this.count,no,Rn));let r=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=a*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zi=new Yt,ku=new We(.5,.5),ps=new j,si=class{constructor(e=new jn,t=new jn,n=new jn,a=new jn,r=new jn,s=new jn){this.planes=[e,t,n,a,r,s]}set(e,t,n,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let a=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],p=r[4],h=r[5],d=r[6],g=r[7],x=r[8],w=r[9],f=r[10],u=r[11],S=r[12],_=r[13],b=r[14],M=r[15];if(a[0].setComponents(c-s,g-p,u-x,M-S).normalize(),a[1].setComponents(c+s,g+p,u+x,M+S).normalize(),a[2].setComponents(c+o,g+h,u+w,M+_).normalize(),a[3].setComponents(c-o,g-h,u-w,M-_).normalize(),n)a[4].setComponents(l,d,f,b).normalize(),a[5].setComponents(c-l,g-d,u-f,M-b).normalize();else if(a[4].setComponents(c-l,g-d,u-f,M-b).normalize(),t===Nn)a[5].setComponents(c+l,g+d,u+f,M+b).normalize();else if(t===Ii)a[5].setComponents(l,d,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);let t=ku.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let a=t[n];if(ps.x=a.normal.x>0?e.max.x:e.min.x,ps.y=a.normal.y>0?e.max.y:e.min.y,ps.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(ps)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rh=new st,Os=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let a=0;a<t.length;a++){let r=t[a];rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[a]===void 0&&(n[a]=new si),n[a].setFromProjectionMatrix(rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let a=0;a<e._count;a++)t[a]===void 0&&(t[a]=new si),t[a].copy(n[a]);return this._count=e._count,this}clone(){return new i().copy(this)}};var mr=class extends nn{constructor(e=[],t=_i,n,a,r,s,o,l,c,p){super(e,t,n,a,r,s,o,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends nn{constructor(e,t,n,a,r,s,o,l,c){super(e,t,n,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends nn{constructor(e,t,n=En,a,r,s,o=Ut,l=Ut,c,p=ai,h=1){if(p!==ai&&p!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,a,r,s,o,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gr=class extends Xn{constructor(e,t=En,n=_i,a,r,s=Ut,o=Ut,l,c=ai){let p={width:e,height:e,depth:1},h=[p,p,p,p,p,p];super(e,e,t,n,a,r,s,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xr=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oa=class i extends mt{constructor(e=1,t=1,n=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],p=[],h=[],d=0,g=0;x("z","y","x",-1,-1,n,t,e,s,r,0),x("z","y","x",1,-1,n,t,-e,s,r,1),x("x","z","y",1,1,e,n,t,a,s,2),x("x","z","y",1,-1,e,n,-t,a,s,3),x("x","y","z",1,-1,e,t,n,a,r,4),x("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(h,2));function x(w,f,u,S,_,b,M,y,m,v,P){let E=b/m,C=M/v,I=b/2,T=M/2,A=y/2,R=m+1,L=v+1,U=0,k=0,F=new j;for(let O=0;O<L;O++){let z=O*C-T;for(let H=0;H<R;H++){let X=H*E-I;F[w]=X*S,F[f]=z*_,F[u]=A,c.push(F.x,F.y,F.z),F[w]=0,F[f]=0,F[u]=y>0?1:-1,p.push(F.x,F.y,F.z),h.push(H/m),h.push(1-O/v),U+=1}}for(let O=0;O<v;O++)for(let z=0;z<m;z++){let H=d+z+R*O,X=d+z+R*(O+1),V=d+(z+1)+R*(O+1),J=d+(z+1)+R*O;l.push(H,X,J),l.push(X,V,J),k+=6}o.addGroup(g,k,P),g+=k,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vr=class i extends mt{constructor(e=1,t=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:a},t=Math.max(3,t);let r=[],s=[],o=[],l=[],c=new j,p=new We;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let g=n+h/t*a;c.x=e*Math.cos(g),c.y=e*Math.sin(g),s.push(c.x,c.y,c.z),o.push(0,0,1),p.x=(s[d]/e+1)/2,p.y=(s[d+1]/e+1)/2,l.push(p.x,p.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ia=class i extends mt{constructor(e=1,t=1,n=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let p=[],h=[],d=[],g=[],x=0,w=[],f=n/2,u=0;S(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(p),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(g,2));function S(){let b=new j,M=new j,y=0,m=(t-e)/n;for(let v=0;v<=r;v++){let P=[],E=v/r,C=E*(t-e)+e;for(let I=0;I<=a;I++){let T=I/a,A=T*l+o,R=Math.sin(A),L=Math.cos(A);M.x=C*R,M.y=-E*n+f,M.z=C*L,h.push(M.x,M.y,M.z),b.set(R,m,L).normalize(),d.push(b.x,b.y,b.z),g.push(T,1-E),P.push(x++)}w.push(P)}for(let v=0;v<a;v++)for(let P=0;P<r;P++){let E=w[P][v],C=w[P+1][v],I=w[P+1][v+1],T=w[P][v+1];(e>0||P!==0)&&(p.push(E,C,T),y+=3),(t>0||P!==r-1)&&(p.push(C,I,T),y+=3)}c.addGroup(u,y,0),u+=y}function _(b){let M=x,y=new We,m=new j,v=0,P=b===!0?e:t,E=b===!0?1:-1;for(let I=1;I<=a;I++)h.push(0,f*E,0),d.push(0,E,0),g.push(.5,.5),x++;let C=x;for(let I=0;I<=a;I++){let A=I/a*l+o,R=Math.cos(A),L=Math.sin(A);m.x=P*L,m.y=f*E,m.z=P*R,h.push(m.x,m.y,m.z),d.push(0,E,0),y.x=R*.5+.5,y.y=L*.5*E+.5,g.push(y.x,y.y),x++}for(let I=0;I<a;I++){let T=M+I,A=C+I;b===!0?p.push(A,A+1,T):p.push(A+1,A,T),v+=3}c.addGroup(u,v,b===!0?1:2),u+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};function Bu(i,e,t=2){let n=e&&e.length,a=n?e[0]*t:i.length,r=Qh(i,0,a,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(n&&(r=Wu(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let p=o,h=l;for(let d=t;d<a;d+=t){let g=i[d],x=i[d+1];g<o&&(o=g),x<l&&(l=x),g>p&&(p=g),x>h&&(h=x)}c=Math.max(p-o,h-l),c=c!==0?32767/c:0}return yr(r,s,t,o,l,c,0),s}function Qh(i,e,t,n,a){let r;if(a===tf(i,e,t,n)>0)for(let s=e;s<t;s+=n)r=sh(s/n|0,i[s],i[s+1],r);else for(let s=t-n;s>=e;s-=n)r=sh(s/n|0,i[s],i[s+1],r);return r&&ka(r,r.next)&&(Mr(r),r=r.next),r}function aa(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ka(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function yr(i,e,t,n,a,r,s){if(!i)return;!s&&r&&Yu(i,n,a,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vu(i,n,a,r):zu(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){s?s===1?(i=Gu(aa(i),e),yr(i,e,t,n,a,r,2)):s===2&&Hu(i,e,t,n,a,r):yr(aa(i),e,t,n,a,r,1);break}}}function zu(i){let e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;let a=e.x,r=t.x,s=n.x,o=e.y,l=t.y,c=n.y,p=Math.min(a,r,s),h=Math.min(o,l,c),d=Math.max(a,r,s),g=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=p&&x.x<=d&&x.y>=h&&x.y<=g&&ar(a,o,r,l,s,c,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Vu(i,e,t,n){let a=i.prev,r=i,s=i.next;if(Lt(a,r,s)>=0)return!1;let o=a.x,l=r.x,c=s.x,p=a.y,h=r.y,d=s.y,g=Math.min(o,l,c),x=Math.min(p,h,d),w=Math.max(o,l,c),f=Math.max(p,h,d),u=Uc(g,x,e,t,n),S=Uc(w,f,e,t,n),_=i.prevZ,b=i.nextZ;for(;_&&_.z>=u&&b&&b.z<=S;){if(_.x>=g&&_.x<=w&&_.y>=x&&_.y<=f&&_!==a&&_!==s&&ar(o,p,l,h,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=g&&b.x<=w&&b.y>=x&&b.y<=f&&b!==a&&b!==s&&ar(o,p,l,h,c,d,b.x,b.y)&&Lt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=u;){if(_.x>=g&&_.x<=w&&_.y>=x&&_.y<=f&&_!==a&&_!==s&&ar(o,p,l,h,c,d,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=S;){if(b.x>=g&&b.x<=w&&b.y>=x&&b.y<=f&&b!==a&&b!==s&&ar(o,p,l,h,c,d,b.x,b.y)&&Lt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Gu(i,e){let t=i;do{let n=t.prev,a=t.next.next;!ka(n,a)&&ed(n,t,t.next,a)&&_r(n,a)&&_r(a,n)&&(e.push(n.i,t.i,a.i),Mr(t),Mr(t.next),t=i=a),t=t.next}while(t!==i);return aa(t)}function Hu(i,e,t,n,a,r){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Qu(s,o)){let l=td(s,o);s=aa(s,s.next),l=aa(l,l.next),yr(s,e,t,n,a,r,0),yr(l,e,t,n,a,r,0);return}o=o.next}s=s.next}while(s!==i)}function Wu(i,e,t,n){let a=[];for(let r=0,s=e.length;r<s;r++){let o=e[r]*n,l=r<s-1?e[r+1]*n:i.length,c=Qh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),a.push(Zu(c))}a.sort(ju);for(let r=0;r<a.length;r++)t=qu(a[r],t);return t}function ju(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),a=(e.next.y-e.y)/(e.next.x-e.x);t=n-a}return t}function qu(i,e){let t=Xu(i,e);if(!t)return e;let n=td(t,i);return aa(n,n.next),aa(t,t.next)}function Xu(i,e){let t=e,n=i.x,a=i.y,r=-1/0,s;if(ka(i,t))return t;do{if(ka(i,t.next))return t.next;if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,s=t.x<t.next.x?t:t.next,h===n))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,p=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$h(a<c?n:r,a,l,c,a<c?r:n,a,t.x,t.y)){let h=Math.abs(a-t.y)/(n-t.x);_r(t,i)&&(h<p||h===p&&(t.x>s.x||t.x===s.x&&Ju(s,t)))&&(s=t,p=h)}t=t.next}while(t!==o);return s}function Ju(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Yu(i,e,t,n){let a=i;do a.z===0&&(a.z=Uc(a.x,a.y,e,t,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,Ku(a)}function Ku(i){let e,t=1;do{let n=i,a;i=null;let r=null;for(e=0;n;){e++;let s=n,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(a=n,n=n.nextZ,o--):(a=s,s=s.nextZ,l--),r?r.nextZ=a:i=a,a.prevZ=r,r=a;n=s}r.nextZ=null,t*=2}while(e>1);return i}function Uc(i,e,t,n,a){return i=(i-t)*a|0,e=(e-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $h(i,e,t,n,a,r,s,o){return(a-s)*(e-o)>=(i-s)*(r-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(a-s)*(n-o)}function ar(i,e,t,n,a,r,s,o){return!(i===s&&e===o)&&$h(i,e,t,n,a,r,s,o)}function Qu(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$u(i,e)&&(_r(i,e)&&_r(e,i)&&ef(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||ka(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ka(i,e){return i.x===e.x&&i.y===e.y}function ed(i,e,t,n){let a=bs(Lt(i,e,t)),r=bs(Lt(i,e,n)),s=bs(Lt(t,n,i)),o=bs(Lt(t,n,e));return!!(a!==r&&s!==o||a===0&&ms(i,t,e)||r===0&&ms(i,n,e)||s===0&&ms(t,i,n)||o===0&&ms(t,e,n))}function ms(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bs(i){return i>0?1:i<0?-1:0}function $u(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _r(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function ef(i,e){let t=i,n=!1,a=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&a<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function td(i,e){let t=Fc(i.i,i.x,i.y),n=Fc(e.i,e.x,e.y),a=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=a,a.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sh(i,e,t,n){let a=Fc(i,e,t);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tf(i,e,t,n){let a=0;for(let r=e,s=t-n;r<t;r+=n)a+=(i[s]-i[r])*(i[r+1]+i[s+1]),s=r;return a}var Oc=class{static triangulate(e,t,n=2){return Bu(e,t,n)}},ra=class i{static area(e){let t=e.length,n=0;for(let a=t-1,r=0;r<t;a=r++)n+=e[a].x*e[r].y-e[r].x*e[a].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],a=[],r=[];oh(e),ch(n,e);let s=e.length;t.forEach(oh);for(let l=0;l<t.length;l++)a.push(s),s+=t[l].length,ch(n,t[l]);let o=Oc.triangulate(n,a);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function oh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ch(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Jn=class i extends mt{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(n),l=Math.floor(a),c=o+1,p=l+1,h=e/o,d=t/l,g=[],x=[],w=[],f=[];for(let u=0;u<p;u++){let S=u*d-s;for(let _=0;_<c;_++){let b=_*h-r;x.push(b,-S,0),w.push(0,0,1),f.push(_/o),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<o;S++){let _=S+c*u,b=S+c*(u+1),M=S+1+c*(u+1),y=S+1+c*u;g.push(_,b,y),g.push(b,M,y)}this.setIndex(g),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(w,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sr=class i extends mt{constructor(e=1,t=32,n=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,p=[],h=new j,d=new j,g=[],x=[],w=[],f=[];for(let u=0;u<=n;u++){let S=[],_=u/n,b=s+_*o,M=e*Math.cos(b),y=Math.sqrt(e*e-M*M),m=0;u===0&&s===0?m=.5/t:u===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let P=v/t,E=a+P*r;h.x=-y*Math.cos(E),h.y=M,h.z=y*Math.sin(E),x.push(h.x,h.y,h.z),d.copy(h).normalize(),w.push(d.x,d.y,d.z),f.push(P+m,1-_),S.push(c++)}p.push(S)}for(let u=0;u<n;u++)for(let S=0;S<t;S++){let _=p[u][S+1],b=p[u][S],M=p[u+1][S],y=p[u+1][S+1];(u!==0||s>0)&&g.push(_,b,y),(u!==n-1||l<Math.PI)&&g.push(b,M,y)}this.setIndex(g),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(w,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wr=class i extends mt{constructor(e=1,t=.4,n=12,a=48,r=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:r,thetaStart:s,thetaLength:o},n=Math.floor(n),a=Math.floor(a);let l=[],c=[],p=[],h=[],d=new j,g=new j,x=new j;for(let w=0;w<=n;w++){let f=s+w/n*o;for(let u=0;u<=a;u++){let S=u/a*r;g.x=(e+t*Math.cos(f))*Math.cos(S),g.y=(e+t*Math.cos(f))*Math.sin(S),g.z=t*Math.sin(f),c.push(g.x,g.y,g.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),x.subVectors(g,d).normalize(),p.push(x.x,x.y,x.z),h.push(u/a),h.push(w/n)}}for(let w=1;w<=n;w++)for(let f=1;f<=a;f++){let u=(a+1)*w+f-1,S=(a+1)*(w-1)+f-1,_=(a+1)*(w-1)+f,b=(a+1)*w+f;l.push(u,S,b),l.push(S,_,b)}this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(p,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ua(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let a=i[t][n];if(lh(a))a.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone();else if(Array.isArray(a))if(lh(a[0])){let r=[];for(let s=0,o=a.length;s<o;s++)r[s]=a[s].clone();e[t][n]=r}else e[t][n]=a.slice();else e[t][n]=a}}return e}function pn(i){let e={};for(let t=0;t<i.length;t++){let n=ua(i[t]);for(let a in n)e[a]=n[a]}return e}function lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var nd={clone:ua,merge:pn},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let a=e.uniforms[n];switch(this.uniforms[n]={},a.type){case"t":this.uniforms[n].value=t[a.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(a.value);break;case"v2":this.uniforms[n].value=new We().fromArray(a.value);break;case"v3":this.uniforms[n].value=new j().fromArray(a.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(a.value);break;case"m3":this.uniforms[n].value=new it().fromArray(a.value);break;case"m4":this.uniforms[n].value=new st().fromArray(a.value);break;default:this.uniforms[n].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ks=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oi=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new We(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Bs=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zs=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ca(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function gs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(e,t,n,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,a=t[n],r=t[n-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=n+2;;){if(a===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=a,a=t[++n],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(a=r,r=t[--n-1],e>=r)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(a=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,a)}return this.interpolate_(n,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vs=class extends Di{constructor(e,t,n,a){super(e,t,n,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=e,o=2*t-n;break;case Lc:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:s=e,l=2*n-t;break;case Lc:s=1,l=n+a[1]-a[0];break;default:s=e-1,l=t}let c=(n-t)*.5,p=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*p,this._offsetNext=s*p}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,p=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(n-t)/(a-t),w=x*x,f=w*x,u=-d*f+2*d*w-d*x,S=(1+d)*f+(-1.5-2*d)*w+(-.5+d)*x+1,_=(-1-g)*f+(1.5+g)*w+.5*x,b=g*f-g*w;for(let M=0;M!==o;++M)r[M]=u*s[p+M]+S*s[c+M]+_*s[l+M]+b*s[h+M];return r}},Gs=class extends Di{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,p=(n-t)/(a-t),h=1-p;for(let d=0;d!==o;++d)r[d]=s[c+d]*h+s[l+d]*p;return r}},Hs=class extends Di{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Ws=class extends Di{interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,p=this.inTangents,h=this.outTangents;if(!p||!h){let x=(n-t)/(a-t),w=1-x;for(let f=0;f!==o;++f)r[f]=s[c+f]*w+s[l+f]*x;return r}let d=o*2,g=e-1;for(let x=0;x!==o;++x){let w=s[c+x],f=s[l+x],u=g*d+x*2,S=h[u],_=h[u+1],b=e*d+x*2,M=p[b],y=p[b+1],m=of(n,t,S,M,a);r[x]=id(m,w,_,y,f)}return r}};function id(i,e,t,n,a){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*a}function sf(i,e,t,n,a){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(a-n)}function of(i,e,t,n,a){let r=(i-e)/(a-e);for(let s=0;s<8;s++){let o=id(r,e,t,n,a)-i;if(Math.abs(o)<1e-10)break;let l=sf(r,e,t,n,a);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(e,t,n,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ca(t,this.TimeBufferType),this.values=Ca(n,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ca(e.times,Array),values:Ca(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(n.interpolation=a),gs(e.settings)&&(n.settings={inTangents:Ca(e.settings.inTangents,Array),outTangents:Ca(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ws(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case _s:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return _s;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]+=e;gs(this.settings)&&(hh(this.settings.inTangents,e),hh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,a=t.length;n!==a;++n)t[n]*=e;gs(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,a=n.length,r=0,s=a-1;for(;r!==a&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,a=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&gu(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),a=this.getInterpolation()===_s,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o],p=e[o+1];if(c!==p&&(o!==1||c!==e[0]))if(a)l=!0;else{let h=o*n,d=h-n,g=h+n;for(let x=0;x!==n;++x){let w=t[h+x];if(w!==t[d+x]||w!==t[g+x]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,d=s*n;for(let g=0;g!==n;++g)t[d+g]=t[h+g]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,a=new n(this.name,e,t);return a.createInterpolant=this.createInterpolant,gs(this.settings)&&(a.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),a}};function hh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Ns;var Li=class extends Tn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=rr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends Tn{constructor(e,t,n,a){super(e,t,n,a)}};js.prototype.ValueTypeName="color";var qs=class extends Tn{constructor(e,t,n,a){super(e,t,n,a)}};qs.prototype.ValueTypeName="number";var Xs=class extends Di{constructor(e,t,n,a){super(e,t,n,a)}interpolate_(e,t,n,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(a-t),c=e*o;for(let p=c+o;c!==p;c+=4)Dn.slerpFlat(r,0,s,c-o,s,c,l);return r}},Ar=class extends Tn{constructor(e,t,n,a){super(e,t,n,a)}InterpolantFactoryMethodLinear(e){return new Xs(this.times,this.values,this.getValueSize(),e)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=rr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Tn{constructor(e,t,n,a){super(e,t,n,a)}};Js.prototype.ValueTypeName="vector";var Ys=class{constructor(e,t,n){let a=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&a.onStart!==void 0&&a.onStart(p,s,o),r=!0},this.itemEnd=function(p){s++,a.onProgress!==void 0&&a.onProgress(p,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(p){a.onError!==void 0&&a.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,h){return c.push(p,h),this},this.removeHandler=function(p){let h=c.indexOf(p);return h!==-1&&c.splice(h,2),this},this.getHandler=function(p){for(let h=0,d=c.length;h<d;h+=2){let g=c[h],x=c[h+1];if(g.global&&(g.lastIndex=0),g.test(p))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ad=new Ys,Ks=class{constructor(e){this.manager=e!==void 0?e:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(a,r){n.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ic=new st,uh=new j,fh=new j,Er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uh.setFromMatrixPosition(e.matrixWorld),t.position.copy(uh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,a){Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ic,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=a?a.z/r.x:1,o=a?a.w/r.y:1,l=a?a.x/r.x:0,c=a?a.y/r.y:0;e.coordinateSystem===Ii||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xs=new j,vs=new Dn,ni=new j,Rr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xs,vs,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,vs,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let a=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xs,vs,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xs,vs,ni.set(1,1,1)).invert(),a}clone(){return new this.constructor().copy(this)}},Ci=new j,ph=new We,mh=new We,xn=class extends Rr{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,ph,mh),t.subVectors(mh,ph)}setViewOffset(e,t,n,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oc*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*n/c,a*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yn=class extends Rr{constructor(e=-1,t=1,n=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=n-e,s=n+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=p*this.view.offsetY,l=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var vi=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ia=-90,Na=1,Ba=class extends An{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new xn(Ia,Na,e,t);a.layers=this.layers,this.add(a);let r=new xn(Ia,Na,e,t);r.layers=this.layers,this.add(r);let s=new xn(Ia,Na,e,t);s.layers=this.layers,this.add(s);let o=new xn(Ia,Na,e,t);o.layers=this.layers,this.add(o);let l=new xn(Ia,Na,e,t);l.layers=this.layers,this.add(l);let c=new xn(Ia,Na,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,a,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ii)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,p]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,a),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,a),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,a),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,a),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,a),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=w,e.setRenderTarget(n,5,a),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(h,d,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Zs=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dl="\\[\\]\\.:\\/",cf=new RegExp("["+dl+"]","g"),ul="[^"+dl+"]",lf="[^"+dl.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",ul),df=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),pf=new RegExp("^"+hf+df+uf+ff+"$"),mf=["material","materials","bones","map"],ys=["__proto__","constructor","prototype"],kc=class{constructor(e,t,n){let a=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,a=this._bindings[n];a!==void 0&&a.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=n.length;a!==r;++a)n[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cf,"")}static parseTrackName(e){let t=pf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=n.nodeName&&n.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=n.nodeName.substring(a+1);mf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,a),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},a=n(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)e[t++]=n[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let a=0,r=n.length;a!==r;++a)n[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(ys.includes(n)||ys.includes(t.objectIndex)||ys.includes(a)||ys.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===c){c=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(s[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=kc;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N0=new Float32Array(1);var Bc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,a){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=a,this}};function fl(i,e,t,n){let a=bf(n);switch(t){case il:return i*e;case no:return i*e/a.components*a.byteLength;case io:return i*e/a.components*a.byteLength;case zi:return i*e*2/a.components*a.byteLength;case ao:return i*e*2/a.components*a.byteLength;case al:return i*e*3/a.components*a.byteLength;case Kn:return i*e*4/a.components*a.byteLength;case ro:return i*e*4/a.components*a.byteLength;case Dr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oo:case lo:return Math.max(i,16)*Math.max(e,8)/4;case so:case co:return Math.max(i,8)*Math.max(e,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case Or:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case Po:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lo:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bf(i){switch(i){case _n:case $c:return{byteLength:1,components:1};case Ga:case el:case Cn:return{byteLength:2,components:1};case eo:case to:return{byteLength:2,components:4};case En:case $s:case Rn:return{byteLength:4,components:1};case tl:case nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Td(){let i=null,e=!1,t=null,n=null;function a(r,s){n=i.requestAnimationFrame(a),t(r,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xf(i){let e=new WeakMap;function t(l,c){let p=l.array,h=l.usage,d=p.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,p,h),l.onUploadCallback();let x;if(p instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=i.HALF_FLOAT;else if(p instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=i.SHORT;else if(p instanceof Uint32Array)x=i.UNSIGNED_INT;else if(p instanceof Int32Array)x=i.INT;else if(p instanceof Int8Array)x=i.BYTE;else if(p instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,p){let h=c.array,d=c.updateRanges;if(i.bindBuffer(p,l),d.length===0)i.bufferSubData(p,0,h);else{d.sort(a);let g=0;for(let x=1;x<d.length;x++){let w=d[g],f=d[x];f.start<=w.start+w.count+1?w.count=Math.max(w.count,f.start+f.count-w.start):(++g,d[g]=f)}d.length=g+1;for(let x=0,w=d.length;x<w;x++){let f=d[x];i.bufferSubData(p,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let p=e.get(l);if(p===void 0)e.set(l,t(l,c));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,l,c),p.version=l.version}}return{get:r,remove:s,update:o}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,If=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gf=`#define PI 3.141592653589793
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,gp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Dp=`#ifdef USE_MORPHNORMALS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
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
#endif`,qp=`#ifdef OPAQUE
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,jm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:vf,alphahash_pars_fragment:yf,alphamap_fragment:_f,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:wf,aomap_fragment:Af,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:If,bsdfs:Nf,iridescence_fragment:Pf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Of,color_fragment:kf,color_pars_fragment:Bf,color_pars_vertex:zf,color_vertex:Vf,common:Gf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Wf,displacementmap_vertex:jf,emissivemap_fragment:qf,emissivemap_pars_fragment:Xf,colorspace_fragment:Jf,colorspace_pars_fragment:Yf,envmap_fragment:Kf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:Qf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:hp,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:ap,gradientmap_pars_fragment:rp,lightmap_pars_fragment:sp,lights_lambert_fragment:op,lights_lambert_pars_fragment:cp,lights_pars_begin:lp,lights_toon_fragment:dp,lights_toon_pars_fragment:up,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:bp,lights_fragment_begin:gp,lights_fragment_maps:xp,lights_fragment_end:vp,lightprobes_pars_fragment:yp,logdepthbuf_fragment:_p,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:wp,map_fragment:Ap,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Np,morphcolor_vertex:Pp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Up,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:kp,normal_pars_vertex:Bp,normal_vertex:zp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Gp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:jp,opaque_fragment:qp,packing:Xp,premultiplied_alpha_fragment:Jp,project_vertex:Yp,dithering_fragment:Kp,dithering_pars_fragment:Zp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:am,skinning_pars_vertex:rm,skinning_vertex:sm,skinnormal_vertex:om,specularmap_fragment:cm,specularmap_pars_fragment:lm,tonemapping_fragment:hm,tonemapping_pars_fragment:dm,transmission_fragment:um,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:bm,worldpos_vertex:gm,background_vert:xm,background_frag:vm,backgroundCube_vert:ym,backgroundCube_frag:_m,cube_vert:Mm,cube_frag:Sm,depth_vert:wm,depth_frag:Am,distance_vert:Tm,distance_frag:Em,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Im,linedashed_frag:Nm,meshbasic_vert:Pm,meshbasic_frag:Dm,meshlambert_vert:Lm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:km,meshnormal_frag:Bm,meshphong_vert:zm,meshphong_frag:Vm,meshphysical_vert:Gm,meshphysical_frag:Hm,meshtoon_vert:Wm,meshtoon_frag:jm,points_vert:qm,points_frag:Xm,shadow_vert:Jm,shadow_frag:Ym,sprite_vert:Km,sprite_frag:Zm},Vr=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new mr(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Oa(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:yi});r.uniforms.tEquirect.value=t;let s=new Ke(a,r),o=t.minFilter;return t.minFilter===Un&&(t.minFilter=zt),new Ba(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,a=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,a);e.setRenderTarget(r)}},Go=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ba(1,10,null),this._boxMesh=new Ke(new Oa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let a=this._boxMesh,r=this._cubeCamera;a.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ho(i,e,t){return new Vr(i,{minFilter:Un,generateMipmaps:e,type:Cn,colorSpace:sr,depthBuffer:t})}function ja(i,e,t){return new Ft({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:on,blending:yi,depthTest:!1,depthWrite:!1})}function rd(i){return ja(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sd(i){return ja(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qm=256,od=256,$m=512,bl=class{constructor(e){this._cubeMapGenerator=new Go(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let a=t*9-1,r=(a<0?Math.max(a+1,0):Math.pow(2,a))/64,s=Math.min(Math.max(ko(6/r),16),Qm),o=Math.min(2*s,od),l=2/o,c=2/s,p=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==s&&(n.dispose(),n=null),n===null&&(n=Ho(s,!1,!1),n.texture.minFilter=zt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eb());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(p*p),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=s>16?Math.ceil(4*p/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,a=e.mapping===_i||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ko(a),od),$m);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ho(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eb(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},hi={basic:{uniforms:pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:pn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:pn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:pn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:pn([Pe.points,Pe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:pn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:pn([Pe.common,Pe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:pn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:pn([Pe.sprite,Pe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:pn([Pe.common,Pe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:pn([Pe.lights,Pe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};hi.physical={uniforms:pn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var zo={r:0,b:0,g:0},tb=new st,Ed=new it;Ed.set(-1,0,0,0,1,0,0,0,1);function nb(i,e,t,n,a,r){let s=new je(0),o=a===!0?0:1,l,c,p=null,h=0,d=null,g=new WeakMap,x=null;function w(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let m=y.mapping;(m===_i||m===Bi||m===Nr||m===Pr)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=f(M):y=e.get(y)}return y}function f(M){let y=M.background,m=g.get(M);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(M,m));let v=M.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==v){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new bl(i)),m.renderTarget=x.fromTexture(y,v,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function u(M){let y=!1,m=w(M);m===null?_(s,o):m&&m.isColor&&(_(m,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,y){let m=w(y);m&&m.isCubeTexture?(c===void 0&&(c=new Ke(new Oa(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:ua(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=ft.getTransfer(m.colorSpace)!==vt,(p!==m||h!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,p=m,h=m.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ke(new Jn(2,2),new Ft({name:"BackgroundMaterial",uniforms:ua(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(m.colorSpace)!==vt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||h!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,p=m,h=m.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function _(M,y){M.getRGB(zo,hl(i)),t.buffers.color.setClear(zo.r,zo.g,zo.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return s},setClearColor:function(M,y=1){s.set(M),o=y,_(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,_(s,o)},render:u,addToRenderList:S,dispose:b}}function ib(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null),r=a,s=!1;function o(C,I,T,A,R){let L=!1,U=h(C,A,T,I);r!==U&&(r=U,c(r.object)),L=g(C,A,T,R),L&&x(C,A,T,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(L||s)&&(s=!1,b(C,I,T,A),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function p(C){return i.deleteVertexArray(C)}function h(C,I,T,A){let R=A.wireframe===!0,L=n[I.id];L===void 0&&(L={},n[I.id]=L);let U=C.isInstancedMesh===!0?C.id:0,k=L[U];k===void 0&&(k={},L[U]=k);let F=k[T.id];F===void 0&&(F={},k[T.id]=F);let O=F[R];return O===void 0&&(O=d(l()),F[R]=O),O}function d(C){let I=[],T=[],A=[];for(let R=0;R<t;R++)I[R]=0,T[R]=0,A[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:T,attributeDivisors:A,object:C,attributes:{},index:null}}function g(C,I,T,A){let R=r.attributes,L=I.attributes,U=0,k=T.getAttributes();for(let F in k)if(k[F].location>=0){let z=R[F],H=L[F];if(H===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),z===void 0||z.attribute!==H||H&&z.data!==H.data)return!0;U++}return r.attributesNum!==U||r.index!==A}function x(C,I,T,A){let R={},L=I.attributes,U=0,k=T.getAttributes();for(let F in k)if(k[F].location>=0){let z=L[F];z===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(z=C.instanceColor));let H={};H.attribute=z,z&&z.data&&(H.data=z.data),R[F]=H,U++}r.attributes=R,r.attributesNum=U,r.index=A}function w(){let C=r.newAttributes;for(let I=0,T=C.length;I<T;I++)C[I]=0}function f(C){u(C,0)}function u(C,I){let T=r.newAttributes,A=r.enabledAttributes,R=r.attributeDivisors;T[C]=1,A[C]===0&&(i.enableVertexAttribArray(C),A[C]=1),R[C]!==I&&(i.vertexAttribDivisor(C,I),R[C]=I)}function S(){let C=r.newAttributes,I=r.enabledAttributes;for(let T=0,A=I.length;T<A;T++)I[T]!==C[T]&&(i.disableVertexAttribArray(T),I[T]=0)}function _(C,I,T,A,R,L,U){U===!0?i.vertexAttribIPointer(C,I,T,R,L):i.vertexAttribPointer(C,I,T,A,R,L)}function b(C,I,T,A){w();let R=A.attributes,L=T.getAttributes(),U=I.defaultAttributeValues;for(let k in L){let F=L[k];if(F.location>=0){let O=R[k];if(O===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){let z=O.normalized,H=O.itemSize,X=e.get(O);if(X===void 0)continue;let V=X.buffer,J=X.type,ee=X.bytesPerElement,re=J===i.INT||J===i.UNSIGNED_INT||O.gpuType===$s;if(O.isInterleavedBufferAttribute){let ie=O.data,fe=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,_e=O.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let me=0;me<F.locationSize;me++)u(F.location+me,ie.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let me=0;me<F.locationSize;me++)f(F.location+me);i.bindBuffer(i.ARRAY_BUFFER,V);for(let me=0;me<F.locationSize;me++)_(F.location+me,H/F.locationSize,J,z,fe*ee,(_e+H/F.locationSize*me)*ee,re)}else{if(O.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)u(F.location+ie,O.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ie=0;ie<F.locationSize;ie++)f(F.location+ie);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ie=0;ie<F.locationSize;ie++)_(F.location+ie,H/F.locationSize,J,z,H*ee,H/F.locationSize*ie*ee,re)}}else if(U!==void 0){let z=U[k];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(F.location,z);break;case 3:i.vertexAttrib3fv(F.location,z);break;case 4:i.vertexAttrib4fv(F.location,z);break;default:i.vertexAttrib1fv(F.location,z)}}}}S()}function M(){P();for(let C in n){let I=n[C];for(let T in I){let A=I[T];for(let R in A){let L=A[R];for(let U in L)p(L[U].object),delete L[U];delete A[R]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let T in I){let A=I[T];for(let R in A){let L=A[R];for(let U in L)p(L[U].object),delete L[U];delete A[R]}}delete n[C.id]}function m(C){for(let I in n){let T=n[I];for(let A in T){let R=T[A];if(R[C.id]===void 0)continue;let L=R[C.id];for(let U in L)p(L[U].object),delete L[U];delete R[C.id]}}}function v(C){for(let I in n){let T=n[I],A=C.isInstancedMesh===!0?C.id:0,R=T[A];if(R!==void 0){for(let L in R){let U=R[L];for(let k in U)p(U[k].object),delete U[k];delete R[L]}delete T[A],Object.keys(T).length===0&&delete n[I]}}}function P(){E(),s=!0,r!==a&&(r=a,c(r.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:f,disableUnusedAttributes:S}}function ab(i,e,t){let n;function a(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function s(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),t.update(c,n,p))}function o(l,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let d=0;for(let g=0;g<p;g++)d+=c[g];t.update(d,n,1)}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o}function rb(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(m){return!(m!==Kn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let v=m===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==_n&&m!==Rn&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",p=l(c);p!==c&&($e("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:b,maxSamples:M,samples:y}}function sb(i){let e=this,t=null,n=0,a=!1,r=!1,s=new jn,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let g=h.length!==0||d||n!==0||a;return a=d,n=h.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=p(h,d,0)},this.setState=function(h,d,g){let x=h.clippingPlanes,w=h.clipIntersection,f=h.clipShadows,u=i.get(h);if(!a||x===null||x.length===0||r&&!f)r?p(null):c();else{let S=r?0:n,_=S*4,b=u.clippingState||null;l.value=b,b=p(x,d,_,g);for(let M=0;M!==_;++M)b[M]=t[M];u.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(h,d,g,x){let w=h!==null?h.length:0,f=null;if(w!==0){if(f=l.value,x!==!0||f===null){let u=g+w*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<u)&&(f=new Float32Array(u));for(let _=0,b=g;_!==w;++_,b+=4)s.copy(h[_]).applyMatrix4(S,o),s.normal.toArray(f,b),f[b+3]=s.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,f}}var cd=256,ob=3,cb=20,Rd=256,Cd=16,lb=3,hb=new j,db=new je,Wa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,a=100,r={}){let{size:s=256,position:o=hb}=r,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(db));let f=new Ba(n,a,p);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=x,e.background=w,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,ko(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===Bi?this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ho(e,!1,!1),n=Math.log2(e)-ob;for(let a=0;a<=n;a++)t.texture.mipmaps.push({width:e>>a,height:e>>a});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ho(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ub(),this._integrationMaterial=fb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cd);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-lb)r.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Rd*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pb());let n=this._blurMaterial,a=n.uniforms,r=this._sourceTarget;a.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,a.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),a.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ub(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rd}u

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
	`)}function fb(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cd}},`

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
	`)}function pb(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cb}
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
	`)}function mb(i){let e=new WeakMap,t=new WeakMap,n=null;function a(d,g=!1){return d==null?null:g?s(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Nr||g===Pr)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let w=new Vr(x.height);return w.fromEquirectangularTexture(i,d),e.set(d,w),d.addEventListener("dispose",c),o(w.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===Nr||g===Pr,w=g===_i||g===Bi;if(x||w){let f=t.get(d),u=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new Wa(i)),f=x?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let S=d.image;return x&&S&&S.height>0||w&&S&&l(S)?(n===null&&(n=new Wa(i)),f=x?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",p),f.texture):null}}}return d}function o(d,g){return g===Nr?d.mapping=_i:g===Pr&&(d.mapping=Bi),d}function l(d){let g=0,x=6;for(let w=0;w<x;w++)d[w]!==void 0&&g++;return g===x}function c(d){let g=d.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function p(d){let g=d.target;g.removeEventListener("dispose",p);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:h}}function bb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let a=i.getExtension(n);return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let a=t(n);return a===null&&Pn("WebGLRenderer: "+n+" extension not supported."),a}}}function gb(i,e,t,n){let a={},r=new WeakMap,s=new FinalizationRegistry(x=>delete a[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete a[x.id],s.unregister(x);let w=r.get(x);w&&(e.remove(w),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,w){return a[w.id]!==void 0||(w.addEventListener("dispose",o),a[w.id]=new WeakRef(w),s.register(w,w.id,w),t.memory.geometries++),w}function p(x){let w=x.attributes;for(let f in w)e.update(w[f],i.ARRAY_BUFFER)}function h(x){let w=x.index,f=x.attributes.position,u=0;if(f===void 0)return;let S=w!==null?w.count:f.count-1,_=f.count>=65535?fr:ur,b=new _(Math.ceil(S/3)*6,1),M=b.array;if(w!==null){let m=w.array;u=w.version;for(let v=0,P=0;v<S;v+=3){let E=m[v+0],C=m[v+1],I=m[v+2];M[P++]=E,M[P++]=C,M[P++]=C,M[P++]=I,M[P++]=I,M[P++]=E}}else{u=f.version;for(let m=0,v=0;m<S;m+=3){let P=m+0,E=m+1,C=m+2;M[v++]=P,M[v++]=E,M[v++]=E,M[v++]=C,M[v++]=C,M[v++]=P}}b.version=u;let y=r.get(x);y&&e.remove(y),r.set(x,b)}function d(x){let w=r.get(x);if(w){let f=x.index;f!==null&&w.version<f.version&&h(x)}else h(x);return r.get(x)}function g(){for(let x in a){let w=a[x].deref();w!==void 0&&l(w)}}return{get:c,update:p,getWireframeAttribute:d,dispose:g}}function xb(i,e,t){let n;function a(h){n=h}let r,s;function o(h){r=h.type,s=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*s),t.update(d,n,1)}function c(h,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,h*s,g),t.update(d,n,g))}function p(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,g);let w=0;for(let f=0;f<g;f++)w+=d[f];t.update(w,n,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function vb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function yb(i,e,t){let n=new WeakMap,a=new ut;function r(s,o,l){let c=s.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=p!==void 0?p.length:0,d=n.get(o);if(d===void 0||d.count!==h){let P=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;g===!0&&(_=1),x===!0&&(_=2),w===!0&&(_=3);let b=o.attributes.position.count*_,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let y=new Float32Array(b*M*4*h),m=new $i(y,b,M,h);m.type=Rn,m.needsUpdate=!0;let v=_*4;for(let E=0;E<h;E++){let C=f[E],I=u[E],T=S[E],A=b*M*4*E;for(let R=0;R<C.count;R++){let L=R*v;g===!0&&(a.fromBufferAttribute(C,R),y[A+L+0]=a.x,y[A+L+1]=a.y,y[A+L+2]=a.z,y[A+L+3]=0),x===!0&&(a.fromBufferAttribute(I,R),y[A+L+4]=a.x,y[A+L+5]=a.y,y[A+L+6]=a.z,y[A+L+7]=0),w===!0&&(a.fromBufferAttribute(T,R),y[A+L+8]=a.x,y[A+L+9]=a.y,y[A+L+10]=a.z,y[A+L+11]=T.itemSize===4?a.w:1)}}d={count:h,texture:m,size:new We(b,M)},n.set(o,d),o.addEventListener("dispose",P)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let g=0;for(let w=0;w<c.length;w++)g+=c[w];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _b(i,e,t,n,a){let r=new WeakMap;function s(c){let p=a.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==p&&(e.update(d),r.set(d,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==p&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return d}function o(){r=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:s,dispose:o}}var Mb={[jc]:"LINEAR_TONE_MAPPING",[qc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[Ir]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function Sb(i,e,t,n,a,r){let s=new Jt(e,t,{type:i,depthBuffer:a,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,p=new mt;p.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new qe([0,2,0,0,2,0],2));let h=new ks({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(p,h),g=new Yn(-1,1,1,-1,0,1),x=null,w=null,f=!1,u,S=null,_=[],b=!1,M=performance.now();this.setSize=function(y,m){s.setSize(y,m),o!==null&&o.setSize(y,m),l!==null&&l.setSize(y,m);for(let v=0;v<_.length;v++){let P=_[v];P.setSize&&P.setSize(y,m)}},this.setEffects=function(y){_=y,b=_.length>0&&_[0].isRenderPass===!0;let m=s.width,v=s.height;_.length>0&&o===null&&(o=new Jt(m,v,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(m,v,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let P=a===!0&&_.some(E=>E.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&c===null&&(c=new Xn(m,v),r===!0&&(c.format=ci,c.type=ha)),s.dispose(),s.depthTexture=P?c:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let E=0;E<_.length;E++){let C=_[E];C.setSize&&C.setSize(m,v),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,m){if(f||y.toneMapping===Ln&&_.length===0)return!1;if(S=m,m!==null){let v=m.width,P=m.height;(s.width!==v||s.height!==P)&&this.setSize(v,P)}return b===!1&&y.setRenderTarget(s),u=y.toneMapping,y.toneMapping=Ln,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=u,f=!0;let m=performance.now(),v=(m-M)/1e3;M=m;let P=s,E=o;for(let C=0;C<_.length;C++){let I=_[C];I.enabled!==!1&&(I.render(y,E,P,v),I.needsSwap!==!1&&(P=E,E=E===o?l:o))}if(x!==y.outputColorSpace||w!==y.toneMapping){x=y.outputColorSpace,w=y.toneMapping,h.defines={},ft.getTransfer(x)===vt&&(h.defines.SRGB_TRANSFER="");let C=Mb[w];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(S),y.render(d,g),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),p.dispose(),h.dispose()}}var Id=new nn,Nd=new Xn(1,1),Pd=new gr(1),Dd=new $i,Ld=new Us,Ud=new mr,ld=[],hd=[],dd=new Float32Array(16),ud=new Float32Array(9),fd=new Float32Array(4);function qa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let a=e*t,r=ld[a];if(r===void 0&&(r=new Float32Array(a),ld[a]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Rb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;fd.set(n),i.uniformMatrix2fv(this.addr,!1,fd),$t(t,n)}}function Cb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),$t(t,n)}}function Ib(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Qt(t,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),$t(t,n)}}function Nb(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Ub(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function qo(i){return i.version===0&&(i.compareFunction=ol,i.needsUpdate=!0),i}function Bb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?r=qo(Nd):r=Id,t.setTexture2D(e||r,a)}function zb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||Ld,a)}function Vb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qo(Pd):r=Ud,t.setTextureCube(e||r,a)}function Gb(i,e,t){let n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||Dd,a)}function Hb(i){switch(i){case 5126:return wb;case 35664:return Ab;case 35665:return Tb;case 35666:return Eb;case 35674:return Rb;case 35675:return Cb;case 35676:return Ib;case 5124:case 35670:return Nb;case 35667:case 35671:return Pb;case 35668:case 35672:return Db;case 35669:case 35673:return Lb;case 5125:return Ub;case 36294:return Fb;case 36295:return Ob;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return Vb;case 36289:case 36303:case 36311:case 36292:return Gb}}function Wb(i,e){i.uniform1fv(this.addr,e)}function jb(i,e){let t=qa(e,this.size,2);i.uniform2fv(this.addr,t)}function qb(i,e){let t=qa(e,this.size,3);i.uniform3fv(this.addr,t)}function Xb(i,e){let t=qa(e,this.size,4);i.uniform4fv(this.addr,t)}function Jb(i,e){let t=qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yb(i,e){let t=qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kb(i,e){let t=qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zb(i,e){i.uniform1iv(this.addr,e)}function Qb(i,e){i.uniform2iv(this.addr,e)}function $b(i,e){i.uniform3iv(this.addr,e)}function eg(i,e){i.uniform4iv(this.addr,e)}function tg(i,e){i.uniform1uiv(this.addr,e)}function ng(i,e){i.uniform2uiv(this.addr,e)}function ig(i,e){i.uniform3uiv(this.addr,e)}function ag(i,e){i.uniform4uiv(this.addr,e)}function rg(i,e,t){let n=this.cache,a=e.length,r=jo(t,a);Qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let s;this.type===i.SAMPLER_2D_SHADOW?s=qo(Nd):s=Id;for(let o=0;o!==a;++o)t.setTexture2D(e[o]||s,r[o])}function sg(i,e,t){let n=this.cache,a=e.length,r=jo(t,a);Qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||Ld,r[s])}function og(i,e,t){let n=this.cache,a=e.length,r=jo(t,a);Qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=qo(Pd):s=Ud;for(let o=0;o!==a;++o)t.setTextureCube(e[o]||s,r[o])}function cg(i,e,t){let n=this.cache,a=e.length,r=jo(t,a);Qt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||Dd,r[s])}function lg(i){switch(i){case 5126:return Wb;case 35664:return jb;case 35665:return qb;case 35666:return Xb;case 35674:return Jb;case 35675:return Yb;case 35676:return Kb;case 5124:case 35670:return Zb;case 35667:case 35671:return Qb;case 35668:case 35672:return $b;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return cg}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hb(t.type)}},xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lg(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],n)}}},pl=/(\w+)(\])?(\[|\.)?/g;function pd(i,e){i.seq.push(e),i.map[e.id]=e}function hg(i,e,t){let n=i.name,a=n.length;for(pl.lastIndex=0;;){let r=pl.exec(n),s=pl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){pd(t,c===void 0?new gl(o,i,e):new xl(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new vl(o),pd(t,h)),t=h}}}var Ha=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);hg(o,l,this)}let a=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(s):r.push(s);a.length>0&&(this.seq=a.concat(r))}setValue(e,t,n,a){let r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){let a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let n=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&n.push(s)}return n}};function md(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,ug=0;function fg(i,e){let t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var bd=new it;function pg(i){ft._getMatrix(bd,ft.workingColorSpace,i);let e=`mat3( ${bd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case or:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(e),o)}else return r}function mg(i,e){let t=pg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bg={[jc]:"Linear",[qc]:"Reinhard",[Xc]:"Cineon",[Ir]:"ACESFilmic",[Yc]:"AgX",[Kc]:"Neutral",[Jc]:"Custom"};function gg(i,e){let t=bg[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vo=new j;function xg(){ft.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function yg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _g(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let r=i.getActiveAttrib(e,a),s=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function zr(i){return i!==""}function xd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(Mg,Sg)}function Sg(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yl(t)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace(wg,Ag)}function Ag(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function _d(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Tg={[sa]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function Eg(i){return Tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rg={[Bi]:"ENVMAP_MODE_REFRACTION"};function Cg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[Lh]:"ENVMAP_BLENDING_MIX",[Uh]:"ENVMAP_BLENDING_ADD"};function Ng(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,e,t,n){let a=i.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=Eg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Cg(t),h=Ng(t),d=vg(t),g=yg(r),x=a.createProgram(),w,f,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),w.length>0&&(w+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),f.length>0&&(f+=`
`)):(w=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),f=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ln?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,mg("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),s=yl(s),s=xd(s,t),s=vd(s,t),o=yl(o),o=xd(o,t),o=vd(o,t),s=yd(s),o=yd(o),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,w=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,f=["#define varying in",t.glslVersion===ll?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ll?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=u+w+s,_=u+f+o,b=md(a,a.VERTEX_SHADER,S),M=md(a,a.FRAGMENT_SHADER,_);a.attachShader(x,b),a.attachShader(x,M),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function y(E){if(i.debug.checkShaderErrors){let C=a.getProgramInfoLog(x)||"",I=a.getShaderInfoLog(b)||"",T=a.getShaderInfoLog(M)||"",A=C.trim(),R=I.trim(),L=T.trim(),U=!0,k=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,b,M);else{let F=gd(a,b,"vertex"),O=gd(a,M,"fragment");Ye("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+F+`
`+O)}else A!==""?$e("WebGLProgram: Program Info Log:",A):(R===""||L==="")&&(k=!1);k&&(E.diagnostics={runnable:U,programLog:A,vertexShader:{log:R,prefix:w},fragmentShader:{log:L,prefix:f}})}a.deleteShader(b),a.deleteShader(M),m=new Ha(a,x),v=_g(a,x)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(x,dg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ug++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var Dg=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ml(e),t.set(e,n)),n}},Ml=class{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}};function Lg(i){return i===zi||i===Or||i===kr}function Ug(i,e,t,n,a,r){let s=new hr,o=new _l,l=new Set,c=[],p=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,v,P,E,C,I){let T=E.fog,A=C.geometry,R=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,U=e.get(m.envMap||R,L),k=d[m.type],F=n.precision;m.precision!==null&&(F=n.getMaxPrecision(m.precision),F!==m.precision&&$e("WebGLProgram.getParameters:",m.precision,"not supported, using",F,"instead."));let O=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,z=O!==void 0?O.length:0,H=0;A.morphAttributes.position!==void 0&&(H=1),A.morphAttributes.normal!==void 0&&(H=2),A.morphAttributes.color!==void 0&&(H=3);let X,V,J,ee;if(k){let Ie=hi[k];X=Ie.vertexShader,V=Ie.fragmentShader}else{X=m.vertexShader,V=m.fragmentShader;let Ie=o.getVertexShaderStage(m),at=o.getFragmentShaderStage(m);o.update(m,Ie,at),J=Ie.id,ee=at.id}let re=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),fe=C.isInstancedMesh===!0,_e=C.isBatchedMesh===!0,me=!!m.map,Be=!!m.matcap,Ae=!!U,Ce=Ae&&U.isPMREMTexture===!0,Ge=!!m.aoMap,De=!!m.lightMap,xe=!!m.bumpMap&&m.wireframe===!1,et=!!m.normalMap,rn=!!m.displacementMap,At=!!m.emissiveMap,yt=!!m.metalnessMap,St=!!m.roughnessMap,Gt=m.anisotropy>0,Y=m.clearcoat>0,Ht=m.diffuseRoughness>0,gt=m.dispersion>0,_t=m.retroreflectivity>0,ye=m.iridescence>0,Pt=m.sheen>0,Xe=m.transmission>0,Ze=Gt&&!!m.anisotropyMap,B=Y&&!!m.clearcoatMap,N=Y&&!!m.clearcoatNormalMap,Z=Y&&!!m.clearcoatRoughnessMap,ue=Ht&&!!m.diffuseRoughnessMap,ce=ye&&!!m.iridescenceMap,pe=ye&&!!m.iridescenceThicknessMap,Me=Pt&&!!m.sheenColorMap,se=Pt&&!!m.sheenRoughnessMap,oe=!!m.specularMap,ve=!!m.specularColorMap,Te=!!m.specularIntensityMap,G=Xe&&!!m.transmissionMap,ne=Xe&&!!m.thicknessMap,de=!!m.gradientMap,ge=!!m.alphaMap,Se=m.alphaTest>0,Ne=!!m.alphaHash,He=!!m.extensions,he=Ln;m.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(he=i.toneMapping);let nt=Ce?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Oe={shaderID:k,shaderType:m.type,shaderName:m.name,vertexShader:X,fragmentShader:V,defines:m.defines,customVertexShaderID:J,customFragmentShaderID:ee,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:F,batching:_e,batchingColor:_e&&C._colorsTexture!==null,instancing:fe,instancingColor:fe&&C.instanceColor!==null,instancingMorph:fe&&C.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:me,matcap:Be,envMap:Ae,envMapMode:Ae&&U.mapping,envMapPMREM:Ce,envMapMaxLod:Ce?nt.length-1:null,envMapSize:Ce?nt[0].width:null,aoMap:Ge,lightMap:De,bumpMap:xe,normalMap:et,displacementMap:rn,emissiveMap:At,normalMapObjectSpace:et&&m.normalMapType===kh,normalMapTangentSpace:et&&m.normalMapType===Oo,packedNormalMap:et&&m.normalMapType===Oo&&Lg(m.normalMap.format),metalnessMap:yt,roughnessMap:St,anisotropy:Gt,anisotropyMap:Ze,clearcoat:Y,clearcoatMap:B,clearcoatNormalMap:N,clearcoatRoughnessMap:Z,diffuseRoughness:Ht,diffuseRoughnessMap:ue,dispersion:gt,retroreflection:_t,iridescence:ye,iridescenceMap:ce,iridescenceThicknessMap:pe,sheen:Pt,sheenColorMap:Me,sheenRoughnessMap:se,specularMap:oe,specularColorMap:ve,specularIntensityMap:Te,transmission:Xe,transmissionMap:G,thicknessMap:ne,gradientMap:de,opaque:m.transparent===!1&&m.blending===Va&&m.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:Ne,combine:m.combine,mapUv:me&&g(m.map.channel),aoMapUv:Ge&&g(m.aoMap.channel),lightMapUv:De&&g(m.lightMap.channel),bumpMapUv:xe&&g(m.bumpMap.channel),normalMapUv:et&&g(m.normalMap.channel),displacementMapUv:rn&&g(m.displacementMap.channel),emissiveMapUv:At&&g(m.emissiveMap.channel),metalnessMapUv:yt&&g(m.metalnessMap.channel),roughnessMapUv:St&&g(m.roughnessMap.channel),anisotropyMapUv:Ze&&g(m.anisotropyMap.channel),clearcoatMapUv:B&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:N&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(m.sheenRoughnessMap.channel),specularMapUv:oe&&g(m.specularMap.channel),specularColorMapUv:ve&&g(m.specularColorMap.channel),specularIntensityMapUv:Te&&g(m.specularIntensityMap.channel),transmissionMapUv:G&&g(m.transmissionMap.channel),thicknessMapUv:ne&&g(m.thicknessMap.channel),alphaMapUv:ge&&g(m.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(et||Gt),vertexNormals:!!A.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(me||ge),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||A.attributes.normal===void 0&&et===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:H,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:me&&m.map.isVideoTexture===!0&&ft.getTransfer(m.map.colorSpace)===vt,decodeVideoTextureEmissive:At&&m.emissiveMap.isVideoTexture===!0&&ft.getTransfer(m.emissiveMap.colorSpace)===vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===pt,flipSided:m.side===on,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:He&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&m.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function w(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)v.push(P),v.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(f(v,m),u(v,m)),v.push(m.customProgramCacheKey),v.join()}function f(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function u(m,v){s.disableAll(),v.instancing&&s.enable(0),v.instancingColor&&s.enable(1),v.instancingMorph&&s.enable(2),v.matcap&&s.enable(3),v.envMap&&s.enable(4),v.normalMapObjectSpace&&s.enable(5),v.normalMapTangentSpace&&s.enable(6),v.clearcoat&&s.enable(7),v.iridescence&&s.enable(8),v.alphaTest&&s.enable(9),v.vertexColors&&s.enable(10),v.vertexAlphas&&s.enable(11),v.vertexUv1s&&s.enable(12),v.vertexUv2s&&s.enable(13),v.vertexUv3s&&s.enable(14),v.vertexTangents&&s.enable(15),v.anisotropy&&s.enable(16),v.alphaHash&&s.enable(17),v.batching&&s.enable(18),v.dispersion&&s.enable(19),v.retroreflection&&s.enable(24),v.diffuseRoughness&&s.enable(25),v.batchingColor&&s.enable(20),v.gradientMap&&s.enable(21),v.packedNormalMap&&s.enable(22),v.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),v.fog&&s.enable(0),v.useFog&&s.enable(1),v.flatShading&&s.enable(2),v.logarithmicDepthBuffer&&s.enable(3),v.reversedDepthBuffer&&s.enable(4),v.skinning&&s.enable(5),v.morphTargets&&s.enable(6),v.morphNormals&&s.enable(7),v.morphColors&&s.enable(8),v.premultipliedAlpha&&s.enable(9),v.shadowMapEnabled&&s.enable(10),v.doubleSided&&s.enable(11),v.flipSided&&s.enable(12),v.useDepthPacking&&s.enable(13),v.dithering&&s.enable(14),v.transmission&&s.enable(15),v.sheen&&s.enable(16),v.opaque&&s.enable(17),v.pointsUvs&&s.enable(18),v.decodeVideoTexture&&s.enable(19),v.decodeVideoTextureEmissive&&s.enable(20),v.alphaToCoverage&&s.enable(21),v.numLightProbeGrids>0&&s.enable(22),v.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function S(m){let v=d[m.type],P;if(v){let E=hi[v];P=nd.clone(E.uniforms)}else P=m.uniforms;return P}function _(m,v){let P=p.get(v);return P!==void 0?++P.usedTimes:(P=new Pg(i,v,m,a),c.push(P),p.set(v,P)),P}function b(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),p.delete(m.cacheKey),m.destroy()}}function M(m){o.remove(m)}function y(){o.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:S,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:y}}function Fg(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function a(s,o,l){i.get(s)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function Og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sd(){let i=[],e=0,t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function s(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,x,w,f,u){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:g,material:x,materialVariant:s(d),groupOrder:w,renderOrder:d.renderOrder,z:f,group:u},i[e]=S):(S.id=d.id,S.object=d,S.geometry=g,S.material=x,S.materialVariant=s(d),S.groupOrder=w,S.renderOrder=d.renderOrder,S.z=f,S.group=u),e++,S}function l(d,g,x,w,f,u,S){S.reversedDepth===!0&&(f=-f);let _=o(d,g,x,w,f,u);x.transmission>0?n.push(_):x.transparent===!0?a.push(_):t.push(_)}function c(d,g,x,w,f,u){let S=o(d,g,x,w,f,u);x.transmission>0?n.unshift(S):x.transparent===!0?a.unshift(S):t.unshift(S)}function p(d,g){t.length>1&&t.sort(d||Og),n.length>1&&n.sort(g||Md),a.length>1&&a.sort(g||Md)}function h(){for(let d=e,g=i.length;d<g;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:l,unshift:c,finish:h,sort:p}}function kg(){let i=new WeakMap;function e(n,a){let r=i.get(n),s;return r===void 0?(s=new Sd,i.set(n,[s])):a>=r.length?(s=new Sd,r.push(s)):s=r[a],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new je};break;case"SpotLight":t={position:new j,direction:new j,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vg=0;function Gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hg(i){let e=new Bg,t=zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new j,r=new st,s=new st;function o(c){let p=0,h=0,d=0,g=0,x=0,w=0,f=0,u=0,S=0,_=0,b=0,M=0,y=0,m=0,v=0,P=0;c.sort(Gg);for(let C=0,I=c.length;C<I;C++){let T=c[C],A=T.color,R=T.intensity,L=T.distance,U=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===zi?U=T.shadow.map.texture:U=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)p+=A.r*R,h+=A.g*R,d+=A.b*R;else if(T.isSunLight){let k=e.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,O=t.get(T);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[x]=O,n.sunShadowMap[x]=U;let z=F.getViewportCount();for(let H=0;H<z;H++)n.sunShadowMatrix[w+H]=F.getMatrix(H),n.sunShadowCascade[w+H]=F._cascadeData[H];w+=z,x++}n.sun[g]=k,g++}else if(T.isDirectionalLight){let k=e.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,O=t.get(T);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=k,f++}else if(T.isSpotLight){let k=e.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(A).multiplyScalar(R),k.distance=L,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,n.spot[S]=k;let F=T.shadow;if(T.map&&(n.spotLightMap[v]=T.map,v++,F.updateMatrices(T),T.castShadow&&P++),n.spotLightMatrix[S]=F.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,n.spotShadow[S]=O,n.spotShadowMap[S]=U,m++}S++}else if(T.isRectAreaLight){let k=e.get(T);k.color.copy(A).multiplyScalar(R),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=k,_++}else if(T.isPointLight){let k=e.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){let F=T.shadow,O=t.get(T);O.shadowIntensity=F.intensity,O.shadowBias=F.bias,O.shadowNormalBias=F.normalBias,O.shadowRadius=F.radius,O.shadowMapSize=F.mapSize,O.shadowCameraNear=F.camera.near,O.shadowCameraFar=F.camera.far,n.pointShadow[u]=O,n.pointShadowMap[u]=U,n.pointShadowMatrix[u]=T.shadow.matrix,y++}n.point[u]=k,u++}else if(T.isHemisphereLight){let k=e.get(T);k.skyColor.copy(T.color).multiplyScalar(R),k.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[b]=k,b++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.sunLength!==g||E.directionalLength!==f||E.pointLength!==u||E.spotLength!==S||E.rectAreaLength!==_||E.hemiLength!==b||E.numSunShadows!==x||E.numDirectionalShadows!==M||E.numPointShadows!==y||E.numSpotShadows!==m||E.numSpotMaps!==v)&&(n.sun.length=g,n.directional.length=f,n.spot.length=S,n.rectArea.length=_,n.point.length=u,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,E.sunLength=g,E.directionalLength=f,E.pointLength=u,E.spotLength=S,E.rectAreaLength=_,E.hemiLength=b,E.numSunShadows=x,E.numDirectionalShadows=M,E.numPointShadows=y,E.numSpotShadows=m,E.numSpotMaps=v,n.version=Vg++)}function l(c,p){let h=0,d=0,g=0,x=0,w=0,f=0,u=p.matrixWorldInverse;for(let S=0,_=c.length;S<_;S++){let b=c[S];if(b.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(u),h++}else if(b.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(u),d++}else if(b.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(u),M.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(u),x++}else if(b.isRectAreaLight){let M=n.rectArea[w];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(u),s.identity(),r.copy(b.matrixWorld),r.premultiply(u),s.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(s),M.halfHeight.applyMatrix4(s),w++}else if(b.isPointLight){let M=n.point[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(u),g++}else if(b.isHemisphereLight){let M=n.hemi[f];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(u),f++}}}return{setup:o,setupView:l,state:n}}function wd(i){let e=new Hg(i),t=[],n=[],a=[];function r(h){p.camera=h,t.length=0,n.length=0,a.length=0}function s(h){h.isLightProbeGrid?a.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),a.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function Wg(i){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new wd(i),e.set(a,[o])):r>=s.length?(o=new wd(i),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Xg=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Jg=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Ad=new st,Br=new j,ml=new j;function Yg(i,e,t){let n=new si,a=new We,r=new We,s=new ut,o=new Bs,l=new zs,c={},p=t.maxTextureSize,h={[Fi]:on,[on]:Fi,[pt]:pt},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:jg,fragmentShader:qg}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new mt;x.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ke(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let u=this.type;this.render=function(y,m,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||y.length===0)return;this.type===xh&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let P=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(yi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let T=u!==this.type;T&&m.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(R=>R.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,R=y.length;A<R;A++){let L=y[A],U=L.shadow;if(U===void 0){$e("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);let k=U.getFrameExtents();a.multiply(k),r.copy(U.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(r.x=Math.floor(p/k.x),a.x=r.x*k.x,U.mapSize.x=r.x),a.y>p&&(r.y=Math.floor(p/k.y),a.y=r.y*k.y,U.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||T===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===za){if(L.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Jt(a.x,a.y,{format:zi,type:Cn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new Xn(a.x,a.y,Rn),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=ai,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ut,U.map.depthTexture.magFilter=Ut}else L.isPointLight?(U.map=new Vr(a.x),U.map.depthTexture=new gr(a.x,En)):(U.map=new Jt(a.x,a.y),U.map.depthTexture=new Xn(a.x,a.y,En)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=ai,this.type===sa?(U.map.depthTexture.compareFunction=F?sl:rl,U.map.depthTexture.minFilter=zt,U.map.depthTexture.magFilter=zt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ut,U.map.depthTexture.magFilter=Ut);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);let O=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,v);let z=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:v.layers;for(let H=0;H<O;H++){let X=U.getCamera(H);if(L.isPointLight){let V=U.camera,J=U.matrix,ee=L.distance||V.far;ee!==V.far&&(V.far=ee,V.updateProjectionMatrix()),Br.setFromMatrixPosition(L.matrixWorld),V.position.copy(Br),ml.copy(V.position),ml.add(Xg[H]),V.up.copy(Jg[H]),V.lookAt(ml),V.updateMatrixWorld(),J.makeTranslation(-Br.x,-Br.y,-Br.z),Ad.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ad,V.coordinateSystem,V.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,H),i.clear();else{H===0&&(i.setRenderTarget(U.map),i.clear());let V=U.getViewport(H);s.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),I.viewport(s)}n=U.getFrustum(H),b(m,v,X,L,z,this.type)}U.isPointLightShadow!==!0&&this.type===za&&S(U,v),U.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(P,E,C)};function S(y,m){let v=e.update(w);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Jt(a.x,a.y,{format:zi,type:Cn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(m,null,v,d,w,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(m,null,v,g,w,null)}function _(y,m,v,P){let E=null,C=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)E=C;else if(E=v.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=E.uuid,T=m.uuid,A=c[I];A===void 0&&(A={},c[I]=A);let R=A[T];R===void 0&&(R=E.clone(),A[T]=R,m.addEventListener("dispose",M)),E=R}if(E.visible=m.visible,E.wireframe=m.wireframe,P===za?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:h[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=v}return E}function b(y,m,v,P,E,C){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===za)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let A=e.update(y),R=y.material;if(Array.isArray(R)){let L=A.groups;for(let U=0,k=L.length;U<k;U++){let F=L[U],O=R[F.materialIndex];if(O&&O.visible){let z=_(y,O,P,C);y.onBeforeShadow(i,y,m,v,A,z,F),i.renderBufferDirect(v,null,A,z,y,F),y.onAfterShadow(i,y,m,v,A,z,F)}}}else if(R.visible){let L=_(y,R,P,C);y.onBeforeShadow(i,y,m,v,A,L,null),i.renderBufferDirect(v,null,A,L,y,null),y.onAfterShadow(i,y,m,v,A,L,null)}}let T=y.children;for(let A=0,R=T.length;A<R;A++)b(T[A],m,v,P,E,C)}function M(y){y.target.removeEventListener("dispose",M);for(let v in c){let P=c[v],E=y.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function Kg(i,e){function t(){let G=!1,ne=new ut,de=null,ge=new ut(0,0,0,0);return{setMask:function(Se){de!==Se&&!G&&(i.colorMask(Se,Se,Se,Se),de=Se)},setLocked:function(Se){G=Se},setClear:function(Se,Ne,He,he,nt){nt===!0&&(Se*=he,Ne*=he,He*=he),ne.set(Se,Ne,He,he),ge.equals(ne)===!1&&(i.clearColor(Se,Ne,He,he),ge.copy(ne))},reset:function(){G=!1,de=null,ge.set(-1,0,0,0)}}}function n(){let G=!1,ne=!1,de=null,ge=null,Se=null;return{setReversed:function(Ne){if(ne!==Ne){let He=e.get("EXT_clip_control");Ne?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ne=Ne;let he=Se;Se=null,this.setClear(he)}},getReversed:function(){return ne},setTest:function(Ne){Ne?ie(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Ne){de!==Ne&&!G&&(i.depthMask(Ne),de=Ne)},setFunc:function(Ne){if(ne&&(Ne=Jh[Ne]),ge!==Ne){switch(Ne){case Ss:i.depthFunc(i.NEVER);break;case ws:i.depthFunc(i.ALWAYS);break;case As:i.depthFunc(i.LESS);break;case Da:i.depthFunc(i.LEQUAL);break;case Ts:i.depthFunc(i.EQUAL);break;case Es:i.depthFunc(i.GEQUAL);break;case Rs:i.depthFunc(i.GREATER);break;case Cs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ne}},setLocked:function(Ne){G=Ne},setClear:function(Ne){Se!==Ne&&(Se=Ne,ne&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){G=!1,de=null,ge=null,Se=null,ne=!1}}}function a(){let G=!1,ne=null,de=null,ge=null,Se=null,Ne=null,He=null,he=null,nt=null;return{setTest:function(Oe){G||(Oe?ie(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Oe){ne!==Oe&&!G&&(i.stencilMask(Oe),ne=Oe)},setFunc:function(Oe,Ie,at){(de!==Oe||ge!==Ie||Se!==at)&&(i.stencilFunc(Oe,Ie,at),de=Oe,ge=Ie,Se=at)},setOp:function(Oe,Ie,at){(Ne!==Oe||He!==Ie||he!==at)&&(i.stencilOp(Oe,Ie,at),Ne=Oe,He=Ie,he=at)},setLocked:function(Oe){G=Oe},setClear:function(Oe){nt!==Oe&&(i.clearStencil(Oe),nt=Oe)},reset:function(){G=!1,ne=null,de=null,ge=null,Se=null,Ne=null,He=null,he=null,nt=null}}}let r=new t,s=new n,o=new a,l={},c=new WeakMap,p={},h={},d={},g=new WeakMap,x=[],w=null,f=!1,u=null,S=null,_=null,b=null,M=null,y=null,m=null,v=new je(0,0,0),P=0,E=!1,C=null,I=null,T=null,A=null,R=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=k>=2);let O=null,z={},H=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),V=new ut().fromArray(H),J=new ut().fromArray(X);function ee(G,ne,de,ge){let Se=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(G,Ne),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<de;He++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ne+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ne}let re={};re[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),s.setFunc(Da),et(!1),rn(zc),ie(i.CULL_FACE),De(yi);function ie(G){p[G]!==!0&&(i.enable(G),p[G]=!0)}function fe(G){p[G]!==!1&&(i.disable(G),p[G]=!1)}function _e(G,ne){return G===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[G]===ne?!1:(i.bindFramebuffer(G,ne),d[G]=ne,!0)}function me(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),d[G]||null}function Be(G,ne){let de=x,ge=!1;if(G){de=g.get(ne),de===void 0&&(de=[],g.set(ne,de));let Se=G.textures;if(de.length!==Se.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,He=Se.length;Ne<He;Ne++)de[Ne]=i.COLOR_ATTACHMENT0+Ne;de.length=Se.length,ge=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ge=!0);ge&&i.drawBuffers(de)}function Ae(G){return w!==G?(i.useProgram(G),w=G,!0):!1}let Ce={[ca]:i.FUNC_ADD,[vh]:i.FUNC_SUBTRACT,[yh]:i.FUNC_REVERSE_SUBTRACT};Ce[_h]=i.MIN,Ce[Mh]=i.MAX;let Ge={[la]:i.ZERO,[Oi]:i.ONE,[Sh]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[Ch]:i.SRC_ALPHA_SATURATE,[Eh]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[wh]:i.ONE_MINUS_SRC_COLOR,[ki]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Th]:i.ONE_MINUS_DST_ALPHA,[Ih]:i.CONSTANT_COLOR,[Nh]:i.ONE_MINUS_CONSTANT_COLOR,[Ph]:i.CONSTANT_ALPHA,[Dh]:i.ONE_MINUS_CONSTANT_ALPHA};function De(G,ne,de,ge,Se,Ne,He,he,nt,Oe){if(G===yi){f===!0&&(fe(i.BLEND),f=!1);return}if(f===!1&&(ie(i.BLEND),f=!0),G!==oa){if(G!==u||Oe!==E){if((S!==ca||M!==ca)&&(i.blendEquation(i.FUNC_ADD),S=ca,M=ca),Oe)switch(G){case Va:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",G);break}else switch(G){case Va:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",G);break}_=null,b=null,y=null,m=null,v.set(0,0,0),P=0,u=G,E=Oe}return}Se=Se||ne,Ne=Ne||de,He=He||ge,(ne!==S||Se!==M)&&(i.blendEquationSeparate(Ce[ne],Ce[Se]),S=ne,M=Se),(de!==_||ge!==b||Ne!==y||He!==m)&&(i.blendFuncSeparate(Ge[de],Ge[ge],Ge[Ne],Ge[He]),_=de,b=ge,y=Ne,m=He),(he.equals(v)===!1||nt!==P)&&(i.blendColor(he.r,he.g,he.b,nt),v.copy(he),P=nt),u=G,E=!1}function xe(G,ne){G.side===pt?fe(i.CULL_FACE):ie(i.CULL_FACE);let de=G.side===on;ne&&(de=!de),et(de),G.blending===Va&&G.transparent===!1?De(yi):De(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),r.setMask(G.colorWrite);let ge=G.stencilWrite;o.setTest(ge),ge&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),yt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(G){C!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),C=G)}function rn(G){G!==bh?(ie(i.CULL_FACE),G!==I&&(G===zc?i.cullFace(i.BACK):G===gh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),I=G}function At(G){G!==T&&(U&&i.lineWidth(G),T=G)}function yt(G,ne,de){G?(ie(i.POLYGON_OFFSET_FILL),(A!==ne||R!==de)&&(A=ne,R=de,s.getReversed()&&(ne=-ne,de=-de),i.polygonOffset(ne,de))):fe(i.POLYGON_OFFSET_FILL)}function St(G){G?ie(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Gt(G){G===void 0&&(G=i.TEXTURE0+L-1),O!==G&&(i.activeTexture(G),O=G)}function Y(G,ne,de){de===void 0&&(O===null?de=i.TEXTURE0+L-1:de=O);let ge=z[de];ge===void 0&&(ge={type:void 0,texture:void 0},z[de]=ge),(ge.type!==G||ge.texture!==ne)&&(O!==de&&(i.activeTexture(de),O=de),i.bindTexture(G,ne||re[G]),ge.type=G,ge.texture=ne)}function Ht(){let G=z[O];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(G){Ye("WebGLState:",G)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(G){Ye("WebGLState:",G)}}function ye(){try{i.texSubImage2D(...arguments)}catch(G){Ye("WebGLState:",G)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(G){Ye("WebGLState:",G)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Ye("WebGLState:",G)}}function Ze(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Ye("WebGLState:",G)}}function B(){try{i.texStorage2D(...arguments)}catch(G){Ye("WebGLState:",G)}}function N(){try{i.texStorage3D(...arguments)}catch(G){Ye("WebGLState:",G)}}function Z(){try{i.texImage2D(...arguments)}catch(G){Ye("WebGLState:",G)}}function ue(){try{i.texImage3D(...arguments)}catch(G){Ye("WebGLState:",G)}}function ce(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function pe(G,ne){h[G]!==ne&&(i.pixelStorei(G,ne),h[G]=ne)}function Me(G){V.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),V.copy(G))}function se(G){J.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),J.copy(G))}function oe(G,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let ge=de.get(G);ge===void 0&&(ge=i.getUniformBlockIndex(ne,G.name),i.uniformBlockBinding(ne,ge,ge),de.set(G,ge))}function ve(G,ne,de){let Se=c.get(ne).get(G);l[Se]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,de),l[Se]=de)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},h={},O=null,z={},d={},l={},g=new WeakMap,x=[],w=null,f=!1,u=null,S=null,_=null,b=null,M=null,y=null,m=null,v=new je(0,0,0),P=0,E=!1,C=null,I=null,T=null,A=null,R=null,V.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ie,disable:fe,bindFramebuffer:_e,getBoundFramebuffer:me,drawBuffers:Be,useProgram:Ae,setBlending:De,setMaterial:xe,setFlipSided:et,setCullFace:rn,setLineWidth:At,setPolygonOffset:yt,setScissorTest:St,activeTexture:Gt,bindTexture:Y,unbindTexture:Ht,compressedTexImage2D:gt,compressedTexImage3D:_t,texImage2D:Z,texImage3D:ue,pixelStorei:pe,getParameter:ce,updateUBOMapping:oe,uniformBlockBinding:ve,texStorage2D:B,texStorage3D:N,texSubImage2D:ye,texSubImage3D:Pt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ze,scissor:Me,viewport:se,reset:Te}}function Zg(i,e,t,n,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,p=new WeakMap,h=new Set,d,g=new WeakMap,x=new Set,w=new FinalizationRegistry(B=>x.delete(B)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(B,N){return f?new OffscreenCanvas(B,N):cr("canvas")}function S(B,N,Z){let ue=1,ce=Ze(B);if((ce.width>Z||ce.height>Z)&&(ue=Z/Math.max(ce.width,ce.height)),ue<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let pe=Math.floor(ue*ce.width),Me=Math.floor(ue*ce.height);d===void 0&&(d=u(pe,Me));let se=N?u(pe,Me):d;return se.width=pe,se.height=Me,se.getContext("2d").drawImage(B,0,0,pe,Me),$e("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+pe+"x"+Me+")."),se}else return"data"in B&&$e("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),B;return B}function _(B){return B.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function b(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,N,Z,ue,ce,pe=!1){if(B!==null){if(i[B]!==void 0)return i[B];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let Me;ue&&(Me=e.get("EXT_texture_norm16"),Me||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=N;if(N===i.RED&&(Z===i.FLOAT&&(se=i.R32F),Z===i.HALF_FLOAT&&(se=i.R16F),Z===i.UNSIGNED_BYTE&&(se=i.R8),Z===i.UNSIGNED_SHORT&&Me&&(se=Me.R16_EXT),Z===i.SHORT&&Me&&(se=Me.R16_SNORM_EXT)),N===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.R8UI),Z===i.UNSIGNED_SHORT&&(se=i.R16UI),Z===i.UNSIGNED_INT&&(se=i.R32UI),Z===i.BYTE&&(se=i.R8I),Z===i.SHORT&&(se=i.R16I),Z===i.INT&&(se=i.R32I)),N===i.RG&&(Z===i.FLOAT&&(se=i.RG32F),Z===i.HALF_FLOAT&&(se=i.RG16F),Z===i.UNSIGNED_BYTE&&(se=i.RG8),Z===i.UNSIGNED_SHORT&&Me&&(se=Me.RG16_EXT),Z===i.SHORT&&Me&&(se=Me.RG16_SNORM_EXT)),N===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RG8UI),Z===i.UNSIGNED_SHORT&&(se=i.RG16UI),Z===i.UNSIGNED_INT&&(se=i.RG32UI),Z===i.BYTE&&(se=i.RG8I),Z===i.SHORT&&(se=i.RG16I),Z===i.INT&&(se=i.RG32I)),N===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Z===i.UNSIGNED_INT&&(se=i.RGB32UI),Z===i.BYTE&&(se=i.RGB8I),Z===i.SHORT&&(se=i.RGB16I),Z===i.INT&&(se=i.RGB32I)),N===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Z===i.UNSIGNED_INT&&(se=i.RGBA32UI),Z===i.BYTE&&(se=i.RGBA8I),Z===i.SHORT&&(se=i.RGBA16I),Z===i.INT&&(se=i.RGBA32I)),N===i.RGB&&(Z===i.UNSIGNED_SHORT&&Me&&(se=Me.RGB16_EXT),Z===i.SHORT&&Me&&(se=Me.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),N===i.RGBA){let oe=pe?or:ft.getTransfer(ce);Z===i.FLOAT&&(se=i.RGBA32F),Z===i.HALF_FLOAT&&(se=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(se=oe===vt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Me&&(se=Me.RGBA16_EXT),Z===i.SHORT&&Me&&(se=Me.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function m(B,N){let Z;return B?N===null||N===En||N===ha?Z=i.DEPTH24_STENCIL8:N===Rn?Z=i.DEPTH32F_STENCIL8:N===Ga&&(Z=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===En||N===ha?Z=i.DEPTH_COMPONENT24:N===Rn?Z=i.DEPTH_COMPONENT32F:N===Ga&&(Z=i.DEPTH_COMPONENT16),Z}function v(B,N){return _(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ut&&B.minFilter!==zt?Math.log2(Math.max(N.width,N.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?N.mipmaps.length:1}function P(B){let N=new WeakRef(B);n.get(B).__ref=N,x.add(N),w.register(B,N,N)}function E(B){let N=n.get(B).__ref;N!==void 0&&(x.delete(N),w.unregister(N))}function C(B){T(B.target)}function I(B){A(B.target)}function T(B){B.removeEventListener("dispose",C),E(B),L(B),B.isVideoTexture&&p.delete(B),B.isHTMLTexture&&h.delete(B)}function A(B){B.removeEventListener("dispose",I),E(B),k(B)}function R(){for(let B of x){let N=B.deref();N!==void 0&&(N.isRenderTarget===!0?A(N):T(N))}x.clear(),h.clear()}function L(B){let N=n.get(B);if(N.__webglInit===void 0)return;let Z=B.source,ue=g.get(Z);if(ue){let ce=ue[N.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&U(B),Object.keys(ue).length===0&&g.delete(Z)}n.remove(B)}function U(B){let N=n.get(B);i.deleteTexture(N.__webglTexture);let Z=B.source,ue=g.get(Z);delete ue[N.__cacheKey],s.memory.textures--}function k(B){let N=n.get(B);N.__depthDisposeCallback&&N.__depthDisposeCallback();let Z=B.depthTexture;if(Z&&Z.renderTarget===B&&T(Z),B.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(N.__webglFramebuffer[ce]))for(let pe=0;pe<N.__webglFramebuffer[ce].length;pe++)i.deleteFramebuffer(N.__webglFramebuffer[ce][pe]);else i.deleteFramebuffer(N.__webglFramebuffer[ce]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[ce])}else{if(Array.isArray(N.__webglFramebuffer))for(let ce=0;ce<N.__webglFramebuffer.length;ce++)i.deleteFramebuffer(N.__webglFramebuffer[ce]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let ce=0;ce<N.__webglColorRenderbuffer.length;ce++)N.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[ce]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let ue=B.textures;for(let ce=0,pe=ue.length;ce<pe;ce++){let Me=n.get(ue[ce]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),s.memory.textures--),n.remove(ue[ce])}n.remove(B)}let F=0;function O(){F=0}function z(){return F}function H(B){F=B}function X(){let B=F;return B>=a.maxTextures&&$e("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+a.maxTextures),F+=1,B}function V(B){let N=[];return N.push(B.wrapS),N.push(B.wrapT),N.push(B.wrapR||0),N.push(B.magFilter),N.push(B.minFilter),N.push(B.anisotropy),N.push(B.internalFormat),N.push(B.format),N.push(B.type),N.push(B.generateMipmaps),N.push(B.mipmapsAutoUpdate),N.push(B.premultiplyAlpha),N.push(B.flipY),N.push(B.unpackAlignment),N.push(B.colorSpace),N.join()}function J(B,N){let Z=n.get(B);if(B.isVideoTexture&&Pt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Z.__version!==B.version){let ue=B.image;if(ue===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{De(Z,B,N);return}}else B.isExternalTexture&&(Z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+N)}function ee(B,N){let Z=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){De(Z,B,N);return}else B.isExternalTexture&&(Z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+N)}function re(B,N){let Z=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){De(Z,B,N);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+N)}function ie(B,N){let Z=n.get(B);if(B.version>0&&Z.__version!==B.version){xe(Z,B,N);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+N)}let fe={[Qi]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Is]:i.MIRRORED_REPEAT},_e={[Ut]:i.NEAREST,[Qs]:i.NEAREST_MIPMAP_NEAREST,[Qc]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Fh]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},me={[zh]:i.NEVER,[ol]:i.ALWAYS,[Vh]:i.LESS,[rl]:i.LEQUAL,[Gh]:i.EQUAL,[sl]:i.GEQUAL,[Hh]:i.GREATER,[Wh]:i.NOTEQUAL};function Be(B,N){let Z=N.magFilter,ue=N.minFilter;if(N.type===Rn&&N.format!==ai&&N.format!==ci&&e.has("OES_texture_float_linear")===!1&&((Z!==Ut||ue!==Ut&&ue!==Qs)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ut,ue=ue!==Ut&&ue!==zt&&N.mipmaps.length>0?Qs:Ut),i.texParameteri(B,i.TEXTURE_WRAP_S,fe[N.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,fe[N.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,fe[N.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,_e[Z]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,_e[ue]),N.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,me[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Ut||N.minFilter!==Qc&&N.minFilter!==Un||N.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,a.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function Ae(B,N){let Z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,N.addEventListener("dispose",C),P(N));let ue=N.source,ce=g.get(ue);ce===void 0&&(ce={},g.set(ue,ce));let pe=V(N);if(pe!==B.__cacheKey){ce[pe]===void 0&&(ce[pe]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),ce[pe].usedTimes++;let Me=ce[B.__cacheKey];Me!==void 0&&(ce[B.__cacheKey].usedTimes--,Me.usedTimes===0&&U(N)),B.__cacheKey=pe,B.__webglTexture=ce[pe].texture}return Z}function Ce(B,N,Z){return Math.floor(Math.floor(B/Z)/N)}function Ge(B,N,Z,ue){let pe=B.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,N.width,N.height,Z,ue,N.data);else{pe.sort((Te,G)=>Te.start-G.start);let Me=0;for(let Te=1;Te<pe.length;Te++){let G=pe[Me],ne=pe[Te],de=G.start+G.count,ge=Ce(ne.start,N.width,4),Se=Ce(G.start,N.width,4);ne.start<=de+1&&ge===Se&&Ce(ne.start+ne.count-1,N.width,4)===ge?G.count=Math.max(G.count,ne.start+ne.count-G.start):(++Me,pe[Me]=ne)}pe.length=Me+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,N.width);for(let Te=0,G=pe.length;Te<G;Te++){let ne=pe[Te],de=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),Se=de%N.width,Ne=Math.floor(de/N.width),He=ge,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,Se,Ne,He,he,Z,ue,N.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function De(B,N,Z){let ue=i.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),N.isData3DTexture&&(ue=i.TEXTURE_3D);let ce=Ae(B,N),pe=N.source;t.bindTexture(ue,B.__webglTexture,i.TEXTURE0+Z);let Me=n.get(pe);if(pe.version!==Me.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let he=ft.getPrimaries(ft.workingColorSpace),nt=N.colorSpace===Fn?null:ft.getPrimaries(N.colorSpace),Oe=N.colorSpace===Fn||he===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment);let oe=S(N.image,!1,a.maxTextureSize);oe=Xe(N,oe);let ve=r.convert(N.format,N.colorSpace),Te=r.convert(N.type),G=y(N.internalFormat,ve,Te,N.normalized,N.colorSpace,N.isVideoTexture);Be(ue,N);let ne,de=N.mipmaps,ge=N.isVideoTexture!==!0,Se=Me.__version===void 0||ce===!0,Ne=pe.dataReady,He=v(N,oe);if(N.isDepthTexture)G=m(N.format===ci,N.type),Se&&(ge?t.texStorage2D(i.TEXTURE_2D,1,G,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,G,oe.width,oe.height,0,ve,Te,null));else if(N.isDataTexture)if(de.length>0){ge&&Se&&t.texStorage2D(i.TEXTURE_2D,He,G,de[0].width,de[0].height);for(let he=0,nt=de.length;he<nt;he++)ne=de[he],ge?Ne&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ne.width,ne.height,ve,Te,ne.data):t.texImage2D(i.TEXTURE_2D,he,G,ne.width,ne.height,0,ve,Te,ne.data);N.generateMipmaps=!1}else ge?(Se&&t.texStorage2D(i.TEXTURE_2D,He,G,oe.width,oe.height),Ne&&Ge(N,oe,ve,Te)):t.texImage2D(i.TEXTURE_2D,0,G,oe.width,oe.height,0,ve,Te,oe.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){ge&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,G,de[0].width,de[0].height,oe.depth);for(let he=0,nt=de.length;he<nt;he++)if(ne=de[he],N.format!==Kn)if(ve!==null)if(ge){if(Ne)if(N.layerUpdates.size>0){let Oe=fl(ne.width,ne.height,N.format,N.type);for(let Ie of N.layerUpdates){let at=ne.data.subarray(Ie*Oe/ne.data.BYTES_PER_ELEMENT,(Ie+1)*Oe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ie,ne.width,ne.height,1,ve,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,oe.depth,ve,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,G,ne.width,ne.height,oe.depth,0,ne.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ne.width,ne.height,oe.depth,ve,Te,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,G,ne.width,ne.height,oe.depth,0,ve,Te,ne.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{ge&&Se&&t.texStorage2D(i.TEXTURE_2D,He,G,de[0].width,de[0].height);for(let he=0,nt=de.length;he<nt;he++)ne=de[he],N.format!==Kn?ve!==null?ge?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ne.width,ne.height,ve,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,he,G,ne.width,ne.height,0,ne.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Ne&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ne.width,ne.height,ve,Te,ne.data):t.texImage2D(i.TEXTURE_2D,he,G,ne.width,ne.height,0,ve,Te,ne.data)}else if(N.isDataArrayTexture)if(ge){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,G,oe.width,oe.height,oe.depth),Ne)if(N.layerUpdates.size>0){let he=fl(oe.width,oe.height,N.format,N.type);for(let nt of N.layerUpdates){let Oe=oe.data.subarray(nt*he/oe.data.BYTES_PER_ELEMENT,(nt+1)*he/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,oe.width,oe.height,1,ve,Te,Oe)}N.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,Te,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,oe.width,oe.height,oe.depth,0,ve,Te,oe.data);else if(N.isData3DTexture)ge?(Se&&t.texStorage3D(i.TEXTURE_3D,He,G,oe.width,oe.height,oe.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,Te,oe.data)):t.texImage3D(i.TEXTURE_3D,0,G,oe.width,oe.height,oe.depth,0,ve,Te,oe.data);else if(N.isFramebufferTexture){if(Se)if(ge)t.texStorage2D(i.TEXTURE_2D,He,G,oe.width,oe.height);else{let he=oe.width,nt=oe.height;for(let Oe=0;Oe<He;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,G,he,nt,0,ve,Te,null),he>>=1,nt>>=1}}else if(N.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==he){he.appendChild(oe),h.add(N),he.onpaint=at=>{let kt=at.changedElements;for(let mn of h)kt.includes(mn.image)&&(mn.needsUpdate=!0)},he.requestPaint();return}let nt;try{nt=he.getElementImageDefaultSize(oe)}catch(at){if(at.name!=="InvalidStateError")throw at;he.requestPaint();return}let Oe=Math.ceil(nt.width),Ie=Math.ceil(nt.height);if(Oe===0||Ie===0)return;(Se||B.__width!==Oe||B.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),B.__width=Oe,B.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:Oe,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ge&&Se){let he=Ze(de[0]);t.texStorage2D(i.TEXTURE_2D,He,G,he.width,he.height)}for(let he=0,nt=de.length;he<nt;he++)ne=de[he],ge?Ne&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ve,Te,ne):t.texImage2D(i.TEXTURE_2D,he,G,ve,Te,ne);N.generateMipmaps=!1}else if(ge){if(Se){let he=Ze(oe);t.texStorage2D(i.TEXTURE_2D,He,G,he.width,he.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Te,oe)}else t.texImage2D(i.TEXTURE_2D,0,G,ve,Te,oe);_(N)&&N.mipmapsAutoUpdate===!0&&b(ue),Me.__version=pe.version,N.onUpdate&&N.onUpdate(N)}B.__version=N.version}function xe(B,N,Z){if(N.image.length!==6)return;let ue=Ae(B,N),ce=N.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Z);let pe=n.get(ce);if(ce.version!==pe.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);let Me=ft.getPrimaries(ft.workingColorSpace),se=N.colorSpace===Fn?null:ft.getPrimaries(N.colorSpace),oe=N.colorSpace===Fn||Me===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ve=N.isCompressedTexture||N.image[0].isCompressedTexture,Te=N.image[0]&&N.image[0].isDataTexture,G=[];for(let Ie=0;Ie<6;Ie++)!ve&&!Te?G[Ie]=S(N.image[Ie],!0,a.maxCubemapSize):G[Ie]=Te?N.image[Ie].image:N.image[Ie],G[Ie]=Xe(N,G[Ie]);let ne=G[0],de=r.convert(N.format,N.colorSpace),ge=r.convert(N.type),Se=y(N.internalFormat,de,ge,N.normalized,N.colorSpace),Ne=N.isVideoTexture!==!0,He=pe.__version===void 0||ue===!0,he=ce.dataReady,nt=v(N,ne);Be(i.TEXTURE_CUBE_MAP,N);let Oe;if(N.isDepthTexture){if(Se=m(N.format===ci,N.type),He)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Se,ne.width,ne.height,0,de,ge,null)}else if(ve){Ne&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Se,ne.width,ne.height);for(let Ie=0;Ie<6;Ie++){Oe=G[Ie].mipmaps;for(let at=0;at<Oe.length;at++){let kt=Oe[at];N.format!==Kn?de!==null?Ne?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at,0,0,kt.width,kt.height,de,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at,Se,kt.width,kt.height,0,kt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at,0,0,kt.width,kt.height,de,ge,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at,Se,kt.width,kt.height,0,de,ge,kt.data)}}}else{if(Oe=N.mipmaps,Ne&&He){Oe.length>0&&nt++;let Ie=Ze(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Se,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Te){Ne?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,G[Ie].width,G[Ie].height,de,ge,G[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Se,G[Ie].width,G[Ie].height,0,de,ge,G[Ie].data);for(let at=0;at<Oe.length;at++){let mn=Oe[at].image[Ie].image;Ne?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at+1,0,0,mn.width,mn.height,de,ge,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at+1,Se,mn.width,mn.height,0,de,ge,mn.data)}}else{Ne?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,de,ge,G[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Se,de,ge,G[Ie]);for(let at=0;at<Oe.length;at++){let kt=Oe[at];Ne?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at+1,0,0,de,ge,kt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,at+1,Se,de,ge,kt.image[Ie])}}}_(N)&&N.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),pe.__version=ce.version,N.onUpdate&&N.onUpdate(N)}B.__version=N.version}function et(B,N,Z,ue,ce,pe){let Me=r.convert(Z.format,Z.colorSpace),se=r.convert(Z.type),oe=y(Z.internalFormat,Me,se,Z.normalized,Z.colorSpace),ve=n.get(N),Te=n.get(Z);if(Te.__renderTarget=N,!ve.__hasExternalTextures){let G=Math.max(1,N.width>>pe),ne=Math.max(1,N.height>>pe);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,pe,oe,G,ne,N.depth,0,Me,se,null):t.texImage2D(ce,pe,oe,G,ne,0,Me,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),ye(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ce,Te.__webglTexture,0,_t(N)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ce,Te.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(B,N,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,B),N.depthBuffer){let ue=N.depthTexture,ce=ue&&ue.isDepthTexture?ue.type:null,pe=m(N.stencilBuffer,ce),Me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(N),pe,N.width,N.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(N),pe,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,pe,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,B)}else{let ue=N.textures;for(let ce=0;ce<ue.length;ce++){let pe=ue[ce],Me=r.convert(pe.format,pe.colorSpace),se=r.convert(pe.type),oe=y(pe.internalFormat,Me,se,pe.normalized,pe.colorSpace);ye(N)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(N),oe,N.width,N.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(N),oe,N.width,N.height):i.renderbufferStorage(i.RENDERBUFFER,oe,N.width,N.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(B,N,Z){let ue=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(N.depthTexture);ce.__renderTarget=N;let pe=ue?N.depthTexture.image[0]:N.depthTexture.image;(!ce.__webglTexture||pe.width!==N.width||pe.height!==N.height)&&(pe.width=N.width,pe.height=N.height,N.depthTexture.needsUpdate=!0),ue?ie(N.depthTexture,0):J(N.depthTexture,0);let Me=ce.__webglTexture,se=_t(N),oe=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ve=N.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(N.depthTexture.format===ai)ye(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,oe,Me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ve,oe,Me,0);else if(N.depthTexture.format===ci)ye(N)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,oe,Me,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ve,oe,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(B){let N=n.get(B),Z=B.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==B.depthTexture){let ue=B.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),ue){let ce=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,ue.removeEventListener("dispose",ce)};ue.addEventListener("dispose",ce),N.__depthDisposeCallback=ce}N.__boundDepthTexture=ue}if(B.depthTexture&&!N.__autoAllocateDepthBuffer)if(Z)for(let ue=0;ue<6;ue++)At(N.__webglFramebuffer[ue],B,ue);else B.texture.mipmaps.length>0?At(N.__webglFramebuffer[0],B,0):At(N.__webglFramebuffer,B,0);else if(Z){N.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[ue]),N.__webglDepthbuffer[ue]===void 0)N.__webglDepthbuffer[ue]=i.createRenderbuffer(),rn(N.__webglDepthbuffer[ue],B,!1);else{let ce=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=N.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,pe)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=i.createRenderbuffer(),rn(N.__webglDepthbuffer,B,!1);else{let ce=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=N.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(B,N,Z){let ue=n.get(B);N!==void 0&&et(ue.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&yt(B)}function Gt(B){let N=B.texture,Z=n.get(B),ue=n.get(N);B.addEventListener("dispose",I),P(B);let ce=B.textures,pe=B.isWebGLCubeRenderTarget===!0,Me=ce.length>1;if(Me||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=N.version,s.memory.textures++),pe){Z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(N.mipmaps.length>0){Z.__webglFramebuffer[se]=[];for(let oe=0;oe<N.mipmaps.length;oe++)Z.__webglFramebuffer[se][oe]=i.createFramebuffer()}else Z.__webglFramebuffer[se]=i.createFramebuffer()}else{if(N.mipmaps.length>0){Z.__webglFramebuffer=[];for(let se=0;se<N.mipmaps.length;se++)Z.__webglFramebuffer[se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Me)for(let se=0,oe=ce.length;se<oe;se++){let ve=n.get(ce[se]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),s.memory.textures++)}if(B.samples>0&&ye(B)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){let oe=ce[se];Z.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);let ve=r.convert(oe.format,oe.colorSpace),Te=r.convert(oe.type),G=y(oe.internalFormat,ve,Te,oe.normalized,oe.colorSpace,B.isXRRenderTarget===!0),ne=_t(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,G,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(Z.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Be(i.TEXTURE_CUBE_MAP,N);for(let se=0;se<6;se++)if(N.mipmaps.length>0)for(let oe=0;oe<N.mipmaps.length;oe++)et(Z.__webglFramebuffer[se][oe],B,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else et(Z.__webglFramebuffer[se],B,N,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);_(N)?b(i.TEXTURE_CUBE_MAP):N.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let se=0,oe=ce.length;se<oe;se++){let ve=ce[se],Te=n.get(ve),G=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(G=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,Te.__webglTexture),Be(G,ve),et(Z.__webglFramebuffer,B,ve,i.COLOR_ATTACHMENT0+se,G,0),_(ve)&&b(G)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(se=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,ue.__webglTexture),Be(se,N),N.mipmaps.length>0)for(let oe=0;oe<N.mipmaps.length;oe++)et(Z.__webglFramebuffer[oe],B,N,i.COLOR_ATTACHMENT0,se,oe);else et(Z.__webglFramebuffer,B,N,i.COLOR_ATTACHMENT0,se,0);_(N)?b(se):N.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,N.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&yt(B)}function Y(B){let N=B.textures;for(let Z=0,ue=N.length;Z<ue;Z++){let ce=N[Z];if(_(ce)&&ce.mipmapsAutoUpdate===!0){let pe=M(B),Me=n.get(ce).__webglTexture;t.bindTexture(pe,Me),b(pe),t.unbindTexture()}}}let Ht=[];function gt(B){if(B.samples>0){if(ye(B)===!1){let N=B.textures,Z=B.width,ue=B.height,ce=i.COLOR_BUFFER_BIT,pe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(B),se=N.length>1;if(se)for(let ve=0;ve<N.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<N.length;ve++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let Te=n.get(N[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,ce,i.NEAREST),l===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+ve),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Ht.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ve=0;ve<N.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let Te=n.get(N[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let N=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[N])}}}function _t(B){return Math.min(a.maxSamples,B.samples)}function ye(B){let N=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Pt(B){let N=s.render.frame;p.get(B)!==N&&(p.set(B,N),B.update())}function Xe(B,N){let Z=B.colorSpace,ue=B.format,ce=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Z!==sr&&Z!==Fn&&(ft.getTransfer(Z)===vt?(ue!==Kn||ce!==_n)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",Z)),N}function Ze(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.getTextureUnits=z,this.setTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=ee,this.setTexture3D=re,this.setTextureCube=ie,this.rebindTextures=St,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ye,this.dispose=R}function Qg(i,e){function t(n,a=Fn){let r,s=ft.getTransfer(a);if(n===_n)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===el)return i.SHORT;if(n===Ga)return i.UNSIGNED_SHORT;if(n===$s)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===al)return i.RGB;if(n===Kn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===no)return i.RED;if(n===io)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Dr||n===Lr||n===Ur||n===Fr)if(s===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===so||n===oo||n===co||n===lo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===Or||n===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return s===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===xo||n===vo||n===yo||n===_o||n===Mo||n===So||n===wo||n===Ao||n===To||n===Eo||n===Ro||n===Co||n===Io)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===To)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return s===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Po||n===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return s===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lo||n===Uo||n===kr||n===Fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ha?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ft({vertexShader:$g,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends ri{constructor(e,t){super();let n=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,p=null,h=null,d=null,g=null,x=null,w=typeof XRWebGLBinding<"u",f=new Sl,u={},S=t.getContextAttributes(),_=null,b=null,M=[],y=[],m=new We,v=null,P=null,E=new xn;E.viewport=new ut;let C=new xn;C.viewport=new ut;let I=[E,C],T=new Zs,A=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=M[V];return J===void 0&&(J=new Fa,M[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=M[V];return J===void 0&&(J=new Fa,M[V]=J),J.getGripSpace()},this.getHand=function(V){let J=M[V];return J===void 0&&(J=new Fa,M[V]=J),J.getHandSpace()};function L(V){let J=y.indexOf(V.inputSource);if(J===-1)return;let ee=M[J];ee!==void 0&&(ee.update(V.inputSource,V.frame,c||s),ee.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){a.removeEventListener("select",L),a.removeEventListener("selectstart",L),a.removeEventListener("selectend",L),a.removeEventListener("squeeze",L),a.removeEventListener("squeezestart",L),a.removeEventListener("squeezeend",L),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",k);for(let V=0;V<M.length;V++){let J=y[V];J!==null&&(y[V]=null,M[V].disconnect(J))}A=null,R=null,f.reset();for(let V in u)delete u[V];if(e.setRenderTarget(_),g=null,d=null,h=null,a=null,b=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return h===null&&w&&(h=new XRWebGLBinding(a,t)),h},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(V){if(a=V,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",L),a.addEventListener("selectstart",L),a.addEventListener("selectend",L),a.addEventListener("squeeze",L),a.addEventListener("squeezestart",L),a.addEventListener("squeezeend",L),a.addEventListener("end",U),a.addEventListener("inputsourceschange",k),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,re=null,ie=null;S.depth&&(ie=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=S.stencil?ci:ai,re=S.stencil?ha:En);let fe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(fe),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Jt(d.textureWidth,d.textureHeight,{format:Kn,type:_n,depthTexture:new Xn(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(a,t,ee),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new Jt(g.framebufferWidth,g.framebufferHeight,{format:Kn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),X.setContext(a),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function k(V){for(let J=0;J<V.removed.length;J++){let ee=V.removed[J],re=y.indexOf(ee);re>=0&&(y[re]=null,M[re].disconnect(ee))}for(let J=0;J<V.added.length;J++){let ee=V.added[J],re=y.indexOf(ee);if(re===-1){for(let fe=0;fe<M.length;fe++)if(fe>=y.length){y.push(ee),re=fe;break}else if(y[fe]===null){y[fe]=ee,re=fe;break}if(re===-1)break}let ie=M[re];ie&&ie.connect(ee)}}function F(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(a===null)return;let J=V.near,ee=V.far;f.texture!==null&&(f.depthNear>0&&(J=f.depthNear),f.depthFar>0&&(ee=f.depthFar)),T.near=C.near=E.near=J,T.far=C.far=E.far=ee,(A!==T.near||R!==T.far)&&(a.updateRenderState({depthNear:T.near,depthFar:T.far}),A=T.near,R=T.far),T.layers.mask=V.layers.mask|6,E.layers.mask=T.layers.mask&-5,C.layers.mask=T.layers.mask&-3;let re=V.parent,ie=T.cameras;F(T,re);for(let fe=0;fe<ie.length;fe++)F(ie[fe],re);T.projectionMatrix.copy(E.projectionMatrix),T.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),O(V,T,re)};function O(V,J,ee){ee===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(ee.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ps*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=V)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(T)},this.getCameraTexture=function(V){return u[V]};let z=null;function H(V,J){if(p=J.getViewerPose(c||s),x=J,p!==null){let ee=p.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let re=!1;ee.length!==T.cameras.length&&(T.cameras.length=0,re=!0);for(let me=0;me<ee.length;me++){let Be=ee[me],Ae=null;if(g!==null)Ae=g.getViewport(Be);else{let Ge=h.getViewSubImage(d,Be);Ae=Ge.viewport,me===0&&(e.setRenderTargetTextures(b,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(b))}let Ce=I[me];Ce===void 0&&(Ce=new xn,Ce.layers.enable(me),Ce.viewport=new ut,I[me]=Ce),Ce.matrix.fromArray(Be.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Be.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),me===0&&(T.matrix.copy(Ce.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),re===!0&&T.cameras.push(Ce)}let ie=a.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&w){h=n.getBinding();let me=h.getDepthInformation(ee[0]);me&&me.isValid&&me.texture&&f.init(me,a.renderState)}if(ie&&ie.includes("camera-access")&&w){e.state.unbindTexture(),h=n.getBinding();for(let me=0;me<ee.length;me++){let Be=ee[me].camera;if(Be){let Ae=u[Be];Ae||(Ae=new xr,u[Be]=Ae);let Ce=h.getCameraImage(Be);Ae.sourceTexture=Ce}}}}for(let ee=0;ee<M.length;ee++){let re=y[ee],ie=M[ee];re!==null&&ie!==void 0&&ie.update(re,J,c||s)}z&&z(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let X=new Td;X.setAnimationLoop(H),this.setAnimationLoop=function(V){z=V},this.dispose=function(){}}},t0=new st,Fd=new it;Fd.set(-1,0,0,0,1,0,0,0,1);function n0(i,e){function t(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,hl(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function a(f,u,S,_,b){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(f,u):u.isMeshLambertMaterial?(r(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(f,u),h(f,u)):u.isMeshPhongMaterial?(r(f,u),p(f,u),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(f,u),d(f,u),u.isMeshPhysicalMaterial&&g(f,u,b)):u.isMeshMatcapMaterial?(r(f,u),x(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),w(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(s(f,u),u.isLineDashedMaterial&&o(f,u)):u.isPointsMaterial?l(f,u,S,_):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,t(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,t(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===on&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,t(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===on&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,t(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,t(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let S=e.get(u),_=S.envMap,b=S.envMapRotation;_&&(f.envMap.value=_,f.envMapRotation.value.setFromMatrix4(t0.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Fd),f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,f.aoMapTransform))}function s(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,t(u.map,f.mapTransform))}function o(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,S,_){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*S,f.scale.value=_*.5,u.map&&(f.map.value=u.map,t(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,t(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,t(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function p(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function h(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function d(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function g(f,u,S){f.ior.value=u.ior,u.diffuseRoughness>0&&(f.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===on&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.retroreflectivity>0&&(f.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,u){u.matcap&&(f.matcap.value=u.matcap)}function w(f,u){let S=e.get(u).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function i0(i,e,t,n){let a={},r={};function s(S,_){let b=_.program;n.uniformBlockBinding(S,b,a[S.id])}function o(S,_){let b=a[S.id];b===void 0&&(x(S),b=l(S),a[S.id]=b,S.addEventListener("dispose",f));let M=_.program;n.updateUBOMapping(S,M);let y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let _=i.createBuffer(),b=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(S){let _=a[S.id],b=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,m=b.length;y<m;y++){let v=b[y];if(Array.isArray(v))for(let P=0,E=v.length;P<E;P++)p(v[P],y,P,M);else p(v,y,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,_,b,M){if(d(S,_,b,M)===!0){let y=S.__offset,m=S.value;if(Array.isArray(m)){let v=0;for(let P=0;P<m.length;P++){let E=m[P],C=w(E,!0);h(E,S.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function h(S,_,b){typeof S=="number"||typeof S=="boolean"?_[b]=S:S.isMatrix3?(_[b]=S.elements[0],_[b+1]=S.elements[1],_[b+2]=S.elements[2],_[b+3]=0,_[b+4]=S.elements[3],_[b+5]=S.elements[4],_[b+6]=S.elements[5],_[b+7]=0,_[b+8]=S.elements[6],_[b+9]=S.elements[7],_[b+10]=S.elements[8],_[b+11]=0):ArrayBuffer.isView(S)?_.set(S.subarray(0,_.length-b),b):S.toArray(_,b)}function d(S,_,b,M){let y=S.value,m=_+"_"+b;if(Array.isArray(y)){M[m]===void 0&&(M[m]=[]);let v=M[m],P=!1;for(let E=0;E<y.length;E++)g(y[E],v,E)===!0&&(P=!0);return P}return g(y,M,m)}function g(S,_,b){if(_[b]===void 0)return typeof S=="number"||typeof S=="boolean"?_[b]=S:ArrayBuffer.isView(S)?_[b]=S.slice():_[b]=S.clone(),!0;{let M=_[b];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return _[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function x(S){let _=S.uniforms,b=0,M=16;for(let m=0,v=_.length;m<v;m++){let P=Array.isArray(_[m])?_[m]:[_[m]];for(let E=0,C=P.length;E<C;E++){let I=P[E],T=Array.isArray(I.value)?I.value:[I.value],A=Array.isArray(_[m])||Array.isArray(I.value),R=b;for(let U=0,k=T.length;U<k;U++){let F=T[U],O=w(F,A),z=b%M,H=z%O.boundary,X=z+H;b+=H,X!==0&&M-X<O.storage&&(b+=M-X),U===0&&(R=b),b+=O.storage}let L=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new L((b-R)/Float32Array.BYTES_PER_ELEMENT),I.__offset=R}}let y=b%M;return y>0&&(b+=M-y),S.__size=b,S.__cache={},this}function w(S,_){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",S),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(S){let _=S.target;_.removeEventListener("dispose",f),i.deleteBuffer(a[_.id]),delete a[_.id],delete r[_.id]}function u(){for(let S in a)i.deleteBuffer(a[S]);a={},r={}}return{bind:s,update:o,dispose:u}}var a0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function r0(){return li===null&&(li=new pr(a0,16,16,zi,Cn),li.name="DFG_LUT",li.minFilter=zt,li.magFilter=zt,li.wrapS=ii,li.wrapT=ii,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Wo=class{constructor(e={}){let{canvas:t=jh(),context:n=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:g=_n}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=s;let w=g,f=new Set([ro,ao,io]),u=new Set([_n,En,Ga,ha,eo,to]),S=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,m=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,I=null,T=null,A=null,R=null;this._outputColorSpace=fn;let L=0,U=0,k=null,F=-1,O=null,z=new ut,H=new ut,X=null,V=new je(0),J=0,ee=t.width,re=t.height,ie=1,fe=null,_e=null,me=new ut(0,0,ee,re),Be=new ut(0,0,ee,re),Ae=!1,Ce=new si,Ge=new Os,De=!1,xe=!1,et=new st,rn=new j,At=new ut,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Gt(){return k===null?ie:1}let Y=n;function Ht(D,q){return t.getContext(D,q)}let gt,_t,ye,Pt,Xe,Ze,B,N,Z,ue,ce,pe,Me,se,oe,ve,Te,G,ne,de,ge,Se,Ne;try{let D={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),Y===null){let q="webgl2";if(Y=Ht(q,D),Y===null)throw Ht(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(D){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Ye("WebGLRenderer: "+D.message),D}function He(){gt=new bb(Y),gt.init(),ge=new Qg(Y,gt),_t=new rb(Y,gt,e,ge),ye=new Kg(Y,gt),_t.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),T=Y.createFramebuffer(),A=Y.createFramebuffer(),R=Y.createFramebuffer(),Pt=new vb(Y),Xe=new Fg,Ze=new Zg(Y,gt,ye,Xe,_t,ge,Pt),B=new mb(E),N=new xf(Y),Se=new ib(Y,N),Z=new gb(Y,N,Pt,Se),ue=new _b(Y,Z,N,Se,Pt),G=new yb(Y,_t,Ze),oe=new sb(Xe),ce=new Ug(E,B,gt,_t,Se,oe),pe=new n0(E,Xe),Me=new kg,se=new Wg(gt),Te=new nb(E,B,ye,ue,x,l),ve=new Yg(E,ue,_t),Ne=new i0(Y,Pt,_t,ye),ne=new ab(Y,gt,Pt),de=new xb(Y,gt,Pt),Pt.programs=ce.programs,E.capabilities=_t,E.extensions=gt,E.properties=Xe,E.renderLists=Me,E.shadowMap=ve,E.state=ye,E.info=Pt}w!==_n&&(P=new Sb(w,t.width,t.height,o,a,r));let he=new wl(E,Y);this.xr=he,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let D=gt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=gt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(D){D===void 0||D===ie||(ie=D,this.setSize(ee,re,!1))},this.getSize=function(D){return D.set(ee,re)},this.setSize=function(D,q,te=!0){if(he.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=D,re=q,t.width=Math.floor(D*ie),t.height=Math.floor(q*ie),te===!0&&(t.style.width=D+"px",t.style.height=q+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(ee*ie,re*ie).floor()},this.setDrawingBufferSize=function(D,q,te){ee=D,re=q,ie=te,t.width=Math.floor(D*te),t.height=Math.floor(q*te),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.setEffects=function(D){if(w===_n){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let q=0;q<D.length;q++)if(D[q].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(z)},this.getViewport=function(D){return D.copy(me)},this.setViewport=function(D,q,te,K){D.isVector4?me.set(D.x,D.y,D.z,D.w):me.set(D,q,te,K),ye.viewport(z.copy(me).multiplyScalar(Gt()).round())},this.getScissor=function(D){return D.copy(Be)},this.setScissor=function(D,q,te,K){D.isVector4?Be.set(D.x,D.y,D.z,D.w):Be.set(D,q,te,K),ye.scissor(H.copy(Be).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(D){ye.setScissorTest(Ae=D)},this.setOpaqueSort=function(D){fe=D},this.setTransparentSort=function(D){_e=D},this.getClearColor=function(D){return D.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(D=!0,q=!0,te=!0){let K=0;if(D){let Q=!1;if(k!==null){let we=k.texture.format;Q=f.has(we)}if(Q){let we=k.texture.type,Le=u.has(we),be=Te.getClearColor(),Re=Te.getClearAlpha(),ze=be.r,Je=be.g,lt=be.b;Le?(S[0]=ze,S[1]=Je,S[2]=lt,S[3]=Re,Y.clearBufferuiv(Y.COLOR,0,S)):(_[0]=ze,_[1]=Je,_[2]=lt,_[3]=Re,Y.clearBufferiv(Y.COLOR,0,_))}else K|=Y.COLOR_BUFFER_BIT}q&&(K|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&Y.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),I=D},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),P!==null&&P.dispose(),Te.dispose(),Me.dispose(),se.dispose(),Ze.dispose(),Xe.dispose(),B.dispose(),ue.dispose(),Z.dispose(),Se.dispose(),Ne.dispose(),ce.dispose(),he.dispose(),he.removeEventListener("sessionstart",ae),he.removeEventListener("sessionend",$),le.stop()};function nt(D){D.preventDefault(),lr("WebGLRenderer: Context Lost."),C=!0}function Oe(){lr("WebGLRenderer: Context Restored."),C=!1;let D=Pt.autoReset,q=ve.enabled,te=ve.autoUpdate,K=ve.needsUpdate,Q=ve.type;He(),Pt.autoReset=D,ve.enabled=q,ve.autoUpdate=te,ve.needsUpdate=K,ve.type=Q}function Ie(D){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function at(D){let q=D.target;q.removeEventListener("dispose",at),kt(q)}function kt(D){mn(D),Xe.remove(D)}function mn(D){let q=Xe.get(D).programs;q!==void 0&&(q.forEach(function(te){ce.releaseProgram(te)}),(D.isShaderMaterial||D.isNodeMaterial)&&ce.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,te,K,Q,we){q===null&&(q=yt);let Le=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,be=jt(D,q,te,K,Q);ye.setMaterial(K,Le);let Re=te.index,ze=1;if(K.wireframe===!0){if(Re=Z.getWireframeAttribute(te),Re===void 0)return;ze=2}let Je=te.drawRange,lt=te.attributes.position,Ve=Je.start*ze,ht=(Je.start+Je.count)*ze;we!==null&&(Ve=Math.max(Ve,we.start*ze),ht=Math.min(ht,(we.start+we.count)*ze)),Re!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,Re.count)):lt!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,lt.count));let Bt=ht-Ve;if(Bt<0||Bt===1/0)return;Se.setup(Q,K,be,te,Re);let Rt,Tt=ne;if(Re!==null&&(Rt=N.get(Re),Tt=de,Tt.setIndex(Rt)),Q.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*Gt()),Tt.setMode(Y.LINES)):Tt.setMode(Y.TRIANGLES);else if(Q.isLine){let ln=K.linewidth;ln===void 0&&(ln=1),ye.setLineWidth(ln*Gt()),Q.isLineSegments?Tt.setMode(Y.LINES):Q.isLineLoop?Tt.setMode(Y.LINE_LOOP):Tt.setMode(Y.LINE_STRIP)}else Q.isPoints?Tt.setMode(Y.POINTS):Q.isSprite&&Tt.setMode(Y.TRIANGLES);if(Q.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ln=Q._multiDrawStarts,Fe=Q._multiDrawCounts,bn=Q._multiDrawCount,xt=Re?N.get(Re).bytesPerElement:1,ji=Xe.get(K).currentProgram.getUniforms();for(let hn=0;hn<bn;hn++)ji.setValue(Y,"_gl_DrawID",hn),Tt.render(ln[hn]/xt,Fe[hn])}else if(Q.isInstancedMesh)Tt.renderInstances(Ve,Bt,Q.count);else if(te.isInstancedBufferGeometry){let ln=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Fe=Math.min(te.instanceCount,ln);Tt.renderInstances(Ve,Bt,Fe)}else Tt.render(Ve,Bt)};function Za(D,q,te,K){I!==null&&D.isNodeMaterial&&I.setObject(K,D),De===!0&&oe.setState(D,te,!1),D.transparent===!0&&D.side===pt&&D.forceSinglePass===!1?(D.side=on,D.needsUpdate=!0,Wt(D,q,K),D.side=Fi,D.needsUpdate=!0,Wt(D,q,K),D.side=pt):Wt(D,q,K)}this.compile=function(D,q,te=null){te===null&&(te=D),I!==null&&I.renderStart(D,q,te),y=se.get(te),y.init(q),v.push(y),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),D!==te&&D.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),xe=this.localClippingEnabled,De=oe.init(this.clippingPlanes,xe),De===!0&&oe.setGlobalState(this.clippingPlanes,q),I!==null&&ve.render(y.state.shadowsArray,te,q);let K=new Set;return D.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let we=Q.material;if(we)if(Array.isArray(we))for(let Le=0;Le<we.length;Le++){let be=we[Le];Za(be,te,q,Q),K.add(be)}else Za(we,te,q,Q),K.add(we)}),y=v.pop(),I!==null&&I.renderEnd(),K},this.compileAsync=function(D,q,te=null){let K=this.compile(D,q,te);return new Promise(Q=>{function we(){if(K.forEach(function(Le){let Re=Xe.get(Le).currentProgram;(Re===void 0||Re.isReady())&&K.delete(Le)}),K.size===0){Q(D);return}setTimeout(we,10)}gt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ba=null;function W(D){ba&&ba(D)}function ae(){le.stop()}function $(){le.start()}let le=new Td;le.setAnimationLoop(W),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(D){ba=D,he.setAnimationLoop(D),D===null?le.stop():le.start()},he.addEventListener("sessionstart",ae),he.addEventListener("sessionend",$),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(D,q);let te=he.enabled===!0&&he.isPresenting===!0,K=P!==null&&(k===null||te)&&P.begin(E,k);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(q),q=he.getCamera()),D.isScene===!0&&D.onBeforeRender(E,D,q,k),y=se.get(D,v.length),y.init(q),y.state.textureUnits=Ze.getTextureUnits(),v.push(y),et.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ge.setFromArrayCamera(q):Ce.setFromProjectionMatrix(et,Nn,q.reversedDepth),xe=this.localClippingEnabled,De=oe.init(this.clippingPlanes,xe),M=Me.get(D,m.length),M.init(),m.push(M),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Le=E.xr.getDepthSensingMesh();Le!==null&&Ee(Le,q,-1/0,E.sortObjects)}Ee(D,q,0,E.sortObjects),M.finish(),I!==null&&I.updateLights(y.state.lightsArray),E.sortObjects===!0&&M.sort(fe,_e),St=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,St&&Te.addToRenderList(M,D),this.info.autoReset===!0&&this.info.reset(),De===!0&&oe.beginShadows();let Q=y.state.shadowsArray;if(ve.render(Q,D,q),De===!0&&oe.endShadows(),(K&&P.hasRenderPass())===!1){let Le=M.opaque,be=M.transmissive;if(y.setupLights(),q.isArrayCamera){let Re=q.cameras;if(be.length>0)for(let ze=0,Je=Re.length;ze<Je;ze++){let lt=Re[ze];tt(Le,be,D,lt)}St&&Te.render(D);for(let ze=0,Je=Re.length;ze<Je;ze++){let lt=Re[ze];Ue(M,D,lt,lt.viewport)}}else be.length>0&&tt(Le,be,D,q),St&&Te.render(D),Ue(M,D,q)}k!==null&&U===0&&(Ze.updateMultisampleRenderTarget(k),Ze.updateRenderTargetMipmap(k)),K&&P.end(E),D.isScene===!0&&D.onAfterRender(E,D,q),Se.resetDefaultState(),F=-1,O=null,v.pop(),v.length>0?(y=v[v.length-1],Ze.setTextureUnits(y.state.textureUnits),De===!0&&oe.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?M=m[m.length-1]:M=null,I!==null&&I.renderEnd()};function Ee(D,q,te,K){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)te=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){let Le=q.isArrayCamera?Ge:Ce;if(!D.frustumCulled||D.intersectsFrustum(Le)){K&&At.setFromMatrixPosition(D.matrixWorld).applyMatrix4(et);let be=ue.update(D),Re=D.material;Re.visible&&M.push(D,be,Re,te,At.z,null,q)}}else if(D.isMesh||D.isLine||D.isPoints){let Le=q.isArrayCamera?Ge:Ce;if(!D.frustumCulled||D.intersectsFrustum(Le)){let be=ue.update(D),Re=D.material;if(K&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),At.copy(D.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),At.copy(be.boundingSphere.center)),At.applyMatrix4(D.matrixWorld).applyMatrix4(et)),Array.isArray(Re)){let ze=be.groups;for(let Je=0,lt=ze.length;Je<lt;Je++){let Ve=ze[Je],ht=Re[Ve.materialIndex];ht&&ht.visible&&M.push(D,be,ht,te,At.z,Ve,q)}}else Re.visible&&M.push(D,be,Re,te,At.z,null,q)}}}let we=D.children;for(let Le=0,be=we.length;Le<be;Le++)Ee(we[Le],q,te,K)}function Ue(D,q,te,K){let{opaque:Q,transmissive:we,transparent:Le}=D;y.setupLightsView(te),De===!0&&oe.setGlobalState(E.clippingPlanes,te),K&&ye.viewport(z.copy(K)),Q.length>0&&Qe(Q,q,te),we.length>0&&Qe(we,q,te),Le.length>0&&Qe(Le,q,te),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function tt(D,q,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let Ve=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new Jt(1,1,{generateMipmaps:!0,type:Ve?Cn:_n,minFilter:Un,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let we=y.state.transmissionRenderTarget[K.id],Le=K.viewport||z;we.setSize(Le.z*E.transmissionResolutionScale,Le.w*E.transmissionResolutionScale);let be=E.getRenderTarget(),Re=E.getActiveCubeFace(),ze=E.getActiveMipmapLevel();E.setRenderTarget(we),E.getClearColor(V),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),St&&Te.render(te);let Je=E.toneMapping;E.toneMapping=Ln;let lt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),De===!0&&oe.setGlobalState(E.clippingPlanes,K),Qe(D,te,K),Ze.updateMultisampleRenderTarget(we),Ze.updateRenderTargetMipmap(we),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,Bt=q.length;ht<Bt;ht++){let Rt=q[ht],{object:Tt,geometry:ln,material:Fe,group:bn}=Rt;if(Fe.side===pt&&Tt.layers.test(K.layers)){let xt=Fe.side;Fe.side=on,Fe.needsUpdate=!0,ct(Tt,te,K,ln,Fe,bn),Fe.side=xt,Fe.needsUpdate=!0,Ve=!0}}Ve===!0&&(Ze.updateMultisampleRenderTarget(we),Ze.updateRenderTargetMipmap(we))}E.setRenderTarget(be,Re,ze),E.setClearColor(V,J),lt!==void 0&&(K.viewport=lt),E.toneMapping=Je}function Qe(D,q,te){let K=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,we=D.length;Q<we;Q++){let Le=D[Q],{object:be,geometry:Re,group:ze}=Le,Je=Le.material;Je.allowOverride===!0&&K!==null&&(Je=K),be.layers.test(te.layers)&&ct(be,q,te,Re,Je,ze)}}function ct(D,q,te,K,Q,we){I!==null&&Q.isNodeMaterial&&I.setObject(D,Q),D.onBeforeRender(E,q,te,K,Q,we),D.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Q.onBeforeRender(E,q,te,K,D,we),Q.transparent===!0&&Q.side===pt&&Q.forceSinglePass===!1?(Q.side=on,Q.needsUpdate=!0,E.renderBufferDirect(te,q,K,Q,D,we),Q.side=Fi,Q.needsUpdate=!0,E.renderBufferDirect(te,q,K,Q,D,we),Q.side=pt):E.renderBufferDirect(te,q,K,Q,D,we),D.onAfterRender(E,q,te,K,Q,we)}function wt(D){let q=0;for(let te of D)te.texture!==null&&q++;return q}function Wt(D,q,te){q.isScene!==!0&&(q=yt);let K=Xe.get(D),Q=y.state.lights,we=y.state.shadowsArray,Le=Q.state.version,be=ce.getParameters(D,Q.state,we,q,te,y.state.lightProbeGridArray),Re=ce.getProgramCacheKey(be),ze=K.programs;K.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?q.environment:null,K.fog=q.fog;let Je=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;K.envMap=B.get(D.envMap||K.environment,Je),K.envMapRotation=K.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,ze===void 0&&(D.addEventListener("dispose",at),ze=new Map,K.programs=ze,K.programVariants=new Map);let lt=ze.get(Re);if(lt!==void 0){if(K.currentProgram===lt&&K.lightsStateVersion===Le)return $n(D,be),lt}else be.uniforms=ce.getUniforms(D),I!==null&&D.isNodeMaterial&&I.build(D,te,be),D.onBeforeCompile(be,E),lt=ce.acquireProgram(be,Re),ze.set(Re,lt),K.uniforms=be.uniforms;let Ve=K.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),$n(D,be),K.needsLights=ga(D),K.lightsStateVersion=Le,K.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.sunLights.value=Q.state.sun,Ve.sunLightShadows.value=Q.state.sunShadow,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ve.sunShadowCascade.value=Q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=wt(y.state.lightProbeGridArray),K.currentProgram=lt,K.uniformsList=null,lt}function sn(D,q,te,K,Q){let we=Xe.get(D),Le=we.currentProgram.id+","+K+","+Q,be=we.programVariants.get(Le);return be===void 0?(be=Wt(D,q,te),we.programVariants.set(Le,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=K,we.toneMapping=Q),be}function Dt(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=Ha.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function $n(D,q){let te=Xe.get(D);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function jt(D,q,te,K,Q){q.isScene!==!0&&(q=yt),Ze.resetTextureUnits();let we=q.fog,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?q.environment:null,be=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ft.workingColorSpace,Re=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ze=B.get(K.envMap||Le,Re),Je=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,lt=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ve=!!te.morphAttributes.position,ht=!!te.morphAttributes.normal,Bt=!!te.morphAttributes.color,Rt=Ln;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Rt=E.toneMapping);let Tt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ln=Tt!==void 0?Tt.length:0,Fe=Xe.get(K),bn=y.state.lights;if(De===!0&&(xe===!0||D!==O)){let It=D===O&&K.id===F;oe.setState(K,D,It)}let xt=!1,ji=!1;K.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==bn.state.version||Q.isBatchedMesh&&Fe.batching===!1||!Q.isBatchedMesh&&Fe.batching===!0||Q.isBatchedMesh&&Fe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Fe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Fe.instancing===!1||!Q.isInstancedMesh&&Fe.instancing===!0||Q.isSkinnedMesh&&Fe.skinning===!1||!Q.isSkinnedMesh&&Fe.skinning===!0||Q.isInstancedMesh&&Fe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Fe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Fe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Fe.instancingMorph===!1&&Q.morphTexture!==null||Fe.envMap!==ze||K.fog===!0&&Fe.fog!==we||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==Je||Fe.vertexTangents!==lt||Fe.morphTargets!==Ve||Fe.morphNormals!==ht||Fe.morphColors!==Bt||Fe.morphTargetsCount!==ln||Fe.numLightProbeGrids!==wt(y.state.lightProbeGridArray)?xt=!0:(Fe.outputColorSpace!==be||Fe.toneMapping!==Rt)&&(ji=!0):(xt=!0,Fe.__version=K.version);let hn=Fe.currentProgram;(xt===!0||ji===!0)&&(hn=ji===!0?sn(K,q,Q,be,Rt):Wt(K,q,Q),I&&K.isNodeMaterial&&I.onUpdateProgram(K,hn,Fe));let qr=!1,Ai=!1,qi=!1,bt=hn.getUniforms(),tn=Fe.uniforms;if(ye.useProgram(hn.program)&&(qr=!0,Ai=!0,qi=!0),K.id!==F&&(F=K.id,Ai=!0),qr||O!==D){ye.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),bt.setValue(Y,"projectionMatrix",D.projectionMatrix),bt.setValue(Y,"viewMatrix",D.matrixWorldInverse);let Zt=bt.map.cameraPosition;Zt!==void 0&&Zt.setValue(Y,rn.setFromMatrixPosition(D.matrixWorld)),_t.logarithmicDepthBuffer&&bt.setValue(Y,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&bt.setValue(Y,"isOrthographic",D.isOrthographicCamera===!0),O!==D&&(O=D,Ai=!0,qi=!0)}if(Fe.needsLights&&(bn.state.sunShadowMap.length>0&&bt.setValue(Y,"sunShadowMap",bn.state.sunShadowMap,Ze),bn.state.directionalShadowMap.length>0&&bt.setValue(Y,"directionalShadowMap",bn.state.directionalShadowMap,Ze),bn.state.spotShadowMap.length>0&&bt.setValue(Y,"spotShadowMap",bn.state.spotShadowMap,Ze),bn.state.pointShadowMap.length>0&&bt.setValue(Y,"pointShadowMap",bn.state.pointShadowMap,Ze)),Q.isSkinnedMesh){bt.setOptional(Y,Q,"bindMatrix"),bt.setOptional(Y,Q,"bindMatrixInverse");let It=Q.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),bt.setValue(Y,"boneTexture",It.boneTexture,Ze))}Q.isBatchedMesh&&(bt.setOptional(Y,Q,"batchingTexture"),bt.setValue(Y,"batchingTexture",Q._matricesTexture,Ze),bt.setOptional(Y,Q,"batchingIdTexture"),bt.setValue(Y,"batchingIdTexture",Q._indirectTexture,Ze),bt.setOptional(Y,Q,"batchingColorTexture"),Q._colorsTexture!==null&&bt.setValue(Y,"batchingColorTexture",Q._colorsTexture,Ze));let zn=te.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&G.update(Q,te,hn),(Ai||Fe.receiveShadow!==Q.receiveShadow)&&(Fe.receiveShadow=Q.receiveShadow,bt.setValue(Y,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&q.environment!==null&&(tn.envMapIntensity.value=q.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=r0()),Ai){if(bt.setValue(Y,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&qt(tn,qi),we&&K.fog===!0&&pe.refreshFogUniforms(tn,we),pe.refreshMaterialUniforms(tn,K,ie,re,y.state.transmissionRenderTarget[D.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let It=b,Zt=0;for(let ei of y.state.lightProbeGridArray)ei.texture!==null&&(It.textures[Zt]=ei.texture,It.min[Zt]=ei.boundingBox.min,It.max[Zt]=ei.boundingBox.max,It.resolution[Zt]=ei.resolution,It.intensity[Zt]=ei.intensity,Zt++);for(let ei in It)It[ei].length=Zt;tn.probesSH.value=It.textures,tn.probesMin.value=It.min,tn.probesMax.value=It.max,tn.probesResolution.value=It.resolution,tn.probesIntensity.value=It.intensity}Ha.upload(Y,Dt(Fe),tn,Ze)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ha.upload(Y,Dt(Fe),tn,Ze),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&bt.setValue(Y,"center",Q.center),bt.setValue(Y,"modelViewMatrix",Q.modelViewMatrix),bt.setValue(Y,"normalMatrix",Q.normalMatrix),bt.setValue(Y,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let It=K.uniformsGroups;for(let Zt=0,ei=It.length;Zt<ei;Zt++){let Ol=It[Zt];Ne.update(Ol,hn),Ne.bind(Ol,hn)}}return hn}function qt(D,q){D.ambientLightColor.needsUpdate=q,D.sunLights.needsUpdate=q,D.sunLightShadows.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function ga(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,q,te){let K=Xe.get(D);K.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Xe.get(D.texture).__webglTexture=q,Xe.get(D.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,q){let te=Xe.get(D);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,te=0){k=D,L=q,U=te;let K=null,Q=!1,we=!1;if(D){let be=Xe.get(D);if(be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(Y.FRAMEBUFFER,be.__webglFramebuffer),z.copy(D.viewport),H.copy(D.scissor),X=D.scissorTest,ye.viewport(z),ye.scissor(H),ye.setScissorTest(X),F=-1;return}else if(be.__webglFramebuffer===void 0)Ze.setupRenderTarget(D);else if(be.__hasExternalTextures)Ze.rebindTextures(D,Xe.get(D.texture).__webglTexture,Xe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Je=D.depthTexture;if(be.__boundDepthTexture!==Je){if(Je!==null&&Xe.has(Je)&&(D.width!==Je.image.width||D.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(D)}}let Re=D.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(we=!0);let ze=Xe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ze[q])?K=ze[q][te]:K=ze[q],Q=!0):D.samples>0&&Ze.useMultisampledRTT(D)===!1?K=Xe.get(D).__webglMultisampledFramebuffer:Array.isArray(ze)?K=ze[te]:K=ze,z.copy(D.viewport),H.copy(D.scissor),X=D.scissorTest}else z.copy(me).multiplyScalar(ie).round(),H.copy(Be).multiplyScalar(ie).round(),X=Ae;if(te!==0&&(K=T),ye.bindFramebuffer(Y.FRAMEBUFFER,K)&&ye.drawBuffers(D,K),ye.viewport(z),ye.scissor(H),ye.setScissorTest(X),Q){let be=Xe.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,be.__webglTexture,te)}else if(we){let be=q;for(let Re=0;Re<D.textures.length;Re++){let ze=Xe.get(D.textures[Re]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Re,ze.__webglTexture,te,be)}}else if(D!==null&&te!==0){let be=Xe.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,be.__webglTexture,te)}F=-1};function Wi(D){let q=Xe.get(D);return(q.__readFormat!==D.format||q.__readType!==D.type)&&(q.__readFormat=D.format,q.__readType=D.type,q.__formatReadable=_t.textureFormatReadable(D.format),q.__typeReadable=_t.textureTypeReadable(D.type)),q}this.readRenderTargetPixels=function(D,q,te,K,Q,we,Le,be=0){if(!(D&&D.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Xe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re){let ze=ye.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Re);try{let Je=D.textures[be],lt=Je.format,Ve=Je.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+be);let ht=Wi(Je);if(ht.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-K&&te>=0&&te<=D.height-Q&&Y.readPixels(q,te,K,Q,ge.convert(lt),ge.convert(Ve),we)}finally{ye.bindFramebuffer(Y.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(D,q,te,K,Q,we,Le,be=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Xe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le]),Array.isArray(Re)&&(Re=Re[0]),Re)if(q>=0&&q<=D.width-K&&te>=0&&te<=D.height-Q){let ze=ye.getBoundFramebuffer(Y.READ_FRAMEBUFFER);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Re);let Je=D.textures[be],lt=Je.format,Ve=Je.type;D.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+be);let ht=Wi(Je);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Bt),Y.bufferData(Y.PIXEL_PACK_BUFFER,we.byteLength,Y.STREAM_READ),Y.readPixels(q,te,K,Q,ge.convert(lt),ge.convert(Ve),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(Y.READ_FRAMEBUFFER,ze);let Rt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Xh(Y,Rt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Bt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,we),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Bt),Y.deleteSync(Rt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,q=null,te=0){let K=Math.pow(2,-te),Q=Math.floor(D.image.width*K),we=Math.floor(D.image.height*K),Le=q!==null?q.x:0,be=q!==null?q.y:0;Ze.setTexture2D(D,0),ye.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,te,0,0,Le,be,Q,we),ye.unbindTexture()},this.copyTextureToTexture=function(D,q,te=null,K=null,Q=0,we=0){let Le,be,Re,ze,Je,lt,Ve,ht,Bt,Rt=D.isCompressedTexture?D.mipmaps[we]:D.image;if(te!==null)Le=te.max.x-te.min.x,be=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,ze=te.min.x,Je=te.min.y,lt=te.isBox3?te.min.z:0;else{let bt=Math.pow(2,-Q);Le=Math.floor(D.width*bt),be=Math.floor(D.height*bt),D.isDataArrayTexture?Re=Rt.depth:D.isData3DTexture?Re=Math.floor(Rt.depth*bt):Re=1,ze=0,Je=0,lt=0}K!==null?(Ve=K.x,ht=K.y,Bt=K.z):(Ve=0,ht=0,Bt=0);let Tt=ge.convert(q.format),ln=ge.convert(q.type),Fe;q.isData3DTexture?(Ze.setTexture3D(q,0),Fe=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ze.setTexture2DArray(q,0),Fe=Y.TEXTURE_2D_ARRAY):(Ze.setTexture2D(q,0),Fe=Y.TEXTURE_2D),ye.activeTexture(Y.TEXTURE0),ye.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),ye.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ye.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);let bn=ye.getParameter(Y.UNPACK_ROW_LENGTH),xt=ye.getParameter(Y.UNPACK_IMAGE_HEIGHT),ji=ye.getParameter(Y.UNPACK_SKIP_PIXELS),hn=ye.getParameter(Y.UNPACK_SKIP_ROWS),qr=ye.getParameter(Y.UNPACK_SKIP_IMAGES);ye.pixelStorei(Y.UNPACK_ROW_LENGTH,Rt.width),ye.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Rt.height),ye.pixelStorei(Y.UNPACK_SKIP_PIXELS,ze),ye.pixelStorei(Y.UNPACK_SKIP_ROWS,Je),ye.pixelStorei(Y.UNPACK_SKIP_IMAGES,lt);let Ai=D.isDataArrayTexture||D.isData3DTexture,qi=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){let bt=Xe.get(D),tn=Xe.get(q),zn=Xe.get(bt.__renderTarget),It=Xe.get(tn.__renderTarget);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,zn.__webglFramebuffer),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Zt=0;Zt<Re;Zt++)Ai&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xe.get(D).__webglTexture,Q,lt+Zt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xe.get(q).__webglTexture,we,Bt+Zt)),Y.blitFramebuffer(ze,Je,ze+Le,Je+be,Ve,ht,Ve+Le,ht+be,Y.DEPTH_BUFFER_BIT,Y.NEAREST);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(Q!==0||D.isRenderTargetTexture||Xe.has(D)){let bt=Xe.get(D),tn=Xe.get(q);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,A),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,R);for(let zn=0;zn<Re;zn++)Ai?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,bt.__webglTexture,Q,lt+zn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,bt.__webglTexture,Q),qi?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tn.__webglTexture,we,Bt+zn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,tn.__webglTexture,we),Q!==0?Y.blitFramebuffer(ze,Je,ze+Le,Je+be,Ve,ht,Ve+Le,ht+be,Y.COLOR_BUFFER_BIT,Y.NEAREST):qi?Y.copyTexSubImage3D(Fe,we,Ve,ht,Bt+zn,ze,Je,Le,be):Y.copyTexSubImage2D(Fe,we,Ve,ht,ze,Je,Le,be);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else qi?D.isDataTexture||D.isData3DTexture?Y.texSubImage3D(Fe,we,Ve,ht,Bt,Le,be,Re,Tt,ln,Rt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Fe,we,Ve,ht,Bt,Rt.width,Rt.height,Re,Tt,Rt.data):Y.texSubImage3D(Fe,we,Ve,ht,Bt,Le,be,Re,Tt,ln,Rt):D.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,we,Ve,ht,Le,be,Tt,ln,Rt.data):D.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,we,Ve,ht,Rt.width,Rt.height,Tt,Rt.data):Y.texSubImage2D(Y.TEXTURE_2D,we,Ve,ht,Le,be,Tt,ln,Rt);ye.pixelStorei(Y.UNPACK_ROW_LENGTH,bn),ye.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,xt),ye.pixelStorei(Y.UNPACK_SKIP_PIXELS,ji),ye.pixelStorei(Y.UNPACK_SKIP_ROWS,hn),ye.pixelStorei(Y.UNPACK_SKIP_IMAGES,qr),we===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(Fe),ye.unbindTexture()},this.initRenderTarget=function(D){Xe.get(D).__webglFramebuffer===void 0&&Ze.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ze.setTextureCube(D,0):D.isData3DTexture?Ze.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ze.setTexture2DArray(D,0):Ze.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){L=0,U=0,k=null,ye.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Mn=Object.fromEntries(new URLSearchParams(location.hash.slice(1))),ke=Mn.q?Mn.q==="0":matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<900,en=(i,e,t)=>Math.max(e,Math.min(t,i)),Vi=(i,e,t)=>i+(e-i)*t,Gr=(i,e,t)=>(t=en((t-i)/(e-i),0,1),t*t*(3-2*t)),Ot=(i,e=0)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Xa=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4),Xo=new j,Mi=new je(9.4,6.75,4.15),s0=new je(.66,.78,.98),cn={uSol:{value:Xo},cSol:{value:Mi},cCiel:{value:s0},uT:{value:0},uCam:{value:new j},uDens:{value:ke?24e-5:215e-6},tCiel:{value:null},tLum:{value:null},uLum:{value:new ut(0,0,1,1)},uVoit:{value:new j},tD:{value:null},tDN:{value:null}};function Od(i,e){i*=Math.PI/180,e*=Math.PI/180,Xo.set(Math.sin(i)*Math.cos(e),Math.sin(e),-Math.cos(i)*Math.cos(e))}var Gi=`uniform sampler2D tCiel;uniform float uDens;uniform vec3 uSol;
vec3 cielV(vec3 v,float l){vec2 q=vec2(atan(v.z,v.x)/6.2831853+.5,(90.-degrees(asin(clamp(v.y,-1.,1.))))/95.);vec3 c=textureLod(tCiel,vec2(q.x,min(q.y,.985)),l).rgb;return c*c*8.;}
vec3 brume(vec3 c,vec3 p){vec3 v=p-cameraPosition;float d=length(v);v/=d;float f=1.-exp(-pow(d*uDens,1.12));f*=mix(1.,.72,smoothstep(20.,110.,p.y-cameraPosition.y));vec3 b=cielV(normalize(vec3(v.x,max(v.y,.015)+.02,v.z)),5.)*vec3(.80,.86,.94);return mix(c,b,f);}
`,Al=`uniform sampler2D tLum;uniform vec4 uLum;
vec3 lumiere(vec2 p){vec2 q=(p-uLum.xy)*uLum.zw;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec3(1.,1.,0.);return texture2D(tLum,q).rgb;}
`,o0=`float al(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.7);}
float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(al(i),al(i+vec2(1,0)),f.x),mix(al(i+vec2(0,1)),al(i+vec2(1,1)),f.x),f.y);}
float br3(vec2 p){return br(p)*.55+br(p*2.13+7.)*.29+br(p*4.7+3.)*.16;}
float trait(float x,float l){float w=max(fwidth(x),1e-4);return clamp((l-abs(x))/w+.5,0.,1.)*min(1.,2.*l/w);}
`,c0=`precision highp sampler2DArray;uniform sampler2DArray tD,tDN;
vec3 det(vec2 p,float k){vec3 c=texture(tD,vec3(p,k)).rgb*2.277;return c*sqrt(c);}
vec2 detn(vec2 p,float k){return texture(tDN,vec3(p,k)).rg*2.-1.;}
vec3 penche(vec3 n,vec2 t){return normalize(n+(viewMatrix*vec4(t.x,0.,-t.y,0.)).xyz);}
`,l0=0;function Kt(i,e={}){let t="c"+(e.cle||l0++);return i.onBeforeCompile=n=>Jo(n,e),i.customProgramCacheKey=()=>t,i}function Jo(i,e={}){{e.avant&&e.avant(i),Object.assign(i.uniforms,cn,e.u||{}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+(e.vd||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(e.v||"")).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 w_=vec4(transformed,1.);
#ifdef USE_INSTANCING
w_=instanceMatrix*w_;
#endif
vW=(modelMatrix*w_).xyz;}`);let t=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform vec3 uVoit;
`+Gi+Al+o0+(e.detail?c0:"")+(e.fd||""));t=t.replace("#include <lights_fragment_begin>",rt.lights_fragment_begin.replace(/getSunShadow\( sunShadowMap\[ i \], sunLightShadow, UNROLLED_LOOP_INDEX \)/,"mix(getSunShadow(sunShadowMap[ i ],sunLightShadow,UNROLLED_LOOP_INDEX),lum_.r,smoothstep(uOmbL*.8,uOmbL*.97,vSunShadowWorldPosition.w))")).replace("void main() {",`uniform float uOmbL;
void main() {vec3 lum_=lumiere(vW.xz);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+(ke?"":e.fin||"")+`
gl_FragColor.rgb=brume(gl_FragColor.rgb,vW);`),e.couleur&&(t=t.replace(e.map?"#include <map_fragment>":"#include <color_fragment>",(e.map?`#include <map_fragment>
`:`#include <color_fragment>
`)+e.couleur)),e.normale&&(t=t.replace("#include <normal_fragment_maps>",e.normale)),e.rugosite&&(t=t.replace("#include <roughnessmap_fragment>",e.rugosite)),e.metal&&(t=t.replace("#include <metalnessmap_fragment>",e.metal)),e.emis&&(t=t.replace("#include <emissivemap_fragment>",e.emis));let n=e.sol?"float aoS_=mix(.30,1.,lum_.g);":"float aoS_=mix(.62,1.,lum_.g);";t=t.replace("#include <aomap_fragment>",n+`reflectedLight.indirectDiffuse*=aoS_;reflectedLight.indirectSpecular*=aoS_*aoS_;
`+(e.ao||"")),e.apres&&(t=e.apres(t)),i.uniforms.uOmbL=Tl,i.fragmentShader=t}}var Tl={value:170},El=(i,e=.8,t=0,n={},a={})=>Kt(new Ct({color:Array.isArray(i)?new je(...i):i,roughness:e,metalness:t,...a}),n),Zn=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.t=[]}tri(e,t,n,a,r=0,s=[0,0],o=[0,0],l=[0,0],c){let p=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],h=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],d=c||[p[1]*h[2]-p[2]*h[1],p[2]*h[0]-p[0]*h[2],p[0]*h[1]-p[1]*h[0]],g=Math.hypot(...d)||1;d=[d[0]/g,d[1]/g,d[2]/g];for(let[x,w]of[[e,s],[t,o],[n,l]])this.p.push(...x),this.n.push(...d),this.c.push(...a),this.s.push(...w),this.t.push(r)}quad(e,t,n,a,r,s=0,o=0,l=1,c=0,p=1){this.tri(e,t,n,r,s,[o,c],[l,c],[l,p]),this.tri(e,n,a,r,s,[o,c],[l,p],[o,p])}boite(e,t,n,a,r,s,o,l,c=0,p="fbgdth"){let h=(g,x,w,f,u,S,_,b)=>this.quad(x,g,f,w,l,c,S,u,_,b),d=e;p.includes("f")&&h(d(t,a,s),d(n,a,s),d(n,a,o),d(t,a,o),t,n,s,o),p.includes("b")&&h(d(n,r,s),d(t,r,s),d(t,r,o),d(n,r,o),n,t,s,o),p.includes("g")&&h(d(t,r,s),d(t,a,s),d(t,a,o),d(t,r,o),r,a,s,o),p.includes("d")&&h(d(n,a,s),d(n,r,s),d(n,r,o),d(n,a,o),a,r,s,o),p.includes("t")&&h(d(t,a,o),d(n,a,o),d(n,r,o),d(t,r,o),t,n,a,r),p.includes("h")&&h(d(t,r,s),d(n,r,s),d(n,a,s),d(t,a,s),t,n,r,a)}face(e,t,n,a,r,s,o,l=0){this.quad(e(n,a,r),e(t,a,r),e(t,a,s),e(n,a,s),o,l,n,t,r,s)}barre(e,t,n,a,r=0){let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(...s)||1;for(let g=0;g<3;g++)s[g]/=o;let l=Math.abs(s[1])>.9?[1,0,0]:[0,1,0],c=[s[1]*l[2]-s[2]*l[1],s[2]*l[0]-s[0]*l[2],s[0]*l[1]-s[1]*l[0]],p=Math.hypot(...c);c=c.map(g=>g/p*n/2),l=[c[1]*s[2]-c[2]*s[1],c[2]*s[0]-c[0]*s[2],c[0]*s[1]-c[1]*s[0]];let h=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([g,x])=>[c[0]*g+l[0]*x,c[1]*g+l[1]*x,c[2]*g+l[2]*x]),d=(g,x)=>[g[0]+x[0],g[1]+x[1],g[2]+x[2]];for(let g=0;g<4;g++){let x=h[g],w=h[(g+1)%4];this.quad(d(e,w),d(e,x),d(t,x),d(t,w),a,r,0,n,0,o)}}geo(){let e=new mt;return e.setAttribute("position",new qe(this.p,3)),e.setAttribute("normal",new qe(this.n,3)),e.setAttribute("color",new qe(this.c,3)),e.setAttribute("aS",new qe(this.s,2)),e.setAttribute("aT",new qe(this.t,1)),e}get vide(){return!this.p.length}};var Yo=new st,Rl=new st,Cl=new j,Ko=new j,kn=new j,Il=[new j,new j,new j,new j],Nl=[new j,new j,new j,new j],Ja=[new j,new j,new j,new j,new j,new j,new j,new j],Si=2,h0=.1,Zo=class extends Er{constructor(){super(new Yn(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=new Array(Si+1).fill(0),this._cascadeData=[],this._viewportCount=Si,this._frameExtents.set(2,1);for(let e=0;e<Si;e++)this._cameras.push(new Yn),this._matrices.push(new st),this._frustums.push(new si),this._cascadeData.push(new ut);for(;this._viewports.length<Si;)this._viewports.push(new ut)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),a=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let f=0;f<Si;f++)this._viewports[f].set(f+n,a,1-2*n,1-2*a);let r=this.mapSize.x*(1-2*n),s=this.mapSize.y*(1-2*a),o=Math.min(r,s),l=this.camera,c=t.near,p=Math.max(c+1e-6,Math.min(l.far,t.far)),h=this._cascadeSplits;h[0]=c;for(let f=1;f<Si;f++){let u=f/Si,S=c+(p-c)*u,_=c>0?c*Math.pow(p/c,u):S;h[f]=(S+_)*.5}h[Si]=p,Cl.setFromMatrixPosition(e.matrixWorld).negate().normalize(),Ko.set(0,1,0),Math.abs(Ko.dot(Cl))>.99&&Ko.set(0,0,1),Yo.lookAt(kn.set(0,0,0),Cl,Ko),Rl.copy(Yo).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===Ii?0:-1,g=t.projectionMatrixInverse,x=-1/0;for(let f=0;f<4;f++){let u=f===0||f===1?1:-1,S=f===0||f===3?1:-1,_=Il[f].set(u,S,d).applyMatrix4(g),b=Nl[f];t.isPerspectiveCamera===!0?b.copy(_).multiplyScalar(p/c):b.set(_.x,_.y,-p),_.applyMatrix4(Rl),b.applyMatrix4(Rl),x=Math.max(x,_.z,b.z)}x+=p;let w=l.near;for(let f=0;f<Si;f++){let u=f===0?h[0]:this._cascadeData[f-1].z,S=h[f+1],_=S-h0*(S-h[f]);this._cascadeData[f].set(f===0?-1e10:u,S,_,0);let b=(u-c)/(p-c),M=(S-c)/(p-c);kn.set(0,0,0);for(let E=0;E<4;E++)Ja[E*2].lerpVectors(Il[E],Nl[E],b),Ja[E*2+1].lerpVectors(Il[E],Nl[E],M),kn.add(Ja[E*2]).add(Ja[E*2+1]);kn.multiplyScalar(1/8);let y=0,m=1/0;for(let E=0;E<8;E++)y=Math.max(y,Ja[E].distanceToSquared(kn)),m=Math.min(m,Ja[E].z);let v=Math.sqrt(y);if(o>1){v/=1-1/o;let E=2*v/r,C=2*v/s;kn.x=Math.round(kn.x/E)*E,kn.y=Math.round(kn.y/C)*C}kn.z=x+w,kn.applyMatrix4(Yo);let P=this._cameras[f];P.position.copy(kn),P.quaternion.setFromRotationMatrix(Yo),P.left=-v,P.right=v,P.top=v,P.bottom=-v,P.near=w,P.far=x-m+2*w,P.coordinateSystem=l.coordinateSystem,P._reversedDepth=l.reversedDepth,P.updateProjectionMatrix(),P.updateMatrixWorld(),this._updateMatrix(P,this._matrices[f],this._frustums[f],this._viewports[f])}}};var Qo=class extends Tr{constructor(e,t){super(e,t),this.isSunLight=!0,this.type="SunLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.shadow=new Zo}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}};function kd(){let i=new Ft({side:on,depthWrite:!1,depthTest:!1,uniforms:{...cn,uE:{value:0}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Gi+`uniform float uE;varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=cielV(n,0.);vec3 h=cielV(normalize(vec3(n.x,.035,n.z)),5.)*vec3(.80,.86,.94);c=mix(h,c,smoothstep(-.005,.10,n.y));
if(uE>.5&&n.y<0.)c=mix(h*.55,vec3(.155,.150,.085)*(1.+.5*max(dot(normalize(vec3(n.x,0.,n.z)),-uSol),0.)),smoothstep(0.,-.10,n.y));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),e=new Ke(new Sr(4e3,48,32),i);return e.frustumCulled=!1,e.renderOrder=-10,e}function Bd(i,e,t){let n=new Wa(i),a=new qn;t.material.uniforms.uE.value=1,a.add(t);let r=n.fromScene(a,0,.1,5e3,{size:ke?128:256});t.material.uniforms.uE.value=0,e.add(t),e.environment=r.texture,e.environmentIntensity=.92,n.dispose()}function zd(i){let e=new Qo(16777215,1);return e.color.setRGB(Mi.r/Mi.r,Mi.g/Mi.r,Mi.b/Mi.r),e.intensity=Mi.r,e.position.copy(Xo).multiplyScalar(100),e.updateMatrixWorld(),e.castShadow=!0,e.shadow.mapSize.setScalar(ke?1024:2048),e.shadow.camera.far=ke?90:175,Tl.value=e.shadow.camera.far,e.shadow.camera.near=1,e.shadow.bias=-6e-4,e.shadow.normalBias=.035,e.shadow.radius=1.6,i.add(e),e}var d0="varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",$o=class{constructor(e){this.r=e;let t={type:Cn,minFilter:zt,magFilter:zt};this.a=new Jt(4,4,{...t,samples:4,depthBuffer:!0,depthTexture:new Xn(4,4,En)}),this.b=new Jt(4,4,{...t,depthBuffer:!1}),this.n=[0,1,2,3,4].map(()=>[new Jt(4,4,{...t,depthBuffer:!1}),new Jt(4,4,{...t,depthBuffer:!1})]),this.sc=new qn,this.c=new Yn(-1,1,1,-1,0,1),this.q=new Ke(new Jn(2,2),null),this.q.frustumCulled=!1,this.sc.add(this.q);let n=(a,r)=>new Ft({uniforms:a,vertexShader:d0,fragmentShader:r,depthTest:!1,depthWrite:!1,toneMapped:!1});this.bas=n({t:{value:null},p:{value:new We},s:{value:0}},"uniform sampler2D t;uniform vec2 p;uniform float s;varying vec2 q;vec3 e(vec2 d){vec3 c=min(texture2D(t,q+d*p).rgb,vec3(24.));if(s>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.9,2.6,l)/(1.+l*.05);}return c;}void main(){vec3 c=e(vec2(0.))*.25+(e(vec2(1.5,0.))+e(vec2(-1.5,0.))+e(vec2(0.,1.5))+e(vec2(0.,-1.5)))*.125+(e(vec2(1.5))+e(vec2(-1.5))+e(vec2(1.5,-1.5))+e(vec2(-1.5,1.5)))*.0625;gl_FragColor=vec4(c,1.);}"),this.haut=n({t:{value:null},b:{value:null},p:{value:new We}},"uniform sampler2D t,b;uniform vec2 p;varying vec2 q;void main(){vec3 c=texture2D(t,q).rgb*4.;for(int i=0;i<4;i++){float a=float(i)*1.5708;c+=texture2D(t,q+vec2(cos(a),sin(a))*p*1.4).rgb*2.+texture2D(t,q+vec2(cos(a+.785),sin(a+.785))*p*1.6).rgb;}gl_FragColor=vec4(c/16.+texture2D(b,q).rgb*.62,1.);}"),this.mv=n({t:{value:null},p:{value:null},i:{value:new st},a:{value:new st}},"uniform sampler2D t,p;uniform mat4 i,a;varying vec2 q;void main(){vec4 c=texture2D(t,q);float k=smoothstep(.35,.95,c.a);vec4 w=i*vec4(q*2.-1.,texture2D(p,q).x*2.-1.,1.);w/=w.w;vec4 o=a*vec4(w.xyz,1.);vec2 v=(q-(o.xy/o.w*.5+.5));float l=length(v);v*=min(1.,.045/max(l,1e-5));vec3 s=c.rgb;float n=1.;if(k>.01&&l>.0006)for(int j=0;j<10;j++){vec4 e=texture2D(t,q+v*((float(j)+.5)/10.-.5));float u=smoothstep(.55,.97,e.a);s+=min(e.rgb,vec3(20.))*u;n+=u;}gl_FragColor=vec4(mix(c.rgb,s/n,k),1.);}"),this.fin=n({t:{value:null},h:{value:null},e:{value:1},r:{value:new We}},u0+"uniform sampler2D t,h;uniform float e;uniform vec2 r;varying vec2 q;void main(){vec3 c=texture2D(t,q).rgb+texture2D(h,q).rgb*.085;vec2 v=(q-.5)*vec2(1.,.85);c*=1.-.62*dot(v,v);c=etalonne(c*e);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}")}taille(e,t){this.w=e,this.h=t,this.a.setSize(e,t),this.b.setSize(e,t);let n=2;for(let[a,r]of this.n){let s=Math.max(2,Math.round(e/n)),o=Math.max(2,Math.round(t/n));a.setSize(s,o),r.setSize(s,o),n*=2}}passe(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.sc,this.c)}rend(e,t,n,a){let r=this.r;r.setRenderTarget(this.a),r.render(e,t);let s=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1;let o=this.a;if(a){let h=this.mv.uniforms;h.t.value=this.a.texture,h.p.value=this.a.depthTexture,h.i.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).invert();let d=t.matrixWorld.clone();d.elements[12]-=a.x,d.elements[13]-=a.y,d.elements[14]-=a.z,h.a.value.multiplyMatrices(t.projectionMatrix,d.invert()),this.passe(this.mv,this.b),o=this.b}let l=o;this.n.forEach(([h],d)=>{let g=this.bas.uniforms;g.t.value=l.texture,g.p.value.set(1/l.width,1/l.height),g.s.value=d?0:1,this.passe(this.bas,h),l=h});let c=this.n[4][0];for(let h=3;h>=0;h--){let d=this.haut.uniforms;d.t.value=c.texture,d.p.value.set(1/c.width,1/c.height),d.b.value=this.n[h][0].texture,this.passe(this.haut,this.n[h][1]),c=this.n[h][1]}let p=this.fin.uniforms;p.t.value=o.texture,p.h.value=c.texture,p.e.value=n,p.r.value.set(this.w,this.h),this.passe(this.fin,null),r.shadowMap.autoUpdate=s}},u0=`vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 etalonne(vec3 c){c=max(c,0.)*.80*vec3(.965,1.,1.06);float m=max(c.r,max(c.g,c.b));vec3 a=film(c),b=c/(m+1e-5)*film(vec3(m)).x;c=mix(b,a,.70);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);c=mix(c,c*vec3(1.03,1.,.95),smoothstep(.3,.9,l));c+=(1.-smoothstep(0.,.22,l))*vec3(-.002,.0,.005);c=max(c,0.);return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}
`;var f0=i=>`
vec3 o_=max(diffuseColor.rgb-vec3(.006,.010,.017),0.)*vec3(1.08,1.,.93);float lu=dot(o_,vec3(.3,.6,.1));float dist_=length(vViewPosition),plat=1.;
${i?"float sa_=(max(o_.r,max(o_.g,o_.b))-min(o_.r,min(o_.g,o_.b)))/(max(o_.r,max(o_.g,o_.b))+1e-4);float eG=smoothstep(.26,.36,lu)*smoothstep(1.2,1.5,o_.r/(o_.b+1e-3)),eD=smoothstep(.30,.16,sa_)*smoothstep(.03,.08,lu)*(1.-eG),eB=0.,eJ=0.;vec2 rel=vec2(0.);float pres=0.;":`vec3 mk=texture2D(tM,vMapUv).rgb;float nb=br3(vW.xz*1.7)-.5;float gr=mk.r+nb*.22,du=mk.g+nb*.30,pt=(mk.b-.50196)*2.;
vec4 fw=vec4(fwidth(gr),fwidth(du),fwidth(pt),0.)*.75+vec4(.07,.09,.05,0.);float pt_=(vec4(normalize(vNormal),0.)*viewMatrix).y;plat=smoothstep(.90,.965,pt_);du*=mix(.55,1.,plat);gr*=mix(.45,1.,plat);float eG=smoothstep(.5-fw.x,.5+fw.x,gr),eD=smoothstep(.45-fw.y,.45+fw.y,du),eB=smoothstep(.42-fw.z,.42+fw.z,pt),eJ=smoothstep(.42-fw.z,.42+fw.z,-pt);
float pres=smoothstep(95.,18.,dist_);vec2 rel=vec2(0.);`}
float ha=lum_.b;{vec2 q_=(vW.xz-uLum.xy)*uLum.zw;if(q_.x>0.&&q_.y>0.&&q_.x<1.&&q_.y<1.)ha=max(ha,textureLod(tLum,q_,4.3).b*1.05);}float taches=br3(vW.xz*.055);float eH=1.-clamp(eG+eD+eB+eJ,0.,1.);
// herbe : l'orthophoto d'ao\xFBt est verdie, s\xE9ch\xE9e par endroits
vec3 he=mix(o_,lu*mix(vec3(.80,1.13,.36),vec3(1.12,1.02,.50),smoothstep(.45,.80,taches+lu*.5)),.80*max(smoothstep(-.02,.10,(o_.g+o_.r-2.*o_.b)/(lu+.02)),1.-plat));he*=mix(1.,.44,smoothstep(.07,.34,lu));float lh=dot(he,vec3(.3,.6,.1));he*=min(1.,.082/max(lh,1e-3)*.80+.20);he=mix(he,dot(he,vec3(.3,.6,.1))*vec3(1.10,1.04,.52),.35);he=max(he,vec3(.012,.016,.006));
vec3 sb=mix(vec3(.034,.024,.0145),vec3(.028,.031,.013),smoothstep(.42,.72,br3(vW.xz*.21)))*(.75+.5*br3(vW.xz*.9));he=mix(he,sb,smoothstep(.14,.42,ha));
vec3 ga=mix(vec3(.262,.226,.176),vec3(.300,.250,.182),br3(vW.xz*.021+4.))*mix(.80,1.10,smoothstep(.22,.62,lu))*(.84+.32*taches);
float ld=lu*mix(1.,.30,smoothstep(.09,.48,lu));vec3 en=mix(o_*ld/max(lu,1e-3),vec3(ld),.65)*vec3(.94,1.,1.07)*.62+vec3(.008);
vec3 o3=${i?"o_":"texture2D(map,vMapUv,3.5).rgb"};float vt=smoothstep(-.20,-.06,(o3.g-o3.b)/(o3.g+o3.b+1e-3));vec3 bl=mix(vec3(.040,.175,.40),vec3(.075,.205,.155),vt)*(.80+.30*smoothstep(.06,.40,lu)),ja=vec3(.62,.41,.045)*(.82+.25*smoothstep(.2,.6,lu));
${i?"":`if(pres>.002){vec2 p=vW.xz;float sec=smoothstep(.46,.70,taches+lu*.5);
vec3 h1=det(p*.62,0.),h2=det(p.yx*.155+.31,1.),h3=det(p*.047+.7,1.);vec3 dh=mix(h1,h2,.35+.45*max(sec,ha))*mix(vec3(1.),h3,.55);he*=mix(vec3(1.),dh,pres);
vec3 g1=det(p*.80,2.),g2=det(p.yx*.19,2.);float rides=br3(vec2(p.x*.8+p.y*.6,p.y*.8-p.x*.6)*vec2(1.9,.42)+br(p*.21)*2.2);ga*=mix(vec3(1.),g1*mix(vec3(1.),g2,.6)*(.86+.28*rides),pres);
float e1=det(p*.75,3.).g,e2=det(p.yx*.13,3.).g;en*=mix(1.,e1*mix(1.,e2,.5),pres);float us=smoothstep(.35,1.25,e1*(.62+.75*br3(p*.5)));bl=mix(en*1.2,bl*mix(1.,e1,.45),mix(1.,.55+.45*us,pres));ja=mix(en*1.2,ja*mix(1.,e1,.45),mix(1.,.50+.50*us,pres));
rel=(mix(detn(p*.62,0.),detn(p.yx*.155+.31,1.),.35+.45*sec)*1.25*eH+(detn(p*.80,2.)*1.1+(vec2(br(p*1.3),br(p.yx*1.3+3.))-.5)*.30)*eG+detn(p*.75,3.)*.55*(eD+eB+eJ))*pres;}`}
vec3 c_=he;c_=mix(c_,en,eD);c_=mix(c_,ga,eG);c_=mix(c_,bl,eB);c_=mix(c_,ja,eJ);diffuseColor.rgb=c_;`;function Pl(i,e){return Kt(new Ct({map:i,roughness:1}),{cle:"sol"+(e?1:0),map:!0,sol:!0,detail:!0,u:{tM:{value:e}},fd:"uniform sampler2D tM;",vd:e?"":"attribute float hc;uniform vec3 uCam;varying float vHc;",v:e?"":`{float d=distance(position.xz,uCam.xz);float k=smoothstep(${ke?"230.,300.":"820.,940."},d);transformed.y+=hc*k*.94-1.2*(1.-k);vHc=step(3.,hc)*k;}`,couleur:f0(!e)+(e?"":"{float n1=br3(vW.xz*.09),n2=br3(vW.xz*.31);vec3 cime=mix(vec3(.022,.038,.010),vec3(.055,.072,.022),n1*.6+n2*.5);diffuseColor.rgb=mix(diffuseColor.rgb,cime,vHc);}"),normale:e?"normal=penche(normal,rel);":"normal=normalize(normal+(viewMatrix*vec4((br(vW.xz*.16)-.5)*1.6*vHc,0.,(br(vW.zx*.16+9.)-.5)*1.6*vHc,0.)).xyz);",rugosite:"float roughnessFactor=mix(1.,mix(.80,.55,eB+eJ),clamp(eD+eB+eJ,0.,1.));",apres:e?null:t=>t.replace("uniform sampler2D tM;","varying float vHc;")})}var Hr=[];function Vd(i,e){let n=new Float32Array(20655),a=new Float32Array(6885*2);for(let c=0;c<81;c++)for(let p=0;p<81;p++){let h=c*81+p;n[h*3]=p*2.5,n[h*3+1]=i[e*81*81+h]/100,n[h*3+2]=c*2.5,a[h*2]=p/80,a[h*2+1]=c/80}let r=[];for(let c=0;c<81;c++)r.push(c);for(let c=0;c<81;c++)r.push(c*81+81-1);for(let c=80;c>=0;c--)r.push(6480+c);for(let c=80;c>=0;c--)r.push(c*81);if(r.forEach((c,p)=>{let h=6561+p;n.set([n[c*3],n[c*3+1]-9,n[c*3+2]],h*3),a.set([a[c*2],a[c*2+1]],h*2)}),!Hr.length)for(let c of[1,2,8]){let p=[];for(let h=0;h<80;h+=c)for(let d=0;d<80;d+=c){let g=h*81+d,x=81*c;p.push(g,g+x,g+c,g+c,g+x,g+x+c)}for(let h=0;h<4;h++)for(let d=0;d<80;d+=c){let g=h*81+d,x=r[g],w=r[g+c],f=6561+g,u=f+c;p.push(x,w,f,w,u,f)}Hr.push(new ot(new Uint16Array(p),1))}let s=new mt;s.setAttribute("position",new ot(n,3)),s.setAttribute("uv",new ot(a,2));let o=new Float32Array(n.length),l=(c,p)=>n[(Math.max(0,Math.min(80,p))*81+Math.max(0,Math.min(80,c)))*3+1];for(let c=0;c<81;c++)for(let p=0;p<81;p++){let h=(l(p+1,c)-l(p-1,c))/((Math.min(80,p+1)-Math.max(0,p-1))*2.5),d=(l(p,c+1)-l(p,c-1))/((Math.min(80,c+1)-Math.max(0,c-1))*2.5),g=Math.hypot(h,1,d);o.set([-h/g,1/g,-d/g],(c*81+p)*3)}return r.forEach((c,p)=>o.set(o.slice(c*3,c*3+3),(6561+p)*3)),s.setAttribute("normal",new ot(o,3)),s.setIndex(Hr[0]),s.boundingSphere=new Yt(new j(100,n[1],100),165),s}function Gd(i,e){let a=new Float32Array(189663),r=new Float32Array(191*331*2),s=new Float32Array(191*331),o=[];for(let p=0;p<331;p++)for(let h=0;h<191;h++){let d=p*191+h;a[d*3]=491e3+h*20-492800,a[d*3+1]=i.zl[d]/100,a[d*3+2]=-(6766600-p*20-6763300),r[d*2]=h/190,r[d*2+1]=p/330,s[d]=i.hc[d]/8,h<190&&p<330&&o.push(d,d+191,d+1,d+1,d+191,d+191+1)}let l=new mt;l.setAttribute("position",new ot(a,3)),l.setAttribute("uv",new ot(r,2)),l.setAttribute("hc",new ot(s,1)),l.setIndex(o),l.computeVertexNormals();let c=new Ke(l,Pl(e,null));return c.frustumCulled=!1,c.receiveShadow=!0,c}var Ya=12792,p0=`varying vec4 vB,vC;varying vec2 vS,vE;
float bande(float s,float c,float l){return smoothstep(l,l*.55,abs(s-c));}`,m0=`
float s=vS.x,n=vS.y,eL=vB.x,eR=vB.y,ro=smoothstep(.25,.75,vB.z),nt=vB.w,fr=vC.x,co=vC.z,mi=(eL+eR)*.5,la=eL-eR,ed=min(eL-n,n-eR);float dist_=length(vViewPosition),pres=smoothstep(140.,25.,dist_),fin_=smoothstep(45.,9.,dist_);
vec2 p=vW.xz;float e1=det(p*.70,3.).g,e2=det(p.yx*.137+.3,3.).g,e3=det(p*2.3,3.).g;float gm=br3(p*.13),gg=br3(vec2(s*.031,n*.35));
// lots de mise en oeuvre : chaque tron\xE7on a sa teinte, demi-chauss\xE9es d\xE9cal\xE9es sur la d\xE9partementale
float lot=(s+31.*step(mi,n)*ro)/mix(173.,118.,ro),il=floor(lot),fl=fract(lot),t1=al(vec2(il,3.+step(mi,n)*ro));
vec3 c=mix(vec3(.054,.058,.066),vec3(.073,.076,.081),ro)*mix(.84,1.22,t1)*(.90+.20*gm)*(.92+.16*gg)*mix(.92,1.08,vC.w);
// granulats
float gn=mix(1.,e1*mix(1.,e2,.5),.55+.35*ro);gn=mix(gn,gn*mix(1.,e3,.55),fin_);c*=mix(1.,gn,pres);float cail=smoothstep(1.35,1.9,e3*mix(1.,e1,.5))*fin_;c+=cail*mix(vec3(.030,.029,.027),vec3(.075,.070,.062),ro);
float ru=mix(.90,.93,ro);
// passages de roues polis (d\xE9partementale)
float lc=la*.25,dv=abs(abs(n-mi)-lc),pas=exp(-pow((dv-.80)/.34,2.))*ro;c*=1.-.17*pas*(.6+.6*gg);ru-=.14*pas;c*=1.+.10*ro*exp(-pow(dv/.3,2.));
// gomme sur la trajectoire, plus dense aux freinages et \xE0 la remise des gaz
float st=br(vec2(n*9.,s*.035))*.6+br(vec2(n*23.,s*.09+4.))*.4;float dn=n-nt;float gom=(.30+.52*fr+.22*smoothstep(.004,.02,abs(co)))*(1.-.45*ro);
float voile=exp(-pow(dn/1.75,2.)),bg=exp(-pow((dn-.76)/.24,2.))+exp(-pow((dn+.76)/.24,2.));float gx=clamp(gom*(voile*.62+bg*.62)*(.45+1.05*st),0.,.86);c=mix(c,vec3(.0165,.0165,.0175)*(.8+.4*e1),gx*.80);ru=mix(ru,.60,gx*.8);
// traces de blocage
float tr_=0.;for(int k=0;k<3;k++){float fk=float(k),P=37.+fk*17.,cs=(s+fk*11.)/P,ic=floor(cs),h=al(vec2(ic,fk+11.)),L=.18+.5*al(vec2(ic,fk+5.));float x=fract(cs),dx=nt+(al(vec2(ic,fk+2.))-.5)*2.8+(x-.5)*(h-.5)*1.6;float w=smoothstep(0.,.08,x)*smoothstep(L,L*.6,x)*step(.45-.5*fr,h);tr_+=w*(trait(n-dx-.75,.10)+trait(n-dx+.75,.10));}
c*=1.-min(tr_,1.)*(.16+.42*fr)*(.6+.6*st);
// joints longitudinaux, joints de lots, fissures pont\xE9es
float jw=.012+.010*gg,jl=trait(n-mi-.05*sin(s*.11)-.03*sin(s*.53),jw);jl=max(jl,(1.-ro)*trait(abs(n-mi)-la*.27-.03*sin(s*.17),jw*.8)*.7);c*=1.-.45*jl*pres;
float jt=trait((min(fl,1.-fl))*mix(173.,118.,ro)-.02*sin(n*3.),.022);c*=1.-.5*jt;
float fis=0.;{float P=23.,ic=floor(s/P),h=al(vec2(ic,71.));float s0=(ic+.5+.3*(h-.5))*P;fis=trait(s-s0-.35*sin(n*1.7+h*30.)-.22*br(vec2(n*2.3,ic)),.022)*step(.70,h)*step(n*(h>.7?1.:-1.),mi+1.6);
float n0=mi+(al(vec2(floor(s/61.),9.))-.5)*la*.6;fis=max(fis,trait(n-n0-.22*br(vec2(s*.9,2.))-.05*sin(s*1.9),.018)*step(.62,al(vec2(floor(s/61.),4.)))*smoothstep(.0,.12,fract(s/61.))*smoothstep(.62,.45,fract(s/61.)));}
fis*=ro*pres;c=mix(c,vec3(.022,.022,.023),fis*.75);ru=mix(ru,.42,fis);
// raccords
{float P=mix(191.,57.,ro),ic=floor(s/P),h=al(vec2(ic,21.)),h2=al(vec2(ic,22.));float x=s-ic*P,x0=P*(.1+.3*h2),lg=mix(6.,3.+14.*h2,ro),cn=mi+(h2-.5)*la*.55,lw=la*(.14+.12*h);float ok=step(mix(.62,.52,ro),h);float a=min(min(x-x0,x0+lg-x),lw-abs(n-cn));float w=max(fwidth(n),fwidth(s))+.004;float in_=smoothstep(-w,w,a)*ok;c=mix(c,c*mix(.62,1.25,step(.8,h2)),in_*.50);c*=1.-.5*ok*trait(a,.03)*pres;}
// rives : poussi\xE8re, terre, herbe qui gagne
float bv=smoothstep(.35,.75,n>mi?vE.x:vE.y);float po=smoothstep(1.35,.05,ed+(.5-gm)*.9)*(.35+.65*e2*.8);c=mix(c,mix(vec3(.150,.128,.092),vec3(.135,.118,.080),ro),clamp(po,0.,1.)*mix(.34,.52,ro)*mix(.35,1.,bv));ru=mix(ru,.97,po*.6);
float hb=bv*smoothstep(.06,-.10,ed-(br3(vec2(s*.9,n*2.))-.30)*mix(.10,.42,ro));c=mix(c,vec3(.060,.064,.026)*(.6+.7*e1),hb*mix(.35,.9,ro));
// marquages
float us=.60+.40*smoothstep(.42,1.05,e1*(.55+.85*br3(p*.8)));us*=mix(1.,.86,ro);float cont=1.-ro;float ti=step(fract(s/6.5),.46);
float li=max(trait(n-eL+.13,.075),trait(n-eR-.13,.075))*mix(ti,1.,cont);li=max(li,trait(n-mi,.06)*ro*step(fract(s/13.),.25));
float gs=s-${Ya+8}.;if(gs>0.&&gs<232.){float r=floor(gs/8.),x=gs-r*8.,cx=mod(r,2.)<.5?eL-3.1:eR+3.1;li=max(li,trait(x-.6,.075)*step(abs(n-cx),1.25));li=max(li,step(x,2.1)*step(.6,x)*trait(abs(n-cx)-1.25,.065));}
{float a=s-${Ya}.;li=max(li,trait(a,.15));float dm=step(abs(a-1.35),.9)*step(.0,ed-.1);vec2 q=floor(vec2(a-.45,n+50.)/.45);float k=mod(q.x+q.y,2.);li=max(li,dm*k);c=mix(c,vec3(.018),dm*(1.-k)*.8);}
vec3 bl=vec3(.60,.595,.57)*mix(1.,e1,.28)*(1.-.45*gx);c=mix(c,bl,li*us*.94);ru=mix(ru,.62,li*us);
diffuseColor.rgb=c;vec2 rel=detn(p*.70,3.)*(mix(.55,.85,ro))*(1.-.6*li)*(1.-.45*gx)*pres+detn(p*2.3,3.)*.45*fin_*(1.-.5*li);rel+=vec2(br(p*.6)-.5,br(p.yx*.6+5.)-.5)*.030;`;function Hd(i){let e=i.N,t=i.axe,n=new Mt,a=[-1,.02,.1,.24,.38,.5,.62,.76,.9,.98,2],r=Kt(new Ct({roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}),{cle:"piste",sol:!0,detail:!0,vd:"attribute vec4 aB,aC;attribute vec2 aS,aE;varying vec4 vB,vC;varying vec2 vS,vE;",v:"vB=aB;vC=aC;vS=aS;vE=aE;",fd:p0,couleur:m0,normale:"normal=penche(normal,rel);",rugosite:"float roughnessFactor=ru;"}),s=new Float32Array(e),o=new Float32Array(e);for(let g=0;g<e;g++){let x=0;for(let f=-6;f<=22;f+=2)x=Math.max(x,i.car[(g+f+e)%e*9+6]*(1-Math.max(0,f)/40));s[g]=x;let w=0;for(let f=-90;f<=90;f+=15){let u=(g+f+e)%e*21;for(let S of[2,3,4])w+=Xa(i.mac[u+S*3+1])}o[g]=w/39}let l=e>>1,c=[];for(let g=0;g<=l;g++)c.push([0,1].map(x=>{let w=0;for(let f=-2;f<=2;f++)for(let u of[0,1])w+=i.herbe[((g+f+l)%l*40+x*20+u)*4+3]>0?.1:0;return w}));let p=[0,0],h=[0,0];for(let g=0;g<e;g++){let x=i.route[g]>1?1:0;p[x]+=o[g],h[x]++}for(let g=0;g<e;g+=100){let x=Math.min(100,e-g),w=[],f=[],u=[],S=[],_=[],b=[],M=[],y=(g+50)%e*6,m=t[y],v=t[y+1],P=t[y+2],E=a.length,C=2,I=[];for(let L=0;L<=x;L+=C)I.push(g+L);I[I.length-1]!==g+x&&I.push(g+x);for(let L of I){let U=L%e,k=U*6,F=i.gauche(U),O=t[k+4],z=t[k+5],H=i.alt(U-4),X=i.alt(U+4),V=(X-H)/8,J=i.route[U]>1?1:0;for(let ee of a){let re=ee===-1?z-.16:ee===2?O+.16:z+(O-z)*ee,ie=ee===-1||ee===2?-.03:0;w.push(t[k]+F.x*re-m,t[k+1]+t[k+3]*re-v+.012+ie,t[k+2]+F.z*re-P);let fe=Math.hypot(1,V,t[k+3]);f.push((-F.x*t[k+3]+F.z*V)/fe,1/fe,(-F.z*t[k+3]-F.x*V)/fe),u.push(O,z,i.route[U]/2,i.car[U*9]),S.push(s[U],i.car[U*9+5],i.car[U*9+7],Math.max(0,Math.min(1.5,o[U]/(p[J]/h[J])*.5))),_.push(L,re),b.push(...c[U>>1])}}for(let L=0;L<I.length-1;L++)for(let U=0;U<E-1;U++){let k=L*E+U;M.push(k,k+E,k+1,k+1,k+E,k+E+1)}let T=new mt,A=(L,U,k)=>T.setAttribute(L,new qe(U,k));A("position",w,3),A("normal",f,3),A("aB",u,4),A("aC",S,4),A("aS",_,2),A("aE",b,2),T.setIndex(M);let R=new Ke(T,r);R.position.set(m,v,P),R.receiveShadow=!0,R.renderOrder=1,R.userData.R=2600,n.add(R)}let d=Kt(new Ct({roughness:.7}),{cle:"vib",sol:!0,detail:!0,vd:"attribute vec2 aS;varying vec2 vS;",v:"vS=aS;",fd:"varying vec2 vS;",couleur:`vec2 p=vW.xz;float e1=det(p*.75,3.).g;float x=vS.x/2.,w=fwidth(x);float t=smoothstep(.5-w,.5+w,abs(fract(x*.5)-.5)*2.);float bl=clamp(1.-min(fract(x),1.-fract(x))/max(.010,w)*.9,0.,1.)*smoothstep(.35,.05,w);
vec3 c=mix(vec3(.034,.125,.33),vec3(.60,.595,.555),t);float us=smoothstep(.20,.95,e1*(.45+1.*br3(p*.9)));c=mix(vec3(.17,.165,.155)*e1,c,mix(.60,1.,us));c*=1.-.30*br(vec2(vS.x*.22,2.));float go=smoothstep(.95,.12,vS.y)*(.35+.65*br(vec2(vS.x*.13,8.)))*(.55+.45*br(vec2(vS.y*16.,vS.x*.2)));c=mix(c,vec3(.022),go*.66);c*=1.-.6*bl;c*=mix(1.,.35,smoothstep(1.24,1.36,vS.y));
float ph=vS.x*6.2831853/.25,fa=smoothstep(1.6,.4,fwidth(ph));float ne=cos(ph)*fa*smoothstep(.2,.35,vS.y)*smoothstep(1.22,1.05,vS.y);c*=1.+.10*sin(ph)*fa;diffuseColor.rgb=c;`,normale:"{vec3 dx=normalize(dFdx(vW)),dy=normalize(dFdy(vW));vec2 ds=vec2(dFdx(vS.x),dFdy(vS.x));vec3 t=dx*ds.x+dy*ds.y;float l=length(t);if(l>1e-6){t=t/l;normal=normalize(normal-(viewMatrix*vec4(t,0.)).xyz*ne*.34);}}",rugosite:"float roughnessFactor=mix(.74,.60,us);"});for(let g of[0,1]){let x=g?-1:1,w=0;for(;w<e;){if(!i.vib[w*2+g]){w++;continue}let f=w;for(;f<e&&i.vib[f*2+g];)f++;for(let u=w;u<f-1;u+=80){let S=Math.min(f-1,u+80),_=[],b=[],M=[],y=[[.14,-.01],[.17,.012],[.26,.03],[.5,.047],[.82,.066],[1.08,.074],[1.22,.066],[1.31,.02],[1.34,-.12]],m=(u+S>>1)*6,v=t[m],P=t[m+1],E=t[m+2],C=1;for(let R=u;R<=S;R+=C){let L=R%e*6,U=i.gauche(R%e),k=t[L+4+g],F=Math.min(1,(R-w)/3,(f-1-R)/3);for(let[O,z]of y){let H=k+x*O;_.push(t[L]+U.x*H-v,t[L+1]+t[L+3]*H-P+z*(z>0?F:1)+.008,t[L+2]+U.z*H-E),b.push(R,O)}}let I=y.length;for(let R=0;R<S-u;R++)for(let L=0;L<I-1;L++){let U=R*I+L;x<0?M.push(U,U+1,U+I,U+1,U+I+1,U+I):M.push(U,U+I,U+1,U+1,U+I,U+I+1)}let T=new mt;T.setAttribute("position",new qe(_,3)),T.setAttribute("aS",new qe(b,2)),T.setIndex(M),T.computeVertexNormals();let A=new Ke(T,d);A.position.set(v,P,E),A.receiveShadow=!0,A.userData.R=1100,n.add(A)}w=f}}return n}var Wd=()=>Kt(new Ct({vertexColors:!0,roughness:.75,side:pt}),{cle:"divers",vd:"attribute vec2 aS;attribute float aT;varying vec2 vS;varying float vT;",v:"vS=aS;vT=aT;",fd:"varying vec2 vS;varying float vT;",couleur:"float ta=br3(vW.xz*.7+vW.y*vec2(1.3,.4));float ru=.78,me=0.;if(vT<.5){diffuseColor.rgb*=.86+.22*ta;}else if(vT<1.5){ru=.42;me=.85;diffuseColor.rgb*=.80+.30*ta;}else if(vT<2.5){ru=.35;}else if(vT<3.5){float g=br3(vS*vec2(1.7,5.));diffuseColor.rgb*=.70+.38*ta*g+.18*g;diffuseColor.rgb*=1.-.35*smoothstep(.55,0.,vS.y)*br(vec2(vS.x*1.3,1.));ru=.92;}else{ru=.9;diffuseColor.rgb*=.8+.3*ta;}",rugosite:"float roughnessFactor=ru;",metal:"float metalnessFactor=me;"}),b0=i=>{let e=i(0,0,0),t=i(1,0,0),n=i(0,1,0),a=[t[0]-e[0],t[2]-e[2]],r=[n[0]-e[0],n[2]-e[2]];return a[0]*r[1]-a[1]*r[0]<0?1:-1};function jd(i){let e=new Mt,t=i.axe,n=i.N,a=i.rail,r=0,s=Kt(new Ct({color:new je(.5,.505,.5),roughness:.46,metalness:.8,side:pt}),{cle:"rail",vd:"attribute vec2 aS;varying vec2 vS;",v:"vS=aS;",fd:"varying vec2 vS;",couleur:"float b=br3(vec2(vS.x*.35,vS.y*2.));diffuseColor.rgb*=.66+.48*b;float jo=trait(fract(vS.x/4.+.02)*4.-.08,.012)*smoothstep(.06,.01,fwidth(vS.x));diffuseColor.rgb*=1.-.55*jo;float ro_=smoothstep(.66,.82,br3(vS*vec2(.9,3.)+9.))*.55;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.15,.075,.035),ro_*.55);diffuseColor.rgb*=mix(.62,1.,smoothstep(.0,.55,vS.y));",rugosite:"float roughnessFactor=mix(.40,.72,ro_+.25*b);",metal:"float metalnessFactor=mix(.82,.25,ro_);"}),o=Kt(new Ct({color:new je(.42,.43,.42),roughness:.5,metalness:.5,side:pt,transparent:ke,alphaToCoverage:!ke}),{cle:"grille",vd:"attribute vec2 aS;varying vec2 vS;",v:"vS=aS;",fd:"varying vec2 vS;",couleur:"vec2 d=vec2(vS.x+vS.y,vS.x-vS.y)/.085;vec2 f=abs(fract(d)-.5),w=fwidth(d);float l=max(smoothstep(.43-w.x,.45+w.x*.4,f.x),smoothstep(.43-w.y,.45+w.y*.4,f.y));float lo=smoothstep(.25,.9,max(w.x,w.y));float ca=max(trait(vS.y-2.42,.02),max(trait(vS.y-1.2,.008),trait(vS.y-.05,.02)));diffuseColor.a=max(mix(l,.20,lo),ca);if(diffuseColor.a<.04)discard;"}),l=[[0,0],[.014,.018],[.072,.055],[.08,.085],[.022,.132],[.016,.155],[.022,.178],[.08,.225],[.072,.255],[.014,.292],[0,.31]],c=[];for(let T of[.1,.44,.78])l.forEach(([A,R])=>c.push([A,T+R]));let p=[],h=[],d=[],g=[],x=new Zn;for(let[T,A,R]of i.M.rails){let L=[];for(let O=0;O<A;O++)L.push([a[(r+O)*3],a[(r+O)*3+1],a[(r+O)*3+2]]);r+=A;let U=L.map(O=>i.proche(O[0],O[2])),k=L.map((O,z)=>{let H=L[Math.max(0,z-1)],X=L[Math.min(A-1,z+1)],V=X[0]-H[0],J=X[2]-H[2],ee=Math.hypot(V,J)||1,re=R?1:-1;return[J/ee*re,-V/ee*re,V/ee,J/ee]});{let O=U[U.length>>1];if(O[0]>12780&&O[0]<13090&&O[2]<0&&O[1]<13.5)continue}let F=[0];for(let O=1;O<A;O++)F.push(F[O-1]+Math.hypot(L[O][0]-L[O-1][0],L[O][2]-L[O-1][2]));for(let O=0;O<A-1;O+=30){let z=Math.min(O+30,A-1),H=[],X=[],V=[],J=[],ee=[],re=[],ie=L[O+z>>1],fe=T?[[0,-.35],[.1,0],[.02,.16],[-.03,1.02],[-.21,1.02],[-.26,.16],[-.34,0],[-.44,-.35]]:c,_e=fe.length,me=!1;for(let Ce=O;Ce<=z;Ce++){let[Ge,De]=k[Ce],xe=L[Ce];for(let[St,Gt]of fe)H.push(xe[0]+Ge*St-ie[0],xe[1]+Gt-ie[1],xe[2]+De*St-ie[2]),X.push(F[Ce],Gt);let et=U[Ce],rn=i.route[et[0]]<2&&et[1]<45;if(!T&&(p.push([xe[0]-Ge*.1,xe[1],xe[2]-De*.1,Math.atan2(k[Ce][0],k[Ce][1])]),Ce<z)){let St=L[Ce+1];p.push([(xe[0]+St[0])/2-Ge*.1,(xe[1]+St[1])/2,(xe[2]+St[2])/2-De*.1,Math.atan2(k[Ce][0],k[Ce][1])])}let At=T?.11:1.15,yt=T?1.02:0;J.push(xe[0]-Ge*At-ie[0],xe[1]+yt-ie[1],xe[2]-De*At-ie[2],xe[0]-Ge*At-ie[0],xe[1]+yt+2.45-ie[1],xe[2]-De*At-ie[2]),ee.push(F[Ce],0,F[Ce],2.45),(rn||T)&&(me=!0,h.push([xe[0]-Ge*(At+.04),xe[1]+yt,xe[2]-De*(At+.04)])),g.push({p:xe,n:[Ge,De],k:et[0],d:et[1],ty:T,cote:et[2]})}for(let Ce=0;Ce<z-O;Ce++)for(let Ge=0;Ge<_e-1;Ge++){if(!T&&Ge%11===10)continue;let De=Ce*_e+Ge;V.push(De,De+_e,De+1,De+1,De+_e,De+_e+1)}if(T)for(let Ce of[0,z-O]){let Ge=Ce*_e;for(let De=1;De<_e-1;De++)V.push(Ge,Ge+De,Ge+De+1)}for(let Ce=0;Ce<z-O;Ce++){let Ge=Ce*2;re.push(Ge,Ge+2,Ge+1,Ge+1,Ge+2,Ge+3)}let Be=(Ce,Ge,De)=>{let xe=new mt;return xe.setAttribute("position",new qe(Ce,3)),xe.setAttribute("aS",new qe(Ge,2)),xe.setIndex(De),xe.computeVertexNormals(),xe},Ae=new Ke(Be(H,X,V),T?w():s);if(Ae.position.set(...ie),Ae.castShadow=Ae.receiveShadow=!0,Ae.userData.R=ke?320:620,Ae.userData.r=62,e.add(Ae),me){let Ce=new Ke(Be(J,ee,re),o);Ce.position.set(...ie),Ce.userData.R=ke?160:330,Ce.userData.r=62,Ce.renderOrder=3,e.add(Ce)}}for(let O=0;O<A-1;O++){let[z,H]=U[O];if(H>75||H<9.5)continue;let X=0;for(let fe=-60;fe<=10;fe+=10)X+=i.car[(z+fe+n)%n*9+7]/8;let V=X>0?-1:1;if(Math.abs(X)<.0055||Math.sign(U[O][2])!==V||i.car[(z-90+n)%n*9+2]<32)continue;let ee=L[O],re=L[O+1],ie=Math.hypot(re[0]-ee[0],re[2]-ee[2]);for(let fe=.32;fe<ie;fe+=.64){let _e=fe/ie;for(let me=0;me<4;me++)d.push([ee[0]+(re[0]-ee[0])*_e+k[O][0]*.52,ee[1]+(re[1]-ee[1])*_e+me*.225+.1,ee[2]+(re[2]-ee[2])*_e+k[O][1]*.52,Ot(fe*7.1+O,me)])}}}function w(){return w.m||(w.m=Kt(new Ct({roughness:.92,side:pt}),{cle:"beton",vd:"attribute vec2 aS;varying vec2 vS;",v:"vS=aS;",fd:"varying vec2 vS;",couleur:"float b=br3(vS*vec2(.8,2.)),c2=br(vec2(vS.x*3.,vS.y*.7));vec3 c=vec3(.40,.39,.36)*(.68+.42*b);c*=1.-.38*smoothstep(.4,.95,br3(vec2(vS.x*2.2,vS.y*.25)))*smoothstep(1.1,.2,vS.y);c*=1.-.5*trait(fract(vS.x/6.)*6.-.02,.014);c=mix(c,vec3(.05),.35*smoothstep(.35,.0,vS.y));diffuseColor.rgb=c;"}))}let f=(T,A,R,L,U,k=!0,F)=>{let O={};for(let H of T)(O[Math.round(H[0]/200)+","+Math.round(H[2]/200)]??=[]).push(H);let z=new st;for(let H of Object.values(O)){let X=new na(A,R,H.length),V=H[0],J=0;H.forEach((ee,re)=>{L(z,ee),z.elements[12]-=V[0],z.elements[13]-=V[1],z.elements[14]-=V[2],X.setMatrixAt(re,z),J=Math.max(J,Math.hypot(ee[0]-V[0],ee[2]-V[2])),F&&X.setColorAt(re,F(ee,re))}),X.position.set(V[0],V[1],V[2]),X.boundingSphere=new Yt(new j(0,1,0),J+3),X.castShadow=k,X.receiveShadow=!0,X.userData.R=U,X.userData.r=J,e.add(X)}};{let T=new Zn,A=(F,O,z)=>[F,z,O],R=[.4,.4,.39];T.boite(A,-.05,.05,-.06,-.045,-.35,1.12,R,1,"fbgd"),T.boite(A,-.05,.05,.045,.06,-.35,1.12,R,1,"fbgdt"),T.boite(A,-.006,.006,-.045,.045,-.35,1.12,R,1,"gd");for(let F of[.255,.595,.935])T.boite(A,-.075,.075,.06,.1,F-.05,F+.05,[.34,.34,.33],1,"fbgdt");T.boite(A,-.13,.13,-.13,.13,-.02,.012,[.3,.3,.29],1,"fbgdt");let L=T.geo(),U=Wd();f(p,L,U,(F,O)=>F.makeRotationY(O[3]).setPosition(O[0],O[1],O[2]),ke?120:260);let k=new ia(.03,.03,2.5,6,1);k.translate(0,1.25,0),f(h,k,El([.33,.335,.33],.5,.7,{cle:"potg"}),(F,O)=>F.makeTranslation(O[0],O[1],O[2]),ke?150:300)}if(d.length){let T=new wr(.225,.105,ke?5:7,ke?10:14);T.rotateX(Math.PI/2),T.scale(1,1.05,1),f(d,T,El(16777215,.88,0,{cle:"pneu",couleur:"diffuseColor.rgb*=.75+.45*br3(vW.xz*6.+vW.y*4.);"}),(A,R)=>A.makeRotationY(R[3]*6).setPosition(R[0],R[1],R[2]),ke?160:380,!0,(A,R)=>Math.floor((A[0]+A[2])/3.2)%2?new je(.4,.4,.385):new je(.03,.085,.21))}let u=new Map,S=Wd(),_=T=>(T=Math.floor((T%n+n)%n/250),u.has(T)||u.set(T,new Zn),u.get(T)),b=(T,A=0,R=0)=>{T=(T%n+n)%n;let L=T*6,U=i.gauche(T),k=[U.z,-U.x],F=Math.cos(R),O=Math.sin(R);return(z,H,X)=>{let V=z*F-H*O+A,J=z*O+H*F;return[t[L]+U.x*V+k[0]*J,t[L+1]+X,t[L+2]+U.z*V+k[1]*J]}},M=[.36,.37,.37],y=[.62,.615,.59],m=[.016,.016,.018],v={0:"abcdef",1:"bc",2:"abged",3:"abgcd",4:"fgbc",5:"afgcd",6:"afgedc",7:"abc",8:"abcdefg",9:"abcdfg"},P=(T,A,R,L,U,k,F,O,z=1)=>{let H=k*.52,X=k*.13,V=(J,ee,re,ie)=>{let fe=[J,ee].map(_e=>L+z*_e);T.quad(A(fe[0],O,U+re),A(fe[1],O,U+re),A(fe[1],O,U+ie),A(fe[0],O,U+ie),F,2),T.quad(A(fe[1],O,U+re),A(fe[0],O,U+re),A(fe[0],O,U+ie),A(fe[1],O,U+ie),F,2)};for(let J of v[R])({a:()=>V(0,H,k-X,k),b:()=>V(H-X,H,k/2,k),c:()=>V(H-X,H,0,k/2),d:()=>V(0,H,0,X),e:()=>V(0,X,0,k/2),f:()=>V(0,X,k/2,k),g:()=>V(0,H,k/2-X/2,k/2+X/2)})[J]()},E=(T,A,R,L,U,k,F,O,z=1)=>{let H=String(R),X=k*.68;[...H].forEach((V,J)=>P(T,A,V,L+z*(-(H.length*X-k*.16)/2+J*X),U,k,F,O,z))};for(let T of[13595,870,3185,5175,6745,8855,9285,10690,11480,12555])for(let A of[300,200,100]){let R=(T-A+n)%n,L=_(R),U=R*6;for(let k of[0,1]){let F=k?t[U+5]-2.5:t[U+4]+2.5,O=b(R,F);L.boite(O,-.62,.62,0,.05,.95,1.98,y,2),L.boite(O,-.62,.62,-.006,0,1.9,1.98,[.42,.02,.02],2,"f"),L.boite(O,-.62,.62,-.006,0,.95,1.03,[.42,.02,.02],2,"f"),E(L,O,A,0,1.2,.55,m,-.012,-1);for(let z of[-.45,.45])L.boite(O,z-.03,z+.03,.05,.11,-.3,1.9,M,1,"fbgd")}}for(let T=0;T<g.length-1;T++){let A=g[T],R=g[T+1];if(A.ty||R.ty||A.cote<0!=R.cote<0||A.d>32||i.route[A.k]>1||Math.hypot(R.p[0]-A.p[0],R.p[2]-A.p[2])>6||Math.hypot(R.p[0]-A.p[0],R.p[2]-A.p[2])<1||Ot(Math.floor(A.k/36),A.cote>0?3:7)<.42)continue;let L=Ot(Math.floor(A.k/36),A.cote>0?13:17),U=_(A.k),k=L<.3?[.022,.085,.24]:L<.5?[.6,.595,.57]:L<.7?[.4,.035,.028]:L<.85?[.03,.032,.036]:[.6,.4,.03],F=L<.3||L>=.5&&L<.85?y:m,O=Math.hypot(R.p[0]-A.p[0],R.p[2]-A.p[2]),z=[(R.p[0]-A.p[0])/O,(R.p[2]-A.p[2])/O],H=z[1]*A.n[0]-z[0]*A.n[1]>0?1:-1,X=(V,J,ee)=>{let re=H>0?V:O-V,ie=re/O;return[A.p[0]+z[0]*re-(A.n[0]*(1-ie)+R.n[0]*ie)*(1.02+J),A.p[1]*(1-ie)+R.p[1]*ie+ee,A.p[2]+z[1]*re-(A.n[1]*(1-ie)+R.n[1]*ie)*(1.02+J)]};U.boite(X,.03,O-.03,0,.05,1.22,2.18,k,0,"fbt"),E(U,X,T%2?911:24,O/2,1.42,.56,F,-.012,b0(X))}let C=-999;for(let T of g.filter(A=>!A.ty&&A.d<16).sort((A,R)=>A.k-R.k)){if(T.k-C<430)continue;C=T.k;let A=_(T.k),R=[-T.n[1],T.n[0]],L=(U,k,F)=>[T.p[0]+R[0]*U-T.n[0]*(k+1.9),T.p[1]+F,T.p[2]+R[1]*U-T.n[1]*(k+1.9)];A.boite(L,-1.5,1.5,0,2,-.6,.12,[.3,.295,.28],3),A.boite(L,-1.4,1.4,1,1.95,.12,2.45,[.5,.5,.47],0),A.boite(L,-1.4,1.4,.995,1,1.15,2,[.02,.03,.035],2,"f");for(let U of[-1.4,1.4])A.barre(L(U,.1,.12),L(U,.1,2.5),.06,M,1);A.boite(L,-1.65,1.65,-.15,2.1,2.45,2.56,[.55,.18,.03],0),A.boite(L,-1.4,1.4,.05,.09,1.02,1.08,M,1),A.boite(L,-1.4,1.4,.05,.09,.55,.6,M,1),A.boite(L,1.75,2.45,.3,.42,1.7,2.55,m,2),A.boite(L,2.06,2.14,.4,.48,-.4,1.7,M,1,"fbgd");for(let[U,k]of[[1.86,[.05,.45,.08]],[2.12,[.6,.42,.02]]])A.boite(L,U,U+.2,.29,.3,1.95,2.3,k,2,"f")}for(let T of[955,7694,8257,9133,9547,11013]){let A=_(T),R=T*6,L=t[R+4]+3.4,U=t[R+5]-3.2,k=b(T),F=6.3;for(let z of[L,U]){for(let H of[-.4,.4])A.barre(k(z,H,-.5),k(z,H,F+1),.12,M,1);for(let H=.3;H<F;H+=1)A.barre(k(z,-.4,H),k(z,.4,H+1),.05,M,1);A.boite(k,z-.45,z+.45,-.75,.75,-.5,.25,[.36,.35,.33],3)}for(let z of[F,F+1])for(let H of[-.4,.4])A.barre(k(U,H,z),k(L,H,z),.09,M,1);for(let z=U,H=0;z<L-.5;z+=1,H++){let X=Math.min(L,z+1);for(let V of[-.4,.4])A.barre(k(z,V,H%2?F:F+1),k(X,V,H%2?F+1:F),.045,M,1);A.barre(k(z,-.4,F+1),k(X,.4,F+1),.04,M,1)}let O=(L+U)/2;A.boite(k,O-3.1,O+3.1,-.62,-.5,F-.25,F+1.25,[.02,.055,.15],2),E(A,k,T%2?911:24,O,F+.08,.85,y,-.64,-1);for(let z of[L-1.2,U+1.2])A.boite(k,z-.28,z+.28,-.6,-.5,F-1.05,F-.15,m,2)}{let T=Ya+7,A=_(T),R=T*6,L=t[R+4]+3,U=t[R+5]-3.4,k=b(T),F=7.1,O=[.5,.505,.5];for(let H of[L,U]){for(let X of[-.45,.45])for(let V of[-.3,.3])A.barre(k(H+V,X,-.5),k(H+V,X,F+1.1),.1,O,1);for(let X=.2;X<F;X+=.9)A.barre(k(H-.3,-.45,X),k(H+.3,-.45,X+.9),.05,O,1),A.barre(k(H-.3,.45,X+.9),k(H+.3,.45,X),.05,O,1);A.boite(k,H-.6,H+.6,-.8,.8,-.5,.3,[.36,.35,.33],3)}for(let H of[F,F+1.1])for(let X of[-.45,.45])A.barre(k(U,X,H),k(L,X,H),.1,O,1);for(let H=U,X=0;H<L-.4;H+=1,X++){let V=Math.min(L,H+1);for(let J of[-.45,.45])A.barre(k(H,J,X%2?F:F+1.1),k(V,J,X%2?F+1.1:F),.05,O,1)}let z=(L+U)/2;A.boite(k,z-4.6,z+4.6,-.66,-.52,F-.1,F+1.3,[.02,.055,.15],2),E(A,k,24,z+3,F+.18,.86,y,-.68,-1),E(A,k,911,z-3,F+.18,.86,y,-.68,-1);for(let H=0;H<5;H++){let X=z-1.3+H*.65;A.boite(k,X-.27,X+.27,-.8,-.66,F-1,F-.12,m,2),A.boite(k,X-.18,X+.18,-.83,-.8,F-.52,F-.2,[.09,.012,.01],2,"f"),A.boite(k,X-.18,X+.18,-.83,-.8,F-.92,F-.6,[.03,.85,.12],2,"f")}for(let H of[U+1.4,L-1.4])A.boite(k,H-.14,H+.14,-.9,-.5,F-.45,F-.12,[.1,.1,.105],2)}for(let[T,A,R,L]of[[12620,13160,38,1],[880,1130,36,-1],[6650,6930,40,1],[9130,9330,38,1],[3420,3700,45,1]])for(let U=T;U<A;U+=R){let k=_(U),F=U*6,O=L>0?t[F+4]+(T===12620?12.5:6.5):t[F+5]-7,z=b(U,O);if(i.obst(...z(0,0,0)))continue;let H=11;k.barre(z(0,0,-.4),z(0,0,H*.55),.19,[.42,.43,.42],1),k.barre(z(0,0,H*.55),z(0,0,H),.13,[.42,.43,.42],1),k.barre(z(0,0,H),z(-L*2.1,0,H+.35),.08,[.42,.43,.42],1),k.boite(z,Math.min(-L*2.1,-L*2.9),Math.max(-L*2.1,-L*2.9),-.16,.16,H+.28,H+.42,[.25,.26,.26],1),k.boite(z,-.2,.2,-.2,.2,-.4,.35,[.36,.35,.33],3)}let I=(T,A,R,L,U)=>{let k=_(T),F=b(T,0,U),O=[.46,.46,.44];k.boite(F,-R/2,R/2,-L/2,L/2,A,A+.42,O,3);for(let z of[-L/2,L/2]){for(let H=-R/2;H<=R/2;H+=2.4)k.barre(F(H,z,A+.4),F(H,z,A+2.9),.09,M,1);for(let H of[1.35,2.9])k.barre(F(-R/2,z,A+H),F(R/2,z,A+H),.09,M,1);for(let H=-R/2,X=0;H<R/2-1;H+=2.4,X++)k.barre(F(H,z,A+(X%2?.45:2.85)),F(H+2.4,z,A+(X%2?2.85:.45)),.05,M,1);k.boite(F,-R/2,R/2,z-.03,z+.03,A+.42,A+1.3,[.03,.085,.21],2)}k.boite(F,-R/2,R/2,-L/2-.3,L/2+.3,A+2.95,A+3.07,[.5,.5,.48],0);for(let z of[-R/2+.8,R/2-.8])k.boite(F,z-.7,z+.7,-L*.35,L*.35,-1.2,A,O,3),k.boite(F,z+(z<0?-2.6:-.2),z+(z<0?.2:2.6),-L/2-1.6,-L/2,-1.2,A+.4,O,3);E(k,F,911,-R*.18,A+.52,.68,y,-L/2-.05,-1),E(k,F,24,R*.18,A+.52,.68,y,-L/2-.05,-1)};I(6436,6,34,3.2,0),I(12165,5.7,44,3.6,.05);for(let[T,A]of u){if(A.vide)continue;let R=new Ke(A.geo(),S),L=T*250+125,U=L%n*6;R.geometry.computeBoundingSphere(),R.castShadow=R.receiveShadow=!0;let k=R.geometry.boundingSphere;R.userData.R=1100,R.userData.r=k.radius,R.userData.c=k.center.clone(),e.add(R)}return e.userData={rep:b,nombre:E,bl:y,noir:m,acier:M},g0(i,e,b(215,0,.02),S,E),e}function g0(i,e,t,n,a){let r=[[10.95,-1.35],[10.9,-1],[10.9,1],[10.95,1.35],[11.5,1.72],[12.2,1.86],[12.9,1.86],[13.6,1.78],[14.05,1.55],[14.3,1.2],[14.36,.4],[14.36,-.4],[14.3,-1.2],[14.05,-1.55],[13.6,-1.78],[12.9,-1.86],[12.2,-1.86],[11.5,-1.72]],s=[],o=[],l=[],c=96,p=r.length;for(let _=0;_<=c;_++){let b=Math.PI*_/c,M=Math.cos(b),y=Math.sin(b);for(let m=0;m<=p;m++){let[v,P]=r[m%p];s.push(...t(M*v*1.12,P,y*v*.83-.35)),o.push(_/c*44,(m>=p,v),P)}}for(let _=0;_<c;_++)for(let b=0;b<p;b++){let M=_*(p+1)+b;l.push(M,M+1,M+p+1,M+1,M+p+2,M+p+1)}let h=new mt;h.setAttribute("position",new qe(s,3)),h.setAttribute("aP",new qe(o,3)),h.setIndex(l),h.computeVertexNormals();let d=new Ke(h,Kt(new Ct({roughness:.6,side:pt}),{cle:"arche",vd:"attribute vec3 aP;varying vec3 vP;",v:"vP=aP;",fd:"varying vec3 vP;",couleur:`float r=vP.y,w=fwidth(r)+.004,fl=step(.95,abs(vP.z));vec3 c=vec3(.020,.020,.022);float ja=smoothstep(12.05-w,12.05+w,r)*smoothstep(13.18+w,13.18-w,r)*fl;c=mix(c,vec3(.66,.40,.012),ja);float fi=max(trait(r-11.62,.035),trait(r-13.58,.035))*fl;c=mix(c,vec3(.6),fi*.8);
float bt=smoothstep(13.98,14.02,r);float a=vP.x;float sc=max(smoothstep(.36,.40,abs(fract(a*1.6+.25*sign(vP.z)*abs(vP.z))-.5)),smoothstep(.10,.06,abs(abs(vP.z)-.62)));c*=1.-.72*bt*sc;c*=.78+.4*br3(vec2(a*1.3,r*1.5+vP.z));diffuseColor.rgb=c;`}));d.castShadow=d.receiveShadow=!0,d.userData.R=1500,d.userData.r=20,h.computeBoundingSphere(),d.userData.c=h.boundingSphere.center.clone(),e.add(d);let g=new Zn,x=[.46,.46,.44],w=[.36,.37,.37],f=6.2,u=27.5;g.boite(t,-u/2,u/2,-1.3,1.3,f,f+.4,x,3);for(let _ of[-1.3,1.3]){g.boite(t,-u/2,u/2,_-.04,_+.04,f+.4,f+1.35,[.03,.085,.21],2);for(let b=-u/2+.5;b<u/2;b+=1.9)g.barre(t(b,_,f+.3),t(b,_,f+2.75),.08,w,1);g.barre(t(-u/2+.5,_,f+2.75),t(u/2-.5,_,f+2.75),.08,w,1)}a(g,t,911,-5.2,f+.5,.72,[.62,.615,.59],-1.36,-1),a(g,t,24,5.2,f+.5,.72,[.62,.615,.59],-1.36,-1);for(let _ of[-13.9,13.9])g.boite(t,_-1.9,_+1.9,-2.5,2.5,-2.2,.35,[.36,.35,.33],3);let S=new Ke(g.geo(),n);S.castShadow=S.receiveShadow=!0,S.geometry.computeBoundingSphere(),S.userData.R=1300,S.userData.r=16,S.userData.c=S.geometry.boundingSphere.center.clone(),e.add(S)}var Wr=()=>Wr.m||(Wr.m=Kt(new Ct({vertexColors:!0,roughness:.85,side:pt}),{cle:"bat",vd:"attribute vec2 aS;attribute float aT;varying vec2 vS;varying float vT;",v:"vS=aS;vT=aT;",fd:"varying vec2 vS;varying float vT;",couleur:`float ru=.85,me=0.;vec3 em=vec3(0.),pn=vec3(0.);vec2 s=vS,w=fwidth(vS);float g=br3(vW.xz*.55+vW.y*vec2(.9,.4)),fin=br3(s*7.);vec3 c=diffuseColor.rgb;
if(vT<.5){c*=.88+.2*g;ru=.6;}
else if(vT<1.5){c*=.80+.28*g;c*=.95+.10*fin;float cou=br(vec2(s.x*2.4,s.y*.18))*br(vec2(s.x*.7,3.));c*=1.-.34*smoothstep(.35,.75,cou)*smoothstep(.2,2.6,s.y);c*=mix(.62,1.,smoothstep(.0,.75,s.y+.35*g));c=mix(c,c*vec3(.80,.86,.66),.5*smoothstep(1.3,.1,s.y)*g);ru=.95;}
else if(vT<2.5){vec2 q=s/vec2(.22,.31);float r=floor(q.y);q.x+=.5*mod(r,2.);vec2 f=fract(q),i=vec2(floor(q.x),r);float v=smoothstep(.9,.3,max(w.x/.22,w.y/.31));float ha=al(i);c*=mix(1.,(.66+.62*ha)*(.62+.55*f.y)*(.72+.42*sin(f.x*3.14159)),v);c*=.72+.46*g;c=mix(c,vec3(.10,.095,.06),.45*smoothstep(.55,.8,g));pn.x=cos(f.x*3.14159)*.35*v;ru=.9;}
else if(vT<3.5){vec2 q=s/vec2(.20,.16);float r=floor(q.y);q.x+=.5*mod(r,2.);vec2 f=fract(q),i=vec2(floor(q.x),r);float v=smoothstep(.9,.3,max(w.x/.2,w.y/.16));c*=mix(1.,(.74+.5*al(i))*(.70+.4*f.y)*(1.-.35*smoothstep(.44,.5,abs(f.x-.5))),v);c*=.76+.4*g;c=mix(c,vec3(.12,.125,.075),.35*smoothstep(.58,.8,g));ru=.55+.2*g;}
else if(vT<4.5){float f=fract(s.x/.25),v=smoothstep(.055,.022,w.x);float k=smoothstep(.10,.18,f)-smoothstep(.42,.50,f);c*=mix(1.,.80+.24*k,v);pn.x=(step(f,.18)*step(.1,f)-step(.42,f)*step(f,.5))*1.1*v;c*=.86+.2*g;c*=1.-.22*smoothstep(1.2,.0,s.y)*g;c*=1.-.3*trait(fract(s.x/1.)-.5,.004);ru=.48;me=.15;}
else if(vT<5.5){vec2 q=floor(s/vec2(1.4,3.));float h=al(q);c*=.75+.5*h;me=.86;ru=.045+.05*h;pn.xy=(vec2(al(q+3.),al(q+7.))-.5)*.022;}
else if(vT<6.5){c*=.72+.40*g;float cou=br(vec2(s.x*1.7,s.y*.15));c*=1.-.32*smoothstep(.5,.85,cou);c*=1.-.30*trait(fract(s.y/2.8+.5)-.5,.006)*step(.25,1.);c*=.93+.13*fin;ru=.9;}
else if(vT<7.5){c*=.70+.5*g;float f=br3(vW.xz*3.);c*=.85+.3*f;c*=1.-.35*max(trait(fract(vW.x/6.)*6.,.05),trait(fract(vW.z/9.)*9.,.05));ru=.96;}
else if(vT<8.5){c*=.82+.28*g;me=.75;ru=.42;}
else if(vT<9.5){em=c*2.6;}
else if(vT<10.5){float f=fract(s.y/.55),v=smoothstep(.3,.08,w.y);c*=mix(1.,.72+.32*smoothstep(.0,.10,f)*smoothstep(1.,.93,f),v);c*=.84+.22*g;pn.y=(step(f,.07)-step(.94,f))*.7*v;ru=.5;me=.1;}
else{float f=fract(s.x/.52),v=smoothstep(.3,.10,w.x);float pl=smoothstep(.05,.09,f)*smoothstep(.95,.91,f);c=mix(vec3(.20,.20,.195),c,mix(.86,pl,v)*smoothstep(-.02,.06,s.y));c*=.75+.35*al(vec2(floor(s.x/.52),floor(vW.y*2.3)));ru=.55;}
diffuseColor.rgb=c;`,normale:"if(dot(pn,pn)>0.){vec3 dx=dFdx(vW),dy=dFdy(vW);vec2 a=vec2(dFdx(vS.x),dFdy(vS.x)),b=vec2(dFdx(vS.y),dFdy(vS.y));float de=a.x*b.y-a.y*b.x;vec3 tx=(dx*b.y-dy*b.x),ty=(dy*a.x-dx*a.y);if(abs(de)>1e-9){tx=normalize(tx*sign(de));ty=normalize(ty*sign(de));normal=normalize(normal+(viewMatrix*vec4(tx*pn.x+ty*pn.y,0.)).xyz);}}",rugosite:"float roughnessFactor=ru;",metal:"float metalnessFactor=me;",emis:"totalEmissiveRadiance+=em;"})),Qn=[.2,.225,.24],Jd=[[.5,.435,.33],[.55,.51,.43],[.46,.385,.28],[.52,.47,.38],[.47,.43,.37],[.57,.54,.48]],Yd=[[.27,.115,.06],[.24,.1,.055],[.3,.14,.08]],Kd=[[.06,.064,.074],[.05,.052,.06]],x0=[[.1,.17,.25],[.16,.22,.15],[.42,.41,.38],[.2,.07,.05],[.28,.18,.1],[.12,.24,.26]];function pa(i,e){let t=[i[1][0]-i[0][0],i[1][1]-i[0][1]],n=[i[2][0]-i[1][0],i[2][1]-i[1][1]],a=Math.hypot(...t),r=Math.hypot(...n),s=[0,1].map(d=>(i[0][d]+i[1][d]+i[2][d]+i[3][d])/4),o;if(e){let d=(t[0]*e[0]+t[1]*e[1])/a,g=(n[0]*e[0]+n[1]*e[1])/r;o=Math.abs(d)>Math.abs(g)?t.map(x=>-x/a*Math.sign(d)):n.map(x=>-x/r*Math.sign(g))}else o=a>r?n.map(d=>d/r):t.map(d=>d/a);let l=[o[1],-o[0]],c=d=>{let g=0;for(let x of i)g=Math.max(g,Math.abs((x[0]-s[0])*d[0]+(x[1]-s[1])*d[1]));return g*2},p=c(l),h=c(o);return{F:l,D:o,L:p,P:h,O:[s[0]-l[0]*p/2-o[0]*h/2,s[1]-l[1]*p/2-o[1]*h/2]}}var di=(i,e,t=0,n=0,a=0)=>(r,s,o)=>[i.O[0]+i.F[0]*(r+t)+i.D[0]*(s+n),e+o+a*(r+t),i.O[1]+i.F[1]*(r+t)+i.D[1]*(s+n)],fa=(i,e,t)=>[[i,e,t],[(n,a,r)=>i(e-a,n,r),t,e],[(n,a,r)=>i(e-n,t-a,r),e,t],[(n,a,r)=>i(a,t-n,r),t,e]];function v0(i,e){let t=i.map(h=>[(h[0]-e.O[0])*e.F[0]+(h[1]-e.O[1])*e.F[1],(h[0]-e.O[0])*e.D[0]+(h[1]-e.O[1])*e.D[1]]),n=h=>{let d=[...h].sort((x,w)=>x-w),g=[d[0]];for(let x of d)x-g[g.length-1]>1.1&&g.push(x);return g[g.length-1]=Math.max(g[g.length-1],d[d.length-1]),g},a=n(t.map(h=>h[0])),r=n(t.map(h=>h[1])),s=a.length-1,o=r.length-1;if(s<1||o<1)return[];let l=(h,d)=>{let g=!1;for(let x=0,w=t.length-1;x<t.length;w=x++){let f=t[x],u=t[w];f[1]>d!=u[1]>d&&h<(u[0]-f[0])*(d-f[1])/(u[1]-f[1])+f[0]&&(g=!g)}return g},c=[];for(let h=0;h<s;h++){c.push([]);for(let d=0;d<o;d++)c[h].push(l((a[h]+a[h+1])/2,(r[d]+r[d+1])/2))}let p=[];for(let h=0;h<6;h++){let d=null;for(let u=0;u<s;u++)for(let S=0;S<o;S++)for(let _=u;_<s;_++)for(let b=S;b<o;b++){let M=!0;for(let y=u;M&&y<=_;y++)for(let m=S;M&&m<=b;m++)M=c[y][m];if(M){let y=(a[_+1]-a[u])*(r[b+1]-r[S]);(!d||y>d[0])&&(d=[y,u,_,S,b])}}if(!d||d[0]<5)break;let[,g,x,w,f]=d;for(let u=g;u<=x;u++)for(let S=w;S<=f;S++)c[u][S]=!1;p.push([a[g],a[x+1],r[w],r[f+1]])}return p}function qd(i,e,t,n,a,r,s,o){let l=[.6,.59,.56];i.face(e,t-a/2,t+a/2,-.012,n,n+r,Qn,5);let c=.055;for(let[p,h,d,g]of[[t-a/2-c,t-a/2,n-c,n+r+c],[t+a/2,t+a/2+c,n-c,n+r+c],[t-.02,t+.02,n,n+r]])i.boite(e,p,h,-.05,0,d,g,l,0,"fgd");if(i.boite(e,t-a/2-c,t+a/2+c,-.05,0,n+r,n+r+c,l,0,"fh"),i.boite(e,t-a/2-.1,t+a/2+.1,-.13,0,n-.09,n-.01,[.46,.44,.39],6,"fgdt"),i.boite(e,t-a/2-.09,t+a/2+.09,-.03,0,n+r+c,n+r+c+.17,[.5,.47,.4],6,"fgd"),s)for(let p of[-1,1]){let h=t+p*(a/2+c),d=h+p*a*.52;i.boite(e,Math.min(h,d),Math.max(h,d),-.075,-.02,n-.02,n+r+.02,s,10,"fgdth")}}function Dl(i,e,t,n,a,r,s,o,l=.38,c=.28,p){let h=a+n/2*r,d=.14,g=(x,w,f)=>e(x,w,f);for(let x of[0,1]){let w=x?n+l:-l,f=n/2,u=a-l*r,S=Math.hypot(f+l,h-u),_=g(-c,w,u+d),b=g(t+c,w,u+d),M=g(t+c,f,h+d),y=g(-c,f,h+d);x?i.quad(_,b,M,y,s,o,-c,t+c,0,S):i.quad(b,_,y,M,s,o,t+c,-c,0,S);let m=g(-c,w,u),v=g(t+c,w,u),P=g(t+c,f,h),E=g(-c,f,h),C=[.36,.34,.3];x?i.quad(v,m,E,P,C,0):i.quad(m,v,P,E,C,0),x?i.quad(m,v,b,_,C,0):i.quad(v,m,_,b,C,0);for(let[I,T,A,R,L]of[[m,E,y,_,1],[v,P,M,b,0]])(x?!L:L)?i.quad(I,T,A,R,C,0):i.quad(T,I,R,A,C,0);i.boite(e,-c,t+c,x?n+l:-l-.11,x?n+l+.11:-l,u-.02,u+.1,[.3,.3,.29],8,"fbgdh")}if(i.boite(e,-c,t+c,n/2-.1,n/2+.1,h+d-.05,h+d+.06,s.map(x=>x*.85),0,"fbtgd"),p)for(let[x,w]of[[0,1],[t,0]]){let f=g(x,0,a),u=g(x,n,a),S=g(x,n/2,h);w?i.tri(f,u,S,p,1,[0,a],[n,a],[n/2,h]):i.tri(u,f,S,p,1,[n,a],[0,a],[n/2,h])}return h}function y0(i,e,t,n,a,r,s){let o=w=>Ot(r,w),l=Jd[Math.floor(o(1)*6)],c=o(2)<.5,p=c?Kd[o(3)>.5?1:0]:Yd[Math.floor(o(3)*3)],h=x0[Math.floor(o(4)*6)],d=(c?.95:.72)*(n>9?.78:1),g=fa(e,t,n);g.forEach(([w,f],u)=>{i.face(w,0,f,0,-1.4,a,l,1),i.boite(w,0,f,-.03,0,-1.4,.32,[.4,.37,.31],6,"ft");for(let b of[.12,f-.12])i.boite(w,b-.13,b+.13,-.025,0,.32,a,[.5,.46,.38],6,"fgd");let S=a>4.6?2:1,_=Math.max(0,Math.floor((f-1.2)/2.9));for(let b=0;b<S;b++)for(let M=0;M<_;M++){let y=(M+.5)*f/_,m=o(10+u*17+b*5+M);if(b===0&&u===0&&M===_>>1){i.boite(w,y-.52,y+.52,-.06,0,-.05,2.12,[.5,.47,.42],0,"fgdt"),i.face(w,y-.43,y+.43,-.065,0,2.05,h.map(P=>P*.8),10),i.boite(w,y-.8,y+.8,-.9,0,-1.2,0,[.36,.35,.32],6,"fgdt");continue}if(b===0&&u===1&&M===0&&f>5){i.boite(w,y-1.35,y+1.35,-.04,0,-.05,2.25,[.55,.54,.5],0,"fgdt"),i.face(w,y-1.25,y+1.25,-.045,0,2.15,[.52,.51,.48],10);continue}if(m<(u%2?.3:.14))continue;let v=m>.8&&b===0;qd(i,w,y,b*2.75+(v?.12:.95),v?1.7:1.05,v?2.05:1.25,h)}});let x=Dl(i,e,t,n,a,d,p,c?3:2,.4,.24,l);if(n>5.6)for(let w of[1,3]){let[f,u]=g[w];qd(i,f,u/2,a+.45,.85,1.05,o(12+w)>.35?h:null)}for(let w of o(7)>.4?[.55,t-.55]:[t*.3])i.boite(e,w-.28,w+.28,n/2-.45,n/2+.45,x-1,x+.95,o(8)>.5?[.34,.16,.1]:l,1,"fbgd"),i.boite(e,w-.34,w+.34,n/2-.51,n/2+.51,x+.95,x+1.05,[.42,.4,.36],6),i.boite(e,w-.13,w+.13,n/2-.13,n/2+.13,x+1.05,x+1.4,[.36,.15,.08],0,"fbgdt");if(n>6.5&&o(9)>.45)for(let w of[t*.3,t*.7]){let f=n*.2,u=a+f*d+.16,S=.55;i.quad(e(w+.4,f-S,u-S*d+.03),e(w-.4,f-S,u-S*d+.03),e(w-.4,f+S,u+S*d+.03),e(w+.4,f+S,u+S*d+.03),Qn,5)}}function Xd(i,e,t,n,a,r,s,o={}){let l=ra.area(e.map(h=>new We(h[0],h[1])))>0?e:[...e].reverse(),c=0;for(let h=0;h<l.length;h++){let d=l[h],g=l[(h+1)%l.length],x=Math.hypot(g[0]-d[0],g[1]-d[1]);if(x<.05)continue;i.quad([g[0],t,g[1]],[d[0],t,d[1]],[d[0],n,d[1]],[g[0],n,g[1]],a,r,c+x,c,t-o.y+0,n-o.y);let w=[(g[0]-d[0])/x,(g[1]-d[1])/x],f=(u,S,_)=>[d[0]+w[0]*u-w[1]*S,_+o.y,d[1]+w[1]*u+w[0]*S];o.mur&&o.mur(f,x,h),i.boite(f,-.04,x+.04,-.06,.24,n-o.y,n-o.y+.12,s,8,"fbthgd"),i.quad([d[0]+0,n-.6,d[1]],[g[0],n-.6,g[1]],[g[0],n,g[1]],[d[0],n,d[1]],a,r,0,x,0,.6),c+=x}let p=l.map(h=>new We(h[0],h[1]));for(let h of ra.triangulateShape(p,[])){let[d,g,x]=h.map(w=>[l[w][0],n-.55,l[w][1]]);i.tri(d,g,x,[.3,.295,.28],7,[0,0],[1,0],[0,1],[0,1,0]),i.tri(x,g,d,[.3,.295,.28],7,[0,0],[1,0],[0,1],[0,1,0])}}function Zd(i,e){let t=new Mt,n=new Map,a=i.batp,r=0,s={maison:0,annexe:0,hangar:0,commerce:0,pavillon:0,special:0,ote:0},o=(c,p)=>{let h=Math.floor(c/260)+","+Math.floor(p/260);return n.has(h)||n.set(h,new Zn),n.get(h)};i.M.bat.forEach((c,p)=>{let h=[];for(let F=0;F<c.n;F++)h.push([a[(r+F)*2],a[(r+F)*2+1]]);r+=c.n;let d=c.r.reduce((F,O)=>F+O[0],0)/4,g=c.r.reduce((F,O)=>F+O[1],0)/4,x=i.proche(d,g),w=x[0],f=w*6;if(e(c,h,x,o(d,g),p)){s.special++;return}if(h.some(F=>{let O=i.proche(F[0],F[1]),z=O[0]*6;return O[2]>i.axe[z+5]-1.2&&O[2]<i.axe[z+4]+1.2&&O[1]<14})){s.ote++;return}let u=Math.abs(ra.area(h.map(F=>new We(...F)))),S=h.map(F=>i.sol(F[0],F[1])),_=Math.min(...S),b=Math.max(...S),M=Math.min(c.z,b)>_-1?Math.max(_,Math.min(c.z,b)):_,y=o(d,g),m=p+1,v=F=>Ot(m*3.7,F),P=[i.axe[f]-d,i.axe[f+2]-g],E=(w>12250||w<950)&&i.route[w]<1&&x[1]<230;if(u<9)return;let C=pa(c.r);(C.F[0]*0+C.D[0])*P[0]+C.D[1]*P[1]>0&&(C={...C,O:[C.O[0]+C.F[0]*C.L+C.D[0]*C.P,C.O[1]+C.F[1]*C.L+C.D[1]*C.P],F:C.F.map(F=>-F),D:C.D.map(F=>-F)});let I=v0(h,C),T=_-M;if(u<34||c.h<2.7){s.annexe++;let F=Math.max(2.3,Math.min(c.h,3.4)),O=di(C,M),z=E?[.52,.53,.52]:Jd[Math.floor(v(1)*6)],H=v(2)>.6&&!E;fa(O,C.L,C.P).forEach(([X,V],J)=>{y.face(X,0,V,0,T-.6,F,H?[.2,.13,.075]:z,H||E?4:1),J===0&&V>1.6&&y.face(X,V/2-Math.min(1.1,V*.38),V/2+Math.min(1.1,V*.38),-.03,0,2.05,[.36,.37,.36],10)}),E?y.boite(O,-.12,C.L+.12,-.12,C.P+.12,F,F+.16,[.42,.42,.41],7):Dl(y,O,C.L,C.P,F,.42,v(3)>.5?Yd[0]:Kd[0],v(3)>.5?2:3,.2,.15,H?[.2,.13,.075]:z);return}if(E&&u<1500||u<420&&c.h<10&&x[1]<60&&E){s.pavillon++;let F=[[.62,.62,.6],[.34,.355,.37],[.55,.54,.5],[.6,.605,.6]][Math.floor(v(1)*4)],O=[[.02,.075,.2],[.36,.03,.025],[.09,.09,.1],[.02,.075,.2]][Math.floor(v(2)*4)],z=Math.max(3,c.h);Xd(y,h,M+T-.6,M+z,F,v(3)>.5?4:0,O,{y:M,mur:(H,X)=>{let V=Math.max(1,Math.floor(z/3.3));y.boite(H,0,X,-.03,0,z-.62,z-.12,O,0,"fht");for(let J=0;J<V;J++){let ee=Math.floor(X/3.1);for(let re=0;re<ee;re++){let ie=(re+.5)*X/ee,fe=v(20+re+J*9);if(fe<.18)continue;let _e=J===0&&fe>.72,me=J*3.2;y.face(H,ie-1.2,ie+1.2,-.02,me+(_e?.05:.9),me+2.45,Qn,5);for(let Be of[ie-1.25,ie,ie+1.2])y.boite(H,Be,Be+.05,-.07,0,me+(_e?.05:.9),me+2.5,[.13,.135,.14],8,"fgd");y.boite(H,ie-1.25,ie+1.25,-.07,0,me+2.45,me+2.52,[.13,.135,.14],8,"fht")}}}});return}if(u<430&&c.h<10.5){s.maison++;let F=Math.max(2.55,Math.min(c.h*.66,5.9));I.slice(0,4).forEach((O,z)=>{let[H,X,V,J]=O,ee=X-H,re=J-V,ie=di(C,M,H,V);if(re>ee){let _e=ee,me=re,Be=ie;ie=(Ae,Ce,Ge)=>Be(_e-Ce,Ae,Ge),ee=me,re=_e}let fe=Math.max(2.5,F-(z?.45*z:0));re<2.2||y0(y,(_e,me,Be)=>ie(_e,me,Be),ee,re,fe,m*5.3+(z?.001:0),z)});return}if(c.n<=6&&u<2600&&c.h<11&&v(4)>.35){s.hangar++;let F=di(C,M),O=Math.max(3.4,c.h*.8),z=[[.42,.44,.44],[.5,.49,.45],[.2,.25,.24],[.36,.38,.41],[.47,.42,.34]][Math.floor(v(1)*5)];fa(F,C.L,C.P).forEach(([X,V],J)=>{y.face(X,0,V,0,.7,O,z,4),y.boite(X,0,V,-.05,0,T-.6,.7,[.4,.39,.36],6,"ft");let ee=Math.floor(V/(J%2?7:9));for(let re=0;re<ee;re++){let ie=(re+.5)*V/ee,fe=v(30+J*7+re);fe>.35?(y.boite(X,ie-2-.12,ie+2+.12,-.08,0,0,Math.min(O-.5,4.1),[.17,.18,.19],8,"fgdt"),y.face(X,ie-2,ie+2,-.085,0,Math.min(O-.6,4),fe>.7?[.55,.55,.52]:[.16,.22,.3],10)):y.face(X,ie-1.6,ie+1.6,-.03,O-1.5,O-.6,Qn,5)}for(let re=.2;re<V;re+=V/Math.max(1,Math.round(V/6)))y.boite(X,re-.07,re+.07,-.09,0,.7,O,z.map(ie=>ie*.8),8,"fgd")}),Dl(y,F,C.L,C.P,O,.16,z.map(X=>X*.92),4,.35,.3);let H=C.P/2*.16;for(let[X,V]of[[0,1],[C.L,0]]){let J=F(X,0,O),ee=F(X,C.P,O),re=F(X,C.P/2,O+H);V?y.tri(J,ee,re,z,4,[0,0],[C.P,0],[C.P/2,H]):y.tri(ee,J,re,z,4,[C.P,0],[0,0],[C.P/2,H])}for(let X=C.L*.15;X<C.L*.9;X+=8)for(let V of[.25,.75]){let J=C.P*V,ee=O+Math.min(J,C.P-J)*.16+.17;y.boite(F,X-.6,X+.6,J-1,J+1,ee-.1,ee+.1,[.55,.57,.55],0,"fbgdt")}return}s.commerce++;let R=Math.max(4,c.h),L=[[.55,.555,.55],[.3,.32,.34],[.58,.55,.48],[.44,.46,.48],[.36,.3,.25]][Math.floor(v(1)*5)],U=[[.03,.1,.28],[.4,.05,.03],[.52,.34,.03],[.06,.2,.11],[.1,.1,.11]][Math.floor(v(2)*5)];Xd(y,h,M+T-.6,M+R,L,4,[.3,.31,.32],{y:M,mur:(F,O,z)=>{if(O<5)return;if(y.boite(F,0,O,-.04,0,T-.6,.8,[.38,.37,.35],6,"ft"),y.boite(F,0,O,-.05,0,R-1.15,R-.45,U,0,"fht"),v(40+z)>.45){let X=O*.12,V=Math.min(O*.88,X+34);y.face(F,X,V,-.03,.35,Math.min(3.4,R-1.6),Qn,5);for(let ee=X;ee<=V;ee+=2.2)y.boite(F,ee-.04,ee+.04,-.09,0,.35,Math.min(3.4,R-1.6),[.12,.125,.13],8,"fgd");y.boite(F,X-.3,V+.3,-1.6,0,Math.min(3.5,R-1.5),Math.min(3.72,R-1.3),[.4,.41,.41],8);let J=(X+V)/2;y.boite(F,J-3.2,J+3.2,-.22,-.05,R-1.5,R-.15,U.map(ee=>ee*.6),0,"fgdth")}else for(let X=5;X<O-3;X+=11)y.boite(F,X-1.75,X+1.75,-.08,0,0,3.9,[.17,.18,.19],8,"fgdt"),y.face(F,X-1.6,X+1.6,-.085,0,3.75,[.5,.5,.48],10)}});let k=di(C,M);for(let F=0;F<Math.min(7,1+u/500);F++){let O=C.L*(.15+.7*v(60+F)),z=C.P*(.2+.6*v(70+F)),H=[C.O[0]+C.F[0]*O+C.D[0]*z,C.O[1]+C.F[1]*O+C.D[1]*z];I.some(X=>O>X[0]+2&&O<X[1]-2&&z>X[2]+2&&z<X[3]-2)&&(y.boite(k,O-1.3,O+1.3,z-.9,z+.9,R-.6,R+.95,[.5,.51,.51],8,"fbgdt"),y.boite(k,O-1,O-.1,z-.6,z+.6,R+.95,R+1.02,[.06,.06,.065],0,"fbgdt"))}});let l=Wr();for(let c of n.values()){if(c.vide)continue;let p=new Ke(c.geo(),l);p.geometry.computeBoundingSphere();let h=p.geometry.boundingSphere;p.castShadow=p.receiveShadow=!0,p.userData={R:ke?600:2400,r:h.radius,c:h.center.clone()},t.add(p)}return t.userData.st=s,t}var an=[.62,.62,.6];var Ll=[.42,.41,.385],Vt=[.38,.39,.39],Bn=[.022,.075,.2],Qd=[[.03,.1,.3],[.52,.53,.52],[.38,.035,.03],[.03,.1,.3],[.06,.065,.075]],ec=class{constructor(e,t){this.K=e,this.o=t,this.gens=[],this.vues=[]}tasP(e){let t=new Zn;return this.vues.push(t),t}special=(e,t,n)=>{let a=this.K,r=n[0],s=e.nom,o=[a.axe[r*6]-(e.r[0][0]+e.r[2][0])/2,a.axe[r*6+2]-(e.r[0][1]+e.r[2][1])/2];return s==="Tribunes T34"?(this.stands(e,o),!0):e.t?(this.tribune(e,o),!0):s==="Module Sportif"?(this.module(e,o,5),!0):s==="Direction de course"?(this.tour(e,o),!0):e.p&&e.n===8&&e.h>17&&r>12780&&r<12815?!0:/^Pile/.test(s)||e.p&&e.n===4&&e.h>12&&!s?(this.pile(e,o),!0):s==="Welcome Center"||/^Centre M/.test(s)||/M24|Porsche center|Ant/.test(s)?(this.module(e,o,Math.max(2,Math.round(e.h/4)),t),!0):!1};sols(e,t,n=0){let a=this.K,r=[e.O[0]-e.D[0]*n,e.O[1]-e.D[1]*n],s=a.sol(...r),o=a.sol(r[0]+e.F[0]*t,r[1]+e.F[1]*t);return[s,(o-s)/t]}stands(e,t){let n=pa(e.r,t),a=this.tasP(),r=n.L,s=5.6,o=Math.floor(r/s),l=(r-o*s)/2,[c,p]=this.sols(n,r,3),h=di(n,c+.12,0,0,p),d=_=>Ot(_,34),g=[[.36,.03,.025],Bn,[.55,.36,.02],[.08,.085,.09],[.5,.5,.48],[.02,.16,.1],[.5,.16,.02],[.1,.17,.3]];a.boite(h,-.4,r+.4,-3.2,n.P,-1.8,.02,[.33,.33,.32],6,"fgdt"),a.face(h,0,r,n.P,-1,4.6,Ll,6);for(let _=0;_<o;_++){let b=l+_*s,M=b+s,y=(b+M)/2,m=g[Math.floor(d(_>>1)*8)],v=d(_+90)>.8,P=6.8;if(a.boite(h,b-.16,b+.16,-.06,.35,0,3.75,an,0,"fgd"),a.boite(h,b-.24,b+.24,-.1,-.05,0,1.2,m,0,"fgdt"),v)a.face(h,b+.16,M-.16,.18,0,3.6,[.52,.53,.53],10);else{a.quad(h(M,0,.03),h(b,0,.03),h(b,P,.03),h(M,P,.03),[.2,.21,.215],0),a.quad(h(b,0,3.6),h(M,0,3.6),h(M,P,3.6),h(b,P,3.6),[.3,.3,.3],0),a.face(h,b,M,P,0,3.6,[.5,.5,.49],0),a.face(h,b+.2,M-.2,P-.02,2.1,3.2,m,0),a.boite(h,b,b+.05,.3,P,0,3.6,[.46,.46,.45],0,"gd"),a.boite(h,M-.05,M,.3,P,0,3.6,[.46,.46,.45],0,"gd");for(let E of[1.3,3.3,5.3])a.boite(h,y-1.9,y+1.9,E-.09,E+.09,3.5,3.56,[1.5,1.45,1.3],9,"fbh");a.boite(h,b+.4,b+1.5,P-1,P-.25,0,1.15,m,0,"fgdt"),a.boite(h,b+1.7,b+3.3,P-.95,P-.25,0,.92,[.12,.125,.13],8,"fgdt");for(let E=0;E<3;E++)if(d(_*5+E)>.4)for(let C=0;C<3;C++)a.boite(h,M-.75-E*0,M-.15,1+E*.75,1.6+E*.75,.02+C*.33,.32+C*.33,[.02,.02,.021],0,"fgdt");if(a.boite(h,b+.18,b+.75,.5,1.3,0,1,d(_+7)>.5?m:[.36,.03,.025],0,"fgdbt"),d(_+40)>.45){let C=g[Math.floor(d(_+44)*8)];a.boite(h,y-.85,y+.85,2.6-1,2.6+3.2,.24,.72,C,0),a.boite(h,y-.62,y+.62,2.6+.6,2.6+2.2,.72,1.16,[.02,.022,.025],0);for(let I of[-.82,.6])for(let T of[-.45,2.05])a.boite(h,y+I,y+I+.22,2.6+T,2.6+T+.62,.02,.62,[.017,.017,.018],0)}}a.boite(h,b,M,-.28,.35,3.6,4.62,an,0,"fht"),a.boite(h,b+.25,M-.25,-.33,-.28,3.72,4.5,m,0,"fgdt"),this.o.nombre(a,h,1+_,y,3.84,.52,an,-.35,-1),v||(a.barre(h(b+.02,-.1,3.4),h(b+.02,-3,3.55),.07,Vt,8),a.barre(h(b+.02,-3,3.55),h(b+.02,-3,2.2),.05,[.05,.05,.05],0));for(let[E,C,I]of[[4.62,1.5,-1.55],[8.2,.35,-1.2]]){a.boite(h,b,M,I,2,E,E+.22,an,6,"fht"),a.face(h,b+.05,M-.05,C,E+.22,E+3.36,Qn,5);for(let T of[0,1.4,2.8,4.2])a.boite(h,b+T-.035,b+T+.035,C-.1,C,E+.22,E+3.36,[.16,.165,.17],8,"fgd");a.boite(h,b,M,C-.12,C,E+2.55,E+2.62,[.16,.165,.17],8,"fht");for(let T of[0,1.87,3.73])a.boite(h,b+T-.02,b+T+.02,I+.04,I+.09,E+.22,E+1.28,Vt,8,"fgd");if(a.boite(h,b,M,I+.03,I+.1,E+1.27,E+1.33,Vt,8,"fbht"),a.boite(h,b,M,I+.05,I+.07,E+.32,E+1.2,[.1,.125,.13],5,"fb"),_%3===0&&a.boite(h,b-.13,b+.13,I-.02,C+.3,E-0,E+3.58,an,0,"fgd"),E<5&&d(_+61)>.3)for(let T=0;T<5;T++)this.gens.push([...h(b+.5+T*1.05,-1.05-.4*d(_*7+T),E+.22),n.D,_*9+T,1])}}a.boite(h,0,r,-1.75,3,11.78,12.25,an,0,"fht"),a.boite(h,0,r,-1.8,-1.75,11.85,12.18,Bn,0,"f");let x=16,w=1.1,f=.82;this.gradins(a,h,n.D,l,r-l,w,12.45,x,f,.41,11.2,.62,5),a.boite(h,l,r-l,.95,1.02,12.3,13.4,[.1,.125,.13],5,"fb");for(let _=l;_<=r-l+.1;_+=11.2){let M=w+x*f+.4,y=[.55,.555,.55];a.barre(h(_,M,4.6),h(_,M,21.6),.42,y,8),a.barre(h(_,M,21.5),h(_,-3.4,22.9),.3,y,8),a.barre(h(_,M,17.6),h(_,3.2,22.1),.17,y,8),a.barre(h(_,M,21.5),h(_,M+3.2,20),.2,y,8),a.barre(h(_,M+3.2,20),h(_,M,12.5),.14,y,8)}let S=w+x*f+1.6;for(let _=-1;_<r+1;_+=5.6){let b=Math.min(r+1,_+5.6);a.quad(h(_,-3.6,23.3),h(b,-3.6,23.3),h(b,S,21.9),h(_,S,21.9),[.6,.61,.6],4,_,b,0,16),a.quad(h(b,-3.6,23.1),h(_,-3.6,23.1),h(_,S,21.7),h(b,S,21.7),[.44,.45,.45],0),a.barre(h(_,-3.4,22.95),h(_,S,21.55),.14,Vt,8)}a.boite(h,-1,r+1,-3.75,-3.55,22.85,23.55,an,0,"fbhtgd");for(let _=18;_<r-10;_+=44)this.o.nombre(a,h,911,_,22.94,.52,Bn,-3.78,-1),this.o.nombre(a,h,24,_+22,22.94,.52,Bn,-3.78,-1);for(let _ of[0,r])a.boite(h,_-.25,_+.25,.4,n.P,-.5,13,Ll,6);a.face(h,0,r,n.P+.1,4.6,19,[.44,.45,.46],4),this.murette(a,n,r,t)}murette(e,t,n){let a=this.K,r=a.axe,s=this.tasP(),o=a.N,l=0;for(let c=12800;c<13084;c+=4){let p=(x,w,f)=>{let u=x%o*6,S=a.gauche(x%o);return[r[u]+S.x*w,r[u+1]+r[u+3]*Math.max(w,r[u+5])+f,r[u+2]+S.z*w]},h=x=>r[x%o*6+5]-2.45,d=c+4,g=(x,w,f,u,S,_)=>{let b=(M,y,m)=>p(M,h(M)+y,m);s.quad(b(d,x,f),b(c,x,f),b(c,x,u),b(d,x,u),S,_,l+4,l,f,u),s.quad(b(c,w,f),b(d,w,f),b(d,w,u),b(c,w,u),S,_,l,l+4,f,u),s.quad(b(c,x,u),b(c,w,u),b(d,w,u),b(d,x,u),S,_,0,1,0,1)};g(0,-.24,-.5,1.08,[.5,.49,.465],6),g(.008,-0,.62,.95,Bn,0),g(-3.2,-3.4,-.5,.95,[.5,.49,.465],6),s.quad(p(c,h(c)-.24,.12),p(d,h(d)-.24,.12),p(d,h(d)-3.2,.12),p(c,h(c)-3.2,.12),[.24,.24,.235],6),s.barre(p(c,h(c)-.12,1.08),p(c,h(c)-.12,2.75),.06,Vt,8);for(let x of[1.7,2.72])s.barre(p(c,h(c)-.12,x),p(d,h(d)-.12,x),.045,Vt,8);if((c-12800)/4%3===0&&c>12830&&c<13070){let x=Ot(c,5),w=[Bn,[.36,.03,.025],[.08,.085,.09],[.5,.5,.48],[.55,.36,.02]][Math.floor(x*5)],f=[-1.2,-3],u=(S,_,b)=>p(c,h(c)-1.2-_,b).map((M,y)=>M+(p(d,h(d)-1.2-_,b)[y]-M)*S/4);s.boite(u,.4,3.6,-.1,1.7,2.15,2.32,w,0);for(let S of[.5,3.5])for(let _ of[0,1.6])s.barre(u(S,_,.1),u(S,_,2.2),.06,Vt,8);s.boite(u,.7,3.3,.15,.6,.1,1.02,[.12,.125,.13],0);for(let S=0;S<3;S++)s.boite(u,.85+S*.82,1.52+S*.82,.2,.25,1.1,1.55,[.02,.05,.1],5);for(let S of[1.2,2.6])this.gens.push([...u(S,1.15,.45),[-t.D[0],-t.D[1]],c+S,1])}l+=4}}gradins(e,t,n,a,r,s,o,l,c,p,h,d,g=5){for(let f=0;f<l;f++){let u=s+f*c,S=o+f*p;e.quad(t(r,u,S-p),t(a,u,S-p),t(a,u,S),t(r,u,S),[.36,.36,.35],6,r,a,0,p),e.quad(t(r,u,S),t(a,u,S),t(a,u+c,S),t(r,u+c,S),[.33,.33,.32],6,r,a,0,c);for(let _=a;_<r-.5;_+=h){let b=_+.62,M=Math.min(r,_+h)-.62,y=Qd[(Math.floor((_-a)/h)+(f>l*.6?1:0))%g];if(!(M-b<1)){e.quad(t(M,u+c*.62,S+.36),t(b,u+c*.62,S+.36),t(b,u+c*.72,S+.8),t(M,u+c*.72,S+.8),y,11,M,b,0,.44),e.quad(t(M,u+c*.22,S+.38),t(b,u+c*.22,S+.38),t(b,u+c*.62,S+.36),t(M,u+c*.62,S+.36),y,11,M,b,0,.4);for(let m=b+.26,v=0;m<M;m+=.52,v++)Ot(m*3.1+f*17.7,_*1.3+u)<d*(.65+.6*Ot(Math.floor(m/3),f>>1))&&this.gens.push([...t(m,u+c*.4,S+.36),n,m*7.7+f*3.1,0])}}}for(let f=a;f<=r;f+=h)for(let u=0;u<l*2;u++){let S=s+u*c/2,_=o+u*p/2;e.quad(t(f+.5,S,_),t(f-.5,S,_),t(f-.5,S+c/2,_),t(f+.5,S+c/2,_),[.5,.49,.46],6),e.quad(t(f+.5,S,_-p/2),t(f-.5,S,_-p/2),t(f-.5,S,_),t(f+.5,S,_),[.42,.41,.38],6)}let x=s+l*c,w=o+l*p;e.boite(t,a,r,x,x+.06,w-.4,w+1.15,[.3,.31,.32],4)}tribune(e,t){let n=this.K,a=pa(e.r,t),r=this.tasP(),{L:s,P:o}=a,[l,c]=this.sols(a,s,0),p=n.sol(a.O[0]+a.D[0]*o,a.O[1]+a.D[1]*o),h=di(a,l,0,0,c),d=Math.max(3,e.h),g=Math.round(e.s),x=m=>Ot(g,m);if(d>16){this.niveaux(r,h,s,o,0,3,3.2),this.gradins(r,h,a.D,.5,s-.5,1.2,10.6,14,.86,.44,8.6,.62);for(let m=.5;m<=s;m+=(s-1)/7)r.barre(h(m,o-3,-1),h(m,o-3,d-.6),.4,Vt,8),r.barre(h(m,o-3,d-.6),h(m,-1.5,d+1.2),.26,Vt,8),r.barre(h(m,o-3,d-5),h(m,4,d+.5),.15,Vt,8);r.boite((m,v,P)=>h(m,v,P+(o-3-v)/(o-3)*1.6),-.5,s+.5,-2,o-1.5,d-.4,d-.1,an,4),r.boite(h,-.5,s+.5,-2.12,-2,d+.7,d+1.7,Bn,0);for(let m of[s*.3,s*.7])this.o.nombre(r,h,m<s/2?911:24,m,d+.88,.66,an,-2.15,-1);return}let w=d>7.5,f=w?1.9:1,u=Math.max(4,Math.floor((o-2.2)/.84)),S=Math.min(.46,(w?d*.62-f:d-f-.6)/u),_=1.1+u*.84,b=f+u*S;this.gradins(r,h,a.D,0,s,1.1,f,u,.84,S,9.6,.58),r.boite(h,0,s,.95,1.05,-1.2,f+.15,[.4,.4,.385],6,"fbt"),r.boite(h,0,s,.9,.95,f-1.15,f-.15,Qd[Math.floor(x(1)*2)*3],0,"fht");for(let m=0;m<=s;m+=2.4)r.boite(h,m-.025,m+.025,.96,1,f+.15,f+1.15,Vt,8,"fgd");r.boite(h,0,s,.95,1.02,f+1.12,f+1.18,Vt,8);for(let m of[0,s]){for(let v=0;v<u;v+=2){let P=1.1+v*.84;r.barre(h(m,P,f+v*S),h(m,P,f+v*S+1.1),.05,Vt,8)}r.barre(h(m,1.1,f+1.1),h(m,_,b+1.1),.06,Vt,8),r.barre(h(m,1.1,f+.55),h(m,_,b+.55),.04,Vt,8)}let M=p-l-1.2,y=Math.max(2,Math.round(s/6.4));for(let m=0;m<=y;m++){let v=m*s/y;for(let[P,E]of[[_,b],[1.1+u*.84*.5,f+u*S*.5]])r.barre(h(v,P,M),h(v,P,E-.1),.22,[.5,.51,.5],8);r.barre(h(v,1.1,f-.3),h(v,_,b-.2),.24,[.5,.51,.5],8),r.barre(h(v,1.1+u*.42,M+.8),h(v,_,b-.3),.1,Vt,8),m<y&&(r.barre(h(v,_,M+.5),h(v+s/y,_,b-.3),.07,Vt,8),r.barre(h(v+s/y,_,M+.5),h(v,_,b-.3),.07,Vt,8)),w&&(r.barre(h(v,_,b),h(v,_+.2,d-.5),.26,[.55,.555,.55],8),r.barre(h(v,_+.2,d-.5),h(v,-1.2,d+.9),.2,[.55,.555,.55],8),r.barre(h(v,_,d-3),h(v,_*.45,d+.15),.11,[.55,.555,.55],8),r.barre(h(v,_+.2,d-.5),h(v,_+2,d-1.6),.14,[.55,.555,.55],8),r.barre(h(v,_+2,d-1.6),h(v,_,b+.5),.09,[.55,.555,.55],8))}if(w){let m=(v,P,E)=>h(v,P,E+d-.4+(_-P)/(_+1.4)*1.4);r.boite(m,-.6,s+.6,-1.4,_+.8,0,.1,an,4,"th"),r.boite(m,-.6,s+.6,-1.5,-1.4,-.28,.42,x(3)>.5?Bn:an,0),r.boite(m,-.6,s+.6,_+.8,_+.9,-.12,.2,Vt,8);for(let v=0;v<s;v+=2.2)r.barre(m(v,-1.3,-.06),m(v,_+.6,-.06),.08,Vt,8);if(s>25)for(let v=s*.25;v<s;v+=s*.5)this.o.nombre(r,(P,E,C)=>m(P,E,C-0),v<s/2?911:24,v,-.18,.5,x(3)>.5?an:Bn,-1.54,-1)}r.boite(h,0,s,_+.1,_+.16,b-2.6,b+(w?2.4:1.15),[.44,.45,.46],4)}niveaux(e,t,n,a,r,s,o){fa(t,n,a).forEach(([l,c])=>{e.face(l,0,c,.02,r-1.5,r+.25,Ll,6);for(let p=0;p<s;p++){let h=r+p*o;e.face(l,.1,c-.1,.05,h+.25,h+o-.35,Qn,5),e.boite(l,-.15,c+.15,-.3,.1,h+o-.35,h+o+.05,an,0,"fhtgd");for(let d=.1;d<c;d+=1.5)e.boite(l,d-.03,d+.03,-.05,.05,h+.2,h+o-.35,[.17,.175,.18],8,"fgd")}})}module(e,t,n,a){let r=pa(e.r,t),s=this.tasP(),{L:o,P:l}=r,[c]=this.sols(r,o,0),p=(e.h-1)/n,h=Math.min(c,this.K.sol(r.O[0]+r.F[0]*o,r.O[1]+r.F[1]*o)),d=di(r,Math.max(c,e.z)),g=o;this.niveaux(s,d,g,l,0,n,p),s.boite(d,-.2,o+.2,-.35,l+.2,e.h-1,e.h,an,0,"fbgdt"),s.boite(d,o*.2,o*.75,l*.3,l*.75,e.h,e.h+1.8,[.36,.37,.38],4);for(let x=0;x<=o;x+=o/Math.round(o/7.5))s.boite(d,x-.16,x+.16,-.75,0,-.5,e.h-.4,an,0,"fgdt");s.boite(d,o*.36,o*.64,-2.6,0,3.1,3.45,Bn,0);for(let x of[o*.38,o*.62])s.barre(d(x,-2.3,-.6),d(x,-2.3,3.2),.16,Vt,8);this.o.nombre(s,d,911,o*.5,e.h-.85,.72,Bn,-.38,-1)}tour(e,t){let n=pa(e.r,t),a=this.tasP(),{L:r,P:s}=n,[o]=this.sols(n,r,0),l=di(n,o),c=e.h;fa(l,r,s).forEach(([g,x],w)=>{a.face(g,0,x,0,-1.5,c-5,[.5,.505,.5],6);for(let f=0;f<4;f++){let u=1+f*3.6;a.face(g,1.6,x-1.6,-.03,u,u+1.7,Qn,5),a.boite(g,1.5,x-1.5,-.35,0,u+1.75,u+1.9,[.2,.205,.21],8),a.boite(g,1.5,x-1.5,-.08,0,u-.1,u,[.2,.205,.21],8);for(let S=1.6;S<x-1.5;S+=1.55)a.boite(g,S-.03,S+.03,-.09,0,u,u+1.7,[.16,.165,.17],8,"fgd")}});let p=(g,x,w)=>l(g,x,w);a.boite(p,-1.4,r+1.4,-1.8,s*.72,c-5,c-4.4,an,0);let h=[[-1.3,-1.7],[r+1.3,-1.7],[r+1.3,s*.7],[-1.3,s*.7]],d=[[-1.9,-2.4],[r+1.9,-2.4],[r+1.9,s*.7],[-1.9,s*.7]];for(let g=0;g<4;g++){let x=(g+1)%4;a.quad(p(h[x][0],h[x][1],c-4.4),p(h[g][0],h[g][1],c-4.4),p(d[g][0],d[g][1],c-1.5),p(d[x][0],d[x][1],c-1.5),Qn,5,0,20,0,3);let w=8;for(let f=0;f<=w;f++){let u=(b,M)=>[b[0]+(M[0]-b[0])*f/w,b[1]+(M[1]-b[1])*f/w],S=u(h[g],h[x]),_=u(d[g],d[x]);a.barre(p(S[0],S[1],c-4.4),p(_[0],_[1],c-1.5),.1,[.16,.165,.17],8)}}a.boite(p,-2.6,r+2.6,-3.1,s*.75,c-1.5,c-1.05,an,0),a.boite(p,r*.3,r*.7,s*.15,s*.5,c-1.05,c+.8,[.36,.37,.38],4);for(let[g,x]of[[r*.35,6],[r*.5,8.5],[r*.62,5]])a.barre(p(g,s*.3,c+.7),p(g,s*.3,c+x),.1,Vt,8);this.o.nombre(a,l,24,r*.5,c-7.6,1.7,Bn,-.06,-1)}pile(e,t){let n=pa(e.r,t),a=this.tasP(),{L:r,P:s}=n,[o]=this.sols(n,r,0),l=di(n,o);fa(l,r,s).forEach(([c,p],h)=>{if(a.face(c,0,p,0,-1.5,e.h,h%2?[.5,.51,.51]:[.4,.415,.43],h%2?6:4),p>6)for(let d=.4;d<e.h-3;d+=3.4)for(let g=1.4;g<p-2;g+=3.4)a.face(c,g,g+2.2,-.03,d+.6,d+2.3,Qn,5),a.boite(c,g-.06,g+2.26,-.09,0,d+2.3,d+2.4,[.17,.175,.18],8);a.boite(c,-.1,p+.1,-.12,.2,e.h-.2,e.h+.25,an,0)}),a.quad(l(0,0,e.h),l(r,0,e.h),l(r,s,e.h),l(0,s,e.h),[.3,.295,.28],7)}objets(){let e=new Mt,t=Wr();for(let r of this.vues){if(r.vide)continue;let s=new Ke(r.geo(),t);s.geometry.computeBoundingSphere();let o=s.geometry.boundingSphere;s.castShadow=s.receiveShadow=!0,s.userData={R:ke?700:2600,r:o.radius,c:o.center.clone()},e.add(s)}let n=new Map;for(let r of this.gens){if(ke&&Ot(r[4],9)<.5)continue;let s=Math.floor(r[0]/90)+","+Math.floor(r[2]/90);(n.get(s)||n.set(s,[]).get(s)).push(r)}let a=new Ft({side:pt,alphaToCoverage:!ke,uniforms:cn,vertexShader:"attribute vec4 aP;attribute vec4 aD;uniform float uT;varying vec2 q;varying vec4 vD;varying vec3 vW;void main(){vec3 o=(modelMatrix*vec4(aP.xyz,1.)).xyz;vec3 v=cameraPosition-o;v.y=0.;v=normalize(v);vec3 f=normalize(vec3(aD.x,0.,aD.y));v=normalize(mix(f,v,.55));vec3 r=vec3(v.z,0.,-v.x);float h=aD.z>.5?1.62:.98;h*=.94+.12*aP.w;float sa=step(.90,fract(aP.w*13.7))*max(0.,sin(uT*3.+aP.w*40.))*.12;vec3 w=o+r*position.x*.74+vec3(0.,position.y*h+sa,0.);q=vec2(position.x,position.y);vD=vec4(aP.w,aD.z,max(dot(f,uSol_()),0.),1.);vW=w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}".replace("void main",`uniform vec3 uSol;vec3 uSol_(){return uSol;}
void main`),fragmentShader:Gi+Al+`uniform vec3 cSol,cCiel;varying vec2 q;varying vec4 vD;varying vec3 vW;float h(float a){return fract(sin(vD.x*917.3+a*57.1)*4375.85);}
void main(){float deb=vD.y;vec2 p=vec2(q.x*.74,q.y*(deb>.5?1.62:.98)-(deb>.5?.64:.0));float te=length((p-vec2(.03*(h(1.)-.5),.84))*vec2(1.,.82))-.098;float co=max(abs(p.x)-mix(.20,.235,smoothstep(.6,.35,p.y)),max(p.y-.70+abs(p.x)*.32,-(p.y-.10)));float ja=deb>.5?max(abs(p.x)-.16+.05*step(abs(p.x),.02),max(p.y-.12,-p.y-.64)):max(abs(p.x)-.21,max(p.y-.16,-p.y));float br_=h(2.)>.86?max(abs(abs(p.x)-.25)-.05,max(p.y-1.02,.5-p.y)):1.;
float d=min(min(te,co),min(ja,br_)),w=fwidth(d);float a=clamp(.5-d/max(w,1e-4),0.,1.);if(a<.3)discard;float t=h(3.);vec3 ma=t<.24?vec3(.62,.61,.58):t<.40?vec3(.035,.04,.05):t<.52?vec3(.42,.035,.03):t<.66?vec3(.035,.10,.28):t<.74?vec3(.58,.40,.03):t<.82?vec3(.10,.20,.09):t<.92?vec3(.26,.27,.28):vec3(.46,.33,.24);vec3 pe=mix(vec3(.46,.28,.19),vec3(.16,.085,.05),step(.78,h(4.)));vec3 c=ma*(.82+.3*smoothstep(-.2,.2,p.x));if(ja<=co&&ja<=te)c=mix(vec3(.03,.045,.09),vec3(.18,.15,.11),step(.6,h(5.)));if(te<min(co,ja)){c=pe;if(p.y>.865||h(6.)>.6&&p.y>.80)c=h(7.)>.55?ma.gbr*.8:vec3(.05,.035,.022);}if(br_<min(co,te))c=pe;
c*=mix(.62,1.,smoothstep(.0,.55,p.y));c=mix(vec3(dot(c,vec3(.33))),c,.72)*.78;vec3 L=cCiel*.80+cSol*vD.z*.55;gl_FragColor=vec4(brume(c*L/3.14159*1.25,vW),a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let r of n.values()){let s=r[0],o=r.length,l=new Float32Array(o*4),c=new Float32Array(o*4),p=0;r.forEach((g,x)=>{l.set([g[0]-s[0],g[1]-s[1],g[2]-s[2],Ot(g[4],g[0]*.13)],x*4),c.set([-g[3][0],-g[3][1],g[5],0],x*4),p=Math.max(p,Math.hypot(g[0]-s[0],g[1]-s[1],g[2]-s[2]))});let h=new vi;h.setAttribute("position",new qe([-.5,0,0,.5,0,0,-.5,1.06,0,.5,1.06,0],3)),h.setIndex([0,1,2,2,1,3]),h.setAttribute("aP",new yn(l,4)),h.setAttribute("aD",new yn(c,4)),h.instanceCount=o,h.boundingSphere=new Yt(new j,p+2);let d=new Ke(h,a);d.position.set(s[0],s[1],s[2]),d.userData={R:ke?200:520,r:p},d.renderOrder=2,e.add(d)}return e}};var tc=8,Ka=10,$d=[.5,.5,.46,.74,.86,.56,.78,.32,2,2.5],eu=`uniform vec3 cSol,cCiel;vec3 eclaire(vec3 al,vec3 N,vec3 V,float ha,float couv,float ecl,float feu){float nl=dot(N,uSol);float d=clamp(nl*.72+.28,0.,1.);d*=d*1.12;float tr=pow(max(dot(-V,uSol),0.),2.5)*.62*step(.5,feu);float prof=max(mix(1.,smoothstep(.02,.80,ha),couv*.92),max(ecl*.75,.15));vec3 so=vec3(.085,.074,.038);
vec3 L=cSol*(d+tr*vec3(1.05,1.05,.45))*prof+mix(so,cCiel,N.y*.5+.5)*3.5*mix(.30,1.,prof)*mix(.60,1.,ha);return al*L/3.14159;}`;function _0(i){let e=[],t=[],n=[],a=[],r=[],s=(()=>{let w=i*7919+97;for(let f=0;f<9;f++)w=w*16807%2147483647;return()=>(w=w*16807%2147483647)/2147483647})(),o=(w,f,u)=>new j(w,f,u),l=()=>{let w=s()*2-1,f=s()*6.2832,u=Math.sqrt(1-w*w);return o(u*Math.cos(f),w,u*Math.sin(f))},c=(w,f,u,S,_,b)=>{let M=e.length/3,y=S%2*.5+.004,m=Math.floor(S/2)*.5+.004,v=.492,P=s()>.5,E=o(0,0,0).crossVectors(f,Math.abs(f.y)>.9?o(1,0,0):o(0,1,0)).normalize(),C=o(0,0,0).crossVectors(E,f),I=s()*6.2832,T=Math.cos(I),A=Math.sin(I);for(let[R,L]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let U=(R*T-L*A)*u/2,k=(R*A+L*T)*u/2,F=o(E.x*U+C.x*k,E.y*U+C.y*k,E.z*U+C.z*k);e.push(w.x+F.x,w.y+F.y,w.z+F.z);let O=b.clone().addScaledVector(F,.55/u).normalize();t.push(O.x,O.y,O.z),n.push(y+((P?-R:R)+1)/2*v,m+(1-(L+1)/2)*v),a.push(1,_)}r.push(M,M+1,M+2,M+2,M+1,M+3)},p=(w,f,u,S,_=5,b=0)=>{let M=e.length/3,y=f.clone().sub(w).normalize(),m=o(0,0,0).crossVectors(y,Math.abs(y.y)>.9?o(1,0,0):o(0,1,0)).normalize(),v=o(0,0,0).crossVectors(y,m);for(let P=0;P<=_;P++){let E=P/_*6.2832,C=m.clone().multiplyScalar(Math.cos(E)).addScaledVector(v,Math.sin(E));for(let[I,T]of[[w,u],[f,S]])e.push(I.x+C.x*T,I.y+C.y*T,I.z+C.z*T),t.push(C.x,C.y,C.z),n.push(P/_,I.y*9),a.push(b,.85)}for(let P=0;P<_;P++){let E=M+P*2;r.push(E,E+2,E+1,E+1,E+2,E+3)}},h=(w,f,u,S,_,b=.05)=>{let M=w.clone().lerp(f,.5).add(o((s()-.5)*b,-b*.35*s(),(s()-.5)*b));p(w,M,u,(u+S)/2,4,_),p(M,f,(u+S)/2,S,4,_)},d=(w,f,u,S,_=.32)=>{let b=o(0,0,0),M=9,y=-9;for(let v of w)b.add(v.c),M=Math.min(M,v.c.y-v.r.y),y=Math.max(y,v.c.y+v.r.y);b.multiplyScalar(1/w.length);let m=(v,P)=>{let E=1;for(let C of w){if(C===P)continue;let I=(v.x-C.c.x)/C.r.x,T=(v.y-C.c.y)/C.r.y,A=(v.z-C.c.z)/C.r.z;Math.sqrt(I*I+T*T+A*A)<1?E*=.45:T<0&&I*I+A*A<1&&(E*=.66)}return E};for(let v of w){let P=Math.round(S*(v.n||1)),E=(v.r.x+v.r.z)/2;for(let C=0;C<P;C++){let I=1-2*(C+.5)/P,T=Math.sqrt(1-I*I),A=C*2.39996+s()*1.3,R=o(Math.cos(A)*T,I,Math.sin(A)*T),L=.62+.46*s()*(I<-.4?.7:1),U=o(v.c.x+R.x*v.r.x*L,v.c.y+R.y*v.r.y*L,v.c.z+R.z*v.r.z*L),k=U.clone().sub(b).normalize(),F=R.clone().multiplyScalar(.75).addScaledVector(k,.5).add(o(0,.12,0)).normalize(),O=Math.min(1,(.1+.55*Math.pow(L,2.2)+.42*Math.max(0,I))*(.42+.58*Math.min(1,(U.y-M)/(y-M)*1.5))*(I<-.25?.42:1)*Math.max(.25,m(U,v)));c(U,l().addScaledVector(R,.35).normalize(),f*(.72+.55*s()),u===1&&s()>.7?0:u,O,F)}for(let C=0;C<Math.max(2,P*.16);C++){let I=l();c(o(v.c.x+I.x*v.r.x*.32,v.c.y+I.y*v.r.y*.32,v.c.z+I.z*v.r.z*.32),l(),f*1.35,u,.06,I)}for(let C=0;C<P*_;C++){let I=l();I.y<-.3&&(I.y*=-1);let T=1.06+.34*s()*s(),A=o(v.c.x+I.x*v.r.x*T,v.c.y+I.y*v.r.y*T,v.c.z+I.z*v.r.z*T);c(A,o(0,0,0).crossVectors(I,l()).normalize(),f*(.45+.4*s()),u,Math.min(1,.55+.45*Math.max(0,I.y))*Math.max(.4,m(A,v)),I),C%3===0&&p(v.c.clone().lerp(A,.45),A,.0028,.001,3,v.te||0)}}},g=(w,f,u,S,_,b,M)=>({c:o(w,f,u),r:o(S,_,b),n:M});if(i<3){let w=i===2,f=.25,u=(s()-.5)*.1,S=(s()-.5)*.08,_=w?.56:.66,b=o(0,-.02,0),M=o(u*.35,.36,S*.2),y=o(u*.7,_,S*.8),m=o(u,.93,S);p(b,M,.0165,.0125,7,f),p(M,y,.0125,.0095,6,f),p(y,m,.0095,.0035,5,f);let v=[],P=w?10:9;for(let E=0;E<P;E++){let C=E/(P-1),I=E*2.4+s()*.9,T=_+(.955-_)*Math.pow(C,.8)+(s()-.5)*.03,A=(w?.135:.165)*(w?1.05-.55*C:.62+.62*Math.sin(Math.PI*Math.min(1,.22+C*.62)))*(.65+.6*s()),R=C>.92?.02:A,L=(w?.075:.092)*(.75+.5*s()),U={...g(u*C+Math.cos(I)*R,T,S*C+Math.sin(I)*R,L,w?.034:.03,L),te:f};v.push(U),h(o(u*C*.95,T-.045-.06*s(),S*C*.95),o(U.c.x,T-.012,U.c.z),.0052,.0022,f,.03)}for(let E=0;E<4;E++){let C=s()*6.28,I=_-.05-.22*s(),T=.03+.05*s();p(o(u*.6,I,S*.6),o(u*.6+Math.cos(C)*T,I+.01,S*.6+Math.sin(C)*T),.0026,8e-4,3,f)}d(v,w?.082:.09,2,17,.42)}else if(i<8){let w={3:[9,.1,.27,.4,.9,.13,.105],4:[10,.12,.33,.36,.84,.135,.105],5:[9,.04,.17,.3,.92,.105,.11],6:[6,.06,.24,.36,.86,.15,.12],7:[9,0,.055,.16,.93,.07,.095]}[i],[f,u,S,_,b,M,y]=w,m=[],v=(s()-.5)*.08,P=s()*6.28;for(let I=0;I<f;I++){let T=I/(f-1),A=I*2.39996+s()*.8;Math.cos(A-P)>.75&&s()>.35&&(A+=1.4);let R=_+(b-_)*T+(s()-.5)*.07,L=Math.sin(Math.PI*Math.min(1,.2+.8*Math.pow(T,1.1)))*.85+.15,U=(u+(S-u)*s())*(T>.93?.25:L),k=.62+.75*s();m.push(g(v*R+Math.cos(A)*U,R,Math.sin(A)*U,M*k*(i===7?.95:1),y*k*(.8+.3*s()),M*k*(i===7?.95:1),k*k*1.15))}let E=_-(i===7?.02:.1),C=o(v*E,E,0);p(o(0,-.02,0),C,i===7?.013:.022,i===7?.009:.015,7),i===7?p(C,o(v*.9,.9,0),.009,.003,5):p(C,o(v*.65,.66,(s()-.5)*.04),.013,.005,5);for(let I of m)h(o(v*I.c.y*.8,Math.max(E*.9,I.c.y-.1-.14*s()),0),I.c,.0075,.0025,0,.07);d(m,i===7?.085:i===6?.135:.112,i===3||i===4?0:1,i===7?17:30)}else{let w=i===8?6:9,f=[];for(let u=0;u<w;u++){let S=i===8?Math.cos(u*2.4)*(.18+.42*s()):(-1+2*(u+.5)/w)*.98+(s()-.5)*.12,_=i===8?Math.sin(u*2.4)*(.18+.42*s()):(s()-.5)*.34,b=(i===8?.52:.46)+.44*s();f.push(g(S,b*.52,_,.2+.12*s(),b*.48,.2+.1*s(),.8+.5*s()));for(let M=0;M<2;M++)p(o(S*.8,-.03,_*.8),o(S+(s()-.5)*.2,b*.75,_+(s()-.5)*.2),.01,.003,3)}d(f,.27,3,17,.45)}let x=new mt;return x.setAttribute("position",new qe(e,3)),x.setAttribute("normal",new qe(t,3)),x.setAttribute("uv",new qe(n,2)),x.setAttribute("aF",new qe(a,2)),x.setIndex(r),x}var Ul=`float h2_(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float vn_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2_(i),h2_(i+vec2(1.,0.)),f.x),mix(h2_(i+vec2(0.,1.)),h2_(i+vec2(1.,1.)),f.x),f.y);}
vec4 albedo(vec2 q,vec2 f,vec3 p){f=clamp(f,0.,1.);if(f.x<.5){float b=.38+.95*(vn_(q*vec2(17.,5.))*.6+vn_(q*vec2(41.,16.))*.4);vec3 c=f.x>.1?mix(vec3(.105,.062,.042),vec3(.235,.105,.048),smoothstep(2.6,6.2,q.y)):vec3(.092,.080,.064);return vec4(c*b,1.);}vec4 t=texture2D(tF,q);vec3 k=q.y>.5?(q.x<.5?vec3(.47,.53,.66):vec3(.350,.300,.64)):(q.x<.5?vec3(.350,.300,.64):vec3(.355,.305,.68));vec3 c=t.rgb*t.rgb*k;float l=dot(c,vec3(.3,.6,.1));t.rgb=mix(l*vec3(1.08,1.,.80),c,.72)*mix(.09,1.22,f.y);return t;}
vec3 varie(float v,float u){return mix(vec3(1.),mix(vec3(1.13,1.02,.82),vec3(.84,1.,1.02),u),.85)*(.72+.56*v);}`;function tu(i,e,t){let n=[];for(let R=0;R<Ka;R++)n.push(_0(R));let a=ke?128:320,r=ke?160:400,s=R=>new Jt(a*tc*R,r*Ka*R,{generateMipmaps:!0,minFilter:Un,magFilter:zt,anisotropy:4}),o=s(ke?1:1.25),l=s(ke?1:.75);{let R=new qn,L=new Yn(-.5,.5,1.03,-.03,.1,10),U={tF:{value:e},m:{value:0}},k=new Ft({side:pt,uniforms:U,vertexShader:"attribute vec2 aF;varying vec2 q,f;varying vec3 n,p;void main(){q=uv;f=aF;p=position;n=(viewMatrix*vec4(normal,0.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tF;uniform float m;varying vec2 q,f;varying vec3 n,p;"+Ul+"void main(){vec4 c=albedo(q,f,p);if(c.a<.42)discard;gl_FragColor=m<.5?vec4(sqrt(c.rgb),1.):vec4(normalize(n)*.5+.5,f.x);}"}),F=new Ke(n[0],k);F.frustumCulled=!1,R.add(F);let O=new qn,z=new Ke(new Jn(2,2),new Ft({uniforms:{c:{value:new j}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform vec3 c;void main(){gl_FragColor=vec4(c,0.);}",blending:yi,depthTest:!1,depthWrite:!1}));z.frustumCulled=!1,O.add(z);let H=new je,X=t.getClearAlpha();t.getClearColor(H);let V=t.autoClear;t.autoClear=!1;for(let[J,ee,re]of[[o,0,[.2,.21,.14]],[l,1,[.5,.62,.75]]]){t.setRenderTarget(J),t.setClearColor(0,0),t.setScissorTest(!1),t.setViewport(0,0,J.width,J.height),t.clear(),z.material.uniforms.c.value.set(...re),t.render(O,L),U.m.value=ee;for(let ie=0;ie<Ka;ie++){F.geometry=n[ie];let fe=$d[ie]/2;L.left=-fe,L.right=fe,L.updateProjectionMatrix();for(let _e=0;_e<tc;_e++){let me=_e/tc*Math.PI*2;L.position.set(Math.sin(me)*4,0,Math.cos(me)*4),L.lookAt(0,0,0),L.updateMatrixWorld();let Be=J.width/tc,Ae=J.height/Ka;J.viewport.set(_e*Be,ie*Ae,Be,Ae),J.scissor.set(_e*Be,ie*Ae,Be,Ae),J.scissorTest=!0,t.setRenderTarget(J),t.render(R,L)}}J.scissorTest=!1,J.viewport.set(0,0,J.width,J.height),t.setRenderTarget(J)}t.setRenderTarget(null),t.setClearColor(H,X),t.autoClear=V,k.dispose()}let c=ke?26:62,p={...cn,tA:{value:o.texture},tN:{value:l.texture},uTx:{value:new We(o.width,o.height)},uL:{value:$d},uR0:{value:c},tF:{value:e}},h=R=>`attribute vec4 aP;attribute vec3 aE;uniform vec3 uCam,uSol;uniform float uL[10];uniform float uT,uR0;uniform sampler2D tLum;uniform vec4 uLum;varying vec2 q1,q2;varying float vM,vTe,vHa,vK,vCo,vEc;varying vec3 vD,vG,vW;
void main(){int e=int(aE.x+.5);vec3 o=(modelMatrix*vec4(aP.xyz,1.)).xyz;vec3 d=${R?"uSol":"uCam-o"};float di=length(uCam-o);d.y=0.;d=normalize(d);vec3 r=vec3(d.z,0.,-d.x);float h=aP.w;float la=uL[e]*h*(.90+.28*fract(aE.y*7.3));vec3 w=o+r*position.x*la+vec3(0.,(position.y*1.06-.03)*h-.10,0.);w+=r*sin(uT*1.1+aE.y*20.)*.0025*h*position.y*position.y;
float an=fract(atan(d.x,d.z)/6.2831853-aE.y+1.)*8.;float k=floor(an);vM=smoothstep(.3,.7,an-k);float k2=mod(k+1.,8.);vec2 t=vec2(mix(.012,.988,position.x+.5),mix(.004,.996,position.y));q1=vec2((k+t.x)/8.,(aE.x+t.y)/10.);q2=vec2((k2+t.x)/8.,(aE.x+t.y)/10.);
vTe=aE.z;vHa=position.y;vD=r;vG=d;vW=w;vK=${R?"1.":"smoothstep(uR0*.80,uR0*.92,di)"};vec2 ql=(o.xz-uLum.xy)*uLum.zw;vCo=ql.x<0.||ql.y<0.||ql.x>1.||ql.y>1.?.4:textureLod(tLum,ql,0.).b;vEc=ql.x<0.||ql.y<0.||ql.x>1.||ql.y>1.?.6:textureLod(tLum,ql,1.).r;gl_Position=${R?"":"vK<=.001?vec4(2.,2.,2.,1.):"}projectionMatrix*viewMatrix*vec4(w,1.);}`,d="float lod=log2(max(length(dFdx(q1*uTx)),length(dFdy(q1*uTx)))+1e-4);vec4 a1=texture2D(tA,q1),a2=texture2D(tA,q2);vec4 c=mix(a1,a2,vM);float A=max(c.a,max(a1.a*(1.-vM),a2.a*vM)*1.25)*(1.+max(0.,lod)*.30);",g=new Ft({uniforms:p,alphaToCoverage:!ke,vertexShader:h(0),fragmentShader:Gi+eu+"uniform sampler2D tF;"+Ul+`uniform sampler2D tA,tN;uniform vec2 uTx;varying vec2 q1,q2;varying float vM,vTe,vHa,vK,vCo,vEc;varying vec3 vD,vG,vW;
void main(){${d}float w=fwidth(A);A=clamp((A-.42)/max(w,.12)+.5,0.,1.)*vK;if(A<${ke?".5":".08"})discard;vec4 n4=mix(texture2D(tN,q1),texture2D(tN,q2),vM);vec3 n=n4.rgb*2.-1.;vec3 N=normalize(vD*n.x+vec3(0.,1.,0.)*n.y+vG*n.z);vec3 al=c.rgb*c.rgb;al*=varie(vTe,fract(vTe*7.31+.2));
vec3 col=eclaire(al,N,normalize(cameraPosition-vW),vHa,vCo,vEc,n4.a);gl_FragColor=vec4(brume(col,vW),${ke?"1.":"A"});
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),x=new Ft({uniforms:p,side:pt,vertexShader:h(1),fragmentShader:`uniform sampler2D tA;uniform vec2 uTx;varying vec2 q1,q2;varying float vM;void main(){${d}if(A<.5)discard;gl_FragColor=vec4(1.);}`}),w=new Mt,f={},u=i.arbe.length,S=200,_=i.arb;for(let R=0;R<u;R++)(f[Math.floor(_[R*4]/S)+","+Math.floor(_[R*4+2]/S)]??=[]).push(R);let b=new ot(new Float32Array([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0]),3);for(let R of Object.values(f)){let L=R[0]*4,U=_[L],k=_[L+1],F=_[L+2],O=new Float32Array(R.length*4),z=new Float32Array(R.length*3),H=0,X=0;R.forEach((ee,re)=>{O.set([_[ee*4]-U,_[ee*4+1]-k,_[ee*4+2]-F,_[ee*4+3]],re*4),z.set([i.arbe[ee],ee*.6180339%1,Math.min(1,Math.max(0,i.arbt[ee]/128-.5))],re*3),H=Math.max(H,Math.hypot(O[re*4],O[re*4+2])),X=Math.max(X,_[ee*4+3])});let V=new vi;V.setAttribute("position",b),V.setIndex([0,1,2,2,1,3]),V.setAttribute("aP",new yn(O,4)),V.setAttribute("aE",new yn(z,3)),V.instanceCount=R.length,V.boundingSphere=new Yt(new j(0,X/2,0),H+X);let J=new Ke(V,g);J.position.set(U,k,F),J.customDepthMaterial=x,J.userData={R:ke?300:920,r:H,l:R},J.renderOrder=2,w.add(J)}let M=ke?34:80,y=new Ft({uniforms:p,side:pt,alphaToCoverage:!ke,vertexShader:`attribute vec2 aF;attribute vec3 aG;uniform float uT,uR0;uniform vec3 uCam;uniform sampler2D tLum;uniform vec4 uLum;varying vec2 q,f;varying vec3 n,vW;varying float vHa,vK,vCo,vTe,vEc;
void main(){q=uv;f=aF;vHa=position.y;mat4 M=modelMatrix*instanceMatrix;vec4 w=M*vec4(position,1.);vec3 o=M[3].xyz;w.xyz+=aF.x*vec3(sin(uT*1.7+w.x*1.3+w.y),.3*sin(uT*2.3+w.z*1.7),cos(uT*1.4+w.z*1.1))*.022*step(.5,aF.x);n=normalize(mat3(M)*normal);vW=w.xyz;vTe=aG.x;vK=1.-smoothstep(uR0*.88,uR0,distance(uCam,o));vec2 ql=(o.xz-uLum.xy)*uLum.zw;vCo=ql.x<0.||ql.y<0.||ql.x>1.||ql.y>1.?.4:textureLod(tLum,ql,0.).b;vEc=ql.x<0.||ql.y<0.||ql.x>1.||ql.y>1.?.6:textureLod(tLum,ql,1.).r;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:Gi+eu+"uniform sampler2D tF;varying vec2 q,f;varying vec3 n,vW;varying float vHa,vK,vCo,vTe,vEc;"+Ul+`void main(){vec4 c=albedo(q,f,vW);float A=c.a;if(f.x>.5){vec2 s=vec2(textureSize(tF,0));float lod=log2(max(length(dFdx(q*s)),length(dFdy(q*s)))+1e-4);A*=1.+max(0.,lod)*.35;float w=fwidth(A);A=clamp((A-.42)/max(w,.10)+.5,0.,1.);}A*=vK;if(A<${ke?".5":".07"})discard;vec3 al=c.rgb*varie(vTe,fract(vTe*7.31+.2));
vec3 V=normalize(cameraPosition-vW);gl_FragColor=vec4(brume(eclaire(al,normalize(n),V,vHa,vCo,vEc,f.x),vW),${ke?"1.":"A"});
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),m=[];for(let R=0;R<Ka;R++){let L=n[R].clone(),U=new yn(new Float32Array(M*3),3);L.setAttribute("aG",U);let k=new na(L,y,M);k.count=0,k.frustumCulled=!1,k.renderOrder=2,k.userData={toujours:1},m.push(k),w.add(k)}let v=new st,P=new Dn,E=new j(0,1,0),C=new j,I=new j,T=1e9,A=1e9;return w.userData={un:p,maj(R){let L=R.position;if(Math.hypot(L.x-T,L.z-A)<2.5)return;T=L.x,A=L.z;let U=[];for(let O of w.children)if(O.userData.l&&!(Math.hypot(O.position.x-T,O.position.z-A)-O.userData.r>c))for(let z of O.userData.l){let H=Math.hypot(_[z*4]-T,_[z*4+2]-A);H<c&&U.push([H,z])}U.sort((O,z)=>O[0]-z[0]);let k=U.length>M*2?U[M*2][0]:c;p.uR0.value=Math.max(12,Math.min(c,k));let F=new Array(Ka).fill(0);for(let[O,z]of U){let H=i.arbe[z];if(F[H]>=M||O>p.uR0.value)continue;let X=_[z*4+3],V=z*.6180339%1,J=.9+.28*(V*7.3%1);C.set(_[z*4],_[z*4+1]-.1,_[z*4+2]),P.setFromAxisAngle(E,V*Math.PI*2),I.set(X*J,X,X*J),v.compose(C,P,I);let ee=F[H]++;m[H].setMatrixAt(ee,v),m[H].geometry.attributes.aG.setXYZ(ee,Math.min(1,Math.max(0,i.arbt[z]/128-.5)),0,0)}m.forEach((O,z)=>{O.count=F[z],O.instanceMatrix.needsUpdate=!0,O.geometry.attributes.aG.needsUpdate=!0,O.visible=F[z]>0})}},w}function nu(i){let e=new Mt,t=i.N,n=i.axe,a=24,r=[],s=[],o=[],l=[];for(let f=0;f<7;f++){let u=f*2.399+.4,S=.05+.17*Math.sqrt((f+.5)/7),_=Math.cos(u)*S,b=Math.sin(u)*S,M=u*3.1,y=Math.cos(M),m=Math.sin(M),v=.011+.006*Ot(f,3),P=.1+.22*Ot(f,5),E=.72+.5*Ot(f,7),C=Math.cos(u*1.7)*P,I=Math.sin(u*1.7)*P,T=r.length/3,A=(R,L)=>{r.push(_+C*R*R+y*v*L*(1-R),E*R,b+I*R*R+m*v*L*(1-R)),s.push(C*1.4+y*.2,1,I*1.4+m*.2),o.push(L*.5+.5,R)};f%2?(A(0,-1),A(0,1),A(1,0),l.push(T,T+1,T+2)):(A(0,-1),A(0,1),A(.55,-1),A(.55,1),A(1,0),l.push(T,T+1,T+2,T+2,T+1,T+3,T+2,T+3,T+4))}let c=new qe(r,3),p=new qe(s,3),h=new qe(o,2),d={uP:{value:52}},g=Kt(new Ct({roughness:.78,side:pt}),{cle:"herbe",sol:!0,u:d,vd:"attribute vec4 aP,aC;uniform float uT,uP;uniform vec3 uCam;varying vec3 vC;varying float vH;",v:"{vec3 o=(modelMatrix*vec4(aP.xyz,1.)).xyz;float d=distance(o.xz,uCam.xz),k=smoothstep(uP,uP*.62,d+aP.w*7.);float a=aP.w*40.,c=cos(a),s=sin(a);vec3 p=transformed;float h=aC.a*k;p.xz*=vec2(.75+h*1.6)*vec2(1.);float ep=1.+max(0.,d-8.)*.055;p=vec3(p.x*c-p.z*s,p.y*h,p.x*s+p.z*c);p.xz+=(sin(uT*2.3+o.x*.7+o.z*.5)*.10+sin(uT*5.1+o.x*2.3)*.03)*uv.y*uv.y*h;transformed=aP.xyz+p;if(k<.02)transformed=vec3(0.,-9.,0.);vC=aC.rgb;vH=uv.y;}",fd:"varying vec3 vC;varying float vH;",couleur:"float vh=clamp(vH,0.,1.);vec3 o_=max(vC-vec3(.006,.010,.017),0.);float lu=dot(o_,vec3(.3,.6,.1));vec3 he=lu*mix(vec3(.76,1.16,.30),vec3(1.06,1.04,.44),smoothstep(.40,.75,br3(vW.xz*.055)+lu*.6));he*=mix(.98,.68,smoothstep(.10,.30,lu));he*=min(1.,.085/max(dot(he,vec3(.3,.6,.1)),1e-3)*.8+.2)*mix(1.,.42,smoothstep(.15,.6,lum_.b));he=max(he,vec3(.012,.017,.006));diffuseColor.rgb=he*mix(.40,1.22,vh)*mix(vec3(1.),vec3(1.08,1.02,.78),vh);",normale:"normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.62));",ao:"{vec3 V=normalize(cameraPosition-vW);float tr=pow(max(dot(-V,uSol),0.),3.)*clamp(vH,0.,1.);reflectedLight.directDiffuse*=1.+2.2*tr;}"}),x=new Map,w=f=>{let u=f*a,S=u%t*6,_=[],b=[];for(let m=0;m<a;m+=2){let v=(u+m)%t,P=v*6,E=i.gauche(v),C=[E.z,-E.x],I=(v>>1)%(t>>1);for(let T of[0,1])for(let A=0;A<20;A++){let R=(I*40+T*20+A)*4,L=i.herbe[R+3];if(!L)continue;let U=A<3?20:A<7?13:A<12?7:4;for(let k=0;k<U;k++){let F=Ot(v*3.1+A,k+T*17),O=Ot(v+A*7.7,k*3.3+T),z=Ot(v*.7+A*1.9,k*5.1+T*3),H=T?n[P+5]-(A+.12+F):n[P+4]+(A+.12+F),X=O*2,V=n[P]+E.x*H+C[0]*X,J=n[P+2]+E.z*H+C[1]*X;_.push(V-n[S],i.sol(V,J)-.012-n[S+1],J-n[S+2],z);let ee=.85+.3*Ot(k,v);b.push(Xa(i.herbe[R])*ee,Xa(i.herbe[R+1])*ee,Xa(i.herbe[R+2])*ee,L/100*(L>14?.45+.75*z*F:.65+.6*z))}}}if(!_.length)return null;let M=new vi;M.setAttribute("position",c),M.setAttribute("normal",p),M.setAttribute("uv",h),M.setIndex(l),M.setAttribute("aP",new yn(new Float32Array(_),4)),M.setAttribute("aC",new yn(new Float32Array(b),4)),M.instanceCount=_.length/4,M.boundingSphere=new Yt(new j,42);let y=new Ke(M,g);return y.position.set(n[S],n[S+1],n[S+2]),y.receiveShadow=!0,y.userData.toujours=1,e.add(y),y};return e.userData={maj(f,u){let S=Math.floor((f-52)/a),_=Math.floor((f+62)/a),b=Math.floor(t/a),M=0;for(let y=S;y<=_;y++){let m=(y%b+b)%b;if(!x.has(m)){if(M++>0&&!u)break;x.set(m,w(m))}}for(let[y,m]of x){let v=y*a-f;if(v=(v%t+t*1.5)%t-t/2,Math.abs(v)>150){if(m){e.remove(m);for(let P of["position","normal","uv"])m.geometry.deleteAttribute(P);m.geometry.setIndex(null),m.geometry.dispose()}x.delete(y)}}}},e}var nc=(function(){var i="b9H79Tebbbe;veC9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999GDuuuuuuuuueu9Gkuuuuuuuu99uub9Gluuuueu9Gluuuub9Giuuueui3EdilvorlwDiqkrxmPszdHObAAbeAlve9Weiiviebeoweuecj:Gdkr:Sdmo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbmQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bPX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbsP9TW79O9V9Wt9FVW9TW79Obza9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9WbA59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9WbCl79IV9RbXDwebcekdKYq:p:1dElbzOk:Q:tekYue99iuQ99eui99Due99xue9:w998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkdnamcdGTmbalcrfci4cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd;y:L:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:xjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd;C:L:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbhKasc:Cefasyd;8egecdtfaKBdbasaKBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd;y:L:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd;y:L:cjbHjjjjbbhHasc:Cefasyd;8egOcdtfaHBdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhXasc:Cefasyd;8egOcdtfaXBdbasaOcefBd;8eaHaXaialavazasc:Cefz:djjjbalcbyd;y:L:cjbHjjjjbbh5asc:Cefasyd;8egOcdtfa5BdbasaOcefBd;8ea3cbyd;y:L:cjbHjjjjbbhOasc:Cefasyd;8egAcdtfaOBdbasaAcefBd;8ea3cbyd;y:L:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaOcFeaez:xjjjbh8EaAcFeaez:xjjjbh8FdnalTmbindnaKa8AgAcefg8AcdtfydbgCaKaAcdtgefydbgOSmbaCaO9RhYaEaOcitfhaa8Faefhha8EaefhLcbhCindndnaaaCcitfydbgQaA9hmbaLaABdbahaABdbxekdnaKaQcdtggfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheinaeydbaASmdaecwfheaOcufgOmbkka8FagfgeaAaQaeydbcuSEBdbaLaQaAaLydbcuSEBdbkaCcefgCaY9hmbkka8Aal9hmbkaHhOaXhAa8EhQa8FhCcbheindndnaeaOydbgL9hmbdnaeaAydbgL9hmbaQydbhLdnaCydbgYcu9hmbaLcu9hmba5aefcb86bbxikdnaYcuSmbaLcuSmbaeaYSmbaHaYcdtfydbaHaLcdtfydb9hmba5aefcd86bbxika5aefhadnaeaYSmbaeaLSmbaace86bbxikaacv86bbxdkdnaeaXaLcdtgYfydb9hmbdnaCydbgacuSmbaeaaSmbaQydbggcuSmbaeagSmba8FaYfydbghcuSmbahaLSmba8EaYfydbgYcuSmbaYaLSmbaHaacdtfydbgLaHaYcdtfydb9hmbaLaHagcdtfydbgYSmbaYaHahcdtfydb9hmba5aefcd86bbxika5aefcv86bbxdka5aefcv86bbxeka5aefa5aLfRbb86bbkaOclfhOaAclfhAaQclfhQaCclfhCalaecefge9hmbkdnamcaGTmbcbh8Jindndna5a8Jfg8KRbbg8Lc9:fPlbeebekdndndnaHa8Jcdtfydbgea8J9hmbcbhYcbh8MaqTmednazTmbcbh8Ma8JheinaqazaecdtgefydbfRbbce4a8MVceGh8MaXaefydbgea8J9hmbxikkcbh8Ma8JheinaqaefRbbce4a8MVceGh8MaXaecdtfydbgea8J9hmbxdkka5aefRbbhexeka8JheindnaKaecdtg8AfgeclfydbgOaeydbgeSmbaOae9RhgaEaecitfhhaHa8AfhacbhLinahaLcitfydbgQhednindnaKaecdtgCfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheaaydbhAdninaHaeydbcdtfydbaASmeaecwfheaOcufgOTmdxbkkcbhexdkaXaCfydbgeaQ9hmbkcehekaYaeVhYaLcefgLag9hmbkkaXa8Afydbgea8J9hmbka8LclciaYceGEa8MEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaHhOalhAindnaqaeydbfRbbceGTmba5aOydbfcv86bbkaeclfheaOclfhOaAcufgAmbxdkkaqheaHhOalhAindnaeRbbceGTmba5aOydbfcv86bbkaecefheaOclfhOaAcufgAmbkkaHhealhAa5hOindna5aeydbfRbbcv9hmbaOcv86bbkaeclfheaOcefhOaAcufgAmbkkamceGTmba5healhOindndnaeRbbcufPlbeebekaecv86bbkaecefheaOcufgOmbkkcbh8Ncualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh8Kasc:Cefasyd;8egecdtfa8KBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Kaialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhaxekcbhaawhecbhOindnaeIdbJbbbb9ETmbasaacdtfaOBdbaacefhakaeclfheaDaOcefgO9hmbkcuaaal2gecdtaecFFFFi0Ecbyd;y:L:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaambcbhaxekarcd4hgdnazTmbaacdthhcbhLa8PhYinaoazaLcdtfydbag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbxdkkaacdthhcbhLa8PhYinaoaLag2cdtfhQasheaYhOaahAinaOaQaeydbcdtgCfIdbawaCfIdbNUdbaeclfheaOclfhOaAcufgAmbkaYahfhYaLcefgLal9hmbkkcualc8S2gOalc;D;O;f8U0EgCcbyd;y:L:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaOz:xjjjbhIcbh8RcbhgdnaaTmbcbh8NaCcbyd;y:L:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaOz:xjjjb8Acuaaal2gecltgOaecFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaOz:xjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd;y:L:cjbHjjjjbbh8Nasc:Cefasyd;8egOcdtfa8NBdbasaOcefBd;8ea8Ncbaez:xjjjb8AkdnadTmbcbhQabhOina8KaOclfydbgLcx2fgeIdba8KaOydbgYcx2fgAIdbg8S:tgRa8KaOcwfydbghcx2fgCIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaCIdba8S:tg8XN:tg8Ya8YNa8WaCIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaHaYcdtfydbgCc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaHaLcdtfydbgLc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaHahcdtfydbgYc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8NTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8NaCcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8NaLcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8NaYcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaOcxfhOaQcifgQad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhOaHhCazhQaIhea8KhAindnaOaCydb9hmbaOhLdnazTmbaQydbhLka80hRdnaqTmbJbbjZa80aqaLfRbbclGEhRkaecxfgLaLIdbJbbbbMUdbaeczfgLaLIdbJbbbbMUdbaecCfgLaLIdbJbbbbMUdbaeaRaecyfgLIdbg8YNgRaeIdbMUdbaeclfgYaRaYIdbMUdbaecwfgYaRaYIdbMUdbaecKfgYaYIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgYaYIdbaRaAclfIdbg8XN:tUdbaecafgYaYIdbaRa8VN:tUdbaec8KfgYIdbh81aLa8YaRMUdbaYa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaCclfhCaQclfhQaec8SfheaAcxfhAalaOcefgO9hmbkkdnadTmbcbh8AabhLinaba8AcdtfhYcbheindna5aLaefydbgCfRbbgOTmba5aYaec:G:G:cjbfydbcdtfydbgQfRbbcFeGgATmbdnaOclSghmbaOci6mbaAclSmbaAcd0mekdnaOcd0mba8EaCcdtfydbaQ9hmekdnaAcd0mba8FaQcdtfydbaC9hmekdndnahmbaAcl9hmekaOciSmeaAciSmekJbbbZJbbbZJbbacaAcdSEaOcdSEhUdna8KaYaec:K:G:cjbfydbcdtfydbcx2fgOIdwa8KaCcx2fgAIdwg86:tg8Sa8KaQcx2fghIdwa86:tg8Xa8XNahIdbaAIdbg8U:tg80a80NahIdlaAIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaOIdba8U:tg83a80Na8VaOIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaHaCcdtfydbc8S2fgOaOIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaOa8Wa8XaRa8XNg8SNMg83aOIdlMUdlaOa8Ya81aRa81Ng8WNMg8YaOIdwMUdwaOaca8Va8SNMg8SaOIdxMUdxaOaZa8Wa8VNMgUaOIdzMUdzaOa8:a8Xa8WNMg8WaOIdCMUdCaOa87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaOIdKMUdKaOa89a8XaRNMg8XaOId3MUd3aOa85a81aRNMg81aOIdaMUdaaOa88a86aRN:tgRaOId8KMUd8KaOaBaOIdyMUdyaIaHaQcdtfydbc8S2fgOa80aOIdbMUdbaOa83aOIdlMUdlaOa8YaOIdwMUdwaOa8SaOIdxMUdxaOaUaOIdzMUdzaOa8WaOIdCMUdCaOa8VaOIdKMUdKaOa8XaOId3MUd3aOa81aOIdaMUdaaOaRaOId8KMUd8KaOaBaOIdyMUdykaeclfgecx9hmbkaLcxfhLa8Acifg8Aad6mbkkdnamcjeGTmbalTmbcbh9cindnaKa9cgecdtgOfydbghaKaecefg9ccdtfydbg8M9pmba8Kaecx2fhDaIaHaOfydbgCc8S2fh8AindnaHaEahcitfgeydbgLcdtfydbg8JaC0mbaeydlh8LcuhAaLheindnaKaecdtgYfgeclfydbgOaeydbgeSmbaOae9RhOaEaecitfheindnaHaeydbcdtfydbaC9hmbaAcu9hhQaLhAaQmbaeclfydbhAkaecwfheaOcufgOmbkkaXaYfydbgeaL9hmbkaAaLSmbaAcuSmba8KaLcx2fgeIdbaDIdbg81:tgRa8Ka8Lcx2fgOIdlaDIdlg80:tg8XNaeIdla80:tg8VaOIdba81:tg8YN:tg86a8KaAcx2fgAIdba81:tg8Za8VNaAIdla80:tg83aRN:tg8SNa8VaOIdwaDIdwgB:tg8UNaeIdwaB:tg8Wa8XN:tg85a83a8WNaAIdwaB:tg87a8VN:tgUNa8Wa8YNaRa8UN:tg88a87aRNa8Za8WN:tg89NMMa86a86Na85a85Na88a88NMM:rJ:A:z9z:;Na8Sa8SNaUaUNa89a89NMM:rN9Gmbdna8Ua8Wa8WNaRaRNa8Va8VNMMg8SNa8Wa8Ua8WNa8YaRNa8Va8XNMMg86N:tg8Ua8UNa8Ya8SNaRa86N:tg8Ya8YNa8Xa8SNa8Va86N:tg86a86NMMg8XJbbbb9ETmba8Ua8X:rg8X:vh8Ua86a8X:vh86a8Ya8X:vh8Yka8S:rg8Xa8UaBNa8Ya81Na80a86NMM:mgUNg85aUNhUa8Ua85Nh88a86a85Nh89a8Ya85Nh8:a86a8Xa8UNg85NhZa85a8YNhna8Ya8Xa86NgcNhJa8Ua85Nh8Ua86acNh86a8Ya8Xa8YNNh85dna87a8SNa8Wa87a8WNa8ZaRNa8Va83NMMg8YN:tg8Wa8WNa8Za8SNaRa8YN:tgRaRNa83a8SNa8Va8YN:tg8Va8VNMMg8YJbbbb9ETmba8Wa8Y:rg8Y:vh8Wa8Va8Y:vh8VaRa8Y:vhRka8Aa8AIdba85aRa8XaRNNMg8SMUdba8Aa86a8Va8Xa8VNg8ZNMg86a8AIdlMUdla8Aa8Ua8Wa8Xa8WNg8YNMg8Ua8AIdwMUdwa8AaJaRa8ZNMg8Za8AIdxMUdxa8Aana8YaRNMg83a8AIdzMUdza8AaZa8Va8YNMg85a8AIdCMUdCa8Aa8:aRa8Xa8WaBNaRa81Na80a8VNMMg81:mNg8YNMgRa8AIdKMUdKa8Aa89a8Va8YNMg8Va8AId3MUd3a8Aa88a8Wa8YNMg8Wa8AIdaMUdaa8AaUa81a8YN:tg8Ya8AId8KMUd8Ka8Aa8Xa8XMg8Xa8AIdyMUdyaIa8Jc8S2fgea8SaeIdbMUdbaea86aeIdlMUdlaea8UaeIdwMUdwaea8ZaeIdxMUdxaea83aeIdzMUdzaea85aeIdCMUdCaeaRaeIdKMUdKaea8VaeId3MUd3aea8WaeIdaMUdaaea8YaeId8KMUd8Kaea8XaeIdyMUdykahcefgha8M9hmbkka9cal9hmbkkdnadTmbaaTmbcbhYinJbbbbh80a8KabaYcdtfgeclfydbgLcx2fgOIdwa8Kaeydbghcx2fgAIdwg8Z:tg8Va8VNaOIdbaAIdbg83:tg8Wa8WNaOIdlaAIdlg85:tg8Xa8XNMMg8Sa8Kaecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8Pahaa2g8JcdtfhOa8Pa8Aaa2g8McdtfhAa8PaLaa2gDcdtfhCa8Z:mhJa85:mh9ea83:mhTascjdfheaahQJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aCIdbaOIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRaJa8VNa9ea8WNa8YaTa8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aOclfhOaCclfhCaAclfhAaeczfheaQcufgQmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyagaLc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8JcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8RaDcltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8Ra8McltfhLcbhOaahCinaLaOfgeascjdfaOfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbkaYcifgYad6mbkkcbhAdndnamcwGgSmbJbbbbh86cbh9hcbh9icbh6xekcbh9ha3cbyd;y:L:cjbHjjjjbbh6asc:Cefasyd;8egecdtfa6BdbasaecefBd;8ecua6alabadaHz:fjjjbgCcltaCcjjjjiGEcbyd;y:L:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ea9iaCa6a8Kalz:gjjjbJFFuuh86aCTmba9iheaChOinaeIdbgRa86a86aR9EEh86aeclfheaOcufgOmbkaCh9hkdnalTmbaKclfheaKydbhCa5hOalhQcbhAincbaeydbgLaC9RaORbbcpeGEaAfhAaOcefhOaeclfheaLhCaQcufgQmbkaAce4hAkcuadaA9Rcifg9kcx2a9kc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ecua9kcdta9kcFFFFi0Ecbyd;y:L:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ea3cbyd;y:L:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8ealcbyd;y:L:cjbHjjjjbbh9oasc:Cefasyd;8egecdtfa9oBdbasaecefBd;8eaxaxNayJbbjZamclGEg9pa9pN:vh87JbbbbhUdnadak9nmbdna9kci6mbamcjdGh9qaaclth9ra0cwfh9sJbbbbh85JbbbbhUinascNefabadalaHz:cjjjbabh8Acbh3cbh9tinaba9tcdtfh8McbheindnaHa8AaefydbgAcdtghfydbgCaHa8Maec:W:G:cjbfydbcdtfydbgOcdtg8JfydbgQSmba5aOfRbbgYco2a5aAfRbbgLfRb;a:G:cjbg8LaLco2aYfgDRb;a:G:cjbg9cVcFeGTmbdnaQaC9nmbaDRb;W:G:cjbcFeGmekdnaLcufcFeGce0mbaYTmba8EahfydbaO9hmekdnaLTmbaYcufcFeGce0mba8Fa8JfydbaA9hmeka0a3cx2fgCaOaAa9ccFeGgQEBdlaCaAaOaQEBdbaCaQa8LGcb9hBdwa3cefh3kaeclfgecx9hmbkdna9tcifg9tad9pmba8Acxfh8Aa3cifa9k9nmekka3TmdcbhDinaIaHa0aDcx2fghydbgLcdtgCfydbg8Jc8S2fgeIdwa8KahydlgYcx2fgOIdwg8WNaeIdzaOIdbg8XNaeIdaMgRaRMMa8WNaeIdlaOIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8Vdndnahydwg8MmbJFFuuhBxekJbbbbJbbjZaIaHaYcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8KaLcx2fgOIdwg81NaeIdzaOIdbg80NaeIdaMgBaBMMa81NaeIdlaOIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNhBka8VaRNh80dnaaTmbagaLc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaYaa2gQcdtfhOa8RaLaa2g8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaYc8S2fgAIdwa8KaLcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8AcdtfhOa8RaQcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBdndndna5aLfRbbc9:fPibeedkdna8Fa8Ea8EaCfydbaYSEaXaCfydbgQcdtfydbgCcu9hmbaXaYcdtfydbhCkagaQc8S2fgAIdwa8KaCcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaCaa2g8AcdtfhOa8RaQaa2g8JcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEh8Sdndna8MmbJbbbbhRxekagaCc8S2fgAIdwa8KaQcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8JcdtfhOa8Ra8AcltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaR:lgRa81aRa819DEaRa9qEhRka80a8SMh80aBaRMhBxdkaXaCfydbgCaLSmbaHaYcdtfydbh8Aindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8ASmekdna8FaQfydbgecuSmbaHaecdtfydba8ASmekaYhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbka80aR:lgRa81aRa819DEaRa9qEMh80aXaQfydbgCaL9hmbkkdna5aYfRbbgeciSmbaecl9hmeka8MTmbaXaYcdtfydbgCaYSmbindndna8EaCcdtgQfydbgecuSmbaHaecdtfydba8JSmekdna8FaQfydbgecuSmbaHaecdtfydba8JSmekaLhekagaCc8S2fgAIdwa8Kaecx2fgOIdwg8WNaAIdzaOIdbg8XNaAIdaMgRaRMMa8WNaAIdlaOIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Paeaa2cdtfhOa8RaCaa2cltfheaAIdyh81aahAinaOIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaOclfhOaeczfheaAcufgAmbkaBaR:lgRa81aRa819DEaRa9qEMhBaXaQfydbgCaY9hmbkkahaBa80aBa809DgeEUdwahaLaYaea8Mcb9hGgeEBdlahaYaLaeEBdbaDcefgDa39hmbkascjdfcbcj;qbz:xjjjb8Aa9shea3hOinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaOcufgOmbkcbhecbhOinascjdfaefgAydbhCaAaOBdbaCaOfhOaeclfgecj;qb9hmbkcbhea9shOinascjdfaOydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba9maAcdtfaeBdbaOcxfhOa3aecefge9hmbkadak9RgAci9Uh9udnalTmbcbhea9nhOinaOaeBdbaOclfhOalaecefge9hmbkkcbh9va9ocbalz:xjjjbh9caAcO9Uh9wa9uce4h9tcbh8Lcbh8Mdnina0a9ma8Mcdtfydbcx2fg8JIdwgRa879Emea8La9u9pmeJFFuuh8Vdna9ta39pmba0a9ma9tcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9w0mdkdna9caHa8JydlgDcdtg9xfg8AydbgAfg9yRbba9caHa8Jydbghcdtg9zfydbgefg9ARbbVmba5ahfRbbh9BdndnaKaecdtfgOclfydbgCaOydbgOSmbaCaO9RhCa8KaAcx2fhLa8Kaecx2fhYaEaOcitfheindna9naeydbcdtfydbgOaASmba9naeclfydbcdtfydbgQaASmbaOaQSmba8KaQcx2fgQIdba8KaOcx2fgOIdbg8W:tgRaYIdlaOIdlg8X:tg80NaQIdla8X:tg8VaYIdba8W:tgBN:tg8YaRaLIdla8X:tg8SNa8VaLIdba8W:tg8UN:tg8XNa8VaYIdwaOIdwg81:tg8ZNaQIdwa81:tg8Wa80N:tg80a8VaLIdwa81:tg83Na8Wa8SN:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaCcufgCmbkkdndna9Bc99fcFeGce0mba9na9zfaDBdbaXa9zfydbgeahSmeina8AydbhAdndna8EaecdtgOfydbgecuSmbaHaecdtfydbaASmekdna8FaOfydbgecuSmbaHaecdtfydbaASmekaDheka9naOfaeBdbaXaOfydbgeah9hmbxdkkdndna9BcFeGcdSmbaDhexekdna8Fa8Ea8Ea9zfydbaDSEaXa9zfydbghcdtfydbgecu9hmbaXa9xfydbheka9na9zfaDBdbka9nahcdtfaeBdbka9Ace86bba9yce86bba8JIdwgRaUaUaR9DEhUa9vcefh9vcecda9BcFeGceSEa8Lfh8Lxeka9tcefh9tka8Mcefg8Ma39hmbkka9vTmddnalTmbcbhLcbhhindna9nahcdtgefydbgAahSmbaHaAcdtfydbh8AdnahaHaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya8NTmba8Na8Acltfgea8NahcltfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxkaaTmbagaAc8S2fgeagahc8S2g8MfgOIdbaeIdbMUdbaeaOIdlaeIdlMUdlaeaOIdwaeIdwMUdwaeaOIdxaeIdxMUdxaeaOIdzaeIdzMUdzaeaOIdCaeIdCMUdCaeaOIdKaeIdKMUdKaeaOId3aeId3MUd3aeaOIdaaeIdaMUdaaeaOId8KaeId8KMUd8KaeaOIdyaeIdyMUdya9raA2hYa8RhOaahCinaOaYfgeaOaLfgAIdbaeIdbMUdbaeclfgQaAclfIdbaQIdbMUdbaecwfgQaAcwfIdbaQIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaOczfhOaCcufgCmbka8JmbJbbbbJbbjZaIa8MfgeIdygR:vaRJbbbb9BEaeIdwa8Ka8Acx2fgOIdwgRNaeIdzaOIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaOIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85kaLa9rfhLahcefghal9hmbkcbhOa8EheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8EaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkcbhOa8FheindnaeydbgAcuSmbdnaOa9naAcdtgCfydbgA9hmbcuhAa8FaCfydbgCcuSmba9naCcdtfydbhAkaeaABdbkaeclfhealaOcefgO9hmbkka85aUaaEh85cbhOabhecbhAindnaHa9naeydbcdtfydbgLcdtfydbgCaHa9naeclfydbcdtfydbgYcdtfydbgQSmbaCaHa9naecwfydbcdtfydbg8AcdtfydbghSmbaQahSmbabaOcdtfgCaLBdbaCcwfa8ABdbaCclfaYBdbaOcifhOkaecxfheaAcifgAad6mbkdndnaSmbaOhdxekdnaOak0mbaOhdxekdna86a859FmbaOhdxekJFFuuh86cbhdabhecbhAindna9ia6aeydbgCcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9CabadcdtfgQaCBdbaQclfa9C83dbaRa86a86aR9EEh86adcifhdkaecxfheaAcifgAaO6mbkkadak0mbxdkkascNefabadalaHz:cjjjbkdndnadak0mbadhYxekdnaSmbadhYxekdna86a879FmbadhYxekcehQina86Jbb;aZNgRa87aRa879DEh8WJbbbbhRdna9hTmba9ihea9hhOinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaOcufgOmbkkJFFuuh86cbhYabhecbhOindna9ia6aeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9CabaYcdtfgCaABdbaCclfa9C83dba8Va86a86a8V9EEh86aYcifhYkaecxfheaOcifgOad6mbkdnaQaYad9hVceGmbadhYxdkaRaUaUaR9DEhUaYak9nmecbhQaYhda86a879FmbkkdnamcjjjjdGTmba9ocbalz:xjjjbh8AdnaYTmbabheaYhOina8AaeydbgAfce86bba8AaHaAcdtfydbfce86bbaeclfheaOcufgOmbkkascNefabaYalaHz:cjjjbdndnalTmbcbhCindna8AaCfRbbTmbdna5aCfRbbPlbeebekdnaHaCcdtgLfydbgeaCSmba8KaCcx2fgOa8Kaecx2fgeydwBdwaOae8Pdb83dbxekaIaCc8S2fgQIdygnanJL:3;rUNgRMh87aQIdwgxaRMh8SaQIdlg9DaRMh8UaQIdbg9EaRMh81aQIdag9FaRa8KaCcx2fg8JIdwg88N:th8ZaQId3g9GaRa8JIdlg89N:th83aQIdKg9Ha8JIdbg8:aRN:th80JbbbbhZaQIdCg9IJbbbbMh85aQIdzg9JJbbbbMhBaQIdxg9KJbbbbMh86dndnaaTmbaChAinJbbbba87agaAc8S2fgOIdygR:vaRJbbbb9BEhRa8RaAaa2cltfheaOIdaa87Na8ZMh8ZaOId3a87Na83Mh83aOIdKa87Na80Mh80aOIdCa87Na85Mh85aOIdza87NaBMhBaOIdxa87Na86Mh86aOIdwa87Na8SMh8SaOIdla87Na8UMh8UaOIdba87Na81Mh81aahOina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaOcufgOmbkaXaAcdtfydbgAaC9hmbka8NTmba8NaCcltfgeIdxhTaeIdwhcaeIdlhJaeIdbhRxekJbbbbhTJbbbbhcJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83acaRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vgc:mhJdnJbbbbaRaRa81:vg9eN:ta86acN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80NaT:tMMa86:vhZka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:maZNa8W:ma8ZaZNa83aB:vMgBNa8V:maJaZNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aKaLfgeclfydbgOaeydbge9RhhaEaecitfhLJbbbbhRdnaOaeSg8MmbJbbbbhRaLheahhAina8Kaeclfydbcx2fgOIdwa88:tg8Va8VNaOIdba8::tg8Va8VNaOIdla89:tg8Va8VNMMg8Va8Kaeydbcx2fgOIdwa88:tg8Wa8WNaOIdba8::tg8Wa8WNaOIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaQId8KhZdna8Mmbina8KaLclfydbcx2fgeIdba8KaLydbcx2fgOIdbg8W:tgRa89aOIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aOIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmdaLcwfhLahcufghmbkkJbbbbJbbjZan:vanJbbbb9BEgRaxaBNa9Ja87Na9FMg8Va8VMMaBNa9Da85Na9IaBNa9GMg8Va8VMMa85Na9Ea87Na9Ka85Na9HMg8Va8VMMa87NaZMMM:lNaRaxa88Na9Ja8:Na9FMg8Va8VMMa88Na9Da89Na9Ia88Na9GMg8Va8VMMa89Na9Ea8:Na9Ka89Na9HMg8Va8VMMa8:NaZMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaCcefgCal9hmbkdnaambcbhaxdkcbhQindna8AaQfRbbTmbaHaQcdtgefydbaQ9hmba5aQfhhaXaefh8Ja8KaQcx2fhAa8PaQaa2cdtfh8McbhEincuhCdnahRbbc99fcFeGce0mbaQhCa8JydbgeaQSmba8PaEcdtgOfhLa8MaOfIdbhRaQhCinaChOcuhCdnaLaeaa2cdtfIdbaR9CmbaOcuSmbaOhCagaec8S2fIdyagaOc8S2fIdy9ETmbaehCkaXaecdtfydbgeaQ9hmbkka8PaEcdtfhLa8RaEcltfhKaQheinaLaeaa2cdtfJbbbbJbbjZagaeaCaCcuSEgOc8S2fIdygR:vaRJbbbb9BEaKaOaa2cltfgOIdwaAIdwNaOIdbaAIdbNaOIdlaAIdlNMMaOIdxMNUdbaXaecdtfydbgeaQ9hmbkaEcefgEaa9hmbkkaQcefgQal9hmbxdkkaambcbhakaiavaoarawaaala8Ka8Pazasayasc1efa5a8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaYTmbabhecbhLina5aeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna8EaAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8FaOcdtfydbaASEhCkaeaQaCVaAVBdba5aOfRbbc3thacjjjj94hCcjjjj94hQdna8EaOcdtfydbaHSmbcjjjj94cba8FaHcdtfydbaOSEhQkaKaaaQVaOVBdba5aHfRbbc3thOdna8EaHcdtfydbaASmbcjjjj94cba8FaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaY6mbkkdnazTmbaYTmbaYheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPa9paU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd;C:L:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8KjjjjbaYk;Yieouabydlhvabydbclfcbaicdtz:xjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd;y:L:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:xjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd;C:L:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:xjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbcvSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbcvSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbcvSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbcvSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:vgoque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:xjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd;y:L:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkaqcuavcdtavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgYBdCaqciBd2aqamcbyd;y:L:cjbHjjjjbbgzBdKaqclBd2dnalTmbaPcuf:YhwdnaoTmbcbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxdkkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaqcuaYavazaialz:mjjjbgXc8S2gvaXc;D;O;f8U0Ecbyd;y:L:cjbHjjjjbbgiBd3aqcvBd2aicbavz:xjjjbhOdnadTmbcbhraehiinaxaiclfydbgocx2fgvIdbaxaiydbgPcx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaPcdtfydbgvazaocdtfydbgASavazaYcdtfydbgoSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOaoc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiarcifgrad6mbkkcbhAaqcuaXcdtgvaXcFFFFi0Egicbyd;y:L:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd;y:L:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:xjjjbhPdnalTmbazhHinJbbbbJbbjZaOaHydbgrc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaParcdtgvfgrydbcuSmbaiavfIdbaw9ETmekaraABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaXmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaXcufgXmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd;y:L:cjbHjjjjbbgHBdyaHcFeaiz:xjjjbhXdnadTmbavcufhrcbhkcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaPavcdtfydbhAdndnaPaOcdtfydbgvaPaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabakcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavakBdbakcefhkkaxcifgxad6mbkakci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd;C:L:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:0iewuabcFeaecdtz:xjjjbhbdnalmbcbskaecufhvdndnaiTmbcbhocbhrindndndnabaiarcdtgwfydbgDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbceheinaiaxcdtgxfydbaDSmdaqaefhxaecefheabaxavGgqcdtfgkydbgxcu9hmbkkakarBdbaoheaocefhoxekadaxfydbhekadawfaeBdbarcefgral9hmbxdkkcbhocbhDindnabaDcm4aD7c:v;t;h;Ev2gecs4ae7avGgqcdtfgkydbgxcuSmbaxaDSmbceheinabaqaefavGgqcdtfgkydbgxcuSmeaecefheaxaD9hmbkkdndnaxcu9hmbakaDBdbaoheaocefhoxekadaxcdtfydbhekadaDcdtfaeBdbaDcefgDal9hmbkkaok:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:xjjjb8AdnabaeSmbabaeadcdtz:wjjjb8AkarcualcdtalcFFFFi0EgDcbyd;y:L:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd;y:L:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd;y:L:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd;C:L:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk;lOoDud99oue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:xjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd;y:L:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd;y:L:cjbHjjjjbbgxBdzawcdBd2adcd4adfhecehiinaigmcethiamae6mbkcbhPawcuamcdtgsamcFFFFi0Ecbyd;y:L:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohixekcjjjj94hikamcufhAc:bwhCcbhXadhQcbhLinaiaCcufgeaiae9iEaPcefaiaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhKindndnaiIdbaONJbbbZMgY:lJbbb9p9DTmbaY:Oh8Axekcjjjj94h8Aka8AcCth8AdndnaiclfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaEcqta8AVh8AdndnaicwfIdbaONJbbbZMgY:lJbbb9p9DTmbaY:OhExekcjjjj94hEkaea8AaEVBdbaicxfhiaeclfheaKcufgKmbkazcFeasz:xjjjbh3cbh5cbh8Eindna3axa8Ecdtfydbg8Acm4a8A7c:v;t;h;Ev2gics4ai7aAGgKcdtfgEydbgecuSmbaea8ASmbcehiina3aKaifaAGgKcdtfgEydbgecuSmeaicefhiaea8A9hmbkkaEa8ABdba5aecuSfh5a8Ecefg8Ead9hmbxdkkazcFeasz:xjjjb8Acbh5kdnaQ:ZgYaH:taD:YgOaC:Y:tg8FNaX:Zgaa5:Zgh:tNaaaH:taOaP:Y:tggNahaY:tNMg8JJbbbb9BmbaYaa:taga8FahaH:tNNNa8J:vaOMhOkaPaDa5ar0geEhPaXa5aeEhXdna5arSmbaDaCaeEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohixdkcjjjj94hixekaPaCfcd9Thika5aQaeEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekawakcbyd;y:L:cjbHjjjjbbg8ABdKawclBd2aPcuf:YhYdnadTmbaqhiaxheadhKindndnaiIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:OhExekcjjjj94hEkaEcCthEdndnaiclfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3ka3cqtaEVhEdndnaicwfIdbaYNJbbbZMgO:lJbbb9p9DTmbaO:Oh3xekcjjjj94h3kaeaEa3VBdbaicxfhiaeclfheaKcufgKmbkkawcuazama8Aaxadz:mjjjbgDc32giaDc;j:KM;jb0Ecbyd;y:L:cjbHjjjjbbgeBd3awcvBd2aecbaiz:xjjjbh3avcd4hxdnadTmbdnalTmbaxcdth8Ea8AhEaqhealhKadhAina3aEydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaKIdbaiIdxMUdxaiaKclfIdbaiIdzMUdzaiaKcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaEclfhEaecxfheaKa8EfhKaAcufgAmbxdkka8AhKaqheadhEina3aKydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKaKclfhKaecxfheaEcufgEmbkkdnaDTmba3hiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgKaOaKIdbNUdbaicwfgKaOaKIdbNUdbaicxfgKaOaKIdbNUdbaiczfgKaOaKIdbNUdbaicCfgKaOaKIdbNUdbaic3fhiaecufgembkkcbhEawcuaDcdtgCaDcFFFFi0Egicbyd;y:L:cjbHjjjjbbgeBdaawcoBd2awaicbyd;y:L:cjbHjjjjbbg8EBd8KaecFeaCz:xjjjbh5dnadTmbaoJbbjZJbbjZaY:vaPceSENgOaONhYaxcdthxalheinaYaecN:H:cjbalEgKIdwa3a8AydbgAc32fgiIdC:tgOaONaKIdbaiIdx:tgOaONaKIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna5aAcdtgifgKydbcuSmba8EaifIdbaO9ETmekaKaEBdba8EaifaOUdbka8Aclfh8AaqcxfhqaeaxfheadaEcefgE9hmbkkaba5aCz:wjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd;C:L:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk:H8Modui99lud99Aus998Jjjjjbcji9RgD8KjjjjbcbhqaDcxfcbc;Kbz:xjjjb8AaDcbBdwaD9cb83ibaDcbyd;i:L:cjbBd1eaDcb8Pd;a:L:cjb83ijeaDcbyd;u:L:cjbBd94aDcb8Pd;m:L:cjb83i9WdndnavmbJbbjFhkJbbjFhxJbbjFhmxekaocd4cdthPalhsincbhzinaDcjefazfgHasazfIdbgkaHIdbgxaxak9EEUdbaDc;WbfazfgHakaHIdbgxaxak9DEUdbazclfgzcx9hmbkasaPfhsaqcefgqav9hmbkaDId94aDId1e:thmaDIdtaDId:ee:thxaDId9WaDIdje:thkkJbbbbhOdnar:YgAJq;x8J88MaA:vJbbbbakakJbbbb9DEgkaxaxak9DEgkamamak9DENgxJbbbb9Bmbarc9:f:Yax:vhOkaDcCfhCaDcxfcxfhXcbhzinaDazfaDcjefazfIdbgkaxaDc;WbfazfIdbak:t:tJbbb:;NMUdbazclfgzcx9hmbkcbhQaDarar2gLar2gzcbyd;y:L:cjbHjjjjbbgHBdxaDceBd2aHcbazz:xjjjbgKcbcbadaialaoaraOaDawz:rjjjbcdhYaDcuaLcdtaLcFFFFi0Eg8Acbyd;y:L:cjbHjjjjbbgEBdzaDcdBd2aDcjefcbarz:xjjjb8Acbh3dnaLTmbdnarcb9kmbaKhzaEhHaLhsincbh3aHcbcuazaDcjefarz:AjjjbEBdbazarfhzaHclfhHascufgsmbxdkkaKhPcbh3cbhvindndnaKavar2faDcjefarz:AjjjbTmbcbhHaPhzarhsinazaHazRbbgqfgHcbaqE86bbazcefhzascufgsmbkaEavcdtfa3BdbaHa3fh3xekaEavcdtfcuBdbkaParfhPavcefgvaL9hmbkkdnabTmbaDcua3cotgza3cFFF8F0Ecbyd;y:L:cjbHjjjjbbgQBdCcihYaDciBd2aQcbazz:xjjjb8AaXhCkdnawceGmbaCa8Acbyd;y:L:cjbHjjjjbbg5BdbaDaYcefgzBd2aDcxfazcdtfaLcbyd;y:L:cjbHjjjjbbgzBdbaDaYcdfgYBd2azcbaLz:xjjjbh8EarcufhXdnarci9imbarc9:fhCararcef2aKfcefh8Aceh8Fina8Far2hPa8AhvcehqindnaEaqaPfcdtfydbcuSmbavhzaChHinazazRbbgscuasE86bbazcefhzaHcufgHmbkkavarfhvaqcefgqaX9hmbka8AaLfh8Aa8Fcefg8FaX9hmbkkarce9imbcbh8Acbhqcbhvina8EaqfhscbhzindnasazfgHRbbmbaHce86bba5a8AcdtfaqazfBdba8Acefh8Akarazcefgz9hmbkaqarfhqavcefgvar9hmbka8ATmbaKcefhaaKc9:fhharc9:fhgarci9ih8Jina8Ea5a8Acufg8Acdtfydbgvfcb86bbavar2hPdna8JmbaEavcdtfydbcuSmbaKaPfhHaghqindnaHcefgzRbbgscFe9hmbaHRbbmbcbhskazas86bbazhHaqcufgqmbkaharavcef2fhzaXhsindnazRbbgHcFe9hmbazcefRbbmbcbhHkazaH86bbazcufhzascufgsce9kmbkkaaaPfh8Kavavar9Ug8Lar29Rh8FcbhCindnaCceScuaCEa8Ffgzce9imbazaX9ombcuaCciSaCcdSEa8LfgHce9imbaHaX9ombaEaHar2azfg8McdtfydbcuSmba8Jmbaaa8Mar2fhzcbhqa8KhsaghvinazazRbbgHcbaHaHcFeSEasRbbEgP86bbascefhsazcefhzaPaH7aqVhqavcufgvmbkaqcFeGTmba8Ea8MfgzRbbmbazce86bba5a8Acdtfa8MBdba8Acefh8AkaCcefgCcl9hmbka8AmbkkdnaQTmbaKaEaQadaialaoaraOaDawz:rjjjba3TmbJbbjZaO:vhkawcjjjjlGhPdnawcdGTmbJbbnnaOaON:vh8NakJbbbZNhyaQhzinazczfgsIdbg8PazcCfIdbgx:vhmazcxfgqIdbgIax:vhAazcwfgvIdbg8Rax:vh8SakazydbgHcFrG:ZNhRakaHcq4cFrG:ZNh8UakaHcC4cFrG:ZNh8VdnaxJ:p;c;188Ng8WazcKfIdbMg8X:laxJ:983:g81Ngx9ETmba8Wazc3fIdbMazc8KfIdbg8Ya8Ya8X:vg8YN:tg8Z:lax9ETmba8WazcafIdbMazcyfIdbg8Wa8Wa8X:vg80N:tazc8SfIdba8Wa8YN:tg8Wa8Wa8Z:vg8WN:tg81:lax9ETmba8PJ:p;c;188NazcUfIdb:ta80a8RJ:p;c;188Nazc8WfIdb:tg8PN:ta8WaIJ:p;c;188Nazc80fIdb:ta8Ya8PN:tgIN:ta81:vgxam:tg8Ra8RNa8Pa8X:va8YaIa8Z:va8WaxN:tg8XN:ta80axN:tg8Wa8S:tg8Ya8YNa8XaA:tg8Ya8YNMMa8N9DTmbaxaRaxaR9EEgxakaRMgmaxam9DEhma8Xa8Ua8Xa8U9EEgxaka8UMgAaxaA9DEhAa8Wa8Va8Wa8V9EEgxaka8VMg8Saxa8S9DEh8SkdnaPTmbayaRMhmaya8UMhAaya8VMh8SkasamUdbaqaAUdbava8SUdbazc;abfhza3cufg3mbxdkkdnaPTmbakJbbbZNhxaQhzinazczfaxakazydbgHcFrG:ZNMUdbazcxfaxakaHcq4cFrG:ZNMUdbazcwfaxakaHcC4cFrG:ZNMUdbazc;abfhza3cufg3mbxdkkaQcCfhzinazc98fgHaHIdbazIdbgk:vUdbazc94fgHaHIdbak:vUdbazctfgHaHIdbak:vUdbazc;abfhza3cufg3mbkkcbhsdndnarcd9imbarcufh3aEarcdtfhadnabmbaKcefg8Mararcefgz2fh8JaKazfhba8MaLfh8Ecbhscbh8Kina8Kar2h8La8Mheabh8Aa8Eh8Fa8Jh5cbhXindnaEaXa8LfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbclcbaKaqar2fgzarfRbbEazRbbcb9hVczcbazaLfgzRbbEVc;abcbazarfRbbEVhPaehza8AhHa8Fhqa5hva3hQindnaPclcbaHRbbEazRbbcb9hVczcbaqRbbEVc;abcbavRbbEVgPcetVgCTmbaCcFeSmbasaCRb;W;p:cjbfhskazcefhzaHcefhHaqcefhqavcefhvaQcufgQmbkkaearfhea8Aarfh8Aa8Farfh8Fa5arfh5aXcefgXa39hmbka8MaLfh8MabaLfhba8EaLfh8Ea8JaLfh8Ja8Kcefg8Ka39hmbxdkkJbbjZaO:vgkakJk;x8J88NNh8RawcdGh8EaDIdwhkaDIdlhxaDIdbhmcbhscbhPinaPar2h8KcbhvindnaEava8KfgqcdtgzfgHclfydbaHydbGaaazfgzydbGazclfydbGcuSmbcbh8AclcbaKaqar2fgYarfRbbEaYRbbcb9hVczcbaYaLfg8JRbbEVc;abcba8JarfRbbEVh8Lindna8LclcbaYa8Ag8Mcefg8AfgzarfRbbEazRbbcb9hVczcba8Ja8AfgzRbbEVc;abcbazarfRbbEVg8LcetVgCTmbaCcFeSmbcbhqdndndnaCRb;W;n:cjbcufPdebdka8ETmeaCcC2gz8Ve;W:L:cjbcltaz8Ve;Y:L:cjbcsGVh8FaKa8Mfh5cxhzaDcjefhHinaHaQaEa8Faz4gqce4ceGavfaqcd4ceGaPfar2fgXcdtfydbcotfa5aqceGfaXar2fRbbcotfcnfBdbaHclfhHazc98fgzc989hmbkaDydjegzIdyaDyd:megHIdyMaDyd:eegqIdyaDyd1egXIdyMMg8XaqIdwaXIdwMJbbbZNgANazIdUaHIdUMaqIdUaXIdUMMg8WMg8Sa8SMazIdaaHIdaMaqIdaaXIdaMMg8YaqIdzaXIdzMJbbbZNg8SNMa8SNazId8SaHId8SMaqId8SaXId8SMMgRa8SNazId80aHId80MaqId80aXId80MMg8UMg8Sa8SMazId3aHId3MaqId3aXId3MMg8VaqIdxaXIdxMJbbbZNg8SNMa8SNazId8KaHId8KMaqId8KaXId8KMMg8Za8SNazId8WaHId8WMaqId8WaXId8WMMg80Mg8Sa8SMazIdKaHIdKMaqIdKaXIdKMMgyaANMaANazId88aHId88MaqId88aXId88MMg8PMMM:lgIa8RazIdCaHIdCMaqIdCaXIdCMMN9Ea8XazIdwaHIdwMJbbbZNgANa8WMg8Sa8SMa8YazIdzaHIdzMJbbbZNg8SNMa8SNaRa8SNa8UMg8Sa8SMa8VazIdxaHIdxMJbbbZNg8SNMa8SNa8Za8SNa80Mg8Sa8SMayaANMaANa8PMMM:laIJ;d;1UZN9DGhqxekaKa8Mfh8FcbhzcrhHindnaCaz4ceGTmba8FazceGfazce4ceGavfazcd4aPfar2fgqar2fRbbgXcFeSmbaQaEaqcdtfydbcotfaXcotfc9efRbbaH4ceGTmbcbhqxdkaHcufhHcehqazcefgzcw9hmbkkaCcC2aqcq2fgH8Ve;W:L:cjbgzTmbaHc;Y:L:cjbfhqaKa8MfhCabasc8K2fhHindnasae9pmbaHaQaEazcD4ceGavfazcq4ceGaPfar2fgXcdtfydbcotfaCazcw4ceGfaXar2fRbbcotfgXc9ifIdbamMUdbaHclfaXc9mfIdbaxMUdbaHcwfaXc9qfIdbakMUdbaHcxfamaQaEazcv4ceGavfazco4ceGaPfar2fgXcdtfydbcotfaCazcl4ceGfaXar2fRbbcotfgXc9ifIdbMUdbaHczfaxaXc9mfIdbMUdbaHcCfakaXc9qfIdbMUdbaHcKfamaQaEazce4ceGavfazcd4ceGaPfar2fgXcdtfydbcotfaCazceGfaXar2fRbbcotfgzc9ifIdbMUdbaHc3faxazc9mfIdbMUdbaHcafakazc9qfIdbMUdbkaHc8KfhHascefhsaq8Vebhzaqcdfhqazmbkka8Aa39hmbkkavcefgva39hmbkaPcefgPa39hmbkaDyd2gYTmekaYcdtaDcxffc98fhzinazydbcbyd;C:L:cjbH:bjjjbbazc98fhzaYcufgYmbkkaDcjif8Kjjjjbask;Kxmiue99due99euz99eui99eud99dud99oudnalTmbaocd4hkaqcdGhxarc99fhqarcethmawawMhPcbhsindndnawavaiascdtfgoclfydbak2cdtfgzIdwgHavaoydbak2cdtfgOIdwgA:tgCaCNazIdbgXaOIdbgQ:tgLaLNazIdlgKaOIdlgY:tg8Aa8ANMMgEavaocwfydbak2cdtfgoIdwg3aA:tg5a5NaoIdbg8EaQ:tg8Fa8FNaoIdlgaaY:tghahNMMggaEag9EEgEa3aH:tgHaHNa8EaX:tgHaHNaaaK:tgHaHNMMgHaEaH9EE:rNgHaHMgH:lJbbb9p9DTmbaH:Ohoxekcjjjj94hokdnaLahNa8Aa8FN:tgHaHNa8Aa5NaCahN:tgXaXNaCa8FNaLa5N:tgKaKNMMg3Jbbbb9BmbJbbjZhEdnaoceaoce9kEgoamaoam9iEg8Jcd9imbJbbjZa8J:Z:vhEkarcb9imbaAaDIdw:th8KaYaDIdl:th8LaQaDIdb:th8Ma8Jcba8Jcb9kEh8NdnadTmbaHJbbjZa3:rgA:vgQNg3aAa8Jcefa8Jcdf2:Y:vgANh8EaKaQNgKaANhyaXaQNgXaXaANNh8PcbhIina8Jcba8Jcb9kEcefh8RaEaI:ZNgQaCNa8KMhgaQa8ANa8LMh8SaQaLNa8MMhRcbhzindndnaPaEaz:ZNgQahNa8SMgYNgH:lJbbb9p9DTmbaH:OhOxekcjjjj94hOkaOce91goaqaoaq6Eh8UdndnaPaQa5NagMgHNga:lJbbb9p9DTmbaa:Oh8Vxekcjjjj94h8Vka8Ua8Vce91goaqaoaq6Eg8Wcefar2fcefgoar2h8XdndnaPaQa8FNaRMgQNga:lJbbb9p9DTmbaa:Oh8Yxekcjjjj94h8Ykadaeaocdtfydbcotfaba8Yce91goaqaoaq6Eg8Zfa8XfcefRbbcotfgocnfa8Ucqta8ZcCtVa8WVBdbaoc9efg8Ua8URbbcea8YceGaOcetcdGVa8VcdtclGVtV86bbaoc9ifgOaQaANaOIdbMUdbaoc9mfgOaYaANaOIdbMUdbaoc9qfgOaHaANaOIdbMUdbaoc9ufgOaAaOIdbMUdbdnaxTmbaoc9yfgOa8PaOIdbMUdbaoc9CfgOaKayNaOIdbMUdbaoc9GfgOa3a8ENaOIdbMUdbaoc9KfgOaXayNaOIdbMUdbaoc9OfgOaXa8ENaOIdbMUdbaoc2fgOaKa8ENaOIdbMUdbaoc9WfgOaXaAa3aHNaXaQNaKaYNMMgY:mNgQNaOIdbMUdbaoctfgOaKaQNaOIdbMUdbaoc94fgOa3aQNaOIdbMUdbaoc98fgoaoIdbaYaQN:tUdbka8Razcefgz9hmbka8Jcufh8JaIa8NShoaIcefhIaoTmbxdkkcbh8Vina8Jcba8Jcb9kEcefh8UaEa8V:ZNgAaCNa8KMhYaAa8ANa8LMhHaAaLNa8MMhXcbhoindndnaPaEao:ZNgAahNaHMNgQ:lJbbb9p9DTmbaQ:Ohzxekcjjjj94hzkazce91gzaqazaq6EhzdndnaPaAa5NaYMNgQ:lJbbb9p9DTmbaQ:OhOxekcjjjj94hOkazaOce91gOaqaOaq6Ecefar2fcefar2hzdndnaPaAa8FNaXMNgA:lJbbb9p9DTmbaA:OhOxekcjjjj94hOkabaOce91gOaqaOaq6Efazfcefce86bba8Uaocefgo9hmbka8Jcufh8Ja8Va8NShoa8Vcefh8VaoTmbkkascifgsal6mbkkk:Nvezu8Jjjjjbcjd9Rgb8Kjjjjbcbheabcbcjdz:xjjjbhdc:W:H:cjbhbinabRbbgicC2glabcqf8Veb87e;4:L:cjbalabcdfgv8Peb83e;W:L:cjbaiabcefRbb86b;W;n:cjbadaifce86bbalavabcxfceaetc:F:d;avGEgi8Peb83e;6:L:cjbalai8Vew87e:c:M:cjbabcQfhbaecefgecK9hmbkcbhoinc;Y:L:cjbhrcbhvindnadavfgwRbbce9hmbavcC2c;W:L:cjbfhDcbhbcehqavc;W;n:cjbfhkinabcitc:G:H:cjbfhlcbhbcbheinaeavab4ceGalabfRbbtVheabcefgbcw9hmbkdnadaecFeGgxfgmRbbmbaxcC2c;W:L:cjbfhPcbhbcehsindnaDabcq2gif8VebgbTmbaraifheaPaifhiinaialabcl4csGfRbbcltalabcw4csGfRbbcwtValabcsGfRbbV87ebaicdfhiae8VebhbaecdfheabmbkkcehbasceGhecbhsaembkamce86bbaxakRbb86b;W;n:cjbkcehbaqceGhlcbhqalmbkawcd86bbkarcCfhravcefgvcjd9hmbkaocefgoci9hmbkcbhic;W:L:cjbhvincuhlavhbinalcefhlab8Vebheabcdfhbaembkaial86b;W;p:cjbavcCfhvaicefgicjd9hmbkadcjdf8Kjjjjbk9DeeuabcFeaicdtz:xjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:xjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd;y:L:cjbHjjjjbbgvBdxavcFeaoz:xjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd;C:L:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd;G:L:cjbgeabcifc98GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;G:L:cjbgeabcrfc94GfgbBd;G:L:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;G:L:cjbge9Rcifc98GaefgbBd;G:L:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk6eiucbhidnadTmbdninabRbbglaeRbbgv9hmeaecefheabcefhbadcufgdmbxdkkalav9Rhikaikk;0vdbcj:Gdk;yvFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeeebebbeebbebbebbbeeebbbbebbbbbbbbbbbbbbbbbbbeeeeeeebebbbeeebbeebbbbbebbbbbebebbbbbbbbbbbbbbbdiorbelvlbodveribbbbbbbbbbbbbbbbbbbbbbebbbbbbbbbbbbbbbbbbbbbibbbbbbbbbbbbbbbbbbbbbobbbbbbbbbbbbbbbbbbbbbrbaebbbbbbbbbbbbbbbbbbsd8We8YbbbbbbbhiaebbbbbbQe8Ke9cebbbbbbbbbbbbbbbbLb8KebbbbbbbbbbbbbbbbbbKbbbbbbbbbbbbbbbbbbbbbYeJbilbbbbbbbbbbbbbbbbEe80e8WlbbbbbbzlAbbbbbbb5eJdnibbbbbbai8Kbbbbbbb8Ee9ce8Ylcibbbb8Yebbbbbbbb8FdOlAdbbbbbb80e8Ylbbbbbb88eTi8KiJv8Jlbbbbbbbbbbbb89e9td8Kv9qibbbbndlvaibbbbZd8Li8KvbbbbbbJdTibbbbbb9Pe81b9GvoiBvbbbbbbbbbbbb9Re9JbvoWibbbbvibbbbbbbb9VeWi9Gvbbbbbb8WvBbbbbbbb9:b9ceBvbbbbbbbbbbbbbbbbubWibbbbbbbbbbbbbbbbbb;Wd9hvSrbbbbbbWl9NvbbbbbbFbbbbbbbbbbbbbbbbbbbbbFFuuFFuuFFuuFFuFFFuFFFuFbc;y:Ldkxebbbdbbb;W:Obb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var t,n=WebAssembly.instantiate(a(i),{}).then(function(b){t=b.instance,t.exports.__wasm_call_ctors()});function a(b){for(var M=new Uint8Array(b.length),y=0;y<b.length;++y){var m=b.charCodeAt(y);M[y]=m>96?m-97:m>64?m-39:m+4}for(var v=0,y=0;y<b.length;++y)M[v++]=M[y]<60?e[M[y]]:(M[y]-60)*64+M[++y];return M.buffer.slice(0,v)}function r(b){if(!b)throw new Error("Assertion failed")}function s(b){return new Uint8Array(b.buffer,b.byteOffset,b.byteLength)}function o(b,M,y,m){var v=t.exports.sbrk,P=v(y*4),E=v(y*m*4),C=new Uint8Array(t.exports.memory.buffer);C.set(s(M),E),b(P,E,y,m*4),C=new Uint8Array(t.exports.memory.buffer);var I=new Uint32Array(y);return new Uint8Array(I.buffer).set(C.subarray(P,P+y*4)),v(P-v(0)),I}function l(b,M,y){var m=t.exports.sbrk,v=m(M.length*4),P=m(y*4),E=new Uint8Array(t.exports.memory.buffer),C=s(M);E.set(C,v);var I=b(P,v,M.length,y);E=new Uint8Array(t.exports.memory.buffer);var T=new Uint32Array(y);new Uint8Array(T.buffer).set(E.subarray(P,P+y*4)),m(v-m(0));for(var A=0;A<M.length;++A)M[A]=T[M[A]];return[T,I]}function c(b){for(var M=0,y=0;y<b.length;++y){var m=b[y];M=M<m?m:M}return M}function p(b,M,y,m,v,P,E,C,I){var T=t.exports.sbrk,A=T(4),R=T(y*4),L=T(v*P),U=T(y*4),k=new Uint8Array(t.exports.memory.buffer);k.set(s(m),L),k.set(s(M),U);var F=b(R,U,y,L,v,P,E,C,I,A);k=new Uint8Array(t.exports.memory.buffer);var O=new Uint32Array(F);s(O).set(k.subarray(R,R+F*4));var z=new Float32Array(1);return s(z).set(k.subarray(A,A+4)),T(A-T(0)),[O,z[0]]}function h(b,M,y,m,v,P,E,C,I,T,A,R,L){var U=t.exports.sbrk,k=U(4),F=U(y*4),O=U(v*P),z=U(v*C),H=U(I.length*4),X=U(y*4),V=T?U(v):0,J=new Uint8Array(t.exports.memory.buffer);J.set(s(m),O),J.set(s(E),z),J.set(s(I),H),J.set(s(M),X),T&&J.set(s(T),V);var ee=b(F,X,y,O,v,P,z,C,H,I.length,V,A,R,L,k);J=new Uint8Array(t.exports.memory.buffer);var re=new Uint32Array(ee);s(re).set(J.subarray(F,F+ee*4));var ie=new Float32Array(1);return s(ie).set(J.subarray(k,k+4)),U(k-U(0)),[re,ie[0]]}function d(b,M,y,m,v,P,E,C,I,T,A,R,L){var U=t.exports.sbrk,k=U(4),F=U(v*P),O=U(v*C),z=U(I.length*4),H=U(y*4),X=T?U(v):0,V=new Uint8Array(t.exports.memory.buffer);V.set(s(m),F),V.set(s(E),O),V.set(s(I),z),V.set(s(M),H),T&&V.set(s(T),X);var J=b(H,y,F,v,P,O,C,z,I.length,X,A,R,L,k);V=new Uint8Array(t.exports.memory.buffer),s(M).set(V.subarray(H,H+J*4)),s(m).set(V.subarray(F,F+v*P)),s(E).set(V.subarray(O,O+v*C));var ee=new Float32Array(1);return s(ee).set(V.subarray(k,k+4)),U(k-U(0)),[J,ee[0]]}function g(b,M,y,m){var v=t.exports.sbrk,P=v(y*m),E=new Uint8Array(t.exports.memory.buffer);E.set(s(M),P);var C=b(P,y,m);return v(P-v(0)),C}function x(b,M,y,m,v,P,E,C){var I=t.exports.sbrk,T=I(C*4),A=I(y*m),R=v?I(y*P):0,L=new Uint8Array(t.exports.memory.buffer);L.set(s(M),A),v&&L.set(s(v),R);var U=b(T,A,y,m,R,P,E,C);L=new Uint8Array(t.exports.memory.buffer);var k=new Uint32Array(U);return s(k).set(L.subarray(T,T+U*4)),I(T-I(0)),k}function w(b,M,y,m,v,P,E,C,I){var T=t.exports.sbrk,A=T(4),R=T(y*4),L=T(v*P),U=T(y*4),k=E?T(v):0,F=new Uint8Array(t.exports.memory.buffer);F.set(s(m),L),F.set(s(M),U),E&&F.set(s(E),k);var O=b(R,U,y,L,v,P,k,C,I,A);F=new Uint8Array(t.exports.memory.buffer);var z=new Uint32Array(O);s(z).set(F.subarray(R,R+O*4));var H=new Float32Array(1);return s(H).set(F.subarray(A,A+4)),T(A-T(0)),[z,H[0]]}function f(b,M,y,m,v,P,E){var C=t.exports.sbrk,I=C(y*4),T=C(v*P),A=C(y*4),R=new Uint8Array(t.exports.memory.buffer);R.set(s(m),T),R.set(s(M),A);var L=b(I,A,y,T,v,P,E);R=new Uint8Array(t.exports.memory.buffer);var U=new Uint32Array(L);return s(U).set(R.subarray(I,I+L*4)),C(I-C(0)),U}function u(b,M,y,m,v,P){var E=t.exports.sbrk,C=E(y.byteLength),I=E(M.byteLength),T=new Uint8Array(t.exports.memory.buffer);T.set(s(y),C),T.set(s(M),I);var A=y.byteLength/m,R=b(0,0,I,M.length,C,A,m,v,P),L=E(R*9*4),U=b(L,R,I,M.length,C,A,m,v,P);r(U<=R),T=new Uint8Array(t.exports.memory.buffer);var k=new Float32Array(U*9);return s(k).set(T.subarray(L,L+k.byteLength)),E(C-E(0)),k}var S={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,PreserveFolds:128,ErrorClamped:256,_InternalDebug:1<<30},_={Shell:1,Solve:2,Thicken:0,_InternalDebug:1<<30};return{ready:n,supported:!0,compactMesh:function(b){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0);var M=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),y=l(t.exports.meshopt_optimizeVertexFetchRemap,M,c(b)+1);if(b!==M)for(var m=0;m<M.length;++m)b[m]=M[m];return y},generatePositionRemap:function(b,M){return r(b instanceof Float32Array),r(b.length%M==0),r(M>=3),o(t.exports.meshopt_generatePositionRemap,b,b.length/M,M)},simplify:function(b,M,y,m,v,P){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(m>=0&&m<=b.length),r(m%3==0),r(v>=0);for(var E=0,C=0;C<(P?P.length:0);++C)r(P[C]in S),E|=S[P[C]];var I=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),T=p(t.exports.meshopt_simplify,I,b.length,M,M.length/y,y*4,m,v,E);return T[0]=b instanceof Uint32Array?T[0]:new b.constructor(T[0]),T},simplifyWithAttributes:function(b,M,y,m,v,P,E,C,I,T){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(m instanceof Float32Array),r(m.length==v*(M.length/y)),r(v>=0),r(E==null||E instanceof Uint8Array),r(E==null||E.length==M.length/y),r(C>=0&&C<=b.length),r(C%3==0),r(I>=0),r(Array.isArray(P)),r(v>=P.length),r(P.length<=32);for(var A=0;A<P.length;++A)r(P[A]>=0);for(var R=0,A=0;A<(T?T.length:0);++A)r(T[A]in S),R|=S[T[A]];var L=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),U=h(t.exports.meshopt_simplifyWithAttributes,L,b.length,M,M.length/y,y*4,m,v*4,new Float32Array(P),E,C,I,R);return U[0]=b instanceof Uint32Array?U[0]:new b.constructor(U[0]),U},simplifyWithUpdate:function(b,M,y,m,v,P,E,C,I,T){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(m instanceof Float32Array),r(m.length==v*(M.length/y)),r(v>=0),r(E==null||E instanceof Uint8Array),r(E==null||E.length==M.length/y),r(C>=0&&C<=b.length),r(C%3==0),r(I>=0),r(Array.isArray(P)),r(v>=P.length),r(P.length<=32);for(var A=0;A<P.length;++A)r(P[A]>=0);for(var R=0,A=0;A<(T?T.length:0);++A)r(T[A]in S),R|=S[T[A]];var L=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),U=d(t.exports.meshopt_simplifyWithUpdate,L,b.length,M,M.length/y,y*4,m,v*4,new Float32Array(P),E,C,I,R);if(b!==L)for(var A=0;A<U[0];++A)b[A]=L[A];return U},getScale:function(b,M){return r(b instanceof Float32Array),r(b.length%M==0),r(M>=3),g(t.exports.meshopt_simplifyScale,b,b.length/M,M*4)},simplifyPoints:function(b,M,y,m,v,P){return r(b instanceof Float32Array),r(b.length%M==0),r(M>=3),r(y>=0&&y<=b.length/M),m?(r(m instanceof Float32Array),r(m.length%v==0),r(v>=3),r(b.length/M==m.length/v),x(t.exports.meshopt_simplifyPoints,b,b.length/M,M*4,m,v*4,P||0,y)):x(t.exports.meshopt_simplifyPoints,b,b.length/M,M*4,void 0,0,0,y)},simplifySloppy:function(b,M,y,m,v,P){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(m==null||m instanceof Uint8Array),r(m==null||m.length==M.length/y),r(v>=0&&v<=b.length),r(v%3==0),r(P>=0);var E=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),C=w(t.exports.meshopt_simplifySloppy,E,b.length,M,M.length/y,y*4,m,v,P);return C[0]=b instanceof Uint32Array?C[0]:new b.constructor(C[0]),C},simplifyPrune:function(b,M,y,m){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(m>=0);var v=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b),P=f(t.exports.meshopt_simplifyPrune,v,b.length,M,M.length/y,y*4,m);return P=b instanceof Uint32Array?P:new b.constructor(P),P},remesh:function(b,M,y,m,v){r(b instanceof Uint32Array||b instanceof Int32Array||b instanceof Uint16Array||b instanceof Int16Array),r(b.length%3==0),r(M instanceof Float32Array),r(M.length%y==0),r(y>=3),r(m>=4&&m<=256);for(var P=0,E=0;E<(v?v.length:0);++E)r(v[E]in _),P|=_[v[E]];var C=b.BYTES_PER_ELEMENT==4?b:new Uint32Array(b);return u(t.exports.meshopt_remesh,C,M,y*4,m,P)}}})();var Hi=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a=WebAssembly.validate(t)?o(e):o(i),r,s=WebAssembly.instantiate(a,{}).then(function(u){r=u.instance,r.exports.__wasm_call_ctors()});function o(u){for(var S=new Uint8Array(u.length),_=0;_<u.length;++_){var b=u.charCodeAt(_);S[_]=b>96?b-97:b>64?b-39:b+4}for(var M=0,_=0;_<u.length;++_)S[M++]=S[_]<60?n[S[_]]:(S[_]-60)*64+S[++_];return S.buffer.slice(0,M)}function l(u,S,_,b,M,y,m){var v=u.exports.sbrk,P=b+3&-4,E=v(P*M),C=v(y.length),I=new Uint8Array(u.exports.memory.buffer);I.set(y,C);var T=S(E,b,M,C,y.length);if(T==0&&m&&m(E,P,M),_.set(I.subarray(E,E+b*M)),v(E-v(0)),T!=0)throw new Error("Malformed buffer data: "+T)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},p={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function g(u){var S={object:new Worker(u),pending:0,requests:{}};return S.object.onmessage=function(_){var b=_.data;S.pending-=b.count,S.requests[b.id][b.action](b.value),delete S.requests[b.id]},S}function x(u){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(a)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+f.name+";"+l.toString()+f.toString(),_=new Blob([S],{type:"text/javascript"}),b=URL.createObjectURL(_),M=h.length;M<u;++M)h[M]=g(b);for(var M=u;M<h.length;++M)h[M].object.postMessage({});h.length=u,URL.revokeObjectURL(b)}function w(u,S,_,b,M){for(var y=h[0],m=1;m<h.length;++m)h[m].pending<y.pending&&(y=h[m]);return new Promise(function(v,P){var E=new Uint8Array(_),C=++d;y.pending+=u,y.requests[C]={resolve:v,reject:P},y.object.postMessage({id:C,count:u,size:S,source:E,mode:b,filter:M},[E.buffer])})}function f(u){var S=u.data;self.ready.then(function(_){if(!S.id)return self.close();try{var b=new Uint8Array(S.count*S.size);l(_,_.exports[S.mode],b,S.count,S.size,S.source,_.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:b},[b.buffer])}catch(M){self.postMessage({id:S.id,count:S.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(u){x(u)},decodeVertexBuffer:function(u,S,_,b,M){l(r,r.exports.meshopt_decodeVertexBuffer,u,S,_,b,r.exports[c[M]])},decodeIndexBuffer:function(u,S,_,b){l(r,r.exports.meshopt_decodeIndexBuffer,u,S,_,b)},decodeIndexSequence:function(u,S,_,b){l(r,r.exports.meshopt_decodeIndexSequence,u,S,_,b)},decodeGltfBuffer:function(u,S,_,b,M,y){l(r,r.exports[p[M]],u,S,_,b,r.exports[c[y]])},decodeGltfBufferAsync:function(u,S,_,b,M){return h.length>0?w(u,S,_,p[b],c[M]):s.then(function(){var y=new Uint8Array(u*S);return l(r,r.exports[p[b]],y,u,S,_,r.exports[c[M]]),y})}}})();var M0=()=>new Promise(i=>setTimeout(i,0));async function iu(i,e){await Hi.ready;let t=new TextDecoder,n=new DataView(i);if(t.decode(new Uint8Array(i,0,4))!=="P997")throw new Error("fichier de voiture illisible");let a=n.getUint32(4,!0),r=JSON.parse(t.decode(new Uint8Array(i,8,a))),s=8+a,o=performance.now();for(let l of r.p){let c=[];for(let p of l.g){let h=A=>new Uint8Array(i,s+p.o[A][0],p.o[A][1]),d=p.v,g=new Uint8Array(d*8),x=new Uint8Array(d*4),w=new Uint8Array(d*4),f=new Uint8Array(p.i*4);Hi.decodeVertexBuffer(g,d,8,h(0)),Hi.decodeVertexBuffer(x,d,4,h(1)),Hi.decodeVertexBuffer(w,d,4,h(2)),Hi.decodeIndexBuffer(f,p.i,4,h(3));let u=new Int16Array(x.buffer),S=new Int16Array(d*4);for(let A=0;A<d;A++){let R=u[A*2]/32764,L=u[A*2+1]/32764,U=1-Math.abs(R)-Math.abs(L);if(U<0){let F=R;R=(1-Math.abs(L))*(R<0?-1:1),L=(1-Math.abs(F))*(L<0?-1:1)}let k=32767/Math.hypot(R,L,U);S[A*4]=R*k,S[A*4+1]=L*k,S[A*4+2]=U*k}let _=new mt,b=new Uint16Array(g.buffer),M=new Float32Array(d*3),y=p.e/65535,[m,v,P]=p.lo,E=0,C=0,I=0;for(let A=0;A<d;A++){let R=b[A*4]*y,L=b[A*4+1]*y,U=b[A*4+2]*y;M[A*3]=R+m,M[A*3+1]=L+v,M[A*3+2]=U+P,R>E&&(E=R),L>C&&(C=L),U>I&&(I=U)}_.setAttribute("position",new ot(M,3)),_.setAttribute("normal",new ta(new ea(S,4),3,0,!0)),_.setAttribute("ao",new ot(w,4,!0));let T=4;if(p.t){let A=new Uint8Array(d*4);Hi.decodeVertexBuffer(A,d,4,h(T++));let R=new Uint16Array(A.buffer),L=new Float32Array(d*2);for(let U=0;U<d*2;U++)L[U]=R[U]/65535*p.t[2]+p.t[U%2];_.setAttribute("uv",new ot(L,2))}if(p.c){let A=new Uint8Array(d*4);Hi.decodeVertexBuffer(A,d,4,h(T++)),_.setAttribute("color",new ot(A,4,!0))}_.setIndex(new ot(d<65536?new Uint16Array(new Uint32Array(f.buffer)):new Uint32Array(f.buffer),1)),_.boundingBox=new vn(new j(m,v,P),new j(m+E,v+C,P+I)),_.boundingSphere=_.boundingBox.getBoundingSphere(new Yt),c.push({g:_,m:p.m})}e(l,c),performance.now()-o>30&&(await M0(),o=performance.now())}return r}var au={"997_noir":[[.0016,.0016,.0018],0,.38,1],ambre997:[[.75,.22,.02],0,.12,1],argent997:[[.74,.75,.76],.45,.3,.8],blanc997:[[.74,.74,.72],0,.3],bleu997:[[.01,.1,.42],0,.3],cadre997:[[.02,.021,.022],0,.3,.3],chrome997:[[.72,.73,.74],1,.06],ciel997:[[.045,.045,.047],0,.75],compteur997:[[.55,.54,.5],0,.5],cuir997:[[.012,.012,.012],0,.45],disque997:[[.23,.225,.22],1,.36],etrier997:[[.36,.006,.005],0,.42,.35],fondfeu997:[[.62,.3,.3],.35,.22,.6],fut997:[[.055,.055,.058],.55,.5],grisfeu997:[[.17,.175,.18],.35,.4],inox997:[[.62,.61,.59],1,.12],jante997:[[.5,.505,.51],.75,.3,.7],joint997:[[.004,.004,.004],0,.65],liser997:[[.6,.61,.62],.6,.22],miroir997:[[.82,.84,.86],1,.01],moq997:[[.008,.008,.008],0,.95],nida997:[[.02,.02,.02],.3,.45],or997:[[.78,.5,.1],.75,.32],plast997:[[.01,.01,.011],0,.5],pneu997:[[.016,.016,.017],0,.8],radiateur997:[[.012,.012,.013],.2,.55],refl997:[[.4,.405,.41],.85,.26],repetiteur997:[[.7,.71,.7],0,.16,1],rougeec997:[[.45,.02,.02],0,.3],satin997:[[.009,.009,.01],0,.3,.2],stop997:[[.055,.006,.007],0,.12,1],strie997:[[.2,.205,.21],.5,.42],suie997:[[.003,.003,.003],0,.95],vis997:[[.08,.08,.085],.8,.35],carbone997:[[.02,.0205,.0215],.1,.42,.6],plastg997:[[.032,.032,.0325],0,.56],plasts997:[[.014,.014,.0145],0,.38],plastgris997:[[.04,.04,.041],0,.6],coque997:[[.075,.073,.07],0,.42],caoutchouc997:[[.012,.012,.012],0,.62],alliage997:[[.27,.27,.265],.65,.5],alu997:[[.62,.62,.61],1,.3],acier997:[[.42,.42,.41],1,.34],argentp997:[[.52,.525,.53],.75,.34,.3],cuivre997:[[.22,.085,.04],1,.45],reservoir997:[[.6,.6,.54],0,.42,.2],bleub997:[[.015,.14,.36],0,.42],jaune997:[[.78,.58,.02],0,.45],gris_txt997:[[.42,.42,.42],0,.6],papier997:[[.66,.66,.62],0,.7],moquette997:[[.018,.0175,.0185],0,.97],cuirs997:[[.025,.0248,.0246],0,.46],couture997:[[.26,.26,.255],0,.75],feutre997:[[.052,.052,.054],0,.9],rougetri997:[[.55,.012,.01],0,.34,.3],vertsec997:[[.012,.3,.12],0,.5],blancs997:[[.8,.8,.8],0,.5],lampe997:[[.9,.34,.05],0,.25,.6],sangle997:[[.011,.011,.0115],0,.78],orange997:[[.8,.13,.012],0,.4],ecran997:[[.006,.007,.009],0,.1,1],titane997:[[.115,.108,.1],.35,.45,.1],atlas997:[[1,1,1],0,.5],cadran997:[[1,1,1],0,.42],brosse997:[[1,1,1],.9,.36],fonte_alu:[[.33,.33,.325],.72,.52],fonte_alu_sombre:[[.17,.17,.168],.7,.56],alu_usine:[[.6,.6,.595],1,.27],alu_poli:[[.7,.7,.69],1,.14],acier_usine:[[.47,.465,.455],1,.24],acier_noir:[[.03,.03,.031],.55,.44,.15],acier_forge:[[.16,.155,.15],.85,.5],zingue:[[.5,.5,.49],1,.36],zingue_jaune:[[.46,.36,.16],1,.36],inox_brut:[[.45,.44,.425],1,.33],inox_bleui:[[.4,.33,.28],1,.3],fonte_acier:[[.1,.092,.086],.6,.68],rouille:[[.13,.062,.034],.15,.85],plast_noir:[[.013,.013,.0135],0,.46],plast_grain:[[.021,.021,.0215],0,.66],plast_brun:[[.07,.045,.03],0,.5],caout_noir:[[.0095,.0095,.0095],0,.6],courroie:[[.011,.011,.0115],0,.72],peint_noir:[[.012,.012,.0125],.1,.4,.25],antigravillon:[[.03,.03,.031],0,.82],tole_caisse:[[.0085,.0085,.009],.05,.45,.35],tole_thermique:[[.56,.56,.55],1,.4],ressort_997:[[.016,.016,.018],.1,.42,.3],amorto_997:[[.02,.02,.021],.25,.36,.35],tige_chrome:[[.66,.67,.68],1,.05],etrier_rouge:[[.36,.006,.005],0,.42,.35],plaquette:[[.05,.045,.042],.2,.8],laiton:[[.6,.42,.16],1,.3],cuivre:[[.62,.27,.14],1,.3],faisceau:[[.01,.01,.01],0,.75],etiq_blanche:[[.68,.68,.66],0,.6],jaune_rep:[[.72,.46,.02],0,.42],bleu_rep:[[.015,.12,.42],0,.42],vert_rep:[[.02,.26,.09],0,.42],rouge_rep:[[.42,.015,.012],0,.42],ailettes:[[.1,.1,.102],.6,.5],isolant:[[.05,.05,.052],0,.95],moyeu:[[.36,.355,.345],1,.38],ecran_pcm:[[.006,.007,.009],0,.12,.6],ecran_clim:[[.006,.006,.007],0,.14,.5]},ru={vitre997:[[.004,.006,.006],.36],verre997:[[.02,.02,.02],.05],verrephare997:[[.01,.01,.01],.03],lentille997:[[.02,.022,.022],.1],verrefeu997:[[.055,.001,.001],.3]};var W_={ouv:{value:new ut},iso:{value:0},flop:{value:0},solT:{value:null},solT2:{value:null},solF:{value:1},feux:{value:new Float32Array(16)}};var wi={uAv:{value:new j(0,0,1)},uGa:{value:new j(1,0,0)},uPos:{value:new We},uLis:{value:new ut(60,0,60,0)},uBo:{value:new We(5,-5)},feux:{value:new Float32Array(16)}},S0=`uniform vec3 uAv,uGa;uniform vec2 uPos,uBo;uniform vec4 uLis;
// reflets proches : chauss\xE9e, bas-c\xF4t\xE9s et lisi\xE8res r\xE9elles autour de la voiture
vec3 decor(vec3 R,vec3 ciel,float ru){float a=dot(R,uAv),l=dot(R,uGa),y=R.y;vec3 sC=vec3(9.4,6.75,4.15)*.45,aC=vec3(.66,.78,.98)*2.6;float omb=mix(.18,1.,lum_.r);
if(y<.0){float t=.62/max(-y,.012);float n=uPos.y+l*t,s=uPos.x+a*t;float ro=smoothstep(uBo.y-.6,uBo.y,n)*smoothstep(uBo.x+.6,uBo.x,n);float li=smoothstep(.16,.06,min(abs(n-uBo.x),abs(n-uBo.y)))*(1.-ru);float b=.7+.6*br(vec2(s,n)*.35);vec3 E=(sC*omb+aC)/3.14159;vec3 so=mix(vec3(.085,.088,.034)*b,vec3(.060,.060,.060),ro)*E+li*.35*E;return mix(so,ciel*.55,smoothstep(-.05,.0,y)*.5);}
float d=l>0.?uLis.x-uPos.y:uLis.z+uPos.y,h=l>0.?uLis.y:uLis.w;float t=max(d,2.)/max(abs(l),.02),al_=y*t,s=uPos.x+a*t;float b=br3(vec2(s*.12,l>0.?3.:9.)),b2=br3(vec2(s*.5,al_*.5));float top=h*(.45+b*.75+b2*.25);float fl=.5+ru*5.;float m=smoothstep(top+fl,top-fl,al_)*smoothstep(1.,4.,h)*smoothstep(1400.,300.,t);vec3 dv=normalize(vec3(R.x,0.,R.z)+1e-4);float ecl=smoothstep(.15,-.8,dot(dv,normalize(vec3(uSol.x,0.,uSol.z))));vec3 ar=vec3(.054,.060,.030)*(.30+1.5*b2)*(.5+.6*clamp(al_/max(h,1.),0.,1.))*(sC*(.25+2.0*ecl)+aC)/3.14159;return mix(ciel,ar,m);}
vec3 getIBLRadiance(`,ic=i=>i.replace("#include <envmap_physical_pars_fragment>",rt.envmap_physical_pars_fragment.replace("vec3 getIBLRadiance(",`vec3 lum_=vec3(1.);
`+S0).replace("return envMapColor.rgb * envMapIntensity;","return decor(reflectVec,envMapColor.rgb,roughness)*envMapIntensity;")).replace("vec3 lum_=lumiere(vW.xz);","lum_=lumiere(vW.xz);"),Fl="uniform float feux[16];varying float vFeu,vAo;const vec3 CF[16]=vec3[16](vec3(0.),vec3(1.,.93,.82),vec3(.92,.96,1.),vec3(.92,.96,1.),vec3(1.,.9,.72),vec3(1.,.36,.02),vec3(1.,.36,.02),vec3(1.,.035,.02),vec3(1.,.045,.025),vec3(1.,.95,.88),vec3(1.,.03,.02),vec3(1.,.95,.85),vec3(1.,.04,.025),vec3(1.,.86,.66),vec3(.95,.95,1.),vec3(1.));vec3 lampe(float k){int i=int(vFeu*255.+.5);return i>0&&i<16?CF[i]*feux[i]*k:vec3(0.);}",su="attribute vec4 ao;varying float vAo,vFeu;",ou="vAo=ao.x;vFeu=ao.z;",w0=`float aoV=vAo*vAo;reflectedLight.directDiffuse*=mix(1.,aoV,.6);reflectedLight.directSpecular*=mix(1.,aoV,.7);reflectedLight.indirectDiffuse*=aoV;reflectedLight.indirectSpecular*=computeSpecularOcclusion(saturate(dot(geometryNormal,geometryViewDir)),aoV,material.roughness);
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect*=mix(.25,1.,aoV);
#endif
`,A0=/durites|tubulure|soufflet_adm|boite_air|papillon|goulotte|vase_exp|bavette_baie|tablettes|prises_air|gicleur|touches|commande|^hp_|visserie_baie|alternateur|cloison_baie|insonorisante|reservoir_dir|batterie|outil|fusible|cric|trousse/;async function cu(i,e,t){await nc.ready;let n=new st().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),a={caisse:{},volant:{}},r={},s=0,o=E=>E==="997_noir"?"peinture":E==="vitre997"?"vitre":E==="verrefeu997"?"verrefeu":ru[E]?"verre":"divers",l=null,c=(E,C,I,T)=>{(E[C]??=[]).push({m:I,g:T})},p={};await iu(i,(E,C)=>{let I=E.id||"";if(A0.test(I))return;let T=/^(pneu|jante|disque|etrier)_(av[gd]|ar[gd])$/.exec(I),A=E.pv||[0,0,0];I==="volant"&&E.x&&E.x.mv&&E.x.mv.axe&&(l=new j(...E.x.mv.axe));for(let R of C)if(R.g.translate(...A),R.g.applyMatrix4(n),s+=R.g.index.count/3,T){let L=r[T[2]]??={tourne:{},fixe:{},b:new vn};T[1]==="pneu"&&(R.g.computeBoundingBox(),L.b.union(R.g.boundingBox)),c(T[1]==="etrier"?L.fixe:L.tourne,o(R.m),R.m,R.g)}else c(I==="volant"?a.volant:a.caisse,o(R.m),R.m,R.g);t&&t()});let h=(E,C,I,T,A=ke?.1:.18,R=.0035,L=0)=>{let U=[];for(let{m:fe,g:_e}of E){let me=_e.attributes.position.count,Be=new Float32Array(me*3);for(let De=0;De<me;De++)Be[De*3]=_e.attributes.position.getX(De)-I.x,Be[De*3+1]=_e.attributes.position.getY(De)-I.y,Be[De*3+2]=_e.attributes.position.getZ(De)-I.z;let Ae=new Uint32Array(_e.index.array);if(Ae.length>300)try{if(Mn.simp!=="0"&&!window.PLEIN){let De=new Float32Array(me*3);for(let xe=0;xe<me;xe++)De[xe*3]=_e.attributes.normal.getX(xe),De[xe*3+1]=_e.attributes.normal.getY(xe),De[xe*3+2]=_e.attributes.normal.getZ(xe);Ae=nc.simplifyWithAttributes(Ae,Be,3,De,3,[R,R,R],null,Math.floor(Ae.length*A/3)*3,C,["ErrorAbsolute","Prune"])[0],L&&Ae.length>A*3*me&&(Ae=nc.simplifySloppy(Ae,Be,3,null,Math.max(300,Math.floor(Ae.length*.12/3)*3),1)[0])}}catch{}let Ce=new Int32Array(me).fill(-1),Ge=0;for(let De=0;De<Ae.length;De++){let xe=Ae[De];Ce[xe]<0&&(Ce[xe]=Ge++),Ae[De]=Ce[xe]}U.push({m:fe,g:_e,ps:Be,ix:Ae,ma:Ce,k:Ge})}let k=U.reduce((fe,_e)=>fe+_e.k,0),F=U.reduce((fe,_e)=>fe+_e.ix.length,0);if(!F)return null;let O=new Float32Array(k*3),z=new Int16Array(k*4),H=new Uint8Array(k*4),X=T?new Float32Array(k*3):null,V=T?new Float32Array(k*2):null,J=new Uint32Array(F),ee=0,re=0;for(let fe of U){let _e=fe.g.attributes,me=au[fe.m]||[[.03,.03,.03],0,.6],Be=_e.color&&/fondfeu/.test(fe.m);for(let Ae=0;Ae<fe.ma.length;Ae++){let Ce=fe.ma[Ae];if(Ce<0)continue;let Ge=ee+Ce;if(O.set([fe.ps[Ae*3],fe.ps[Ae*3+1],fe.ps[Ae*3+2]],Ge*3),z.set([_e.normal.getX(Ae)*32767,_e.normal.getY(Ae)*32767,_e.normal.getZ(Ae)*32767],Ge*4),H.set([_e.ao.getX(Ae)*255,_e.ao.getY(Ae)*255,_e.ao.getZ(Ae)*255,_e.ao.getW(Ae)*255],Ge*4),X){let De=/atlas997|cadran997/.test(fe.m)?.05:1;X.set(me[0].map((xe,et)=>xe*De*(Be?_e.color.getComponent(Ae,et):1)),Ge*3),V.set([me[2],me[1]],Ge*2)}}for(let Ae=0;Ae<fe.ix.length;Ae++)J[re++]=fe.ix[Ae]+ee;ee+=fe.k,fe.g.dispose()}let ie=new mt;return ie.setAttribute("position",new ot(O,3)),ie.setAttribute("normal",new ta(new ea(z,4),3,0,!0)),ie.setAttribute("ao",new ot(H,4,!0)),X&&(ie.setAttribute("color",new ot(X,3)),ie.setAttribute("aM",new ot(V,2))),ie.setIndex(new ot(J,1)),ie},d={u:wi,vd:su,v:ou,fd:Fl,ao:w0,apres:ic,fin:"gl_FragColor.a=0.;"},g={peinture:Kt(new oi({color:new je(...e.c),roughness:e.r,metalness:e.m,clearcoat:1,clearcoatRoughness:.018,side:pt,envMapIntensity:3.1,specularIntensity:e.m>.3?1:.25}),{...d,cle:"peinture",fd:Fl+`
`}),divers:Kt(new Ct({vertexColors:!0,side:pt}),{...d,cle:"cdivers",vd:su+"attribute vec2 aM;varying vec2 vM_;",v:ou+"vM_=aM;",fd:Fl+"varying vec2 vM_;",rugosite:"float roughnessFactor=vM_.x;",metal:"float metalnessFactor=vM_.y;",emis:"totalEmissiveRadiance+=lampe(.35+1.9*dot(diffuseColor.rgb,vec3(.33)));"})},x=(E,C,I)=>{let T=new oi({color:new je(...E),roughness:.03,transparent:!0,opacity:C,depthWrite:!1,side:pt,envMapIntensity:1.15});return T.blending=oa,T.blendSrc=Oi,T.blendDst=ki,T.blendSrcAlpha=la,T.blendDstAlpha=Oi,Kt(T,{...d,cle:"verre"+I,ao:"",emis:I?"totalEmissiveRadiance+=lampe(.9);":"",avant:null,fin:"",apres:A=>ic(A).replace("#include <opaque_fragment>","gl_FragColor=vec4(totalSpecular+totalDiffuse*opacity"+(I?"+totalEmissiveRadiance":"")+",clamp(opacity+.35*max(totalSpecular.r,max(totalSpecular.g,totalSpecular.b)),0.,1.));")})};g.vitre=x([.004,.006,.006],.4,0),g.verre=x([.02,.02,.02],.06,0),g.verrefeu=x([.1,.002,.002],.55,1);let w=new Mt,f=new Mt,u=new Mt;w.add(f);let S=new j,_=(E,C,I,T)=>{for(let A in E){let R=h(E[A],A==="divers"?C===f?T*2.2:T:Math.min(T,ke?.003:.001),I,A==="divers",ke?.1:.18,A==="divers"?.0035:.007);if(!R)continue;let L=new Ke(R,g[A]);L.frustumCulled=!1,L.name=A,L.receiveShadow=!g[A].transparent,L.castShadow=!1,L.renderOrder=g[A].transparent?5:3.5,L.userData.toujours=1,C.add(L)}},b=new Pi({colorWrite:!1,depthWrite:!1,side:pt}),M=(E,C,I,T,A)=>{let R=[];for(let k in E)/vitre|verre/.test(k)||R.push(...E[k].filter(F=>/997_noir|pneu|jante|joint/.test(F.m)).map(F=>({m:F.m,g:F.g.clone()})));let L=R.length&&h(R,T,I,!1,A,0,1);if(!L)return;let U=new Ke(L,b);U.castShadow=!0,U.frustumCulled=!1,C.add(U)};M(a.caisse,f,S,.02,.02),_(a.caisse,f,S,ke?.006:.0022);let y=[];for(let E in r){let C=r[E],I=C.b.getCenter(new j),T=new Mt,A=new Mt;T.position.copy(I),T.add(A),M(C.tourne,A,I,.02,.03),_(C.tourne,A,I,ke?.004:.0022),_(C.fixe,T,I,.0025),w.add(T),y.push({dir:T,rot:A,av:E.startsWith("av")?1:0,s:Math.sign(I.x),rayon:(C.b.max.y-C.b.min.y)/2})}let m=new j(0,.35,.94).normalize();{let E=new vn;for(let C in a.volant)for(let I of a.volant[C])I.g.computeBoundingBox(),E.union(I.g.boundingBox);if(!E.isEmpty()){let C=E.getCenter(new j),I=E.getSize(new j);m.set(0,I.z,I.y).normalize(),m.set(0,Math.sin(Math.atan2(I.z,I.y)),-Math.cos(Math.atan2(I.z,I.y))),u.position.copy(C),l&&m.set(l.x,l.z,-l.y).normalize(),_(a.volant,u,C,.002),f.add(u)}}let v=0;w.traverse(E=>{E.isMesh&&(v+=E.geometry.index.count/3)});let P=0;return w.traverse(E=>{E.isMesh&&E.material===b&&(P+=E.geometry.index.count/3)}),{auto:w,caisse:f,roues:y,volant:u,axeVolant:m,mats:g,tri:[Math.round(s),Math.round(v),Math.round(P)]}}async function lu(i,e,t){let[n,a]=await Promise.all([i("pilote.json").then(I=>I.text()).then(JSON.parse),i("pilote.bin").then(I=>I.arrayBuffer())]),r=n.n,s=n.k,o=new Uint16Array(a,0,r*3*(s+1)),l=new Uint16Array(a,r*6*(s+1),n.t*3),c=new Uint8Array(a,r*6*(s+1)+n.t*6,r),p=[],h=[];for(let I=0;I<s;I++){let T=new Float32Array(r*3);for(let R=0;R<r*3;R++)T[R]=o[I*r*3+R]/65535*n.e+n.mn[R%3];let A=new mt;A.setAttribute("position",new ot(T,3)),A.setIndex(new ot(l,1)),A.computeVertexNormals(),p.push(A.attributes.position),h.push(A.attributes.normal)}let d=new Float32Array(r*3),g=new Float32Array(r);for(let I=0;I<r*3;I++)d[I]=o[s*r*3+I]/65535*n.re+n.rm[I%3];for(let I=0;I<r;I++)g[I]=c[I];let x=new mt;x.setAttribute("position",p[(s-1)/2]),x.setAttribute("normal",h[(s-1)/2]),x.setAttribute("repos",new ot(d,3)),x.setAttribute("zone",new ot(g,1)),x.setIndex(new ot(l,1)),x.morphAttributes.position=p,x.morphAttributes.normal=h;let w=new Ct({color:16777215,roughness:.82});w.onBeforeCompile=I=>{e(I),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 repos;attribute float zone;varying vec3 vR;varying float vZ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=repos;vZ=zone;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vR;varying float vZ;
float bande(float x,float c,float l){float w=fwidth(x)+1e-5;return 1.-smoothstep(l-w,l+w,abs(x-c));}`).replace("#include <color_fragment>",`
vec3 p=vR;float ax=abs(p.x);
vec3 encre=vec3(.018,.019,.022),blanc=vec3(.74,.73,.71),rouge=vec3(.50,.012,.012),c=encre;
// \xE9paules et flancs clairs, liser\xE9s rouges
float ep=smoothstep(.0,.004,p.y-(.50+.30*max(0.,.20-ax)));float bras=step(.21,ax);
c=mix(c,blanc,ep*(1.-bras*step(.34,ax)));
float lis=bande(p.y-(.50+.30*max(0.,.20-ax)),.0,.006)*(1.-step(.33,ax));c=mix(c,rouge,lis);
c=mix(c,blanc,bras*step(.34,ax)*bande(p.z,-.005,.017));c=mix(c,rouge,bras*step(.34,ax)*(bande(p.z,.020,.004)+bande(p.z,-.030,.004)));
float jambe=step(p.y,.0);c=mix(c,blanc,jambe*bande(p.z,-.01,.016)*step(.14,ax));c=mix(c,rouge,jambe*(bande(p.z,.013,.004)+bande(p.z,-.033,.004))*step(.14,ax));
// ceinture, fermeture, coutures
c=mix(c,encre*.7,bande(p.y,.155,.021)*step(ax,.24));c=mix(c,vec3(.25),bande(p.x,.0,.003)*step(.16,p.y)*step(0.,p.z)*step(ax,.02));
float zg=smoothstep(.4,.6,vZ)*(1.-smoothstep(1.4,1.6,vZ)),zb=smoothstep(1.4,1.6,vZ)*(1.-smoothstep(2.4,2.6,vZ)),zc=smoothstep(2.4,2.6,vZ);
c=mix(c,vec3(.022),zg);c=mix(c,vec3(.03,.028,.027),zb);c=mix(c,vec3(.03),zc);c=mix(c,vec3(.022),smoothstep(.0,.003,p.y-.640-.10*ax-.12*max(0.,-p.z))*step(ax,.12));
c*=.93+.07*sin(p.y*2600.)*sin(p.x*2600.);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.62,step(.5,vZ));").replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=.55;reflectedLight.indirectSpecular*=.3;")};let f=new Ke(x,w);f.frustumCulled=!1,f.castShadow=!0,f.receiveShadow=!0;let u=new Mt;u.position.set(...n.tete);let S=64,_=48,b=(I,T,A)=>{let R=Math.cos(T),L=Math.sin(I)*R,U=Math.sin(T),k=Math.cos(I)*R,F=.124,O=U>0?.128:.138,z=k>0?.143:.15,H=1/Math.sqrt((L/F)**2+(U/O)**2+(k/z)**2),X=Math.exp(-(((T+.62)/.34)**2))*Math.max(0,Math.cos(I))**2.2;H+=.03*X;let V=Math.exp(-(((T+.75)/.3)**2))*Math.max(0,-Math.cos(I))**2;H-=.012*V;let J=Math.exp(-(((T-.5)/.13)**2))*Math.max(0,Math.cos(I))**6;return H+=.004*J,new j(L,U,k).multiplyScalar(H+A)},M=(I,T,A,R,L,U,k)=>{let F=[],O=[],z=[];for(let X=0;X<=U;X++)for(let V=0;V<=L;V++){let J=I+(T-I)*V/L,ee=A+(R-A)*X/U,re=b(J,ee,k);F.push(re.x,re.y,re.z),O.push(J,ee)}for(let X=0;X<U;X++)for(let V=0;V<L;V++){let J=X*(L+1)+V;z.push(J,J+1,J+L+1,J+1,J+L+2,J+L+1)}let H=new mt;return H.setAttribute("position",new qe(F,3)),H.setAttribute("uv",new qe(O,2)),H.setIndex(z),H.computeVertexNormals(),H},y=new oi({color:16777215,roughness:.32,clearcoat:1,clearcoatRoughness:.04,side:pt});y.onBeforeCompile=I=>{t(I),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA=uv;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA;
float bd(float x,float l){float w=fwidth(x)+1e-5;return 1.-smoothstep(l-w,l+w,abs(x));}`).replace("#include <color_fragment>",`
float a=vA.x,e=vA.y,aa=abs(a);vec3 bl=vec3(.80,.79,.77),en=vec3(.015,.016,.018),ro=vec3(.50,.010,.010),c=bl;
float sx=sin(a)*cos(e);float haut=step(.42,e+.25*(1.-cos(a)));c=mix(c,en,bd(sx,.16)*haut);c=mix(c,ro,(bd(abs(sx)-.21,.022))*haut);
float bas=e+.58-.22*cos(a);c=mix(c,en,1.-smoothstep(-.01,.01,bas));c=mix(c,ro,bd(bas-.05,.022));
// ouverture de visi\xE8re
float vi=smoothstep(1.34,1.32,aa)*smoothstep(-.235,-.225,e+.10*aa*aa*.4)*smoothstep(.455,.445,e+.05*aa);c=mix(c,en*.6,vi);
// a\xE9rations
c=mix(c,en*.4,step(length(vec2((aa-.22)*1.,(e-.62)*2.6)),.07));c=mix(c,en*.4,step(length(vec2(aa*.7,(e+.62)*3.)),.16));
diffuseColor.rgb=c;`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=.62;reflectedLight.indirectSpecular*=.45;clearcoatSpecularIndirect*=.4;")};let m=new Ke(M(-Math.PI,Math.PI,-.98,Math.PI/2,S,_,0),y),v=new Ke(M(-1.3,1.3,-.2,.42,40,14,.0016),new oi({color:329482,roughness:.04,metalness:.25,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.8,iridescence:.6,iridescenceIOR:1.7,side:pt}));for(let I of[-1,1]){let T=b(I*1.42,.1,.004),A=new Ke(new ia(.017,.017,.008,24),new Ct({color:1118740,roughness:.4,metalness:.6}));A.position.copy(T),A.quaternion.setFromUnitVectors(new j(0,1,0),T.clone().normalize()),u.add(A)}v.material.onBeforeCompile=t;let P=new Mt;P.add(m,v),P.children.forEach(I=>{I.castShadow=!0,I.frustumCulled=!1}),P.position.set(0,.06,.026),P.scale.setScalar(.96),u.children.forEach(I=>{I.position.add(P.position)}),u.add(P);let E=new Mt;E.add(f,u),f.updateMorphTargets();let C=n.cles;return{grp:E,tete:u,pose(I,T,A,R){I=Math.max(C[0],Math.min(C[s-1],I));let L=0;for(;L<s-2&&I>C[L+1];)L++;let U=(I-C[L])/(C[L+1]-C[L]);f.morphTargetInfluences.fill(0);let k=(s-1)/2;f.morphTargetInfluences[L]=1-U,f.morphTargetInfluences[L+1]=U,u.rotation.set(A,T,R)}}}var Et=i=>document.querySelector(i),sc="lemans/",ma=ke?{arb:300,ratio:1.25,s:"_t"}:{arb:900,ratio:1.75,s:""},T0=Et("#vue").dataset.voiture||sc+"base_leger.bin",E0=(ke?129e5:156e5)+(window.POIDS||0),hu=0,jr=async(i,e)=>{let t=await fetch(e?i:sc+i+"?3");if(!t.ok)throw Error("fichier manquant : "+i);let n=t.body.getReader(),a=[];for(;;){let{done:r,value:s}=await n.read();if(r)break;a.push(s),hu+=s.length;let o=Math.min(1,hu/E0);Et("#pc").textContent=Math.min(99,Math.round(o*100))+" %",Et("#barre i").style.transform=`scaleX(${o})`}return new Blob(a)},fu=async(i,e={})=>createImageBitmap(await jr(i),{premultiplyAlpha:"none",colorSpaceConversion:"none",...e}),ac=async(i,e,t={})=>{let n=new nn(await fu(i));return n.flipY=!1,n.colorSpace=e?fn:Fn,n.anisotropy=ke?4:12,Object.assign(n,t),n.needsUpdate=!0,n},du=async i=>{let e=await fu(i),t=e.width,n=e.height,a=new OffscreenCanvas(t,n),r=a.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0);let s=new $i(new Uint8Array(r.getImageData(0,0,t,n).data.buffer),t,t,n/t);return s.wrapS=s.wrapT=Qi,s.minFilter=Un,s.magFilter=zt,s.generateMipmaps=!0,s.anisotropy=ke?2:8,s.needsUpdate=!0,e.close(),s},rc=[[0,.45,9,3.4,48,2],[215,.12,8.2,2.5,54,3],[420,-.35,9.5,4.2,50,3],[760,-.75,11,6.5,46,2],[1080,1.05,10.5,4.2,46,1],[1300,.35,8,2.6,54,4],[1750,.05,7.4,2,60,6],[2250,1.25,6.2,1.7,46,.5],[2800,1.72,6.4,1.45,42,0],[3180,.6,12,7,46,3],[3480,-.3,9.5,3.4,52,3],[3850,-1.2,6.2,1.7,46,.5],[4250,-2.55,8.2,1.9,40,0],[4650,-3.3,15,14,44,0],[5080,-5.9,17,15,46,5],[5300,-6.9,10.5,4.6,48,2],[5700,-6.28,7,1.9,62,6],[6150,-5,6.3,1.6,44,.3],[6430,-4.6,6.6,2.2,44,0],[6760,-5.2,12,7.5,46,2],[7e3,-5.9,9.5,4,50,3],[7500,-6.3,6.6,1.8,64,7],[7950,-7.7,6.3,1.5,44,.2],[8400,-7,10,5,48,3],[8880,-6.9,14,9,46,3],[9150,-7.6,9.5,3.6,46,1],[9330,-8.3,9,3.2,46,0],[9700,-7.9,6.2,1.6,44,.3],[10150,-6.5,16,17,46,8],[10650,-6.1,10.5,5,50,4],[11150,-6.6,9.2,3.2,50,3],[11600,-5.8,10,4,48,3],[11950,-3.7,9.5,2.6,40,0],[12200,-3.9,9,2.4,42,0],[12480,-5.3,11,5.5,46,1],[12700,-4.95,9.5,2.1,50,1.5],[12900,-4.3,9,2,48,0],[13080,-5.4,10.5,3.6,50,3],[13300,-6.28,8,2.6,54,4],[13612,-5.83,9,3.4,48,2]],R0=[[215,6],[955,6.1],[6436,5.8],[7694,6.1],[8257,6.1],[9133,6.1],[9547,6.1],[11013,6.1],[12165,5.4],[12799,6.1]],uu=[[0,"Chicane Dunlop"],[160,"Passerelle"],[330,"La Chapelle"],[560,"Esses de la For\xEAt"],[880,"Tertre Rouge"],[1270,"Hunaudi\xE8res"],[3150,"Premi\xE8re chicane"],[3450,"Hunaudi\xE8res"],[5140,"Seconde chicane"],[5420,"Hunaudi\xE8res"],[6640,"Virage de Mulsanne"],[7e3,"Vers Indianapolis"],[8840,"Indianapolis"],[9200,"Arnage"],[9400,"Vers les virages Porsche"],[10600,"Virages Porsche"],[11500,"Virage Corvette"],[11800,"Maison Blanche"],[12330,"Chicanes Ford"],[12640,"Ligne des stands"],[13120,"Courbe Dunlop"]];function C0(){let i=(Mn.c||"").split(",").map(Number);return i.length===3&&i.every(Number.isFinite)?{c:i,m:+Mn.m||0,r:+Mn.r||.38}:{c:[.0016,.0016,.0018],m:0,r:.38}}async function I0(){let i=new Wo({antialias:ke,powerPreference:"high-performance",preserveDrawingBuffer:!!Mn.essai});i.shadowMap.enabled=!0,i.shadowMap.type=sa,i.info.autoReset=!1;let e=+Mn.expo||1;i.toneMapping=ke?Ir:Ln,i.toneMappingExposure=e*.92,Et("#vue").append(i.domElement),i.domElement.addEventListener("webglcontextlost",W=>{W.preventDefault(),pu("Le navigateur a coup\xE9 la 3D. Recharge la page.")});let[t,n,a,r,s,o,l,c,p,h]=await Promise.all([jr("circuit.json").then(W=>W.text()).then(JSON.parse),jr("circuit.bin").then(W=>W.arrayBuffer()),du(`detail${ma.s}.webp`),ac("lumiere.webp"),ac(`ciel${ma.s}.webp`,0,{wrapS:Qi}),ac(`loin${ma.s}.webp`,1),ac(`feuilles${ma.s}.webp`),du(`detail_n${ma.s}.webp`),jr(T0,1).then(async W=>{let ae=new Uint8Array(await W.slice(0,2).arrayBuffer());return ae[0]===31&&ae[1]===139&&(W=(B=>({arrayBuffer:()=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}))(W)),W.arrayBuffer()}),lu(jr,W=>Jo(W,{fin:"gl_FragColor.a=0.;",ao:"reflectedLight.indirectDiffuse*=.55;reflectedLight.indirectSpecular*=.3;"}),W=>Jo(W,{u:wi,apres:ic,fin:"gl_FragColor.a=0.;"}))]);Et("#pc").textContent="Mise en place",await new Promise(W=>setTimeout(W,30));let d={f4:Float32Array,i2:Int16Array,u1:Uint8Array},g={M:t,N:t.N};for(let[W,ae]of Object.entries(t))Array.isArray(ae)&&ae.length===3&&d[ae[2]]&&(g[W]=new d[ae[2]](n,ae[0],ae[1]));let x=g.N,w=g.axe,f=g.car;g.gauche=W=>{let ae=(W-1+x)%x*6,$=(W+1)%x*6,le=w[$]-w[ae],Ee=w[$+2]-w[ae+2],Ue=Math.hypot(le,Ee);return{x:Ee/Ue,z:-le/Ue}},g.alt=W=>w[(W%x+x)%x*6+1],g.tuile=new Map(t.tuiles.map((W,ae)=>[W[0]+","+W[1],ae])),g.sol=(W,ae,$)=>{let le=W+t.o[0],Ee=t.o[1]-ae,Ue=Math.floor(le/200)*200,tt=Math.floor(Ee/200)*200,Qe=g.tuile.get(Ue+","+tt);if(Qe===void 0){if($!==void 0)return $;let ga=en((le-491e3)/20,0,189.9),Wi=en((6766600-Ee)/20,0,329.9),D=ga|0,q=Wi|0,te=ga-D,K=Wi-q,Q=q*191+D;return((g.zl[Q]*(1-te)+g.zl[Q+1]*te)*(1-K)+(g.zl[Q+191]*(1-te)+g.zl[Q+192]*te)*K)/100}let ct=(le-Ue)/2.5,wt=(tt+200-Ee)/2.5,Wt=Math.min(79,ct|0),sn=Math.min(79,wt|0),Dt=ct-Wt,$n=wt-sn,jt=Qe*6561+sn*81+Wt,qt=g.zt;return((qt[jt]*(1-Dt)+qt[jt+1]*Dt)*(1-$n)+(qt[jt+81]*(1-Dt)+qt[jt+82]*Dt)*$n)/100};let u=new Map;for(let W=0;W<x;W+=2){let ae=Math.floor(w[W*6]/50)+","+Math.floor(w[W*6+2]/50);(u.get(ae)||u.set(ae,[]).get(ae)).push(W)}g.proche=(W,ae)=>{let $=1e18,le=0,Ee=Math.floor(W/50),Ue=Math.floor(ae/50);for(let Qe=0;Qe<8;Qe++){for(let ct=-Qe;ct<=Qe;ct++)for(let wt=-Qe;wt<=Qe;wt++){if(Math.max(Math.abs(ct),Math.abs(wt))!==Qe)continue;let Wt=u.get(Ee+ct+","+(Ue+wt));if(Wt)for(let sn of Wt){let Dt=(w[sn*6]-W)**2+(w[sn*6+2]-ae)**2;Dt<$&&($=Dt,le=sn)}}if($<(Qe*50)**2)break}if($>1e17)for(let Qe=0;Qe<x;Qe+=20){let ct=(w[Qe*6]-W)**2+(w[Qe*6+2]-ae)**2;ct<$&&($=ct,le=Qe)}let tt=g.gauche(le);return[le,Math.sqrt($),(W-w[le*6])*tt.x+(ae-w[le*6+2])*tt.z]};let S=[];{let W=0;for(let ae of t.bat){let $=[];for(let le=0;le<ae.n;le++)$.push([g.batp[(W+le)*2],g.batp[(W+le)*2+1]]);W+=ae.n,S.push($)}}g.obst=(W,ae,$)=>S.some(le=>{let Ee=!1;for(let Ue=0,tt=le.length-1;Ue<le.length;tt=Ue++){let Qe=le[Ue],ct=le[tt];Qe[1]>$!=ct[1]>$&&W<(ct[0]-Qe[0])*($-Qe[1])/(ct[1]-Qe[1])+Qe[0]&&(Ee=!Ee)}return Ee}),Od(...t.soleil),s.generateMipmaps=!0,s.minFilter=Un,cn.tCiel.value=s,cn.tLum.value=r,cn.uLum.value.set(t.lum[0],t.lum[1],1/t.lum[2],1/t.lum[3]),cn.tD.value=a,cn.tDN.value=c;let _=new qn,b=new xn(48,1,.4,5200),M=kd();Bd(i,_,M);let y=zd(_),m=Gd(g,o);_.add(m);let v=Hd(g);_.add(v);let P=jd(g);_.add(P);let E=new ec(g,P.userData),C=Zd(g,E.special);_.add(C);let I=E.objets();_.add(I);let T=tu(g,l,i);_.add(T);let A=ke?null:nu(g);A&&_.add(A);let R=await cu(p,C0());R.caisse.add(h.grp),_.add(R.auto);{let W=document.createElement("canvas");W.width=128,W.height=256;let ae=W.getContext("2d"),$=ae.createImageData(128,256);for(let Ee=0;Ee<256;Ee++)for(let Ue=0;Ue<128;Ue++){let tt=Math.max(Math.abs(Ue-63.5)-26,0)/34,Qe=Math.max(Math.abs(Ee-127.5)-86,0)/38,ct=Math.max(0,1-Math.hypot(tt,Qe)),wt=(Ee*128+Ue)*4;$.data[wt]=$.data[wt+1]=$.data[wt+2]=ct*ct*(3-2*ct)*255,$.data[wt+3]=255}ae.putImageData($,0,0);let le=new Ke(new Jn(2.6,5.3).rotateX(-Math.PI/2),new Pi({color:0,alphaMap:new br(W),transparent:!0,opacity:.66,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-20,toneMapped:!1}));le.position.set(0,.024,-1.15),le.renderOrder=3,R.auto.add(le)}let L=new Ft({transparent:!0,blending:oa,blendSrc:Cr,blendDst:ki,blendSrcAlpha:la,blendDstAlpha:Oi,depthWrite:!1,uniforms:{a:{value:0},l:{value:1}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float a,l;void main(){float r=length(p);vec3 c=mix(vec3(.050),vec3(.13),smoothstep(.17,.06,r));c=mix(c,vec3(.24),smoothstep(.058,.05,r));c=mix(c,vec3(.34),smoothstep(.212,.226,r)*smoothstep(.243,.236,r));c*=.75+.6*max(p.y,0.)/.25;float al=a*smoothstep(.244,.236,r)*mix(.62,.86,smoothstep(.2,.24,r));gl_FragColor=vec4(c*l,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let W of R.roues){let ae=new Ke(new vr(.245,48),L);ae.rotation.y=W.s*Math.PI/2,ae.position.x=W.s*.112,ae.renderOrder=4,W.dir.add(ae)}let U=t.tuiles.map((W,ae)=>{let $={k:ae,x:W[0]-t.o[0],z:-(W[1]+200-t.o[1]),nom:W[0]+"_"+W[1],etat:0,s:[]};for(let le=0;le<x;le+=20){let Ee=w[le*6]-$.x,Ue=w[le*6+2]-$.z;Ee>-90&&Ee<290&&Ue>-90&&Ue<290&&$.s.push(le)}return $}),k=0,F=(W,ae)=>{let $=1e9;for(let le of W.s){let Ee=(le-ae+x*1.5)%x-x/2;$=Math.min($,Ee<0?-Ee*2.2:Ee)}return $},O=async W=>{W.etat=1,k++;try{let ae=async(Ee,Ue,tt)=>{let Qe=await createImageBitmap(await fetch(sc+"sol/"+Ee+".webp?3").then(wt=>{if(!wt.ok)throw 0;return wt.blob()}),{colorSpaceConversion:"none",...ke?{resizeWidth:tt,resizeHeight:tt}:{}}),ct=new nn(Qe);return ct.flipY=!1,ct.colorSpace=Ue?fn:Fn,ct.anisotropy=ke?4:8,ct.needsUpdate=!0,ct},[$,le]=await Promise.all([ae(W.nom,1,512),ae(W.nom+"_m",0,256)]);W.mesh=new Ke(Vd(g.zt,W.k),Pl($,le)),W.tx=[$,le],W.mesh.position.set(W.x,0,W.z),W.mesh.receiveShadow=!0,_.add(W.mesh),W.etat=2}catch{W.etat=0,W.rate=(W.rate||0)+1}k--},z=W=>{_.remove(W.mesh),W.mesh.geometry.setIndex(null),W.mesh.geometry.dispose(),W.mesh.material.dispose();for(let ae of W.tx)ae.dispose(),ae.source.data.close?.();W.mesh=W.tx=null,W.etat=0},H=W=>{for(let[ae,$]of U.map(le=>[F(le,W),le]).sort((le,Ee)=>le[0]-Ee[0]))$.etat===2&&ae>1700?z($):$.etat===0&&ae<(ke?750:1200)&&k<5&&($.rate||0)<4&&O($)},X=9,V=W=>f[W*X+1],J=t.tour,ee=new Float64Array(x+1),re=new Float64Array(x*3);for(let W=0;W<x;W++){let ae=W*6,$=g.gauche(W),le=f[W*X];re.set([w[ae]+$.x*le,f[W*X+8],w[ae+2]+$.z*le],W*3)}for(let W=0;W<x;W++){let ae=(W+1)%x;ee[W+1]=ee[W]+Math.hypot(re[ae*3]-re[W*3],re[ae*3+2]-re[W*3+2])}let ie=W=>(W%x+x)%x,fe=(W,ae)=>{W=ie(W);let $=Math.floor(W),le=W-$,Ee=($-1+x)%x,Ue=($+1)%x,tt=($+2)%x,Qe=ct=>{let wt=re[Ee*3+ct],Wt=re[$*3+ct],sn=re[Ue*3+ct],Dt=re[tt*3+ct];return Wt+.5*le*(sn-wt+le*(2*wt-5*Wt+4*sn-Dt+le*(3*(Wt-sn)+Dt-wt)))};return ae.set(Qe(0),Qe(1),Qe(2))},_e=(W,ae)=>{W=ie(W);let $=Math.floor(W);return Vi(f[$*X+ae],f[($+1)%x*X+ae],W-$)},me=(W,ae,$)=>{let le=0;for(let Ee=-2;Ee<=2;Ee++)le+=_e(W+Ee*$/2,ae);return le/5},Be=(W,ae)=>{W=ie(W);let $=Math.floor(W);return Vi(w[$*6+ae],w[($+1)%x*6+ae],W-$)},Ae=0,Ce=W=>{for(W=(W%J+J)%J,V(Ae)>W&&(Ae=0);Ae<x-1&&V(Ae+1)<=W;)Ae++;let ae=Ae<x-1?V(Ae+1):J,$=V(Ae),le=f[Ae*X+2],Ee=f[(Ae+1)%x*X+2],Ue=(W-$)/(ae-$);return Ae+en(Ue*(2*le+(Ee-le)*Ue)/(le+Ee),0,1)},Ge=[0,2].map(W=>{let ae=new Float32Array(x),$=new Float32Array(x);for(let le=0;le<x;le++){let Ee=1e9;for(let Ue=-30;Ue<=30;Ue+=2)Ee=Math.min(Ee,g.lis[(le+Ue+x)%x*4+W]);ae[le]=en(Ee-1.6,5.5,13)}for(let le=0;le<3;le++){let Ee=0;for(let Ue=-16;Ue<=16;Ue++)Ee+=ae[(Ue+x)%x];for(let Ue=0;Ue<x;Ue++)$[Ue]=Ee/33,Ee+=ae[(Ue+17)%x]-ae[(Ue-16+x)%x];[ae,$]=[$,ae]}return ae}),De=(W,ae)=>{W=ie(W);let $=Math.floor(W);return Vi(Ge[ae][$],Ge[ae][($+1)%x],W-$)},xe={az:0,h:0,d:1,rep:0,mode:0},et={},rn=new j,At=new j,yt=new j,St=new j,Gt=new j,Y=new st,Ht=new j,gt=new j,_t=new j,ye=new ut;function Pt(W,ae){let $=Ce(W),le=_e($,2);fe($+1.17,rn),fe($+1.17-2.35,At),yt.subVectors(rn,At).normalize();let Ee=me($,7,6),Ue=Be($,3);St.set(yt.z,0,-yt.x).normalize(),St.y=Ue,St.normalize(),Gt.crossVectors(yt,St).normalize(),St.crossVectors(Gt,yt).normalize();let tt=Ee*le*le,Qe=(me($+5,2,6)-me($-5,2,6))/10*le,ct=-tt*.0022;Y.makeBasis(St,Gt,yt),R.auto.quaternion.setFromRotationMatrix(Y),R.auto.rotateY(ct),R.auto.position.copy(rn).addScaledVector(Gt,.014);let wt=(Math.sin($*.9)+Math.sin($*2.3+1)*.6+Math.sin($*5.1)*.35)*.0011*en(le/50,.2,1.2);R.caisse.rotation.set(-Qe*.0016+wt*.35,0,tt*.0021+wt*.5),R.caisse.position.y=wt*1.6-.004;let Wt=Math.atan(2.35*me($+1,7,3))+tt*9e-4,sn=en(Wt*15,-2.3,2.3),Dt=Math.floor($);for(let qt of R.roues)qt.rot.rotation.x=(ee[Dt]+$-Dt)/qt.rayon%(Math.PI*2),qt.av&&(qt.dir.rotation.y=Wt);R.volant.quaternion.setFromAxisAngle(R.axeVolant,sn),h.pose(-sn,en(me($+28,7,16)*7,-.42,.42),.03+Qe*.004,tt*.004);let $n=_e($,6),jt=wi.feux.value;jt[1]=1.2,jt[2]=1.6,jt[7]=.75,jt[8]=jt[12]=$n>.04?3.4:0,jt[11]=.25,L.uniforms.a.value=Gr(9,32,le),L.uniforms.l.value=1.5,et={x:$,v:le,dep:yt.clone().multiplyScalar(le/165),g:Math.round(f[Dt*X+3]),rpm:_e($,4),gaz:_e($,5),fr:$n,ay:tt,al:Qe,Kc:Ee,t:W};for(let qt=0;qt<4;qt++)ye.setComponent(qt,Vi(g.lis[Dt*4+qt],g.lis[(Dt+1)%x*4+qt],$-Dt));wi.uLis.value.lerp(ye,ae>0?Math.min(1,ae*5):1),wi.uAv.value.copy(yt).setY(0).normalize(),wi.uGa.value.copy(St).setY(0).normalize(),wi.uPos.value.set($,_e($,0)),wi.uBo.value.set(Be($,4),Be($,5)),cn.uVoit.value.copy(R.auto.position),Xe($,le,W)}function Xe(W,ae,$){let le,Ee,Ue,tt,Qe;if(xe.mode===0||xe.mode===3){let be=0;for(;be<rc.length-2&&W>=rc[be+1][0];)be++;let Re=rc[be],ze=rc[be+1],Je=Gr(0,1,(W-Re[0])/(ze[0]-Re[0]));[le,Ee,Ue,tt,Qe]=[1,2,3,4,5].map(lt=>Vi(Re[lt],ze[lt],Je))}else[le,Ee,Ue,tt,Qe]=xe.mode===1?[0,7.4,2.3,56,5]:[.25,24,26,44,9];le+=xe.az+Math.sin($*.31)*.05,Ue=Math.max(.6,Ue+xe.h+Math.sin($*.43+1)*.12),Ee*=xe.d;let ct=me(W,2,40),wt=(me(W+16,2,20)-me(W-16,2,20))/32*ct;Ee=Math.max(4.2,Ee+en(wt*.1,-1.1,.9)),tt+=en((ct-40)*.09,-3,5),b.aspect<1&&(tt=Math.min(78,2*Math.atan(Math.tan(tt*Math.PI/360)*1.45)*180/Math.PI),Ee*=1.08),fe(W+14,Ht),fe(W-9,gt),Ht.sub(gt).setY(0).normalize();let Wt=Ht.z,sn=-Ht.x,Dt=-Math.cos(le)*Ee+Math.min(1.2,ae*.012),$n=Math.sin(le)*Ee,jt=W+Dt,qt=Gr(10,16,Ue),ga=Vi(De(jt,0),40,qt),Wi=Vi(De(jt,1),40,qt),D=(be,Re)=>{let ze=Re-be;return ze>1.5?be:Re-1.5*Math.exp((ze-1.5)/1.5)},q=_e(W,0)+$n;q=q>0?D(q,ga):-D(-q,Wi);let te=99;for(let[be,Re]of R0)te=Math.min(te,Re-1.5+Gr(22,120,Math.abs((jt-be+x*1.5)%x-x/2))*60);Ue=Math.min(Ue,te),_t.copy(R.auto.position).addScaledVector(yt,-1.17);let K=_t.x+Ht.x*Dt+Wt*(q-_e(W,0)),Q=_t.z+Ht.z*Dt+sn*(q-_e(W,0)),we=Math.max(R.auto.position.y+Ue,(Be(jt-6,1)+Be(jt,1)+Be(jt+6,1))/3+Math.min(Ue,1),g.sol(K,Q)+.55);b.position.set(K,we,Q),gt.copy(_t).addScaledVector(yt,Qe).addScaledVector(Gt,.62),b.up.set(0,1,0),b.lookAt(gt);let Le=en(ae/70,0,1)*55e-5;b.rotateZ(en(me(W+4,7,30)*ct*ct*.0045,-.07,.07)*Math.cos(le)+Math.sin($*.7)*.004),b.rotateX(Le*(Math.sin($*23.1)+.6*Math.sin($*37.7+1))),b.rotateY(Le*(Math.sin($*19.3+2)+.6*Math.sin($*41.1))),b.fov=tt,b.updateProjectionMatrix(),b.updateMatrixWorld()}let Ze=()=>{let W=b.position,ae=[P,C,I,v,T];for(let $ of ae)for(let le of $.children){let Ee=le.userData;if(Ee.toujours||!Ee.R)continue;let Ue=Ee.c,tt=le.position.x+(Ue?Ue.x:0),Qe=le.position.z+(Ue?Ue.z:0);le.visible=Math.hypot(tt-W.x,Qe-W.z)-(Ee.r||0)<Ee.R}for(let $ of T.children)$.userData.l&&($.castShadow=Math.hypot($.position.x-W.x,$.position.z-W.z)-$.userData.r<(ke?90:200));cn.uCam.value.copy(W);for(let $ of U)if($.mesh){let le=Math.hypot($.x+100-W.x,$.z+100-W.z),Ee=Hr[le<330?0:le<800?1:2];$.mesh.geometry.index!==Ee&&$.mesh.geometry.setIndex(Ee)}},B=ke?null:new $o(i),N=Math.min(devicePixelRatio||1,ma.ratio),Z=()=>{i.setPixelRatio(N),i.setSize(innerWidth,innerHeight),b.aspect=innerWidth/innerHeight,B&&B.taille(i.domElement.width,i.domElement.height)};addEventListener("resize",Z),Z();let ue=Et("#plan");{let W=1e9,ae=1e9,$=-1e9,le=-1e9;for(let tt=0;tt<x;tt++)W=Math.min(W,w[tt*6]),$=Math.max($,w[tt*6]),ae=Math.min(ae,w[tt*6+2]),le=Math.max(le,w[tt*6+2]);let Ee=100/Math.max($-W,le-ae),Ue=[];ue.setAttribute("viewBox",`-6 -6 ${($-W)*Ee+12} ${(le-ae)*Ee+12}`);for(let tt=0;tt<x;tt+=40)Ue.push(((w[tt*6]-W)*Ee).toFixed(1)+" "+((w[tt*6+2]-ae)*Ee).toFixed(1));ue.querySelector("path").setAttribute("d","M"+Ue.join("L")+"Z"),xe.pl=(tt,Qe)=>ue.querySelector("circle").setAttribute("transform",`translate(${(tt-W)*Ee} ${(Qe-ae)*Ee})`)}let ce=W=>Math.floor(W/60)+":"+String(Math.floor(W%60)).padStart(2,"0")+"."+Math.floor(W*10%10),pe=Mn.t?+Mn.t:V(12655),Me=V(Ya),se=!1,oe=0,ve=()=>{Et("#vit").textContent=Math.round(et.v*3.6),Et("#rap").textContent=et.g;let W=((et.t-Me)%J+J)%J;W<J*.9&&(se=!0),Et("#tps").textContent=se?ce(W):"0:00.0";let ae=uu[0][1];for(let[$,le]of uu)et.x>=$&&(ae=le);Et("#lieu").textContent!==ae&&(Et("#lieu").textContent=ae),Et("#reg i").style.transform=`scaleX(${en((et.rpm-1e3)/6400,0,1)})`,xe.pl(R.auto.position.x,R.auto.position.z)},Te=Et("audio");Te.src=sc+"moteur.m4a";let G,ne={},de=!1,ge=()=>{if(!G){G=new(window.AudioContext||webkitAudioContext);let W=G.createMediaElementSource(Te);ne.f=G.createBiquadFilter(),ne.f.type="lowpass",ne.f.frequency.value=9e3,ne.p=G.createStereoPanner?G.createStereoPanner():G.createGain(),ne.d=G.createDelay(1),ne.g=G.createGain(),ne.g.gain.value=.9,W.connect(ne.f).connect(ne.d).connect(ne.p).connect(ne.g).connect(G.destination)}G.resume?.()},Se=()=>{ge(),Te.currentTime=pe%J,Te.play().then(()=>Et("#son").removeAttribute("data-off")).catch(()=>{Et("#son").dataset.off=1})};Et("#son").onclick=()=>{Te.paused?(de=!1,Te.muted=!1,Se()):(de=!de,Te.muted=de,de?Et("#son").dataset.off=1:Et("#son").removeAttribute("data-off")),Et("#son").setAttribute("aria-pressed",!de)};let Ne=["Drone libre","Poursuite","Vue haute"];Et("#cam").onclick=()=>{xe.mode=(xe.mode+1)%3,xe.az=xe.h=0,xe.d=1,Et("#cam span").textContent=Ne[xe.mode]};let He=i.domElement,he=new Map,nt=0;He.addEventListener("pointerdown",W=>{he.set(W.pointerId,[W.clientX,W.clientY]),He.setPointerCapture(W.pointerId)}),He.addEventListener("pointermove",W=>{let ae=he.get(W.pointerId);if(ae){if(he.size===1&&(xe.az-=(W.clientX-ae[0])*.006,xe.h=en(xe.h+(W.clientY-ae[1])*.03,-3,18)),ae[0]=W.clientX,ae[1]=W.clientY,he.size===2){let[$,le]=[...he.values()],Ee=Math.hypot($[0]-le[0],$[1]-le[1]);nt&&(xe.d=en(xe.d*nt/Ee,.5,2.6)),nt=Ee}xe.rep=performance.now()}});for(let W of["pointerup","pointercancel"])He.addEventListener(W,ae=>{he.delete(ae.pointerId),nt=0,xe.rep=performance.now()});He.addEventListener("wheel",W=>{W.preventDefault(),xe.d=en(xe.d*Math.exp(W.deltaY*8e-4),.5,2.6),xe.rep=performance.now()},{passive:!1});let Oe=()=>{parent!==window?parent.postMessage("lemans:fin","*"):location.href=ke?"telephone.html":"pc.html"};Et("#fin")&&(Et("#fin").onclick=Oe),addEventListener("keydown",W=>{W.key==="Escape"?Oe():W.key==="c"?Et("#cam").click():W.key==="m"&&Et("#son").click()});let Ie=0,at=[],kt=0,mn=(W,ae)=>{Pt(W,ae),Ze(),cn.uT.value=W,T.userData.maj(b),A&&A.userData.maj(et.x,!!Mn.essai),i.info.reset(),B?B.rend(_,b,e,et.dep):i.render(_,b)},Za=W=>{requestAnimationFrame(Za);let ae=Ie?Math.min(.1,(W-Ie)/1e3):.016;if(Ie=W,!document.hidden){if(!Te.paused&&!Te.seeking&&Te.readyState>2){let $=Te.currentTime-pe;pe+=ae+(Math.abs($)>.35?$:$*.06)}else pe+=ae;if((pe>=J||Te.ended)&&(pe%=J,(!Te.paused||Te.ended)&&(Te.currentTime=pe,Te.play().catch(()=>{}))),!he.size&&xe.mode===0&&performance.now()-xe.rep>2500){let $=Math.exp(-ae*1.6),le=((xe.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;xe.az=le*$,xe.h*=$,xe.d=1+(xe.d-1)*$}if(mn(pe,ae),G){let $=b.position.distanceTo(R.auto.position),le=G.currentTime;Ht.copy(R.auto.position).sub(b.position).applyQuaternion(b.quaternion.clone().invert()),ne.p.pan&&ne.p.pan.setTargetAtTime(en(Ht.x/$*.75,-.7,.7),le,.08),ne.g.gain.setTargetAtTime(en(9/($+3),.25,.95),le,.08),ne.d.delayTime.setTargetAtTime($/343,le,.12),gt.copy(b.position).sub(R.auto.position),ne.f.frequency.setTargetAtTime(9500-5200*(.5-.5*Math.cos(Math.atan2(gt.dot(St),-gt.dot(yt)))),le,.1)}if(W-oe>80&&(oe=W,ve()),kt++%12===0&&H(et.x),at.push(ae),at.length>=50){let $=at.sort((Ee,Ue)=>Ee-Ue)[25],le=Math.min(devicePixelRatio||1,ma.ratio);at=[],$>.024&&N>.7?(N=Math.max(.7,N*.85),Z()):$<.0125&&N<le&&(N=Math.min(le,N*1.1),Z())}}};Pt(pe,0);let ba=et.x;for(let W=0;W<200&&(H(ba),!U.filter(ae=>F(ae,ba)<420).every(ae=>ae.etat===2));W++)await new Promise(ae=>setTimeout(ae,60));if(Mn.essai){window.LM={r:i,s:_,cam:b,voit:R,U:xe,K:g,place:Pt,TOUR:J,tuiles:U,charge:O,veut:F,un:cn,st:C.userData.st,sol:y,rend(W,ae={}){Object.assign(xe,{az:0,h:0,d:1,mode:0},ae),mn(W,0),ve()},bilan(){let W={};for(let[ae,$]of Object.entries({eq:P,ba:C,so:I,rou:v,ar:T,he:A,voiture:R.auto,loin:m,pilote:h.grp}))$&&($.visible=!1,i.info.reset(),B?B.rend(_,b,e,et.dep):i.render(_,b),W[ae]=i.info.render.triangles+"/"+i.info.render.calls,$.visible=!0);return W},vue(W,ae,$=45){b.position.set(...W),b.up.set(0,1,0),b.lookAt(...ae),b.fov=$,b.updateProjectionMatrix(),b.updateMatrixWorld(),Ze(),T.userData.maj(b),i.info.reset(),B?B.rend(_,b,e):i.render(_,b)},async pret(W){Pt(W,0);for(let ae of U)ae.etat===2&&F(ae,et.x)>1700&&z(ae);for(let ae of U.filter($=>F($,et.x)<900))ae.etat===0&&await O(ae)},get etat(){return et},au:Te,jouer:Se},console.log("b\xE2timents",JSON.stringify(C.userData.st),"voiture",R.tri.join(" > ")),document.body.classList.add("pret");return}mn(pe,0),document.body.classList.add("pret"),Se(),requestAnimationFrame(Za),setTimeout(()=>Et("#aide").classList.add("fini"),6e3)}function pu(i){document.body.classList.add("panne"),Et("#pc").textContent=i}I0().catch(i=>{console.error(i),pu("La piste n\u2019a pas pu s\u2019ouvrir : "+i.message)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
